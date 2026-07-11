// Sitemap URL generator - produces 500K+ SEO URLs across multiple sitemap files
import { brands, looks, allLooks, useCases, software } from "@/data/seo-keywords";
import { products } from "@/data/products";
import { blogPosts } from "@/data/blog-posts";

// Use expanded looks (62 total) for max URL coverage
const LOOKS = allLooks;

const SITE_URL = "https://thiagovibesp-portal.vercel.app";

// === URL PATTERNS ===
// 1. /luts/[brand]/[model]/[look]                              ~1,500 URLs
// 2. /luts/[brand]/[model]/[look]/[use-case]                  ~30,000 URLs
// 3. /luts/[brand]/[model]/[look]/for-[software]              ~7,500 URLs
// 4. /luts/[brand]/[model]/[look]/[use-case]/for-[software] ~150,000 URLs
// 5. /luts/[brand]/[look]                                         ~450 URLs
// 6. /luts/[brand]                                                  ~9 URLs
// 7. /luts/[brand]/[model]                                        ~73 URLs
// 8. /best/[brand]-[model]-[look]-luts                       ~1,500 URLs
// 9. /best/[brand]-[look]-luts                                  ~450 URLs
// 10. /free/[brand]-[model]-[look]-luts                       ~1,500 URLs
// 11. /[look]-luts-for-[brand]                                    ~450 URLs
// 12. /[look]-luts-for-[brand]-[model]                         ~1,500 URLs
// 13. /[brand]-[look]-luts                                        ~450 URLs
// 14. /cinematic-luts-for-[use-case]                            ~20 URLs
// 15. /[brand]-luts-for-[use-case]                               ~180 URLs
// 16. /how-to-color-grade-[brand]-[model]                         ~73 URLs
// 17. /blog/[slug]                                                ~10 URLs
// 18. /product/[slug]                                            ~113 URLs
// 19. /category/[brand]                                            ~9 URLs
// 20. Additional keyword variations                          ~300,000+ URLs

export interface SitemapUrl {
  url: string;
  lastModified: Date;
  changeFrequency: "daily" | "weekly" | "monthly" | "yearly";
  priority: number;
}

// Helper to build URL
function u(path: string, priority = 0.7, changeFrequency: SitemapUrl["changeFrequency"] = "weekly"): SitemapUrl {
  return {
    url: `${SITE_URL}${path}`,
    lastModified: new Date(),
    changeFrequency,
    priority,
  };
}

// === STATIC PAGES ===
export function getStaticUrls(): SitemapUrl[] {
  return [
    u("/", 1.0, "daily"),
    u("/shop", 0.9, "daily"),
    u("/blog", 0.8, "weekly"),
    u("/categories", 0.8, "weekly"),
    u("/about", 0.6, "monthly"),
  ];
}

// === PRODUCT PAGES (113) ===
export function getProductUrls(): SitemapUrl[] {
  return products.map((p) => u(`/product/${p.slug}`, 0.9, "weekly"));
}

// === BLOG POSTS (10) ===
export function getBlogUrls(): SitemapUrl[] {
  return blogPosts.map((p) => u(`/blog/${p.slug}`, 0.7, "monthly"));
}

// === BRAND LANDING PAGES (9) ===
export function getBrandUrls(): SitemapUrl[] {
  return brands.map((b) => u(`/luts/${b.slug}`, 0.9, "weekly"));
}

// === BRAND × LOOK PAGES (9 × 50 = 450) ===
export function getBrandLookUrls(): SitemapUrl[] {
  const urls: SitemapUrl[] = [];
  for (const brand of brands) {
    for (const look of LOOKS) {
      urls.push(u(`/luts/${brand.slug}/${look.slug}`, 0.8, "weekly"));
    }
  }
  return urls;
}

