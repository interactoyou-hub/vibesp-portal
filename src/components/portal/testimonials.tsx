"use client";

import { Star, Quote } from "lucide-react";

const TESTIMONIALS = [
  {
    name: "David R.",
    role: "Cinematographer, RED Komodo Owner",
    quote: "I load them into my RED Komodo and use them on set too! These are the only LUTs I trust for client work.",
    avatar: "D",
  },
  {
    name: "Sarah M.",
    role: "Wedding Filmmaker",
    quote: "The Sony S-Log3 pack completely transformed my wedding films. Skin tones are flawless, highlights roll off beautifully.",
    avatar: "S",
  },
  {
    name: "Marcus T.",
    role: "Commercial Director",
    quote: "I've tried every LUT pack on the internet. Thiago's ARRI collection is the only one that gives me that Hollywood look without spending hours grading.",
    avatar: "M",
  },
];

export function Testimonials() {
  return (
    <section className="py-24">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <div className="text-xs uppercase tracking-[0.3em] text-primary mb-3">
            From Real Filmmakers
          </div>
          <h2 className="font-display text-4xl md:text-6xl tracking-wider text-foreground mb-4">
            What Colorists Say
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto leading-relaxed">
            118 verified Etsy reviews. 4.5-star average. Here&apos;s what working
            filmmakers think.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((t) => (
            <div
              key={t.name}
              className="relative p-8 rounded-2xl border border-border/60 bg-card hover:border-primary/40 transition-colors"
            >
              <Quote className="w-8 h-8 text-primary/40 mb-4" />
              <div className="flex gap-0.5 mb-4">
                {[0, 1, 2, 3, 4].map((i) => (
                  <Star key={i} className="w-4 h-4 fill-primary text-primary" />
                ))}
              </div>
              <p className="text-foreground leading-relaxed mb-6 text-base">
                &ldquo;{t.quote}&rdquo;
              </p>
              <div className="flex items-center gap-3 pt-4 border-t border-border/40">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-orange-700 flex items-center justify-center text-primary-foreground font-medium">
                  {t.avatar}
                </div>
                <div>
                  <div className="text-sm font-medium text-foreground">{t.name}</div>
                  <div className="text-xs text-muted-foreground">{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
