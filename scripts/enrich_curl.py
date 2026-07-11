#!/usr/bin/env python3
"""Enrich products via direct curl (thiagovibesp.com doesn't have datadome)."""
import json, re, subprocess, os, time, concurrent.futures

with open('/home/z/my-project/scripts/all_products_final.json') as f:
    products = json.load(f)

# Resume
PROGRESS_FILE = '/home/z/my-project/scripts/products_enriched.json'
if os.path.exists(PROGRESS_FILE):
    with open(PROGRESS_FILE) as f:
        enriched = {p['slug']: p for p in json.load(f)}
else:
    enriched = {}

def fetch_og(href):
    """Fetch og:image, og:description, og:title from a product page."""
    try:
        r = subprocess.run(
            ['curl', '-sL', '--max-time', '15',
             '-H', 'User-Agent: Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36',
             '-H', 'Accept: text/html,application/xhtml+xml',
             href],
            capture_output=True, text=True, timeout=20
        )
        html = r.stdout
        if not html or len(html) < 500:
            return None
        # Extract meta tags
        def find_meta(prop):
            m = re.search(rf'<meta\s+(?:property|name)=["\']({re.escape(prop)})["\']\s+content=["\']([^"\']*)["\']', html, re.IGNORECASE)
            if not m:
                m = re.search(rf'<meta\s+content=["\']([^"\']*)["\']\s+(?:property|name)=["\']({re.escape(prop)})["\']', html, re.IGNORECASE)
                if m:
                    return m.group(1)
            else:
                return m.group(2)
            return ''
        # Try og:title
        title = find_meta('og:title') or find_meta('twitter:title')
        desc = find_meta('og:description') or find_meta('twitter:description') or find_meta('description')
        image = find_meta('og:image') or find_meta('twitter:image')
        # Extract all r2.dev images from HTML
        all_imgs = list(set(re.findall(r'https?://pub-7b1c866a475d4901bf503815bf66bfb6\.r2\.dev/images/[^"\'\\]+\.(?:webp|jpg|jpeg|png|avif)', html)))
        # Extract price (look for $XX patterns near "price")
        price_match = re.search(r'\$\d+(?:\.\d{2})?', html)
        price = price_match.group(0) if price_match else ''
        return {
            'title': title,
            'desc': desc,
            'image': image,
            'all_imgs': all_imgs,
            'price': price,
            'html_len': len(html),
        }
    except Exception as e:
        return {'error': str(e)}

def process_one(p):
    slug = p['slug']
    if slug in enriched and enriched[slug].get('og_image'):
        return slug, enriched[slug]
    href = p['href']
    result = fetch_og(href)
    if result and 'error' not in result:
        p['og_title'] = result.get('title','') or p.get('title','')
        p['og_description'] = result.get('desc','')
        p['og_image'] = result.get('image','')
        p['all_images'] = result.get('all_imgs', [])
        p['price'] = result.get('price','') or p.get('price','')
    else:
        p['og_image'] = ''
        p['og_description'] = ''
        p['all_images'] = []
    return slug, p

# Process in parallel for speed
print(f'Processing {len(products)} products with 8 parallel workers...')
results = {}
done = 0
with concurrent.futures.ThreadPoolExecutor(max_workers=8) as ex:
    futures = {ex.submit(process_one, p): p for p in products}
    for future in concurrent.futures.as_completed(futures):
        slug, p = future.result()
        results[slug] = p
        done += 1
        if done % 10 == 0:
            print(f'  {done}/{len(products)} done')
            # Save progress
            with open(PROGRESS_FILE, 'w') as f:
                json.dump(list(results.values()), f, indent=2)

# Final save
with open(PROGRESS_FILE, 'w') as f:
    json.dump(list(results.values()), f, indent=2)

# Stats
with_og = sum(1 for p in results.values() if p.get('og_image'))
with_desc = sum(1 for p in results.values() if p.get('og_description'))
with_imgs = sum(1 for p in results.values() if len(p.get('all_images',[])) > 0)
print(f'\nDONE. {len(results)} products enriched.')
print(f'  With og:image: {with_og}')
print(f'  With description: {with_desc}')
print(f'  With gallery images: {with_imgs}')
