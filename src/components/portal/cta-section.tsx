"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles } from "lucide-react";

export function CTASection() {
  return (
    <section className="py-24 relative overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-background to-accent/20" />
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 50% 50%, oklch(0.75 0.18 60 / 0.15) 0%, transparent 60%)",
        }}
      />

      <div className="container mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/30 mb-8">
          <Sparkles className="w-3.5 h-3.5 text-primary" />
          <span className="text-xs font-medium text-primary uppercase tracking-wider">
            Limited Time · Up to 50% Off on Etsy
          </span>
        </div>

        <h2 className="font-display text-5xl md:text-7xl tracking-wider text-foreground mb-6 leading-tight">
          Ready To Make
          <br />
          <span className="text-gradient-amber">Cinema-Grade</span> Footage?
        </h2>

        <p className="text-muted-foreground text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
          Join 2,500+ filmmakers using Vibesp Creative LUTs to deliver
          Hollywood-quality color in minutes, not hours. Instant download.
          Lifetime updates. Commercial license included.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button
            asChild
            size="lg"
            className="bg-primary text-primary-foreground hover:bg-primary/90 text-base px-8 py-6 h-auto group pulse-glow"
          >
            <Link href="https://etsy.com/shop/thiagovibespcreative">
              Shop on Etsy Now
              <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </Button>
          <Button
            asChild
            variant="outline"
            size="lg"
            className="text-base px-8 py-6 h-auto border-border/60 hover:bg-secondary/40"
          >
            <Link href="https://thiagovibesp.com/shop">
              Browse Full Catalog
            </Link>
          </Button>
        </div>

        <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-6 max-w-3xl mx-auto">
          {[
            { icon: "⚡", label: "Instant Download" },
            { icon: "♾️", label: "Lifetime Updates" },
            { icon: "🎬", label: "Commercial License" },
            { icon: "💬", label: "Filmmaker Support" },
          ].map((item) => (
            <div
              key={item.label}
              className="flex flex-col items-center gap-2 text-center"
            >
              <div className="text-2xl">{item.icon}</div>
              <div className="text-xs text-muted-foreground uppercase tracking-wider">
                {item.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
