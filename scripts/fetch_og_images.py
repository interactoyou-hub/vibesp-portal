#!/usr/bin/env python3
"""Fetch OG image + meta description for each Etsy listing URL."""
import json, re, urllib.request, urllib.error, ssl, socket

socket.setdefaulttimeout(15)
ctx = ssl.create_default_context()
ctx.check_hostname = False
ctx.verify_mode = ssl.CERT_NONE

HDRS = {
    'User-Agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36',
    'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,*/*;q=0.8',
    'Accept-Language': 'en-US,en;q=0.9',
}

with open('/home/z/my-project/scripts/etsy_listings.json') as f:
    listings = json.load(f)

def fetch(url):
    req = urllib.request.Request(url, headers=HDRS)
    try:
        with urllib.request.urlopen(req, context=ctx, timeout=15) as r:
            return r.read().decode('utf-8', errors='replace'), r.status
    except urllib.error.HTTPError as e:
        return None, e.code
    except Exception as e:
        return None, str(e)

def extract_meta(html, key):
    # Try property= first, then name=
    for attr in ('property', 'name'):
        m = re.search(rf'<meta\s+{attr}=["\']({re.escape(key)})["\']\s+content=["\']([^"\']+)["\']', html, re.IGNORECASE)
        if not m:
            m = re.search(rf'<meta\s+content=["\']([^"\']+)["\']\s+{attr}=["\']({re.escape(key)})["\']', html, re.IGNORECASE)
        if m:
            return m.group(2 if attr == 'property' else 2) if False else m.group(2) if attr == 'property' else m.group(1)
    return None

def get_og(html):
    # Simpler approach: find all meta tags and parse
    metas = re.findall(r'<meta[^>]+>', html, re.IGNORECASE)
    result = {}
    for tag in metas:
        prop = re.search(r'(?:property|name)=["\']([^"\']+)["\']', tag)
        content = re.search(r'content=["\']([^"\']*)["\']', tag)
        if prop and content:
            result[prop.group(1)] = content.group(1)
    return {
        'og_title': result.get('og:title'),
        'og_description': result.get('og:description'),
        'og_image': result.get('og:image'),
        'og_image_alt': result.get('og:image:alt'),
        'twitter_image': result.get('twitter:image'),
        'description': result.get('description'),
        'title': result.get('title'),
    }

enriched = {}
for lid, info in listings.items():
    url = info['url']
    print(f'Fetching {lid}: {url}')
    html, status = fetch(url)
    if not html:
        print(f'  -> failed: {status}')
        info['og'] = {}
        info['fetch_status'] = status
        enriched[lid] = info
        continue
    og = get_og(html)
    print(f'  -> title: {(og.get("og_title") or "")[:60]}')
    print(f'  -> image: {(og.get("og_image") or "")[:80]}')
    info['og'] = og
    info['fetch_status'] = status
    info['html_len'] = len(html)
    enriched[lid] = info

with open('/home/z/my-project/scripts/etsy_enriched.json','w') as f:
    json.dump(enriched, f, indent=2)

# Summary
print('\n=== SUMMARY ===')
got_image = sum(1 for v in enriched.values() if v.get('og',{}).get('og_image'))
got_desc = sum(1 for v in enriched.values() if v.get('og',{}).get('og_description'))
print(f'Total: {len(enriched)} | with image: {got_image} | with desc: {got_desc}')