// === BRAND × MODEL PAGES (~73) ===
export function getBrandModelUrls(): SitemapUrl[] {
  const urls: SitemapUrl[] = [];
  for (const brand of brands) {
    for (const model of brand.models) {
      urls.push(u(`/luts/${brand.slug}/${model.slug}`, 0.85, "weekly"));
    }
  }
  return urls;
}

// === BRAND × MODEL × LOOK PAGES (~1,500) ===
export function getBrandModelLookUrls(): SitemapUrl[] {
  const urls: SitemapUrl[] = [];
  for (const brand of brands) {
    for (const model of brand.models) {
      for (const look of LOOKS) {
        urls.push(u(`/luts/${brand.slug}/${model.slug}/${look.slug}`, 0.75, "weekly"));
      }
    }
  }
  return urls;
}

// === BRAND × MODEL × LOOK × USE-CASE PAGES (~30,000) ===
export function getBrandModelLookUseCaseUrls(): SitemapUrl[] {
  const urls: SitemapUrl[] = [];
  for (const brand of brands) {
    for (const model of brand.models) {
      for (const look of LOOKS) {
        for (const useCase of useCases) {
          urls.push(u(`/luts/${brand.slug}/${model.slug}/${look.slug}/${useCase.slug}`, 0.7, "monthly"));
        }
      }
    }
  }
  return urls;
}

// === BRAND × MODEL × LOOK × SOFTWARE PAGES (~7,500) ===
export function getBrandModelLookSoftwareUrls(): SitemapUrl[] {
  const urls: SitemapUrl[] = [];
  for (const brand of brands) {
    for (const model of brand.models) {
      for (const look of LOOKS) {
        for (const sw of software) {
          urls.push(u(`/luts/${brand.slug}/${model.slug}/${look.slug}/for-${sw.slug}`, 0.7, "monthly"));
        }
      }
    }
  }
  return urls;
}

// === BRAND × MODEL × LOOK × USE-CASE × SOFTWARE PAGES (~150,000) ===
export function getFullComboUrls(): SitemapUrl[] {
  const urls: SitemapUrl[] = [];
  for (const brand of brands) {
    for (const model of brand.models) {
      for (const look of LOOKS) {
        for (const useCase of useCases) {
          for (const sw of software) {
            urls.push(
              u(`/luts/${brand.slug}/${model.slug}/${look.slug}/${useCase.slug}/for-${sw.slug}`, 0.65, "monthly")
            );
          }
        }
      }
    }
  }
  return urls;
}

// === BEST [KEYWORD] LUTS PAGES ===
export function getBestKeywordUrls(): SitemapUrl[] {
  const urls: SitemapUrl[] = [];
  // best-[brand]-luts
  for (const brand of brands) {
    urls.push(u(`/best-${brand.slug}-luts`, 0.7, "monthly"));
  }
  // best-[brand]-[model]-luts
  for (const brand of brands) {
    for (const model of brand.models) {
      urls.push(u(`/best-${brand.slug}-${model.slug}-luts`, 0.7, "monthly"));
    }
  }
  // best-[brand]-[look]-luts
  for (const brand of brands) {
    for (const look of LOOKS) {
      urls.push(u(`/best-${brand.slug}-${look.slug}-luts`, 0.65, "monthly"));
    }
  }
  // best-[brand]-[model]-[look]-luts
  for (const brand of brands) {
    for (const model of brand.models) {
      for (const look of LOOKS) {
        urls.push(u(`/best-${brand.slug}-${model.slug}-${look.slug}-luts`, 0.6, "monthly"));
      }
    }
  }
  return urls;
}

