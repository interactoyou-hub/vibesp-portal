// Dynamic SEO page for /luts/[brand]/[model]/[look]/[useCase]?/for-[software]?
// Generates unique, content-rich pages for 500K+ URL combinations
import { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  brands,
  looks,
  useCases,
  software,
  getBrand,
  getModel,
  getLook,
  getUseCase,
  getSoftware,
} from "@/data/seo-keywords";
import { products } from "@/data/products";
import { LutPageContent } from "./lut-page-content";

interface PageProps {
  params: Promise<{ slug: string[] }>;
}

// Allow dynamic params (don't 404 on unknown slugs)
export const dynamicParams = true;
export const revalidate = 86400; // revalidate daily

// Generate metadata for each combination
export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const parsed = parseSlug(slug);
  if (!parsed) return {};

  const { brand, model, look, useCase, sw } = parsed;
  const title = buildTitle(parsed);
  const description = buildDescription(parsed);
  const keywords = buildKeywords(parsed);

  const canonical = `https://thiagovibesp-portal.vercel.app/luts/${slug.join("/")}`;

  return {
    title,
    description,
    keywords,
    alternates: { canonical },
    openGraph: {
      title,
      description,
      url: canonical,
      type: "website",
      images: brand ? getRelatedProductImage(brand.slug) : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
    robots: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  };
}

// Parse URL slug into structured data
interface ParsedSlug {
  brand: NonNullable<ReturnType<typeof getBrand>>;
  model?: ReturnType<typeof getModel> extends (infer T) | undefined ? T : never;
  look?: ReturnType<typeof getLook>;
  useCase?: ReturnType<typeof getUseCase>;
  sw?: ReturnType<typeof getSoftware>;
}

function parseSlug(slug: string[]): ParsedSlug | null {
  if (!slug.length) return null;
  const brand = getBrand(slug[0]);
  if (!brand) return null;

  // /luts/[brand]
  if (slug.length === 1) return { brand };

  // /luts/[brand]/[modelOrLookOrForUseCase]
  if (slug.length === 2) {
    // /luts/[brand]/for-[useCase] (from getBrandUseCaseUrls)
    if (slug[1].startsWith("for-")) {
      const useCase = getUseCase(slug[1].replace("for-", ""));
      if (useCase) return { brand, useCase };
    }
    const model = brand.models.find((m) => m.slug === slug[1]);
    if (model) return { brand, model };
    const look = getLook(slug[1]);
    if (look) return { brand, look };
    return null;
  }

  // /luts/[brand]/[modelOrLook]/[lookOrForSomething]
  if (slug.length === 3) {
    // /luts/[brand]/[look]/for-[useCase] (from getBrandLookUseCaseUrls)
    // /luts/[brand]/[look]/for-[software] (from getBrandLookSoftwareUrls)
    // /luts/[brand]/[model]/for-[useCase] (from getBrandModelUseCaseUrls)
    // /luts/[brand]/[model]/for-[software] (from getBrandModelSoftwareUrls)
    if (slug[2].startsWith("for-")) {
      const ref = slug[2].replace("for-", "");
      const useCase = getUseCase(ref);
      const sw = getSoftware(ref);
      const model = brand.models.find((m) => m.slug === slug[1]);
      const look = getLook(slug[1]);
      if (model && useCase) return { brand, model, useCase };
      if (model && sw) return { brand, model, sw };
      if (look && useCase) return { brand, look, useCase };
      if (look && sw) return { brand, look, sw };
    }
    // /luts/[brand]/[model]/[look]
    const model = brand.models.find((m) => m.slug === slug[1]);
    const look = getLook(slug[2]);
    if (model && look) return { brand, model, look };
    return null;
  }

  // /luts/[brand]/[modelOrLook]/[lookOrForX]/[useCaseOrForSoftware]
  if (slug.length === 4) {
    // /luts/[brand]/[model]/[look]/[useCaseOrFor-Software]
    const model = brand.models.find((m) => m.slug === slug[1]);
    const look = getLook(slug[2]);
    if (model && look) {
      if (slug[3].startsWith("for-")) {
        const sw = getSoftware(slug[3].replace("for-", ""));
        if (sw) return { brand, model, look, sw };
      }
      const useCase = getUseCase(slug[3]);
      if (useCase) return { brand, model, look, useCase };
    }
    // /luts/[brand]/[look]/for-[useCase]/in-[software] (from getBrandLookUseCaseSoftwareUrls)
    const lookOnly = getLook(slug[1]);
    if (lookOnly && slug[2].startsWith("for-") && slug[3].startsWith("in-")) {
      const useCase = getUseCase(slug[2].replace("for-", ""));
      const sw = getSoftware(slug[3].replace("in-", ""));
      if (useCase && sw) return { brand, look: lookOnly, useCase, sw };
    }
    return null;
  }

  // /luts/[brand]/[model]/[look]/[useCase]/for-[software]
  if (slug.length === 5) {
    const model = brand.models.find((m) => m.slug === slug[1]);
    const look = getLook(slug[2]);
    const useCase = getUseCase(slug[3]);
    if (!model || !look || !useCase) return null;
    if (slug[4].startsWith("for-")) {
      const sw = getSoftware(slug[4].replace("for-", ""));
      if (sw) return { brand, model, look, useCase, sw };
    }
    return null;
  }

  return null;
}

