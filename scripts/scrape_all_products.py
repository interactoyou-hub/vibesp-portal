#!/usr/bin/env python3
"""Scrape all product data from thiagovibesp.com via agent-browser.
For each category, scroll through all products and capture:
- name, slug, image_url, alt, href, description excerpt, price
"""
import subprocess, json, time, os

CATEGORIES = ['arri', 'bmpcc', 'sony-slog', 'panasonic-vlog', 'red', 'canon-log', 'dji-drones', 'gopro', 'zcam', 'lightroom-presets', 'capture-one-styles', 'music']

def run_ab(cmd, timeout=60):
    """Run agent-browser command."""
    try:
        r = subprocess.run(f'agent-browser {cmd}', shell=True, capture_output=True, text=True, timeout=timeout)
        return r.stdout + r.stderr
    except subprocess.TimeoutExpired:
        return ''

def eval_js(js, timeout=60):
    """Eval JS via agent-browser."""
    # Wrap in proper escaping
    out = run_ab(f'eval "{js}"', timeout=timeout)
    # The output has the result as a JSON-encoded string on the last meaningful line
    # Find the last quoted string
    lines = out.strip().split('\n')
    for line in reversed(lines):
        line = line.strip()
        if line.startswith('"') and line.endswith('"'):
            try:
                return json.loads(json.loads(line))  # double-encoded
            except Exception:
                try:
                    return json.loads(line)
                except Exception:
                    pass
    return out

all_products = {}

for cat in CATEGORIES:
    print(f'\n=== {cat} ===')
    run_ab(f'open "https://thiagovibesp.com/luts/{cat}" --timeout 60000', timeout=90)
    run_ab('wait --load networkidle', timeout=60)
    time.sleep(3)
    
    # Scroll to load lazy content
    for _ in range(8):
        run_ab('scroll down 1200', timeout=15)
        time.sleep(0.5)
    run_ab('wait 2000', timeout=15)
    
    # Capture product cards: each card has a heading (name), a price, an image, and a link to /videos/<slug>
    js = (
        'JSON.stringify({'
        '  title: document.title,'
        '  bodyText: document.body.innerText.substring(0, 3000),'
        '  imgs: Array.from(document.querySelectorAll("img")).map(i=>({src:i.src, alt:i.alt||"", cls:i.className||"", parent:i.parentElement?(i.parentElement.className||""):""})).filter(o=>o.src && !o.src.startsWith("data:")),'
        '  links: Array.from(document.querySelectorAll("a")).map(a=>({href:a.href, text:a.innerText.trim().substring(0,200), cls:a.className||""})).filter(o=>o.href.includes("/videos/"))'
        '})'
    )
    out = run_ab(f'eval "{js}"', timeout=30)
    
    # Parse output - find the JSON string
    raw = None
    for line in out.strip().split('\n'):
        line = line.strip()
        if line.startswith('"') and line.endswith('"'):
            try:
                # Try double-decode
                inner = json.loads(line)
                if isinstance(inner, str):
                    raw = json.loads(inner)
                else:
                    raw = inner
                break
            except Exception:
                continue
    
    if not raw:
        print(f'  No data extracted')
        continue
    
    imgs = raw.get('imgs', [])
    links = raw.get('links', [])
    print(f'  imgs: {len(imgs)}, links: {len(links)}')
    
    # Match each image with the closest product link/text
    # The image alt usually contains the product name
    for img in imgs:
        src = img.get('src','')
        if 'r2.dev' not in src and 'etsystatic' not in src:
            continue
        alt = img.get('alt','')
        # Extract product name from alt (before "—" or "cinematic color grading")
        name = alt.split('—')[0].split('cinematic color grading')[0].strip()
        if not name:
            name = alt[:80]
        # Try to find a matching link
        slug = ''
        for link in links:
            if name and name.lower() in link.get('text','').lower():
                # Extract slug
                slug = link.get('href','').split('/videos/')[-1].split('?')[0]
                break
        all_products[src] = {
            'src': src,
            'alt': alt,
            'name': name,
            'slug': slug,
            'category': cat,
        }
    
    # Save progress incrementally
    with open('/home/z/my-project/scripts/all_products_data.json','w') as f:
        json.dump(list(all_products.values()), f, indent=2)

print(f'\n\nTotal unique products: {len(all_products)}')
print('\nSaved to /home/z/my-project/scripts/all_products_data.json')