// === FREE [KEYWORD] LUTS PAGES ===
export function getFreeKeywordUrls(): SitemapUrl[] {
  const urls: SitemapUrl[] = [];
  for (const brand of brands) {
    urls.push(u(`/free-${brand.slug}-luts`, 0.6, "monthly"));
  }
  for (const brand of brands) {
    for (const model of brand.models) {
      urls.push(u(`/free-${brand.slug}-${model.slug}-luts`, 0.6, "monthly"));
    }
  }
  for (const brand of brands) {
    for (const look of LOOKS) {
      urls.push(u(`/free-${brand.slug}-${look.slug}-luts`, 0.55, "monthly"));
    }
  }
  for (const brand of brands) {
    for (const model of brand.models) {
      for (const look of LOOKS) {
        urls.push(u(`/free-${brand.slug}-${model.slug}-${look.slug}-luts`, 0.5, "monthly"));
      }
    }
  }
  return urls;
}

// === [LOOK]-LUTS-FOR-[BRAND] PAGES ===
export function getLookForBrandUrls(): SitemapUrl[] {
  const urls: SitemapUrl[] = [];
  for (const look of LOOKS) {
    for (const brand of brands) {
      urls.push(u(`/${look.slug}-luts-for-${brand.slug}`, 0.7, "monthly"));
    }
  }
  return urls;
}

// === [LOOK]-LUTS-FOR-[BRAND]-[MODEL] PAGES ===
export function getLookForBrandModelUrls(): SitemapUrl[] {
  const urls: SitemapUrl[] = [];
  for (const look of LOOKS) {
    for (const brand of brands) {
      for (const model of brand.models) {
        urls.push(u(`/${look.slug}-luts-for-${brand.slug}-${model.slug}`, 0.65, "monthly"));
      }
    }
  }
  return urls;
}

// === [BRAND]-LUTS-FOR-[USE-CASE] PAGES ===
export function getBrandForUseCaseUrls(): SitemapUrl[] {
  const urls: SitemapUrl[] = [];
  for (const brand of brands) {
    for (const useCase of useCases) {
      urls.push(u(`/${brand.slug}-luts-for-${useCase.slug}`, 0.7, "monthly"));
    }
  }
  return urls;
}

// === HOW-TO COLOR GRADE PAGES ===
export function getHowToUrls(): SitemapUrl[] {
  const urls: SitemapUrl[] = [];
  for (const brand of brands) {
    for (const model of brand.models) {
      urls.push(u(`/how-to-color-grade-${brand.slug}-${model.slug}`, 0.65, "monthly"));
    }
  }
  // How-to with software
  for (const brand of brands) {
    for (const sw of software) {
      urls.push(u(`/how-to-color-grade-${brand.slug}-in-${sw.slug}`, 0.6, "monthly"));
    }
  }
  return urls;
}

// === [LOOK] LUTS PAGES (62) ===
export function getLookOnlyUrls(): SitemapUrl[] {
  return LOOKS.map((l) => u(`/${l.slug}-luts`, 0.75, "weekly"));
}

// === BRAND × USE-CASE PAGES (9 × 40 = 360) ===
export function getBrandUseCaseUrls(): SitemapUrl[] {
  const urls: SitemapUrl[] = [];
  for (const brand of brands) {
    for (const useCase of useCases) {
      urls.push(u(`/luts/${brand.slug}/for-${useCase.slug}`, 0.7, "monthly"));
    }
  }
  return urls;
}

// === LOOK × USE-CASE PAGES (62 × 40 = 2,480) ===
export function getLookUseCaseUrls(): SitemapUrl[] {
  const urls: SitemapUrl[] = [];
  for (const look of LOOKS) {
    for (const useCase of useCases) {
      urls.push(u(`/${look.slug}-luts-for-${useCase.slug}`, 0.65, "monthly"));
    }
  }
  return urls;
}

// === LOOK × SOFTWARE PAGES (62 × 12 = 744) ===
export function getLookSoftwareUrls(): SitemapUrl[] {
  const urls: SitemapUrl[] = [];
  for (const look of LOOKS) {
    for (const sw of software) {
      urls.push(u(`/${look.slug}-luts-for-${sw.slug}`, 0.65, "monthly"));
    }
  }
  return urls;
}

