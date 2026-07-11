"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight, Play, Star } from "lucide-react";
import { products } from "@/data/products";

export function Hero() {
  const heroImages = products
    .slice(0, 6)
    .map((p) => p.image)
    .filter(Boolean);

  return (
    <section className="relative overflow-hidden min-h-[92vh] flex items-center">
      {/* Background image collage */}
      <div className="absolute inset-0 z-0">
        <div className="grid grid-cols-2 md:grid-cols-3 h-full w-full opacity-30">
          {heroImages.map((img, i) => (
            <div
              key={i}
              className="relative overflow-hidden"
              style={{
                gridColumn: i === 0 ? "span 2" : undefined,
                gridRow: i === 0 ? "span 2" : undefined,
              }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={img}
                alt=""
                className="w-full h-full object-cover"
                loading={i < 3 ? "eager" : "lazy"}
              />
            </div>
          ))}
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-background/40" />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-transparent to-background/60" />
      </div>

      {/* Cinematic vignette */}
      <div
        className="absolute inset-0 z-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at center, transparent 30%, oklch(0.07 0.005 270 / 0.8) 100%)",
        }}
      />

      {/* Content */}
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10 py-20">
        <div className="max-w-4xl">
          {/* Eyebrow */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-secondary/60 backdrop-blur-sm border border-border/60 mb-8 fade-in-up">
            <div className="flex">
              {[0, 1, 2, 3, 4].map((i) => (
                <Star
                  key={i}
                  className="w-3.5 h-3.5 fill-primary text-primary"
                />
              ))}
            </div>
            <span className="text-xs font-medium text-muted-foreground tracking-wide">
              4.9/5 · Trusted by 2,500+ filmmakers worldwide
            </span>
          </div>

          {/* Headline */}
          <h1 className="font-display text-5xl sm:text-7xl md:text-8xl lg:text-9xl tracking-wider leading-[0.95] text-foreground mb-6 fade-in-up">
            Cinema-Grade
            <br />
            <span className="text-gradient-amber">Color Grading</span>
            <br />
            <span className="text-3xl sm:text-5xl md:text-6xl text-muted-foreground">
              In One Click
            </span>
          </h1>

          {/* Subtitle */}
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mb-10 leading-relaxed fade-in-up">
            310+ professional LUTs engineered for BMPCC, Sony S-Log, ARRI Alexa,
            RED, Canon, Panasonic & DJI. Trusted by indie filmmakers, wedding
            videographers, and Hollywood colorists. Instant download.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-4 mb-12 fade-in-up">
            <Button
              asChild
              size="lg"
              className="bg-primary text-primary-foreground hover:bg-primary/90 text-base px-8 py-6 h-auto group"
            >
              <Link href="https://etsy.com/shop/thiagovibespcreative">
                Shop All LUTs on Etsy
                <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="text-base px-8 py-6 h-auto border-border/60 hover:bg-secondary/40 backdrop-blur-sm"
            >
              <Link href="#products">
                <Play className="mr-2 w-4 h-4" />
                Browse Products
              </Link>
            </Button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 max-w-3xl fade-in-up">
            {[
              { value: "310+", label: "Pro LUTs" },
              { value: "113", label: "Products" },
              { value: "2.7K+", label: "Sales" },
              { value: "9", label: "Camera Brands" },
            ].map((stat) => (
              <div key={stat.label} className="border-l-2 border-primary/40 pl-4">
                <div className="font-display text-3xl md:text-4xl text-foreground">
                  {stat.value}
                </div>
                <div className="text-xs uppercase tracking-wider text-muted-foreground mt-1">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10">
        <div className="flex flex-col items-center gap-2 text-muted-foreground">
          <span className="text-[10px] uppercase tracking-[0.3em]">Scroll</span>
          <div className="w-px h-12 bg-gradient-to-b from-primary/60 to-transparent" />
        </div>
      </div>
    </section>
  );
}
