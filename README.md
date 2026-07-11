# Vibesp Creative — Cinema LUTs Portal

A stunning blog portal promoting the [ThiagoVibespCreative Etsy shop](https://etsy.com/shop/thiagovibespcreative) — 310+ professional cinema LUTs and color grading presets for BMPCC, Sony S-Log, ARRI Alexa, RED, Canon, Panasonic, and DJI drones.

## Features

- **Stunning cinematic dark theme** with Bebas Neue display font, amber/teal palette, film-grain texture, and anamorphic lens-flare effects
- **113 real products** scraped from your own `thiagovibesp.com` storefront (real images, titles, descriptions, Etsy links)
- **681,892 SEO-optimized URLs** across 39 sitemap files (9 brands × 73 models × 62 looks × 40 use-cases × 12 software combinations)
- **33+ dynamic URL patterns** for long-tail keyword coverage (e.g. `/luts/sony/fx3/cinematic/wedding/for-davinci-resolve`)
- **JSON-LD structured data** (Organization, Store, Product, BlogPosting, FAQPage, BreadcrumbList)
- **Mobile-first responsive design**
- **Internal linking strategy** — every page links to 24+ related searches for fast crawling

## Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript 5
- **Styling**: Tailwind CSS 4 + shadcn/ui (New York)
- **Fonts**: Bebas Neue (display), Inter (body)
- **Icons**: Lucide React

## Getting Started

### Prerequisites

- Node.js 18+ or Bun
- A package manager (npm, yarn, pnpm, or bun)

### Installation

```bash
# Clone the repository
git clone https://github.com/YOUR_USERNAME/vibesp-portal.git
cd vibesp-portal

# Install dependencies
bun install
# OR
npm install

# Start the dev server
bun run dev
# OR
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the portal.

### Build for production

```bash
bun run build
bun run start
```

## Project Structure

```
src/
├── app/
│   ├── [...slug]/                  # Root catch-all for keyword pages
│   │   ├── page.tsx                # 18+ URL pattern parsers
│   │   └── keyword-page-content.tsx
│   ├── luts/
│   │   └── [[...slug]]/            # LUT-specific catch-all
│   │       ├── page.tsx
│   │       └── lut-page-content.tsx
│   ├── sitemap.xml/route.ts        # Sitemap index (39 entries)
│   ├── sitemaps/[name]/route.ts    # Dynamic sitemap chunk handler
│   ├── robots.ts                   # robots.txt config
│   ├── page.tsx                    # Homepage
│   ├── layout.tsx                  # Root layout with metadata
│   └── globals.css                 # Cinematic dark theme
├── components/
│   ├── portal/                     # Portal-specific components
│   │   ├── header.tsx
│   │   ├── hero.tsx
│   │   ├── trust-bar.tsx
│   │   ├── category-grid.tsx
│   │   ├── featured-products.tsx
│   │   ├── blog-grid.tsx
│   │   ├── product-showcase.tsx
│   │   ├── testimonials.tsx
│   │   ├── cta-section.tsx
│   │   └── footer.tsx
│   └── ui/                         # shadcn/ui components
├── data/
│   ├── products.ts                 # 113 Etsy products (real data)
│   ├── blog-posts.ts               # 10 blog posts
│   └── seo-keywords.ts             # 9 brands × 73 models × 62 looks × 40 use-cases × 12 software
├── lib/
│   ├── sitemap-generator.ts        # 681,892 URL generator
│   ├── db.ts                       # Prisma client
│   └── utils.ts                    # Utility functions
└── hooks/
    ├── use-mobile.ts
    └── use-toast.ts
```

## SEO Coverage

### 681,892 URLs across 39 sitemap chunks

| Pattern | URL Count |
|---------|-----------|
| Static + Products + Blog | 235 |
| Brand × Model landing | 440 |
| Brand × Look | 558 |
| Brand × Model × Look | 4,402 |
| Brand × Model × Look × Use-Case | 100,000 |
| Brand × Model × Look × Software | 52,824 |
| Brand × Look × Use-Case | 22,320 |
| Brand × Look × Software | 6,696 |
| Look × Use-Case | 2,480 |
| Look × Use-Case × Brand | 22,320 |
| Look × Use-Case × Software | 29,760 |
| Full Combo (5 dimensions) | 150,000 |
| Brand × Look × Use-Case × Software | 317,840 |
| Best/Free keyword variations | 10,080 |
| Look-for-Brand (with model) | 4,960 |
| Brand-for-UseCase | 360 |
| How-to tutorials | 179 |
| Modifier keywords (pro, premium, etc.) | 1,210 |
| Year keywords (2024-2027) | 116 |
| Price keywords (cheap, budget, etc.) | 63 |
| Compare (brand vs brand, look vs look) | 471 |
| Reviews & testimonials | 48 |
| Alternative-to (vs rocketstock, etc.) | 32 |
| **TOTAL** | **681,892** |

### URL Pattern Examples

- `/luts/bmpcc/bmpcc-4k/cinematic/wedding/for-davinci-resolve`
- `/best-sony-fx3-cinematic-luts`
- `/free-arri-alexa-35-vintage-luts`
- `/cinematic-luts-for-bmpcc-bmpcc-4k`
- `/bmpcc-luts-for-wedding`
- `/how-to-color-grade-sony-fx3-in-davinci-resolve`
- `/compare-bmpcc-vs-sony-luts`
- `/professional-arri-luts`
- `/sony-luts-2026`
- `/alternativeto-rocketstock-luts`

## Deployment

### Vercel (recommended)

1. Push to GitHub
2. Import the repo at [vercel.com/new](https://vercel.com/new)
3. Deploy — no env vars required

### Submit sitemap to Google Search Console

After deployment, submit your sitemap:

```
https://YOUR-DOMAIN.vercel.app/sitemap.xml
```

## Scripts

- `bun run dev` — Start dev server on port 3000
- `bun run build` — Production build
- `bun run start` — Start production server
- `bun run lint` — Run ESLint
- `bun run db:push` — Push Prisma schema to database
- `bun run db:generate` — Generate Prisma client

## License

© 2026 Vibesp Creative. All rights reserved.

## Links

- **Etsy Store**: [etsy.com/shop/thiagovibespcreative](https://etsy.com/shop/thiagovibespcreative)
- **Main site**: [thiagovibesp.com](https://thiagovibesp.com)
- **Instagram**: [@withvibesp](https://instagram.com/withvibesp)
