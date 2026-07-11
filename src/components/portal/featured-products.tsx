"use client";

import Link from "next/link";
import { ArrowUpRight, Tag } from "lucide-react";
import type { Product } from "@/data/products";

interface FeaturedProductsProps {
  products: Product[];
}

export function FeaturedProducts({ products }: FeaturedProductsProps) {
  return (
    <section id="products" className="py-24 bg-secondary/20 border-y border-border/40">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <div className="text-xs uppercase tracking-[0.3em] text-primary mb-3">
              Featured LUT Packs
            </div>
            <h2 className="font-display text-4xl md:text-6xl tracking-wider text-foreground mb-4">
              Best-Sellers on Etsy
            </h2>
            <p className="text-muted-foreground text-lg leading-relaxed">
              The most-loved LUT packs from the ThiagoVibespCreative Etsy store.
              Each pack includes .cube files, lifetime updates, and a commercial
              license.
            </p>
          </div>
          <Link
            href="https://etsy.com/shop/thiagovibespcreative"
            className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:text-primary/80 transition-colors group"
          >
            View all 113 products
            <ArrowUpRight className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {products.map((p) => (
            <Link
              key={p.id}
              href={p.etsyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="cinema-card group relative overflow-hidden rounded-2xl border border-border/60 bg-card hover:border-primary/40 transition-all flex flex-col"
            >
              {/* Image */}
              <div className="aspect-square overflow-hidden relative bg-secondary/40">
                {p.image ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={p.image}
                    alt={p.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    loading="lazy"
                  />
                ) : (
                  <div className="w-full h-full bg-gradient-to-br from-secondary to-card" />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-card/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-background/80 backdrop-blur-sm text-[10px] uppercase tracking-wider text-primary border border-primary/30">
                  {p.categoryLabel}
                </div>
                <div className="absolute top-3 right-3 w-8 h-8 rounded-full bg-background/80 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <ArrowUpRight className="w-4 h-4 text-foreground" />
                </div>
              </div>

              {/* Content */}
              <div className="p-4 flex-1 flex flex-col">
                <h3 className="text-sm font-medium text-foreground leading-snug mb-2 line-clamp-2 group-hover:text-primary transition-colors">
                  {p.title}
                </h3>
                <p className="text-xs text-muted-foreground leading-relaxed line-clamp-3 mb-4 flex-1">
                  {p.description}
                </p>
                <div className="flex items-center justify-between pt-3 border-t border-border/40">
                  <div className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-wider text-muted-foreground">
                    <Tag className="w-3 h-3" />
                    Digital Download
                  </div>
                  <span className="text-xs font-medium text-primary group-hover:underline">
                    View on Etsy →
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
