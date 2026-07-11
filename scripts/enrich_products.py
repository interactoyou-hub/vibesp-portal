#!/usr/bin/env python3
"""Visit each product page and extract:
- og:image (primary product image)
- og:description (full description)
- price
- all gallery images
"""
import subprocess, json, time, os, sys

def run_ab(cmd, timeout=120):
    try:
        r = subprocess.run(f'agent-browser {cmd}', shell=True, capture_output=True, text=True, timeout=timeout)
        return (r.stdout or '') + (r.stderr or '')
    except subprocess.TimeoutExpired:
        return ''
    except Exception as e:
        return f'ERR:{e}'

def eval_js(js, timeout=60):
    # Use single quotes to wrap, escape internal single quotes
    safe_js = js.replace("'", "'\\''")
    out = run_ab(f"eval '{safe_js}'", timeout=timeout)
    # Find the JSON-encoded string result
    for line in out.strip().split('\n'):
        line = line.strip()
        if line.startswith('"') and line.endswith('"'):
            try:
                inner = json.loads(line)
                if isinstance(inner, str):
                    try:
                        return json.loads(inner)
                    except Exception:
                        return inner
                return inner
            except Exception:
                continue
    return None

# Load existing products
with open('/home/z/my-project/scripts/all_products_final.json') as f:
    products = json.load(f)

print(f'Total products to enrich: {len(products)}')

# Resume capability
PROGRESS_FILE = '/home/z/my-project/scripts/products_enriched.json'
if os.path.exists(PROGRESS_FILE):
    with open(PROGRESS_FILE) as f:
        enriched = {p['slug']: p for p in json.load(f)}
    print(f'Resuming with {len(enriched)} already enriched')
else:
    enriched = {}

JS = """(function(){
  const og = (sel) => {
    const el = document.querySelector(sel);
    return el ? (el.content || el.getAttribute('content') || '') : '';
  };
  const title = og('meta[property="og:title"]') || document.title;
  const desc = og('meta[property="og:description"]') || og('meta[name="description"]');
  const image = og('meta[property="og:image"]');
  const priceEl = document.querySelector('[class*="price"], [class*="Price"]');
  const priceText = priceEl ? priceEl.innerText.trim() : '';
  const allImgs = Array.from(document.querySelectorAll('img')).map(i=>i.src).filter(s=>s.includes('r2.dev'));
  const video = document.querySelector('video source') ? document.querySelector('video source').src : (document.querySelector('video') ? document.querySelector('video').src : '');
  return JSON.stringify({title, desc, image, priceText, allImgs, video});
})()"""

for i, p in enumerate(products):
    slug = p['slug']
    if slug in enriched:
        continue
    href = p['href']
    print(f'[{i+1}/{len(products)}] {slug[:60]}')
    run_ab(f'open "{href}" --timeout 60000', timeout=90)
    time.sleep(6)
    result = eval_js(JS, timeout=30)
    if not result:
        print(f'  -> no result, retrying')
        time.sleep(3)
        result = eval_js(JS, timeout=30)
    if result:
        p['og_title'] = result.get('title','')
        p['og_description'] = result.get('desc','')
        p['og_image'] = result.get('image','')
        p['price'] = result.get('priceText','') or p.get('price','')
        p['all_images'] = result.get('allImgs', [])
        p['video'] = result.get('video','') or p.get('video','')
        print(f'  -> og_image: {p["og_image"][:80]}')
        print(f'  -> price: {p["price"]}')
        print(f'  -> gallery imgs: {len(p["all_images"])}')
    else:
        print(f'  -> FAILED')
    enriched[slug] = p
    
    # Save every 5 products
    if (i+1) % 5 == 0:
        with open(PROGRESS_FILE, 'w') as f:
            json.dump(list(enriched.values()), f, indent=2)
        print(f'  Saved progress: {len(enriched)} enriched')

# Final save
with open(PROGRESS_FILE, 'w') as f:
    json.dump(list(enriched.values()), f, indent=2)
print(f'\nDONE. Total enriched: {len(enriched)}')