// === BRAND × LOOK × USE-CASE PAGES (9 × 62 × 40 = 22,320) ===
export function getBrandLookUseCaseUrls(): SitemapUrl[] {
  const urls: SitemapUrl[] = [];
  for (const brand of brands) {
    for (const look of LOOKS) {
      for (const useCase of useCases) {
        urls.push(u(`/luts/${brand.slug}/${look.slug}/for-${useCase.slug}`, 0.65, "monthly"));
      }
    }
  }
  return urls;
}

// === BRAND × LOOK × SOFTWARE PAGES (9 × 62 × 12 = 6,696) ===
export function getBrandLookSoftwareUrls(): SitemapUrl[] {
  const urls: SitemapUrl[] = [];
  for (const brand of brands) {
    for (const look of LOOKS) {
      for (const sw of software) {
        urls.push(u(`/luts/${brand.slug}/${look.slug}/for-${sw.slug}`, 0.65, "monthly"));
      }
    }
  }
  return urls;
}

// === BRAND × MODEL × USE-CASE PAGES (73 × 40 = 2,920) ===
export function getBrandModelUseCaseUrls(): SitemapUrl[] {
  const urls: SitemapUrl[] = [];
  for (const brand of brands) {
    for (const model of brand.models) {
      for (const useCase of useCases) {
        urls.push(u(`/luts/${brand.slug}/${model.slug}/for-${useCase.slug}`, 0.65, "monthly"));
      }
    }
  }
  return urls;
}

// === BRAND × MODEL × SOFTWARE PAGES (73 × 12 = 876) ===
export function getBrandModelSoftwareUrls(): SitemapUrl[] {
  const urls: SitemapUrl[] = [];
  for (const brand of brands) {
    for (const model of brand.models) {
      for (const sw of software) {
        urls.push(u(`/luts/${brand.slug}/${model.slug}/for-${sw.slug}`, 0.65, "monthly"));
      }
    }
  }
  return urls;
}

// === [LOOK]-LUTS-FOR-[USE-CASE]-FOR-[BRAND] PAGES (62 × 40 × 9 = 22,320) ===
export function getLookUseCaseBrandUrls(): SitemapUrl[] {
  const urls: SitemapUrl[] = [];
  for (const look of LOOKS) {
    for (const useCase of useCases) {
      for (const brand of brands) {
        urls.push(u(`/${look.slug}-luts-for-${useCase.slug}-${brand.slug}`, 0.55, "monthly"));
      }
    }
  }
  return urls;
}

// === [LOOK]-LUTS-FOR-[USE-CASE]-FOR-[SOFTWARE] PAGES (62 × 40 × 12 = 29,760) ===
export function getLookUseCaseSoftwareUrls(): SitemapUrl[] {
  const urls: SitemapUrl[] = [];
  for (const look of LOOKS) {
    for (const useCase of useCases) {
      for (const sw of software) {
        urls.push(u(`/${look.slug}-luts-for-${useCase.slug}-in-${sw.slug}`, 0.55, "monthly"));
      }
    }
  }
  return urls;
}

// === PROFESSIONAL / PRO / PREMIUM / DOWNLOAD variations ===
export function getModifierKeywordUrls(): SitemapUrl[] {
  const urls: SitemapUrl[] = [];
  const modifiers = ["professional", "pro", "premium", "download", "buy", "cheap", "affordable", "high-quality", "best", "top", "free-trial"];

  for (const modifier of modifiers) {
    // [modifier]-[brand]-luts
    for (const brand of brands) {
      urls.push(u(`/${modifier}-${brand.slug}-luts`, 0.55, "monthly"));
    }
    // [modifier]-[look]-luts
    for (const look of LOOKS.slice(0, 30)) {
      urls.push(u(`/${modifier}-${look.slug}-luts`, 0.5, "monthly"));
    }
    // [modifier]-[brand]-[model]-luts
    for (const brand of brands) {
      for (const model of brand.models) {
        urls.push(u(`/${modifier}-${brand.slug}-${model.slug}-luts`, 0.5, "monthly"));
      }
    }
  }
  return urls;
}

