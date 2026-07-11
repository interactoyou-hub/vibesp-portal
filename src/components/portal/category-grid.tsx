"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Product } from "@/data/products";

interface CategoryGridProps {
  categories: string[];
  categoryLabels: Record<string, string>;
  products: Product[];
}

const CATEGORY_DESCRIPTIONS: Record<string, string> = {
  bmpcc: "Blackmagic Pocket Cinema Camera 4K & 6K — BRAW and Film Gen 5 optimized.",
  arri: "ARRI Alexa, Alexa Mini, Amira — Log-C color science with Hollywood-grade roll-off.",
  "sony-slog": "Sony FX3, FX6, A7S III, Venice — S-Log2, S-Log3, and Hybrid Log-Gamma.",
  red: "RED Komodo, V-Raptor, Ranger — IPP2 workflow and R3D-optimized looks.",
  "panasonic-vlog": "Panasonic GH5, GH5s, GH6, S1, S1H, S5 — V-Log and V-Log L.",
  "canon-log": "Canon C200, C70, R5, R5C — Canon Log 2 and Log 3 color science.",
  "dji-drones": "DJI Mavic 3, Air 3, Inspire 3 — D-Log and D-Log M aerial grades.",
  gopro: "GoPro Hero 12, 13 — Protune and GoPro Log for action footage.",
  zcam: "Z CAM E2, E2-F6, E2-S6 — Z-Log2 cinema camera color grading.",
};

export function CategoryGrid({ categories, categoryLabels, products }: CategoryGridProps) {
  return (
    <section id="categories" className="py-24 relative">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <div className="text-xs uppercase tracking-[0.3em] text-primary mb-3">
              Camera-Specific LUTs
            </div>
            <h2 className="font-display text-4xl md:text-6xl tracking-wider text-foreground mb-4">
              Shop by Camera
            </h2>
            <p className="text-muted-foreground text-lg leading-relaxed">
              Every LUT pack is engineered for a specific camera color science.
              No generic one-size-fits-all grades — only precise, professional
              looks that respect your footage.
            </p>
          </div>
          <Link
            href="https://thiagovibesp.com/shop"
            className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:text-primary/80 transition-colors group"
          >
            View all categories
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {categories.map((cat, i) => {
            const label = categoryLabels[cat] || cat;
            const count = products.filter((p) => p.category === cat).length;
            const sample = products.find((p) => p.category === cat && p.image);
            const desc = CATEGORY_DESCRIPTIONS[cat] || "";
            const href = `https://thiagovibesp.com/luts/${cat}`;

            return (
              <Link
                key={cat}
                href={href}
                className="cinema-card group relative overflow-hidden rounded-2xl border border-border/60 bg-card hover:border-primary/40 transition-all"
                style={{ animationDelay: `${i * 60}ms` }}
              >
                {/* Image */}
                <div className="aspect-[16/10] overflow-hidden relative bg-secondary/40">
                  {sample?.image ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={sample.image}
                      alt={label}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                      loading="lazy"
                    />
                  ) : (
                    <div className="w-full h-full bg-gradient-to-br from-secondary to-card" />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-card via-card/40 to-transparent" />
                  <div className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-background/80 backdrop-blur-sm text-[10px] uppercase tracking-wider text-muted-foreground border border-border/60">
                    {count} {count === 1 ? "preset" : "presets"}
                  </div>
                </div>

                {/* Content */}
                <div className="p-5">
                  <h3 className="font-display text-2xl tracking-wider text-foreground mb-2 group-hover:text-primary transition-colors">
                    {label}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed line-clamp-2 mb-3">
                    {desc}
                  </p>
                  <div className="inline-flex items-center gap-1.5 text-xs font-medium text-primary group-hover:gap-2.5 transition-all">
                    Explore LUTs
                    <ArrowRight className="w-3.5 h-3.5" />
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