function buildTitle(p: ParsedSlug): string {
  const parts: string[] = [];
  if (p.look) parts.push(`${p.look.label} LUTs`);
  if (p.brand) parts.push(`for ${p.brand.label}`);
  if (p.model) parts.push(p.model.label);
  let title = parts.join(" ");
  if (p.useCase) title += ` · ${p.useCase.label}`;
  if (p.sw) title += ` · ${p.sw.label}`;
  title += " | Vibesp Creative";
  return title;
}

function buildDescription(p: ParsedSlug): string {
  const lookDesc = p.look?.description || "Professional cinema LUTs";
  const modelDesc = p.model
    ? `engineered specifically for the ${p.model.fullLabel} (${p.model.logProfile})`
    : `for ${p.brand.fullLabel}`;
  const useCaseDesc = p.useCase ? `, optimized for ${p.useCase.description.toLowerCase()}` : "";
  const swDesc = p.sw ? `. Compatible with ${p.sw.label} as .cube LUT files` : "";
  return `${lookDesc} ${modelDesc}${useCaseDesc}${swDesc}. Instant download. Commercial license. Trusted by 2,500+ filmmakers.`;
}

function buildKeywords(p: ParsedSlug): string[] {
  const k: string[] = [];
  if (p.brand) k.push(p.brand.label.toLowerCase() + " luts");
  if (p.model) k.push(p.model.label.toLowerCase() + " luts");
  if (p.look) k.push(p.look.label.toLowerCase() + " luts");
  if (p.useCase) k.push(p.useCase.label.toLowerCase() + " luts");
  if (p.sw) k.push(p.sw.label.toLowerCase() + " luts");
  if (p.brand && p.look) k.push(`${p.brand.label.toLowerCase()} ${p.look.label.toLowerCase()} luts`);
  if (p.brand && p.model) k.push(`${p.brand.label.toLowerCase()} ${p.model.label.toLowerCase()} color grading`);
  k.push("cinematic luts", "color grading presets", "professional luts");
  return k;
}

function getRelatedProductImage(brandSlug: string): string {
  const brandMap: Record<string, string> = {
    bmpcc: "bmpcc",
    sony: "sony-slog",
    arri: "arri",
    red: "red",
    canon: "canon-log",
    panasonic: "panasonic-vlog",
    "dji-drones": "dji-drones",
    gopro: "gopro",
    zcam: "zcam",
  };
  const cat = brandMap[brandSlug] || brandSlug;
  const matching = products.find((p) => p.category === cat && p.image);
  return matching?.image || products[0]?.image || "";
}

export default async function LutPage({ params }: PageProps) {
  const { slug } = await params;
  const parsed = parseSlug(slug);
  if (!parsed) notFound();

  return <LutPageContent parsed={parsed} slug={slug} />;
}