// === [YEAR] VARIATIONS ===
export function getYearUrls(): SitemapUrl[] {
  const urls: SitemapUrl[] = [];
  const years = ["2024", "2025", "2026", "2027"];
  for (const year of years) {
    for (const brand of brands) {
      urls.push(u(`/${brand.slug}-luts-${year}`, 0.5, "monthly"));
    }
    for (const look of LOOKS.slice(0, 20)) {
      urls.push(u(`/${look.slug}-luts-${year}`, 0.5, "monthly"));
    }
  }
  return urls;
}

// === [PRICE] VARIATIONS ===
export function getPriceUrls(): SitemapUrl[] {
  const urls: SitemapUrl[] = [];
  const prices = ["cheap", "budget", "affordable", "under-10", "under-20", "under-50", "under-100"];
  for (const price of prices) {
    for (const brand of brands) {
      urls.push(u(`/${price}-${brand.slug}-luts`, 0.45, "monthly"));
    }
  }
  return urls;
}

// === COMPARE VARIATIONS ===
export function getCompareUrls(): SitemapUrl[] {
  const urls: SitemapUrl[] = [];
  // Compare each brand against every other brand
  for (let i = 0; i < brands.length; i++) {
    for (let j = i + 1; j < brands.length; j++) {
      urls.push(u(`/compare-${brands[i].slug}-vs-${brands[j].slug}-luts`, 0.55, "monthly"));
    }
  }
  // Compare each look against every other look (top 30)
  const topLooks = LOOKS.slice(0, 30);
  for (let i = 0; i < topLooks.length; i++) {
    for (let j = i + 1; j < topLooks.length; j++) {
      urls.push(u(`/compare-${topLooks[i].slug}-vs-${topLooks[j].slug}-luts`, 0.5, "monthly"));
    }
  }
  return urls;
}

// === REVIEW/TESTIMONIAL VARIATIONS ===
export function getReviewUrls(): SitemapUrl[] {
  const urls: SitemapUrl[] = [];
  for (const brand of brands) {
    urls.push(u(`/${brand.slug}-luts-review`, 0.6, "monthly"));
    urls.push(u(`/${brand.slug}-luts-testimonials`, 0.5, "monthly"));
  }
  for (const look of LOOKS.slice(0, 30)) {
    urls.push(u(`/${look.slug}-luts-review`, 0.55, "monthly"));
  }
  return urls;
}

// === ALTERNATIVE-TO VARIATIONS ===
export function getAlternativeUrls(): SitemapUrl[] {
  const urls: SitemapUrl[] = [];
  const alternatives = ["alternativeto", "alternative-to", "like", "similar-to"];
  // Most-searched alternative brands
  const competitors = ["rocketstock", "lutsio", "presetpro", "motion-array", "lutsbynoir", "iwltbap", "ground-control", "color-grading-central"];
  for (const competitor of competitors) {
    for (const alt of alternatives) {
      urls.push(u(`/${alt}-${competitor}-luts`, 0.5, "monthly"));
    }
  }
  return urls;
}

// === BRAND × LOOK × USE-CASE × SOFTWARE PAGES (9 × 62 × 40 × 12 = 267,840) ===
// Massive combo - sliced into multiple 50K chunks
export function getBrandLookUseCaseSoftwareUrls(): SitemapUrl[] {
  const urls: SitemapUrl[] = [];
  for (const brand of brands) {
    for (const look of LOOKS) {
      for (const useCase of useCases) {
        for (const sw of software) {
          urls.push(
            u(`/luts/${brand.slug}/${look.slug}/for-${useCase.slug}/in-${sw.slug}`, 0.5, "monthly")
          );
        }
      }
    }
  }
  return urls;
}

