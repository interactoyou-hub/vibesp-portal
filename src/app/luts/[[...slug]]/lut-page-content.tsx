"use client";

import Link from "next/link";
import { ChevronRight, ArrowRight, Tag, Download, Shield, Clock, Film } from "lucide-react";
import type { ParsedSlug } from "./page";
import { products } from "@/data/products";
import { brands, looks, useCases, software } from "@/data/seo-keywords";

interface Props {
  parsed: ParsedSlug;
  slug: string[];
}

export function LutPageContent({ parsed, slug }: Props) {
  const { brand, model, look, useCase, sw } = parsed;

  // Generate H1
  const h1Parts: string[] = [];
  if (look) h1Parts.push(look.label, "LUTs");
  else h1Parts.push("Cinema LUTs");
  if (brand) h1Parts.push("for", brand.label);
  if (model) h1Parts.push(model.label);
  const h1 = h1Parts.join(" ");

  // Find related products
  const brandToCategory: Record<string, string> = {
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
  const category = brandToCategory[brand.slug] || brand.slug;
  const relatedProducts = products
    .filter((p) => p.category === category)
    .slice(0, 8);

  // Build breadcrumb
  const breadcrumbs: { label: string; href: string }[] = [
    { label: "Home", href: "/" },
    { label: "LUTs", href: "/luts/bmpcc" },
    { label: brand.label, href: `/luts/${brand.slug}` },
  ];
  if (model) {
    breadcrumbs.push({
      label: model.label,
      href: `/luts/${brand.slug}/${model.slug}`,
    });
  }
  if (look) {
    breadcrumbs.push({
      label: look.label,
      href: `/luts/${brand.slug}${model ? `/${model.slug}` : ""}/${look.slug}`,
    });
  }
  if (useCase) {
    breadcrumbs.push({
      label: useCase.label,
      href: `/luts/${brand.slug}${model ? `/${model.slug}` : ""}${
        look ? `/${look.slug}` : ""
      }/${useCase.slug}`,
    });
  }
  if (sw) {
    breadcrumbs.push({
      label: sw.label,
      href: slug.join("/"),
    });
  }

  // Generate rich body content
  const brandName = brand.fullLabel;
  const modelName = model?.fullLabel || brand.fullLabel;
  const logProfile = model?.logProfile || brand.description.match(/Log[-\s]?[A-Z0-9]+/)?.[0] || "Log";
  const lookName = look?.label || "Cinematic";
  const lookDesc = look?.description || "professional cinema color grading";
  const useCaseName = useCase?.label;
  const useCaseDesc = useCase?.description;
  const swName = sw?.label;

  // Body paragraphs - varied by what's defined
  const intro = `Looking for ${lookName.toLowerCase()} LUTs for your ${modelName}? This collection delivers ${lookDesc.toLowerCase()} Engineered specifically for ${modelName} footage shot in ${logProfile}, these LUTs preserve maximum dynamic range while transforming your flat log footage into polished, cinema-ready visuals in a single click.`;

  const whySection = `Why choose ${lookName} LUTs for ${brand.label}? ${
    brand.description
  } Each LUT in this collection is meticulously crafted to respect ${
    brand.label
  }'s native color science — meaning skin tones stay natural, highlights roll off smoothly, and shadows retain detail even in challenging light.${
    useCaseName
      ? ` For ${useCaseDesc?.toLowerCase()}, these looks deliver exactly the mood and polish your ${useCaseName?.toLowerCase()} project needs.`
      : ""
  }${
    swName
      ? ` Every LUT is delivered as a standard .cube file, fully compatible with ${swName} and any other NLE that supports .cube LUTs.`
      : ` Every LUT is delivered as a standard .cube file, compatible with DaVinci Resolve, Premiere Pro, Final Cut Pro, LumaFusion, and any NLE that supports .cube LUTs.`
  }`;

  const featuresSection = `What's included in this ${lookName} LUT collection:
• Multiple ${lookName.toLowerCase()} variations — from subtle film-style grades to bold, stylized looks
• ${logProfile}-optimized color science that respects your ${modelName}'s native color pipeline
• ${swName ? swName + "-ready" : "NLE-ready"} .cube files with proper Rec.709 conversion
• Commercial license included — use on client work, paid projects, and streaming content
• Lifetime updates — get new ${lookName.toLowerCase()} looks as we add them
• Instant download — start grading within minutes of purchase
• Filmmaker support — direct access to Thiago Vibesp for technical questions`;

  const cameraSection = `About the ${modelName}: ${
    model
      ? `The ${model.fullLabel} is part of the ${brand.fullLabel} lineup, shooting in ${model.logProfile}.`
      : `This LUT collection is engineered for ${brand.fullLabel} cameras.`
  } These cameras are trusted by professional filmmakers for their color science, dynamic range, and reliability. Our LUTs are tested across hundreds of clips from real ${brand.label} shooters to ensure they perform in every shooting scenario — from harsh midday sun to low-light interiors, from skin-tone-heavy interviews to vast landscapes.`;

  const useCaseSection = useCaseName
    ? `${lookName} LUTs for ${useCaseName}: ${
        useCaseDesc || ""
      } These LUTs have been specifically selected and tuned for ${useCaseName.toLowerCase()} work, with attention to the lighting scenarios, skin tones, and color palettes most common in ${useCaseName.toLowerCase()} productions. Whether you're delivering a single project or building a consistent signature look across an entire ${useCaseName.toLowerCase()} portfolio, this collection gives you the cinematic edge clients expect.`
    : "";

  const softwareSection = swName
    ? `Using these LUTs in ${swName}: Installation is straightforward — copy the .cube files into your ${swName} LUTs folder, then apply them via the LUT browser or effects panel. For ${swName}-specific workflow tips, including how to stack LUTs with manual corrections and how to organize LUT libraries for fast access, check our complete ${swName} color grading guide.`
    : "";

  // FAQ generation
  const faqs = generateFaqs(parsed);

  // Related searches
  const relatedSearches = generateRelatedSearches(parsed);

  return (
    <div className="min-h-screen flex flex-col bg-background">
      {/* Breadcrumbs */}
      <nav
        aria-label="Breadcrumb"
        className="border-b border-border/40 bg-secondary/20"
      >
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-4">
          <ol className="flex items-center gap-1.5 text-xs text-muted-foreground overflow-x-auto whitespace-nowrap">
            {breadcrumbs.map((crumb, i) => (
              <li key={i} className="flex items-center gap-1.5 flex-shrink-0">
                {i > 0 && <ChevronRight className="w-3 h-3 flex-shrink-0" />}
                {i === breadcrumbs.length - 1 ? (
                  <span className="text-foreground font-medium">{crumb.label}</span>
                ) : (
                  <Link
                    href={crumb.href}
                    className="hover:text-foreground transition-colors"
                  >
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
                {brand.label}
              </span>
              {model && (
                <span className="px-3 py-1 rounded-full bg-secondary/60 text-foreground text-xs font-medium uppercase tracking-wider border border-border/60">
                  {model.label}
                </span>
              )}
              {look && (
                <span className="px-3 py-1 rounded-full bg-accent/30 text-accent-foreground text-xs font-medium uppercase tracking-wider border border-accent-foreground/30">
                  {look.label}
                </span>
              )}
              {useCase && (
                <span className="px-3 py-1 rounded-full bg-secondary/60 text-foreground text-xs font-medium uppercase tracking-wider border border-border/60">
                  {useCase.label}
                </span>
              )}
              {sw && (
                <span className="px-3 py-1 rounded-full bg-secondary/60 text-foreground text-xs font-medium uppercase tracking-wider border border-border/60">
                  {sw.label}
                </span>
              )}
            </div>
            <h1 className="font-display text-4xl md:text-6xl lg:text-7xl tracking-wider text-foreground mb-6 leading-tight">
              {h1}
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed mb-8">
              {lookDesc} Engineered for {modelName} footage in {logProfile}.
              {useCaseName ? ` Optimized for ${useCaseName.toLowerCase()} work.` : ""}
              {swName ? ` Ready for ${swName}.` : ""} Instant download. Commercial license.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                href="https://etsy.com/shop/thiagovibespcreative"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-primary text-primary-foreground text-sm font-medium hover:bg-primary/90 transition-colors group"
              >
                Shop {brand.label} LUTs on Etsy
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

      {/* Body Content */}
      <main className="flex-1">
        <article className="py-16">
          <div className="container mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <div className="prose prose-invert max-w-none">
              <section className="mb-10">
                <h2 className="font-display text-3xl tracking-wider text-foreground mb-4">
                  {lookName} LUTs for {brand.label}
                  {model ? ` ${model.label}` : ""}
                </h2>
                <p className="text-foreground text-base md:text-lg leading-relaxed mb-4">
                  {intro}
                </p>
                <p className="text-muted-foreground text-base leading-relaxed">
                  {whySection}
                </p>
              </section>

              <section className="mb-10">
                <h2 className="font-display text-3xl tracking-wider text-foreground mb-4">
                  What&apos;s Included
                </h2>
                <p className="text-muted-foreground text-base leading-relaxed whitespace-pre-line">
                  {featuresSection}
                </p>
              </section>

              <section className="mb-10">
                <h2 className="font-display text-3xl tracking-wider text-foreground mb-4">
                  About the {modelName}
                </h2>
                <p className="text-muted-foreground text-base leading-relaxed">
                  {cameraSection}
                </p>
              </section>

              {useCaseSection && (
                <section className="mb-10">
                  <h2 className="font-display text-3xl tracking-wider text-foreground mb-4">
                    {lookName} LUTs for {useCaseName} Work
                  </h2>
                  <p className="text-muted-foreground text-base leading-relaxed">
                    {useCaseSection}
                  </p>
                </section>
              )}

              {softwareSection && (
                <section className="mb-10">
                  <h2 className="font-display text-3xl tracking-wider text-foreground mb-4">
                    Using LUTs in {swName}
                  </h2>
                  <p className="text-muted-foreground text-base leading-relaxed">
                    {softwareSection}
                  </p>
                </section>
              )}

              {/* Feature grid */}
              <section className="mb-10 grid grid-cols-2 md:grid-cols-4 gap-4">
                {[
                  { icon: Download, label: "Instant Download" },
                  { icon: Shield, label: "Commercial License" },
                  { icon: Clock, label: "Lifetime Updates" },
                  { icon: Film, label: "Pro Cinema Quality" },
                ].map((f) => (
                  <div
                    key={f.label}
                    className="p-4 rounded-xl border border-border/60 bg-card text-center"
                  >
                    <f.icon className="w-6 h-6 text-primary mx-auto mb-2" />
                    <div className="text-xs text-muted-foreground uppercase tracking-wider">
                      {f.label}
                    </div>
                  </div>
                ))}
              </section>
            </div>
          </div>
        </article>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <section id="products" className="py-16 bg-secondary/20 border-y border-border/40">
            <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
              <h2 className="font-display text-3xl md:text-4xl tracking-wider text-foreground mb-2">
                {brand.label} LUT Packs
              </h2>
              <p className="text-muted-foreground mb-10">
                Real {brand.label} LUT packs from the Vibesp Creative Etsy store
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

        {/* FAQ */}
        <section className="py-16">
          <div className="container mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <h2 className="font-display text-3xl md:text-4xl tracking-wider text-foreground mb-10">
              Frequently Asked Questions
            </h2>
            <div className="space-y-6">
              {faqs.map((faq, i) => (
                <div
                  key={i}
                  className="p-6 rounded-xl border border-border/60 bg-card"
                >
                  <h3 className="font-display text-xl tracking-wider text-foreground mb-3">
                    {faq.q}
                  </h3>
                  <p className="text-muted-foreground text-base leading-relaxed">
                    {faq.a}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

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

        {/* JSON-LD FAQ */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "FAQPage",
              mainEntity: faqs.map((f) => ({
                "@type": "Question",
                name: f.q,
                acceptedAnswer: {
                  "@type": "Answer",
                  text: f.a,
                },
              })),
            }),
          }}
        />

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

function generateFaqs(p: ParsedSlug): { q: string; a: string }[] {
  const brandName = p.brand.label;
  const modelName = p.model?.label || brandName;
  const lookName = p.look?.label || "cinematic";
  const logProfile = p.model?.logProfile || "log";
  const useCaseName = p.useCase?.label;
  const swName = p.sw?.label;

  return [
    {
      q: `Are these ${lookName} LUTs compatible with the ${modelName}?`,
      a: `Yes. Every LUT in this collection is specifically engineered for ${modelName} footage shot in ${logProfile}. The color science is tuned to match the native color pipeline of ${brandName} cameras, ensuring accurate Rec.709 conversion and natural skin tones.`,
    },
    {
      q: `What file format are the ${brandName} LUTs delivered in?`,
      a: `All LUTs are delivered as standard .cube files, which are universally compatible with DaVinci Resolve, Adobe Premiere Pro, Final Cut Pro X, LumaFusion, Adobe After Effects, and any NLE that supports the .cube LUT format.${
        swName ? ` They work perfectly in ${swName}.` : ""
      }`,
    },
    {
      q: `Can I use these ${lookName} LUTs on commercial client work?`,
      a: `Absolutely. Every purchase includes a commercial license that allows you to use the LUTs on paid client projects, commercial productions, streaming content, and broadcast deliverables. There are no per-project fees or royalty obligations.`,
    },
    {
      q: `How do I install ${brandName} LUTs${
        swName ? ` in ${swName}` : ""
      }?`,
      a: `Installation is simple: download the .cube files after purchase, then copy them into your NLE's LUTs folder. In DaVinci Resolve, place them in /Library/Application Support/Blackmagic Design/DaVinci Resolve/LUT. In Premiere Pro, use the Lumetri Color panel's Creative tab and click "Browse" to locate the .cube file.${
        swName
          ? ` For ${swName}-specific installation steps, see our setup guide.`
          : ""
      }`,
    },
    {
      q: `Do these LUTs work with ${logProfile} footage straight out of the ${modelName}?`,
      a: `Yes. These LUTs are mathematically calibrated for ${logProfile} footage. Apply them directly to your log footage for instant cinematic transformation. For best results, expose your ${modelName} footage at the recommended exposure index for ${logProfile} — typically middle gray at 41 IRE.`,
    },
    {
      q: `What's the difference between these ${lookName} LUTs and free LUTs online?`,
      a: `Free LUTs are often generic one-size-fits-all grades that don't account for ${brandName}'s specific color science. Our ${lookName} LUTs are professionally engineered and tested across hundreds of real ${brandName} clips, with attention to highlight roll-off, shadow detail, and skin tone fidelity. Plus you get lifetime updates, commercial license, and filmmaker support.`,
    },
    useCaseName
      ? {
          q: `Are these LUTs suitable for ${useCaseName.toLowerCase()} work specifically?`,
          a: `Yes. These ${lookName} LUTs have been curated and tuned for ${useCaseName.toLowerCase()} productions, with attention to the lighting scenarios, color palettes, and skin tones most common in ${useCaseName.toLowerCase()} work. Whether you're a solo creator or part of a production team, these looks deliver the professional polish clients expect.`,
        }
      : {
          q: `How often are new ${brandName} LUTs added?`,
          a: `We add new ${lookName.toLowerCase()} looks to the collection on a regular basis. Lifetime updates are included with every purchase — when we add new LUTs to this pack, you'll receive an email with a download link to the updated version at no additional cost.`,
        },
  ];
}

function generateRelatedSearches(
  p: ParsedSlug
): { label: string; href: string }[] {
  const result: { label: string; href: string }[] = [];
  const brandSlug = p.brand.slug;

  // Add other looks for same brand/model
  for (const otherLook of looks.slice(0, 12)) {
    if (otherLook.slug === p.look?.slug) continue;
    const href = p.model
      ? `/luts/${brandSlug}/${p.model.slug}/${otherLook.slug}`
      : `/luts/${brandSlug}/${otherLook.slug}`;
    result.push({
      label: `${otherLook.label} LUTs for ${p.brand.label}${p.model ? ` ${p.model.label}` : ""}`,
      href,
    });
  }

  // Add other models for same brand
  if (p.model) {
    for (const otherModel of p.brand.models.slice(0, 5)) {
      if (otherModel.slug === p.model.slug) continue;
      const href = p.look
        ? `/luts/${brandSlug}/${otherModel.slug}/${p.look.slug}`
        : `/luts/${brandSlug}/${otherModel.slug}`;
      result.push({
        label: `${p.look?.label || "Cinematic"} LUTs for ${p.brand.label} ${otherModel.label}`,
        href,
      });
    }
  }

  // Add other brands
  for (const otherBrand of brands.slice(0, 6)) {
    if (otherBrand.slug === p.brand.slug) continue;
    const href = p.look
      ? `/luts/${otherBrand.slug}/${otherBrand.models[0]?.slug || ""}/${p.look.slug}`.replace(/\/$/, "")
      : `/luts/${otherBrand.slug}`;
    result.push({
      label: `${p.look?.label || "Cinematic"} LUTs for ${otherBrand.label}`,
      href,
    });
  }

  // Use case variations
  for (const uc of useCases.slice(0, 6)) {
    if (uc.slug === p.useCase?.slug) continue;
    if (p.look && p.model) {
      result.push({
        label: `${p.look.label} LUTs for ${uc.label}`,
        href: `/luts/${brandSlug}/${p.model.slug}/${p.look.slug}/${uc.slug}`,
      });
    }
  }

  // Software variations
  for (const s of software) {
    if (s.slug === p.sw?.slug) continue;
    if (p.look && p.model) {
      result.push({
        label: `${p.look.label} LUTs for ${s.label}`,
        href: `/luts/${brandSlug}/${p.model.slug}/${p.look.slug}/for-${s.slug}`,
      });
    }
  }

  return result.slice(0, 24);
}
