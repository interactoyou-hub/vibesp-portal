"use client";

import { Star } from "lucide-react";

const REVIEWS = [
  "These cinematic LUTs are absolutely fantastic. They bring a professional, high-quality finish to RED camera footage, making it look stunningly polished.",
  "I load them into my RED Komodo and use them on set too! Best LUT pack I've purchased on Etsy.",
  "All presets are tested on different photos. The ARRI LUTs work for Arri cameras, tested and approved on more than 200 videos.",
  "Working with BMPCC 4K and these LUTs completely transformed my footage. The Film Gen 5 looks are incredible.",
  "Premium quality. The Sony S-Log3 pack delivers vibrant colors, balanced contrast, and a polished cinematic finish every time.",
  "The Panasonic V-Log LUTs unlock the full dynamic range of my GH6. Worth every penny.",
];

export function TrustBar() {
  return (
    <section className="relative py-16 border-y border-border/40 bg-secondary/20 overflow-hidden">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 mb-10">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <div className="flex">
                {[0, 1, 2, 3, 4].map((i) => (
                  <Star key={i} className="w-4 h-4 fill-primary text-primary" />
                ))}
              </div>
              <span className="text-sm font-medium text-foreground">4.5 / 5</span>
              <span className="text-sm text-muted-foreground">· 118 reviews on Etsy</span>
            </div>
            <p className="text-lg text-foreground font-medium">
              Loved by filmmakers in 40+ countries
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 text-xs uppercase tracking-wider text-muted-foreground">
            <span className="px-3 py-1.5 rounded-full bg-background/60 border border-border/60">BMPCC</span>
            <span className="px-3 py-1.5 rounded-full bg-background/60 border border-border/60">Sony S-Log</span>
            <span className="px-3 py-1.5 rounded-full bg-background/60 border border-border/60">ARRI Alexa</span>
            <span className="px-3 py-1.5 rounded-full bg-background/60 border border-border/60">RED Komodo</span>
            <span className="px-3 py-1.5 rounded-full bg-background/60 border border-border/60">Canon Log</span>
            <span className="px-3 py-1.5 rounded-full bg-background/60 border border-border/60">Panasonic V-Log</span>
            <span className="px-3 py-1.5 rounded-full bg-background/60 border border-border/60">DJI</span>
            <span className="px-3 py-1.5 rounded-full bg-background/60 border border-border/60">GoPro</span>
          </div>
        </div>

        {/* Marquee of reviews */}
        <div className="relative overflow-hidden">
          <div className="flex gap-4 marquee-track w-max">
            {[...REVIEWS, ...REVIEWS].map((review, i) => (
              <div
                key={i}
                className="w-[340px] flex-shrink-0 p-5 rounded-xl bg-card border border-border/60 backdrop-blur-sm"
              >
                <div className="flex gap-0.5 mb-3">
                  {[0, 1, 2, 3, 4].map((s) => (
                    <Star key={s} className="w-3 h-3 fill-primary text-primary" />
                  ))}
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed line-clamp-4">
                  &ldquo;{review}&rdquo;
                </p>
              </div>
            ))}
          </div>
          {/* Edge fade */}
          <div className="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-background to-transparent pointer-events-none" />
          <div className="absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-background to-transparent pointer-events-none" />
        </div>
      </div>
    </section>
  );
}