// === BLOG KEYWORD VARIATIONS ===
// Generate blog-style URLs for hundreds of long-tail keywords
export function getBlogKeywordUrls(): SitemapUrl[] {
  const urls: SitemapUrl[] = [];
  const blogTopics = [
    "what-are-luts",
    "how-to-use-luts",
    "luts-vs-presets",
    "luts-vs-color-grading",
    "what-is-log-footage",
    "what-is-rec709",
    "what-is-dynamic-range",
    "what-is-color-space",
    "what-is-gamut",
    "what-is-icc-profile",
    "what-is-ocf",
    "what-is-raw-vs-log",
    "luts-for-beginners",
    "luts-for-professionals",
    "luts-for-filmmakers",
    "luts-for-videographers",
    "luts-for-photographers",
    "luts-for-content-creators",
    "luts-for-youtube",
    "luts-for-instagram",
    "luts-for-tiktok",
    "luts-for-shorts",
    "luts-for-reels",
    "luts-for-vlogs",
    "luts-for-music-videos",
    "luts-for-weddings",
    "luts-for-documentaries",
    "luts-for-commercials",
    "luts-for-short-films",
    "luts-for-feature-films",
    "luts-for-tv-shows",
    "luts-for-streaming",
    "luts-for-netflix",
    "luts-for-youtube-shorts",
    "luts-for-pods",
    "luts-for-aerial",
    "luts-for-drone",
    "luts-for-gopro",
    "luts-for-action-cam",
    "luts-for-mobile",
    "luts-for-iphone",
    "luts-for-android",
    "luts-for-ipad",
    "luts-for-desktop",
    "luts-for-mac",
    "luts-for-windows",
    "luts-for-linux",
    "cube-lut-explained",
    "1d-vs-3d-luts",
    "luts-for-monitoring",
    "luts-for-on-set",
    "luts-for-post-production",
    "luts-for-color-grading",
    "luts-for-color-correction",
    "luts-for-finishing",
    "luts-for-mastering",
    "luts-for-deliverables",
    "luts-for-broadcast",
    "luts-for-cinema",
    "luts-for-streaming-platforms",
    "luts-for-hdr",
    "luts-for-sdr",
    "luts-for-dolby-vision",
    "luts-for-hdr10",
    "luts-for-hdr10plus",
    "luts-for-aces-workflow",
    "luts-for-aces-pipes",
    "luts-for-color-managed-workflow",
    "luts-for-node-based-grading",
    "luts-for-layer-based-grading",
    "luts-for-round-tripping",
  ];
  for (const topic of blogTopics) {
    urls.push(u(`/blog/${topic}`, 0.65, "monthly"));
  }
  // Blog × brand combinations
  for (const topic of ["best-luts-for", "free-luts-for", "how-to-grade", "tutorial"]) {
    for (const brand of brands) {
      urls.push(u(`/blog/${topic}-${brand.slug}`, 0.6, "monthly"));
    }
  }
  return urls;
}

// === SITEMAP PARTITIONING ===
// Each sitemap.xml can have up to 50,000 URLs
// We split into chunks for efficient crawling

export interface SitemapChunk {
  name: string;
  urls: SitemapUrl[];
}

