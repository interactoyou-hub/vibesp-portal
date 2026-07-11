"use client";

import Link from "next/link";
import { ArrowUpRight, Tag } from "lucide-react";
import type { Product } from "@/data/products";

interface ProductShowcaseProps {
  products: Product[];
}

export function ProductShowcase({ products }: ProductShowcaseProps) {
  if (!products.length) return null;
  return (
    <section className="py-24 bg-secondary/20 border-y border-border/40">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <div className="text-xs uppercase tracking-[0.3em] text-primary mb-3">
              More From The Catalog
            </div>
            <h2 className="font-display text-4xl md:text-6xl tracking-wider text-foreground mb-4">
              Browse The Full Library
            </h2>
            <p className="text-muted-foreground text-lg leading-relaxed">
              113 professional LUT packs, presets, and creative assets. Every
              purchase includes instant download, lifetime updates, and a
              commercial license.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
          {products.map((p) => (
            <Link
              key={p.id}
              href={p.etsyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="cinema-card group relative overflow-hidden rounded-xl border border-border/60 bg-card hover:border-primary/40 transition-all aspect-square"
            >
              {p.image ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={p.image}
                  alt={p.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  loading="lazy"
                />
              ) : (
                <div className="w-full h-full bg-gradient-to-br from-secondary to-card" />
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-card via-card/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-3">
                <div className="text-[10px] uppercase tracking-wider text-primary mb-1">
                  {p.categoryLabel}
                </div>
                <p className="text-xs font-medium text-foreground leading-tight line-clamp-3">
                  {p.title}
                </p>
                <div className="inline-flex items-center gap-1 mt-2 text-[10px] text-primary">
                  <Tag className="w-2.5 h-2.5" />
                  View on Etsy
                  <ArrowUpRight className="w-2.5 h-2.5" />
                </div>
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-10 text-center">
          <Link
            href="https://etsy.com/shop/thiagovibespcreative"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-primary text-primary-foreground text-sm font-medium hover:bg-primary/90 transition-colors group"
          >
            Shop all 113 products on Etsy
            <ArrowUpRight className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
          </Link>
        </div>
      </div>
    </section>
  );
}
