// Root catch-all for keyword-optimized SEO pages:
// /best-[brand]-luts, /best-[brand]-[model]-luts, /best-[brand]-[model]-[look]-luts
// /free-[brand]-luts, /free-[brand]-[model]-luts, /free-[brand]-[model]-[look]-luts
// /[look]-luts-for-[brand], /[look]-luts-for-[brand]-[model]
// /[brand]-luts-for-[use-case]
// /how-to-color-grade-[brand]-[model]
// /how-to-color-grade-[brand]-in-[software]
// /[look]-luts
import { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { brands, looks, useCases, software, getBrand, getLook, getUseCase, getSoftware } from "@/data/seo-keywords";
import { products } from "@/data/products";
import { KeywordPageContent } from "./keyword-page-content";

interface PageProps {
  params: Promise<{ slug: string[] }>;
}

export const dynamicParams = true;
export const revalidate = 86400;

type ParsedPage =
  | { type: "best"; brand?: ReturnType<typeof getBrand>; model?: any; look?: ReturnType<typeof getLook> }
  | { type: "free"; brand?: ReturnType<typeof getBrand>; model?: any; look?: ReturnType<typeof getLook> }
  | { type: "look-for-brand"; look: ReturnType<typeof getLook>; brand: ReturnType<typeof getBrand>; model?: any }
  | { type: "brand-for-usecase"; brand: ReturnType<typeof getBrand>; useCase: ReturnType<typeof getUseCase> }
  | { type: "how-to"; brand?: ReturnType<typeof getBrand>; model?: any; sw?: ReturnType<typeof getSoftware> }
  | { type: "look-only"; look: ReturnType<typeof getLook> }
  | { type: "look-usecase"; look: ReturnType<typeof getLook>; useCase: ReturnType<typeof getUseCase> }
  | { type: "look-software"; look: ReturnType<typeof getLook>; sw: ReturnType<typeof getSoftware> }
  | { type: "look-usecase-brand"; look: ReturnType<typeof getLook>; useCase: ReturnType<typeof getUseCase>; brand: ReturnType<typeof getBrand> }
  | { type: "look-usecase-software"; look: ReturnType<typeof getLook>; useCase: ReturnType<typeof getUseCase>; sw: ReturnType<typeof getSoftware> }
  | { type: "modifier-brand"; modifier: string; brand: ReturnType<typeof getBrand> }
  | { type: "modifier-look"; modifier: string; look: ReturnType<typeof getLook> }
  | { type: "brand-year"; brand: ReturnType<typeof getBrand>; year: string }
  | { type: "look-year"; look: ReturnType<typeof getLook>; year: string }
  | { type: "compare-brand"; brand1: ReturnType<typeof getBrand>; brand2: ReturnType<typeof getBrand> }
  | { type: "compare-look"; look1: ReturnType<typeof getLook>; look2: ReturnType<typeof getLook> }
  | { type: "review"; brand?: ReturnType<typeof getBrand>; look?: ReturnType<typeof getLook>; kind: "review" | "testimonials" }
  | { type: "alternative"; alt: string; competitor: string };

function parsePage(slug: string[]): ParsedPage | null {
  if (!slug.length) return null;
  const path = slug[0];

  // Skip sitemap/robots internal routes - they have their own handlers
  if (path === "sitemap.xml" || path === "robots.txt" || path === "sitemaps" || path.startsWith("sitemap-")) {
    return null;
  }
  // Skip API routes
  if (path === "api" || path.startsWith("api/")) {
    return null;
  }

  // /best-*
  if (path.startsWith("best-")) {
    return parseBestOrFree(path.replace("best-", ""), "best");
  }
  // /free-*
  if (path.startsWith("free-")) {
    return parseBestOrFree(path.replace("free-", ""), "free");
  }
  // /how-to-color-grade-*
  if (path.startsWith("how-to-color-grade-")) {
    return parseHowTo(path.replace("how-to-color-grade-", ""));
  }
  // /compare-[brand]-vs-[brand]-luts
  if (path.startsWith("compare-") && path.includes("-vs-") && path.endsWith("-luts")) {
    const inner = path.replace("compare-", "").replace("-luts", "");
    const parts = inner.split("-vs-");
    if (parts.length === 2) {
      const b1 = getBrand(parts[0]);
      const b2 = getBrand(parts[1]);
      if (b1 && b2) return { type: "compare-brand", brand1: b1, brand2: b2 };
      const l1 = getLook(parts[0]);
      const l2 = getLook(parts[1]);
      if (l1 && l2) return { type: "compare-look", look1: l1, look2: l2 };
    }
  }
  // /[brand]-luts-review or /[brand]-luts-testimonials
  if (path.endsWith("-luts-review") || path.endsWith("-luts-testimonials")) {
    const isReview = path.endsWith("-luts-review");
    const inner = path.replace("-luts-review", "").replace("-luts-testimonials", "");
    const brand = getBrand(inner);
    if (brand) return { type: "review", brand, kind: isReview ? "review" : "testimonials" };
    const look = getLook(inner);
    if (look) return { type: "review", look, kind: isReview ? "review" : "testimonials" };
  }
  // /[brand]-luts-for-[usecase] - check FIRST because it matches before [look]-luts-for- patterns
  for (const brand of brands) {
    if (path.startsWith(`${brand.slug}-luts-for-`)) {
      const useCaseSlug = path.replace(`${brand.slug}-luts-for-`, "");
      const useCase = getUseCase(useCaseSlug);
      if (useCase) return { type: "brand-for-usecase", brand, useCase };
    }
  }
  // /[look]-luts-for-[useCase]-in-[software] (from getLookUseCaseSoftwareUrls)
  if (path.includes("-luts-for-") && path.includes("-in-")) {
    const match = path.match(/^(.+)-luts-for-(.+)-in-(.+)$/);
    if (match) {
      const look = getLook(match[1]);
      const useCase = getUseCase(match[2]);
      const sw = getSoftware(match[3]);
      if (look && useCase && sw) return { type: "look-usecase-software", look, useCase, sw };
    }
  }
  // /[look]-luts-for-[useCase]-[brand] (from getLookUseCaseBrandUrls)
  if (path.includes("-luts-for-")) {
    const match = path.match(/^(.+)-luts-for-(.+)-(.+)$/);
    if (match) {
      const look = getLook(match[1]);
      const useCase = getUseCase(match[2]);
      // Try the remainder as brand
      if (look && useCase) {
        const brand = getBrand(match[3]);
        if (brand) return { type: "look-usecase-brand", look, useCase, brand };
        // Or as software (with -in- prefix)
      }
    }
    return parseLookForBrand(path);
  }
  // /[look]-luts-for-[useCase] (from getLookUseCaseUrls)
  if (path.includes("-luts-for-")) {
    return parseLookForBrand(path);
  }
  // /[look]-luts-[year] (from getYearUrls)
  const yearMatch = path.match(/^(.+)-luts-(\d{4})$/);
  if (yearMatch) {
    const look = getLook(yearMatch[1]);
    if (look) return { type: "look-year", look, year: yearMatch[2] };
    const brand = getBrand(yearMatch[1]);
    if (brand) return { type: "brand-year", brand, year: yearMatch[2] };
  }
  // /[modifier]-[brand]-luts (from getModifierKeywordUrls)
  const modifiers = ["professional", "pro", "premium", "download", "buy", "cheap", "affordable", "high-quality", "top", "free-trial"];
  for (const modifier of modifiers) {
    if (path.startsWith(`${modifier}-`) && path.endsWith("-luts")) {
      const inner = path.replace(`${modifier}-`, "").replace("-luts", "");
      const brand = getBrand(inner);
      if (brand) return { type: "modifier-brand", modifier, brand };
      const look = getLook(inner);
      if (look) return { type: "modifier-look", modifier, look };
    }
  }
  // /[price]-[brand]-luts (from getPriceUrls)
  const prices = ["cheap", "budget", "affordable", "under-10", "under-20", "under-50", "under-100"];
  for (const price of prices) {
    if (path.startsWith(`${price}-`) && path.endsWith("-luts")) {
      const inner = path.replace(`${price}-`, "").replace("-luts", "");
      const brand = getBrand(inner);
      if (brand) return { type: "modifier-brand", modifier: price, brand };
    }
  }
  // /[alternative]-[competitor]-luts (from getAlternativeUrls)
  const alternatives = ["alternativeto", "alternative-to", "like", "similar-to"];
  for (const alt of alternatives) {
    if (path.startsWith(`${alt}-`) && path.endsWith("-luts")) {
      const competitor = path.replace(`${alt}-`, "").replace("-luts", "");
      return { type: "alternative", alt, competitor };
    }
  }
  // /[look]-luts
  if (path.endsWith("-luts")) {
    const lookSlug = path.replace("-luts", "");
    const look = getLook(lookSlug);
    if (look) return { type: "look-only", look };
  }

  return null;
}

function parseBestOrFree(remaining: string, type: "best" | "free"): ParsedPage | null {
  // Try [brand]-[model]-[look]-luts
  for (const brand of brands) {
    if (remaining.startsWith(`${brand.slug}-`)) {
      const afterBrand = remaining.slice(brand.slug.length + 1);
      // [model]-[look]-luts
      for (const model of brand.models) {
        if (afterBrand.startsWith(`${model.slug}-`)) {
          const afterModel = afterBrand.slice(model.slug.length + 1);
          if (afterModel.endsWith("-luts")) {
            const lookSlug = afterModel.replace("-luts", "");
            const look = getLook(lookSlug);
            if (look) return { type, brand, model, look };
          }
        }
      }
      // [look]-luts
      if (afterBrand.endsWith("-luts")) {
        const lookSlug = afterBrand.replace("-luts", "");
        const look = getLook(lookSlug);
        if (look) return { type, brand, look };
      }
      // [model]-luts
      for (const model of brand.models) {
        if (afterBrand === `${model.slug}-luts`) {
          return { type, brand, model };
        }
      }
      // Just [brand]-luts
      if (afterBrand === "luts") {
        return { type, brand };
      }
    }
  }
  return null;
}

function parseHowTo(remaining: string): ParsedPage | null {
  // [brand]-in-[software]
  for (const sw of software) {
    if (remaining.endsWith(`-in-${sw.slug}`)) {
      const brandSlug = remaining.replace(`-in-${sw.slug}`, "");
      const brand = getBrand(brandSlug);
      if (brand) return { type: "how-to", brand, sw };
    }
  }
  // [brand]-[model]
  for (const brand of brands) {
    if (remaining.startsWith(`${brand.slug}-`)) {
      const modelSlug = remaining.slice(brand.slug.length + 1);
      const model = brand.models.find((m) => m.slug === modelSlug);
      if (model) return { type: "how-to", brand, model };
    }
    if (remaining === brand.slug) {
      return { type: "how-to", brand };
    }
  }
  return null;
}

function parseLookForBrand(path: string): ParsedPage | null {
  // [look]-luts-for-[brand]-[model]
  const parts = path.split("-luts-for-");
  if (parts.length !== 2) return null;
  const lookSlug = parts[0];
  const brandModelSlug = parts[1];
  const look = getLook(lookSlug);
  if (!look) return null;

  // Try [brand]-[model]
  for (const brand of brands) {
    if (brandModelSlug.startsWith(`${brand.slug}-`)) {
      const modelSlug = brandModelSlug.slice(brand.slug.length + 1);
      const model = brand.models.find((m) => m.slug === modelSlug);
      if (model) return { type: "look-for-brand", look, brand, model };
    }
    if (brandModelSlug === brand.slug) {
      return { type: "look-for-brand", look, brand };
    }
  }
  return null;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const parsed = parsePage(slug);
  if (!parsed) return {};

  const title = buildKeywordTitle(parsed);
  const description = buildKeywordDescription(parsed);
  const canonical = `https://thiagovibesp-portal.vercel.app/${slug.join("/")}`;

  return {
    title,
    description,
    alternates: { canonical },
    openGraph: { title, description, url: canonical, type: "website" },
    twitter: { card: "summary_large_image", title, description },
    robots: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  };
}

function buildKeywordTitle(p: ParsedPage): string {
  switch (p.type) {
    case "best": {
      const parts: string[] = ["Best"];
      if (p.look) parts.push(p.look.label);
      parts.push("LUTs");
      if (p.brand) parts.push("for", p.brand.label);
      if (p.model) parts.push(p.model.label);
      return parts.join(" ") + " | Vibesp Creative";
    }
    case "free": {
      const parts: string[] = ["Free"];
      if (p.look) parts.push(p.look.label);
      parts.push("LUTs");
      if (p.brand) parts.push("for", p.brand.label);
      if (p.model) parts.push(p.model.label);
      return parts.join(" ") + " | Vibesp Creative";
    }
    case "look-for-brand": {
      const parts: string[] = [p.look!.label, "LUTs", "for", p.brand!.label];
      if (p.model) parts.push(p.model.label);
      return parts.join(" ") + " | Vibesp Creative";
    }
    case "brand-for-usecase":
      return `${p.brand!.label} LUTs for ${p.useCase!.label} | Vibesp Creative`;
    case "how-to":
      if (p.model) return `How to Color Grade ${p.brand!.label} ${p.model.label} Footage | Vibesp Creative`;
      if (p.sw) return `How to Color Grade ${p.brand!.label} Footage in ${p.sw.label} | Vibesp Creative`;
      return `How to Color Grade ${p.brand!.label} Footage | Vibesp Creative`;
    case "look-only":
      return `${p.look!.label} LUTs — ${p.look!.palette} Color Grading Presets | Vibesp Creative`;
    case "look-usecase":
      return `${p.look!.label} LUTs for ${p.useCase!.label} | Vibesp Creative`;
    case "look-software":
      return `${p.look!.label} LUTs for ${p.sw!.label} | Vibesp Creative`;
    case "look-usecase-brand":
      return `${p.look!.label} LUTs for ${p.useCase!.label} on ${p.brand!.label} | Vibesp Creative`;
    case "look-usecase-software":
      return `${p.look!.label} LUTs for ${p.useCase!.label} in ${p.sw!.label} | Vibesp Creative`;
    case "modifier-brand":
      return `${capitalize(p.modifier)} ${p.brand!.label} LUTs | Vibesp Creative`;
    case "modifier-look":
      return `${capitalize(p.modifier)} ${p.look!.label} LUTs | Vibesp Creative`;
    case "brand-year":
      return `${p.brand!.label} LUTs ${p.year} | Vibesp Creative`;
    case "look-year":
      return `${p.look!.label} LUTs ${p.year} | Vibesp Creative`;
    case "compare-brand":
      return `${p.brand1!.label} vs ${p.brand2!.label} LUTs — Comparison | Vibesp Creative`;
    case "compare-look":
      return `${p.look1!.label} vs ${p.look2!.label} LUTs — Comparison | Vibesp Creative`;
    case "review":
      if (p.brand) return `${p.brand.label} LUTs ${p.kind === "review" ? "Reviews" : "Testimonials"} | Vibesp Creative`;
      return `${p.look!.label} LUTs ${p.kind === "review" ? "Reviews" : "Testimonials"} | Vibesp Creative`;
    case "alternative":
      return `${capitalize(p.alt)} ${p.competitor} LUTs — Alternatives & Similar | Vibesp Creative`;
  }
}

function capitalize(s: string): string {
  return s.charAt(0).toUpperCase() + s.slice(1);
}

function buildKeywordDescription(p: ParsedPage): string {
  switch (p.type) {
    case "best": {
      const parts: string[] = [];
      parts.push("Discover the best");
      if (p.look) parts.push(p.look.label.toLowerCase());
      parts.push("LUTs");
      if (p.brand) parts.push(`for ${p.brand.label}`);
      if (p.model) parts.push(p.model.label);
      parts.push("— professionally engineered for cinematic color grading.");
      parts.push("Instant download. Commercial license.");
      return parts.join(" ");
    }
    case "free": {
      const parts: string[] = [];
      parts.push("Looking for free");
      if (p.look) parts.push(p.look.label.toLowerCase());
      parts.push("LUTs");
      if (p.brand) parts.push(`for ${p.brand.label}`);
      if (p.model) parts.push(p.model.label);
      parts.push("? Compare free and premium options and learn which LUTs deliver professional results.");
      return parts.join(" ");
    }
    case "look-for-brand":
      return `${p.look!.label} LUTs engineered for ${p.brand!.label}${
        p.model ? ` ${p.model.label}` : ""
      } footage. ${p.look!.description} Instant download. Commercial license.`;
    case "brand-for-usecase":
      return `${p.brand!.label} LUTs optimized for ${p.useCase!.label.toLowerCase()} work. ${p.useCase!.description}. Trusted by 2,500+ filmmakers worldwide.`;
    case "how-to":
      if (p.model) return `Complete guide to color grading ${p.brand!.label} ${p.model.label} footage. Learn ${p.model.logProfile} workflow, exposure techniques, and LUT application for cinematic results.`;
      if (p.sw) return `Learn how to color grade ${p.brand!.label} footage in ${p.sw.label}. Step-by-step tutorial covering LUT installation, node-based grading, and professional workflow.`;
      return `Complete color grading guide for ${p.brand!.label} footage. Learn professional workflow, LUT selection, and cinematic look development.`;
    case "look-only":
      return `${p.look!.label} LUTs — ${p.look!.description} ${p.look!.palette} color palette. Compatible with DaVinci Resolve, Premiere Pro, Final Cut Pro, and more.`;
    case "look-usecase":
      return `${p.look!.label} LUTs optimized for ${p.useCase!.label.toLowerCase()} work. ${p.look!.description} ${p.useCase!.description}.`;
    case "look-software":
      return `${p.look!.label} LUTs for ${p.sw!.label}. ${p.look!.description} Compatible .cube files for ${p.sw!.label} color grading workflow.`;
    case "look-usecase-brand":
      return `${p.look!.label} LUTs for ${p.useCase!.label.toLowerCase()} work on ${p.brand!.label} footage. ${p.brand!.description}`;
    case "look-usecase-software":
      return `${p.look!.label} LUTs for ${p.useCase!.label.toLowerCase()} work in ${p.sw!.label}. ${p.look!.description}`;
    case "modifier-brand":
      return `${capitalize(p.modifier)} ${p.brand!.label} LUTs for cinematic color grading. ${p.brand!.description} Instant download. Commercial license.`;
    case "modifier-look":
      return `${capitalize(p.modifier)} ${p.look!.label} LUTs for professional color grading. ${p.look!.description} Compatible with all major NLEs.`;
    case "brand-year":
      return `${p.brand!.label} LUTs ${p.year} — the latest professional color grading presets for ${p.brand!.fullLabel}. Updated for ${p.year} filmmaking workflows.`;
    case "look-year":
      return `${p.look!.label} LUTs ${p.year} — ${p.look!.description} Updated for ${p.year} color grading workflows.`;
    case "compare-brand":
      return `Compare ${p.brand1!.label} vs ${p.brand2!.label} LUTs — which camera's LUTs are right for your workflow? Detailed comparison of color science, log profiles, and LUT compatibility.`;
    case "compare-look":
      return `Compare ${p.look1!.label} vs ${p.look2!.label} LUTs — which look fits your project? Detailed comparison of color palettes, use cases, and aesthetic differences.`;
    case "review":
      if (p.brand) return `${p.brand.label} LUTs ${p.kind === "review" ? "reviews" : "testimonials"} from real filmmakers. 4.5/5 average rating. Read what working colorists say about our ${p.brand.label} LUT packs.`;
      return `${p.look!.label} LUTs ${p.kind === "review" ? "reviews" : "testimonials"} from real filmmakers. Read what working colorists say about our ${p.look!.label} LUT packs.`;
    case "alternative":
      return `Looking for ${p.alt.replace(/-/g, " ")} ${p.competitor} LUTs? Discover professional alternatives with cinema-grade quality, commercial license, and lifetime updates.`;
  }
}

export default async function KeywordPage({ params }: PageProps) {
  const { slug } = await params;
  const parsed = parsePage(slug);
  if (!parsed) notFound();

  return <KeywordPageContent parsed={parsed} slug={slug} />;
}