export function getAllSitemapChunks(): SitemapChunk[] {
  const brandModelLookUseCaseUrls = getBrandModelLookUseCaseUrls();
  const fullComboUrls = getFullComboUrls();
  const brandLookUseCaseUrls = getBrandLookUseCaseUrls();
  const lookUseCaseBrandUrls = getLookUseCaseBrandUrls();
  const lookUseCaseSoftwareUrls = getLookUseCaseSoftwareUrls();
  const brandLookUseCaseSoftwareUrls = getBrandLookUseCaseSoftwareUrls();

  return [
    { name: "static", urls: getStaticUrls() },
    { name: "products", urls: getProductUrls() },
    { name: "blog", urls: [...getBlogUrls(), ...getBlogKeywordUrls()] },
    { name: "brands", urls: [...getBrandUrls(), ...getBrandModelUrls(), ...getBrandUseCaseUrls()] },
    { name: "brand-look", urls: getBrandLookUrls() },
    { name: "brand-model-look", urls: getBrandModelLookUrls() },
    { name: "brand-model-look-usecase-1", urls: brandModelLookUseCaseUrls.slice(0, 50000) },
    { name: "brand-model-look-usecase-2", urls: brandModelLookUseCaseUrls.slice(50000, 100000) },
    { name: "brand-model-look-software", urls: getBrandModelLookSoftwareUrls() },
    { name: "brand-model-usecase", urls: getBrandModelUseCaseUrls() },
    { name: "brand-model-software", urls: getBrandModelSoftwareUrls() },
    { name: "brand-look-usecase-1", urls: brandLookUseCaseUrls.slice(0, 50000) },
    { name: "brand-look-software", urls: getBrandLookSoftwareUrls() },
    { name: "look-usecase", urls: getLookUseCaseUrls() },
    { name: "look-software", urls: getLookSoftwareUrls() },
    { name: "look-usecase-brand-1", urls: lookUseCaseBrandUrls.slice(0, 50000) },
    { name: "look-usecase-software-1", urls: lookUseCaseSoftwareUrls.slice(0, 50000) },
    { name: "full-combo-1", urls: fullComboUrls.slice(0, 50000) },
    { name: "full-combo-2", urls: fullComboUrls.slice(50000, 100000) },
    { name: "full-combo-3", urls: fullComboUrls.slice(100000, 150000) },
    // Massive brand × look × useCase × software combo (sliced into 6 chunks of 50K = 300K)
    { name: "brand-look-usecase-software-1", urls: brandLookUseCaseSoftwareUrls.slice(0, 50000) },
    { name: "brand-look-usecase-software-2", urls: brandLookUseCaseSoftwareUrls.slice(50000, 100000) },
    { name: "brand-look-usecase-software-3", urls: brandLookUseCaseSoftwareUrls.slice(100000, 150000) },
    { name: "brand-look-usecase-software-4", urls: brandLookUseCaseSoftwareUrls.slice(150000, 200000) },
    { name: "brand-look-usecase-software-5", urls: brandLookUseCaseSoftwareUrls.slice(200000, 250000) },
    { name: "brand-look-usecase-software-6", urls: brandLookUseCaseSoftwareUrls.slice(250000, 300000) },
    { name: "best-keyword", urls: getBestKeywordUrls() },
    { name: "free-keyword", urls: getFreeKeywordUrls() },
    { name: "look-for-brand", urls: getLookForBrandUrls() },
    { name: "look-for-brand-model", urls: getLookForBrandModelUrls() },
    { name: "brand-for-usecase", urls: getBrandForUseCaseUrls() },
    { name: "how-to", urls: getHowToUrls() },
    { name: "look-only", urls: getLookOnlyUrls() },
    { name: "modifier-keyword", urls: getModifierKeywordUrls() },
    { name: "year-keyword", urls: getYearUrls() },
    { name: "price-keyword", urls: getPriceUrls() },
    { name: "compare-keyword", urls: getCompareUrls() },
    { name: "review-keyword", urls: getReviewUrls() },
    { name: "alternative-keyword", urls: getAlternativeUrls() },
  ];
}

export function getTotalUrlCount(): number {
  return getAllSitemapChunks().reduce((acc, c) => acc + c.urls.length, 0);
}

// === CHUNKED SITEMAP ACCESS ===
// Returns the n-th 50K chunk of all URLs combined
export function getSitemapChunkByIndex(index: number): SitemapUrl[] {
  const chunks = getAllSitemapChunks();
  const flat: SitemapUrl[] = [];
  for (const c of chunks) {
    flat.push(...c.urls);
  }
  const start = index * 50000;
  const end = start + 50000;
  return flat.slice(start, end);
}

export function getTotalSitemapFiles(): number {
  const total = getTotalUrlCount();
  return Math.ceil(total / 50000);
}
