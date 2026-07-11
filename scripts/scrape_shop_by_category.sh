#!/bin/bash
# Scrape all products from thiagovibesp.com shop, one category at a time
set -e

OUT=/home/z/my-project/scripts/products_by_cat
mkdir -p $OUT

CATEGORIES="arri bmpcc sony-slog panasonic-vlog red canon-log dji-drones gopro zcam music lightroom-presets capture-one-styles"

for cat in $CATEGORIES; do
  echo "=== $cat ==="
  agent-browser open "https://thiagovibesp.com/shop?category=$cat" --timeout 60000 2>&1 | tail -1
  sleep 8
  
  # Remove any overlay/modal
  agent-browser eval "document.querySelectorAll('.fixed.inset-0, [class*=\"overlay\"], [class*=\"backdrop\"]').forEach(el => el.remove()); 'cleaned'" 2>&1 > /dev/null
  
  # Scroll top first
  agent-browser eval "window.scrollTo(0, 0)" 2>&1 > /dev/null
  sleep 1
  
  # Scroll gradually to load all products
  for i in 1 2 3 4 5 6 7 8 9 10 11 12 13 14 15 16 17 18; do
    agent-browser eval "window.scrollBy(0, 800)" 2>&1 > /dev/null
    sleep 0.5
  done
  sleep 3
  
  # Capture all product cards
  agent-browser eval "JSON.stringify({
    cat: '$cat',
    products: Array.from(document.querySelectorAll('a[href*=\"/product/\"]')).map(a => {
      const video = a.querySelector('video');
      const img = a.querySelector('img');
      const heading = a.querySelector('h1, h2, h3, h4, h5, h6');
      const priceEl = a.querySelector('[class*=\"price\"], [class*=\"Price\"]');
      return {
        href: a.href,
        slug: a.href.split('/product/')[1],
        title: heading ? heading.innerText.trim() : '',
        video: video ? video.src : '',
        img: img ? img.src : '',
        price: priceEl ? priceEl.innerText.trim() : '',
        text: a.innerText.trim().substring(0, 500)
      };
    })
  })" 2>&1 > $OUT/$cat.json
  
  SIZE=$(wc -c < $OUT/$cat.json)
  PROD_COUNT=$(python3 -c "import json; raw=open('$OUT/$cat.json').read().strip(); d=json.loads(json.loads(raw) if raw.startswith('\"') else raw); print(len(d.get('products',[])))" 2>/dev/null || echo "0")
  echo "  saved $SIZE bytes, $PROD_COUNT products"
done

echo "DONE"
