"use client";

import Link from "next/link";
import { ChevronRight, ArrowRight, Download, Shield, Clock, Film } from "lucide-react";
import type { ParsedPage } from "./page";
import { products } from "@/data/products";
import { brands, looks, useCases, software } from "@/data/seo-keywords";

interface Props {
  parsed: ParsedPage;
  slug: string[];
}

export function KeywordPageContent({ parsed, slug }: Props) {
  const h1 = buildH1(parsed);
  const intro = buildIntro(parsed);
  const bodySections = buildBodySections(parsed);
  const brandContext = getBrandContext(parsed);
  const relatedProducts = brandContext
    ? products.filter((p) => p.category === brandToCategory(brandContext.slug)).slice(0, 8)
    : products.slice(0, 8);
  const relatedSearches = generateRelated(parsed);

  // Breadcrumbs
  const breadcrumbs: { label: string; href: string }[] = [
    { label: "Home", href: "/" },
  ];
  if (parsed.type === "best" || parsed.type === "free") {
    breadcrumbs.push({ label: parsed.type === "best" ? "Best LUTs" : "Free LUTs", href: `/luts/bmpcc` });
    if (parsed.brand) breadcrumbs.push({ label: parsed.brand.label, href: `/luts/${parsed.brand.slug}` });
    if (parsed.model) breadcrumbs.push({ label: parsed.model.label, href: `/luts/${parsed.brand!.slug}/${parsed.model.slug}` });
    if (parsed.look) breadcrumbs.push({ label: parsed.look.label, href: slug.join("/") });
  } else if (parsed.type === "look-for-brand") {
    breadcrumbs.push({ label: parsed.look!.label, href: `/${parsed.look!.slug}-luts` });
    breadcrumbs.push({ label: parsed.brand!.label, href: `/luts/${parsed.brand!.slug}` });
    if (parsed.model) breadcrumbs.push({ label: parsed.model.label, href: slug.join("/") });
  } else if (parsed.type === "brand-for-usecase") {
    breadcrumbs.push({ label: parsed.brand!.label, href: `/luts/${parsed.brand!.slug}` });
    breadcrumbs.push({ label: parsed.useCase!.label, href: slug.join("/") });
  } else if (parsed.type === "how-to") {
    breadcrumbs.push({ label: "Tutorials", href: `/luts/bmpcc` });
    if (parsed.brand) breadcrumbs.push({ label: parsed.brand.label, href: `/luts/${parsed.brand.slug}` });
    if (parsed.sw) breadcrumbs.push({ label: parsed.sw.label, href: slug.join("/") });
    if (parsed.model) breadcrumbs.push({ label: parsed.model.label, href: slug.join("/") });
  } else if (parsed.type === "look-only") {
    breadcrumbs.push({ label: parsed.look!.label + " LUTs", href: slug.join("/") });
  }

  return (
    <div className="min-h-screen flex flex-col bg-background">
      {/* Breadcrumbs */}
      <nav aria-label="Breadcrumb" className="border-b border-border/40 bg-secondary/20">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-4">
          <ol className="flex items-center gap-1.5 text-xs text-muted-foreground overflow-x-auto whitespace-nowrap">
            {breadcrumbs.map((crumb, i) => (
              <li key={i} className="flex items-center gap-1.5 flex-shrink-0">
                {i > 0 && <ChevronRight className="w-3 h-3 flex-shrink-0" />}
                {i === breadcrumbs.length - 1 ? (
                  <span className="text-foreground font-medium">{crumb.label}</span>
                ) : (
                  <Link href={crumb.href} className="hover:text-foreground transition-colors">
                    {crumb.label}
                  </Link>
                )}
              </li>
            ))}
          </ol>
        </div>
      </nav>

      {/* Hero */}
      <header className="border-b border-border/40 relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-20"
          style={{
            background: `linear-gradient(135deg, oklch(0.75 0.18 60 / 0.3) 0%, oklch(0.18 0.04 200 / 0.4) 100%)`,
          }}
        />
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 md:py-24 relative z-10">
          <div className="max-w-4xl">
            <div className="flex flex-wrap gap-2 mb-6">
              <span className="px-3 py-1 rounded-full bg-primary/15 text-primary text-xs font-medium uppercase tracking-wider border border-primary/30">
                {parsed.type === "best" ? "Best Of" : parsed.type === "free" ? "Free Guide" : parsed.type === "how-to" ? "Tutorial" : "LUT Collection"}
              </span>
              {brandContext && (
                <span className="px-3 py-1 rounded-full bg-secondary/60 text-foreground text-xs font-medium uppercase tracking-wider border border-border/60">
                  {brandContext.label}
                </span>
              )}
            </div>
            <h1 className="font-display text-4xl md:text-6xl lg:text-7xl tracking-wider text-foreground mb-6 leading-tight">
              {h1}
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed mb-8">
              {intro}
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                href="https://etsy.com/shop/thiagovibespcreative"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-primary text-primary-foreground text-sm font-medium hover:bg-primary/90 transition-colors group"
              >
                Shop on Etsy
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                href="#products"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-border/60 text-foreground text-sm font-medium hover:bg-secondary/40 transition-colors"
              >
                Browse Products
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Body */}
      <main className="flex-1">
        <article className="py-16">
          <div className="container mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            {bodySections.map((section, i) => (
              <section key={i} className="mb-10">
                <h2 className="font-display text-3xl tracking-wider text-foreground mb-4">
                  {section.heading}
                </h2>
                {section.paragraphs.map((p, j) => (
                  <p key={j} className="text-muted-foreground text-base leading-relaxed mb-4">
                    {p}
                  </p>
                ))}
                {section.list && (
                  <ul className="space-y-2 mt-4">
                    {section.list.map((item, k) => (
                      <li key={k} className="text-muted-foreground text-base leading-relaxed flex gap-2">
                        <span className="text-primary flex-shrink-0">•</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ))}

            {/* Feature grid */}
            <section className="mb-10 grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { icon: Download, label: "Instant Download" },
                { icon: Shield, label: "Commercial License" },
                { icon: Clock, label: "Lifetime Updates" },
                { icon: Film, label: "Pro Cinema Quality" },
              ].map((f) => (
                <div key={f.label} className="p-4 rounded-xl border border-border/60 bg-card text-center">
                  <f.icon className="w-6 h-6 text-primary mx-auto mb-2" />
                  <div className="text-xs text-muted-foreground uppercase tracking-wider">{f.label}</div>
                </div>
              ))}
            </section>
          </div>
        </article>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <section id="products" className="py-16 bg-secondary/20 border-y border-border/40">
            <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
              <h2 className="font-display text-3xl md:text-4xl tracking-wider text-foreground mb-2">
                {brandContext ? `${brandContext.label} LUT Packs` : "Featured LUT Packs"}
              </h2>
              <p className="text-muted-foreground mb-10">
                Professional LUT packs from the Vibesp Creative Etsy store
              </p>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {relatedProducts.map((p) => (
                  <Link
                    key={p.id}
                    href={p.etsyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="cinema-card group relative overflow-hidden rounded-xl border border-border/60 bg-card hover:border-primary/40 transition-all"
                  >
                    <div className="aspect-square overflow-hidden bg-secondary/40">
                      {p.image ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          src={p.image}
                          alt={p.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                          loading="lazy"
                        />
                      ) : null}
                    </div>
                    <div className="p-3">
                      <h3 className="text-xs font-medium text-foreground leading-tight line-clamp-3 group-hover:text-primary transition-colors">
                        {p.title}
                      </h3>
                      <div className="mt-2 text-[10px] uppercase tracking-wider text-primary">
                        View on Etsy →
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Related Searches */}
        <section className="py-16 bg-secondary/20 border-y border-border/40">
          <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="font-display text-2xl md:text-3xl tracking-wider text-foreground mb-6">
              Related Searches
            </h2>
            <div className="flex flex-wrap gap-2">
              {relatedSearches.map((r) => (
                <Link
                  key={r.href}
                  href={r.href}
                  className="px-3 py-1.5 rounded-full bg-card border border-border/60 text-xs text-muted-foreground hover:text-foreground hover:border-primary/40 transition-colors"
                >
                  {r.label}
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Breadcrumbs JSON-LD */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "BreadcrumbList",
              itemListElement: breadcrumbs.map((b, i) => ({
                "@type": "ListItem",
                position: i + 1,
                name: b.label,
                item: `https://thiagovibesp-portal.vercel.app${b.href}`,
              })),
            }),
          }}
        />
      </main>
    </div>
  );
}

function buildH1(p: ParsedPage): string {
  switch (p.type) {
    case "best": {
      const parts: string[] = ["Best"];
      if (p.look) parts.push(p.look.label);
      parts.push("LUTs");
      if (p.brand) parts.push("for", p.brand.label);
      if (p.model) parts.push(p.model.label);
      return parts.join(" ");
    }
    case "free": {
      const parts: string[] = ["Free"];
      if (p.look) parts.push(p.look.label);
      parts.push("LUTs");
      if (p.brand) parts.push("for", p.brand.label);
      if (p.model) parts.push(p.model.label);
      return parts.join(" ");
    }
    case "look-for-brand": {
      const parts: string[] = [p.look!.label, "LUTs", "for", p.brand!.label];
      if (p.model) parts.push(p.model.label);
      return parts.join(" ");
    }
    case "brand-for-usecase":
      return `${p.brand!.label} LUTs for ${p.useCase!.label}`;
    case "how-to":
      if (p.model) return `How to Color Grade ${p.brand!.label} ${p.model.label}`;
      if (p.sw) return `How to Color Grade ${p.brand!.label} in ${p.sw!.label}`;
      return `How to Color Grade ${p.brand!.label} Footage`;
    case "look-only":
      return `${p.look!.label} LUTs`;
    case "look-usecase":
      return `${p.look!.label} LUTs for ${p.useCase!.label}`;
    case "look-software":
      return `${p.look!.label} LUTs for ${p.sw!.label}`;
    case "look-usecase-brand":
      return `${p.look!.label} LUTs for ${p.useCase!.label} on ${p.brand!.label}`;
    case "look-usecase-software":
      return `${p.look!.label} LUTs for ${p.useCase!.label} in ${p.sw!.label}`;
    case "modifier-brand":
      return `${capitalize(p.modifier)} ${p.brand!.label} LUTs`;
    case "modifier-look":
      return `${capitalize(p.modifier)} ${p.look!.label} LUTs`;
    case "brand-year":
      return `${p.brand!.label} LUTs ${p.year}`;
    case "look-year":
      return `${p.look!.label} LUTs ${p.year}`;
    case "compare-brand":
      return `${p.brand1!.label} vs ${p.brand2!.label} LUTs`;
    case "compare-look":
      return `${p.look1!.label} vs ${p.look2!.label} LUTs`;
    case "review":
      if (p.brand) return `${p.brand.label} LUTs ${p.kind === "review" ? "Reviews" : "Testimonials"}`;
      return `${p.look!.label} LUTs ${p.kind === "review" ? "Reviews" : "Testimonials"}`;
    case "alternative":
      return `${capitalize(p.alt)} ${p.competitor} LUTs`;
  }
}

function capitalize(s: string): string {
  return s.charAt(0).toUpperCase() + s.slice(1);
}

function buildIntro(p: ParsedPage): string {
  switch (p.type) {
    case "best":
      return `Looking for the best ${
        p.look ? p.look.label.toLowerCase() + " " : ""
      }LUTs${p.brand ? ` for ${p.brand.label}` : ""}${
        p.model ? ` ${p.model.label}` : ""
      }? Our curated collection delivers professional cinema-grade color grading with the camera-specific color science serious filmmakers demand. Instant download. Commercial license.`;
    case "free":
      return `Exploring free ${
        p.look ? p.look.label.toLowerCase() + " " : ""
      }LUTs${p.brand ? ` for ${p.brand.label}` : ""}${
        p.model ? ` ${p.model.label}` : ""
      }? Learn what makes a quality free LUT, when to upgrade to premium, and which free options actually deliver professional results for ${p.brand?.label || "cinema"} color grading.`;
    case "look-for-brand":
      return `${p.look!.label} LUTs engineered for ${p.brand!.label}${
        p.model ? ` ${p.model.label}` : ""
      } footage. ${p.look!.description} Compatible with all major NLEs. Trusted by 2,500+ filmmakers worldwide.`;
    case "brand-for-usecase":
      return `${p.brand!.label} LUTs optimized for ${p.useCase!.label.toLowerCase()} work. ${p.useCase!.description}. Get the professional polish your ${p.useCase!.label.toLowerCase()} projects deserve.`;
    case "how-to":
      if (p.model)
        return `Complete guide to color grading ${p.brand!.label} ${p.model.label} footage. Learn the ${p.model.logProfile} workflow, exposure techniques, LUT selection, and professional look development for cinematic results.`;
      if (p.sw)
        return `Learn how to color grade ${p.brand!.label} footage in ${p.sw.label}. Step-by-step tutorial covering LUT installation, node-based grading, look development, and professional workflow.`;
      return `Complete color grading guide for ${p.brand!.label} footage. Professional workflow, LUT selection, and cinematic look development.`;
    case "look-only":
      return `${p.look!.label} LUTs — ${p.look!.description} ${p.look!.palette} color palette. Professional .cube LUT files compatible with DaVinci Resolve, Premiere Pro, Final Cut Pro, and more.`;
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
      return `Compare ${p.brand1!.label} vs ${p.brand2!.label} LUTs side by side. Detailed comparison of color science, log profiles, dynamic range, and LUT compatibility to help you choose the right camera and LUT pack.`;
    case "compare-look":
      return `Compare ${p.look1!.label} vs ${p.look2!.label} LUTs side by side. Detailed comparison of color palettes, use cases, and aesthetic differences to help you choose the right look.`;
    case "review":
      if (p.brand) return `${p.brand.label} LUTs ${p.kind === "review" ? "reviews" : "testimonials"} from real filmmakers. 4.5/5 average rating from 118 verified Etsy reviews. Read what working colorists say.`;
      return `${p.look!.label} LUTs ${p.kind === "review" ? "reviews" : "testimonials"} from real filmmakers. Read what working colorists say about our ${p.look!.label} LUT packs.`;
    case "alternative":
      return `Looking for ${p.alt.replace(/-/g, " ")} ${p.competitor} LUTs? Discover professional alternatives with cinema-grade quality, commercial license, and lifetime updates from Vibesp Creative.`;
  }
}

interface BodySection {
  heading: string;
  paragraphs: string[];
  list?: string[];
}

function buildBodySections(p: ParsedPage): BodySection[] {
  const sections: BodySection[] = [];
  const brand = p.brand || brands[0];
  const model = p.model;
  const look = p.look || looks[0];
  const useCase = p.useCase;
  const sw = p.sw;

  // Section 1: Why this LUT collection
  sections.push({
    heading: `Why ${look.label} LUTs Matter for ${brand.label}${model ? ` ${model.label}` : ""}`,
    paragraphs: [
      `${look.description} For ${brand.fullLabel} shooters, the right ${look.label.toLowerCase()} LUT can mean the difference between amateur-looking footage and a polished, cinema-grade deliverable. Generic LUTs often miss the mark — they're built for "any camera" and end up pleasing none.`,
      `Our ${look.label.toLowerCase()} LUT collection is engineered specifically for ${brand.label} color science${model ? ` and the ${model.logProfile} gamma curve` : ""}. Skin tones stay natural, highlights roll off smoothly, and the extended dynamic range your ${brand.label} sensor captures is preserved throughout the grade. The result: cinematic looks that respect your footage, not crush it.`,
    ],
  });

  // Section 2: Specific to type
  if (p.type === "best") {
    sections.push({
      heading: `What Makes a ${look.label} LUT "Best in Class"?`,
      paragraphs: [
        `The best ${look.label.toLowerCase()} LUTs share several characteristics that separate professional-grade looks from amateur attempts. Here's what to look for when choosing a LUT pack for your ${brand.label} footage:`,
      ],
      list: [
        `Camera-specific color science — the LUT must account for ${brand.label}'s native color pipeline${model ? ` and ${model.logProfile}` : ""}`,
        `Proper Rec.709 conversion — your log footage should land in standard Rec.709 space with accurate color`,
        `Natural skin tones — even stylized looks should preserve recognizably human skin`,
        `Highlight roll-off — smooth, film-like highlights instead of harsh clipping`,
        `Shadow detail — deep blacks without crushed information`,
        `Color separation — distinct hues that don't muddy together`,
        `Compatible file format — standard .cube files that work in any NLE`,
      ],
    });
  } else if (p.type === "free") {
    sections.push({
      heading: `Free vs Premium ${look.label} LUTs: What's the Difference?`,
      paragraphs: [
        `Free LUTs are a great way to experiment with color grading and learn the workflow, but they come with significant limitations compared to professional-grade premium packs. Here's an honest breakdown:`,
        `Free LUTs are typically generic, one-size-fits-all grades designed to work on "any camera." This means they don't account for ${brand.label}'s specific color science${model ? ` or the ${model.logProfile} gamma curve` : ""}. The result is often oversaturated skin tones, crushed shadows, or color shifts that look "off" without being able to identify why.`,
        `Premium LUTs, on the other hand, are engineered for specific cameras. Our ${look.label} collection for ${brand.label} has been tested across hundreds of real clips, with attention to highlight roll-off, shadow detail, and skin tone fidelity. Plus you get a commercial license, lifetime updates, and direct filmmaker support — none of which come with free downloads.`,
      ],
    });
  } else if (p.type === "look-for-brand") {
    sections.push({
      heading: `${look.label} Color Science for ${brand.label}`,
      paragraphs: [
        `The ${look.label} look is characterized by ${look.description.toLowerCase()} ${look.palette} is the dominant palette, which pairs particularly well with ${brand.fullLabel} footage because of its native color science.`,
        brand.description,
        `When you apply our ${look.label.toLowerCase()} LUTs to ${brand.label}${model ? ` ${model.label}` : ""} footage shot in ${model?.logProfile || "log"}, you get instant cinematic transformation that respects the camera's native color pipeline. No harsh color shifts, no crushed shadows — just polished, professional results.`,
      ],
    });
  } else if (p.type === "brand-for-usecase") {
    sections.push({
      heading: `${brand.label} LUTs for ${useCase!.label} Production`,
      paragraphs: [
        `${useCase!.description}. The lighting scenarios, color palettes, and skin tones common in ${useCase!.label.toLowerCase()} work demand specific LUT characteristics — and generic packs often miss the mark.`,
        `Our ${brand.label} LUTs for ${useCase!.label.toLowerCase()} have been curated from the larger ${brand.label} collection based on what works in real ${useCase!.label.toLowerCase()} productions. Whether you're shooting a one-off project or building a consistent signature look across an entire ${useCase!.label.toLowerCase()} portfolio, these LUTs deliver the professional polish clients expect.`,
        brand.description,
      ],
    });
  } else if (p.type === "how-to") {
    sections.push({
      heading: `Understanding ${brand.label} Color Science`,
      paragraphs: [
        brand.description,
        `Before diving into color grading, it's important to understand your camera's native color pipeline. ${brand.fullLabel} cameras shoot in ${
          model ? model.logProfile : "log"
        } — a flat, desaturated gamma curve that captures maximum dynamic range but looks lifeless straight out of the camera. Your job as a colorist is to transform this flat log footage into a polished, cinematic image.`,
      ],
    });

    if (sw) {
      sections.push({
        heading: `Setting Up ${sw.label} for ${brand.label} Color Grading`,
        paragraphs: [
          `${sw.label} is one of the most popular NLEs for color grading, and it works exceptionally well with ${brand.label} footage. Here's how to set up your workflow:`,
        ],
        list: [
          `Import your ${brand.label} footage — ${sw.label} handles ${model?.logProfile || "log"} footage natively`,
          `Apply a technical LUT first — convert your log footage to Rec.709 before creative grading`,
          `Use the LUT browser to install .cube files — copy them to your LUTs folder`,
          `Apply LUTs in nodes (DaVinci Resolve) or layers (Premiere Pro) for non-destructive editing`,
          `Add manual adjustments on top of the LUT — exposure, white balance, and secondary corrections`,
          `Export in your delivery color space — Rec.709 for web, DCI-P3 for cinema, Rec.2020 for HDR`,
        ],
      });
    }

    sections.push({
      heading: `Step-by-Step ${brand.label} Color Grading Workflow`,
      paragraphs: [
        `Professional colorists follow a structured workflow when grading ${brand.label} footage. Here's the process we recommend:`,
      ],
      list: [
        `Normalize exposure — set middle gray (41 IRE for ${model?.logProfile || "log"}) and check zebras`,
        `Balance white balance — neutralize any color cast before creative grading`,
        `Apply technical LUT — convert log to Rec.709 as your starting point`,
        `Apply creative LUT — choose your ${look.label.toLowerCase()} look from the collection`,
        `Adjust LUT intensity — most LUTs benefit from 70-90% opacity, not 100%`,
        `Add secondary corrections — skin tones, sky, and any problem areas`,
        `Final polish — grain, vignette, and any finishing touches`,
      ],
    });
  } else if (p.type === "look-only") {
    sections.push({
      heading: `About ${look.label} LUTs`,
      paragraphs: [
        look.description,
        `The ${look.label} look uses a ${look.palette.toLowerCase()} color palette, which works across a wide range of cameras and shooting scenarios. Whether you're grading narrative film, commercial work, music videos, or documentary footage, ${look.label.toLowerCase()} LUTs deliver a consistent, professional look that clients love.`,
      ],
    });

    sections.push({
      heading: `Cameras Compatible with ${look.label} LUTs`,
      paragraphs: [
        `Our ${look.label} LUT collection includes variants for every major cinema camera brand:`,
      ],
      list: brands.map((b) => `${b.label} — ${b.fullLabel}`),
    });
  }

  // Common: What's included
  sections.push({
    heading: `What's Included in the ${look.label} LUT Collection`,
    paragraphs: [
      `Every ${look.label} LUT pack from Vibesp Creative includes:`,
    ],
    list: [
      `Multiple ${look.label.toLowerCase()} variations — from subtle film-style grades to bold, stylized looks`,
      `Camera-specific color science${model ? ` for ${model.logProfile}` : ""} that respects your ${brand.label}'s native color pipeline`,
      `Standard .cube LUT files compatible with DaVinci Resolve, Premiere Pro, Final Cut Pro, LumaFusion, and more${sw ? ` (including ${sw.label})` : ""}`,
      `Commercial license — use on client work, paid projects, and streaming content`,
      `Lifetime updates — new ${look.label.toLowerCase()} looks added regularly at no extra cost`,
      `Instant download — start grading within minutes of purchase`,
      `Direct filmmaker support — technical questions answered by Thiago Vibesp personally`,
    ],
  });

  return sections;
}

function getBrandContext(p: ParsedPage) {
  if (p.type === "best" || p.type === "free" || p.type === "brand-for-usecase" || p.type === "how-to") {
    return p.brand;
  }
  if (p.type === "look-for-brand") return p.brand;
  if (p.type === "look-usecase-brand") return p.brand;
  if (p.type === "modifier-brand") return p.brand;
  if (p.type === "brand-year") return p.brand;
  if (p.type === "compare-brand") return p.brand1;
  if (p.type === "review" && p.brand) return p.brand;
  return undefined;
}

function brandToCategory(slug: string): string {
  const map: Record<string, string> = {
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
  return map[slug] || slug;
}

function generateRelated(p: ParsedPage): { label: string; href: string }[] {
  const result: { label: string; href: string }[] = [];
  const look = p.look || looks[0];
  const brand = p.brand || brands[0];

  // Other looks for the same brand
  for (const otherLook of looks.slice(0, 12)) {
    if (otherLook.slug === p.look?.slug) continue;
    result.push({
      label: `${otherLook.label} LUTs for ${brand.label}`,
      href: `/luts/${brand.slug}/${brand.models[0]?.slug || ""}/${otherLook.slug}`.replace("//", "/"),
    });
  }

  // Other brands
  for (const otherBrand of brands.slice(0, 6)) {
    if (otherBrand.slug === p.brand?.slug) continue;
    result.push({
      label: `${look.label} LUTs for ${otherBrand.label}`,
      href: `/luts/${otherBrand.slug}/${otherBrand.models[0]?.slug || ""}/${look.slug}`.replace("//", "/"),
    });
  }

  // Best/free variations
  if (p.type === "best" || p.type === "free") {
    for (const otherBrand of brands.slice(0, 4)) {
      if (otherBrand.slug === p.brand?.slug) continue;
      result.push({
        label: `${p.type === "best" ? "Best" : "Free"} ${look.label} LUTs for ${otherBrand.label}`,
        href: `/${p.type}-${otherBrand.slug}-${otherBrand.models[0]?.slug || ""}-${look.slug}-luts`.replace("--", "-"),
      });
    }
  }

  // How-to variations
  if (p.type === "how-to") {
    for (const otherBrand of brands.slice(0, 4)) {
      if (otherBrand.slug === p.brand?.slug) continue;
      result.push({
        label: `How to Color Grade ${otherBrand.label}`,
        href: `/how-to-color-grade-${otherBrand.slug}`,
      });
    }
  }

  // Use case variations
  for (const uc of useCases.slice(0, 6)) {
    if (uc.slug === p.useCase?.slug) continue;
    result.push({
      label: `${brand.label} LUTs for ${uc.label}`,
      href: `/${brand.slug}-luts-for-${uc.slug}`,
    });
  }

  return result.slice(0, 20);
}
