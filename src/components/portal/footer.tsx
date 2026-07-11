"use client";

import Link from "next/link";
import { Film, Instagram, Youtube, Facebook, Mail } from "lucide-react";

const FOOTER_LINKS = {
  Shop: [
    { label: "All Products", href: "https://thiagovibesp.com/shop" },
    { label: "BMPCC LUTs", href: "https://thiagovibesp.com/luts/bmpcc" },
    { label: "Sony S-Log LUTs", href: "https://thiagovibesp.com/luts/sony-slog" },
    { label: "ARRI Alexa LUTs", href: "https://thiagovibesp.com/luts/arri" },
    { label: "RED Camera LUTs", href: "https://thiagovibesp.com/luts/red" },
    { label: "Canon Log LUTs", href: "https://thiagovibesp.com/luts/canon-log" },
    { label: "Panasonic V-Log LUTs", href: "https://thiagovibesp.com/luts/panasonic-vlog" },
  ],
  Learn: [
    { label: "Blog", href: "https://thiagovibesp.com/blog" },
    { label: "Color Grading 101", href: "https://thiagovibesp.com/blog" },
    { label: "LUT Glossary", href: "https://thiagovibesp.com/blog" },
    { label: "Camera Comparisons", href: "https://thiagovibesp.com/blog" },
    { label: "Forum", href: "https://thiagovibesp.com/forum" },
  ],
  Company: [
    { label: "About Thiago Vibesp", href: "https://thiagovibesp.com/about" },
    { label: "Contact", href: "https://thiagovibesp.com/contact" },
    { label: "Etsy Store", href: "https://etsy.com/shop/thiagovibespcreative" },
    { label: "Instagram", href: "https://instagram.com/withvibesp" },
    { label: "YouTube", href: "https://youtube.com" },
  ],
};

export function Footer() {
  return (
    <footer className="mt-auto bg-background border-t border-border/40">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-10">
          {/* Brand */}
          <div className="col-span-2 md:col-span-2">
            <Link href="/" className="flex items-center gap-2 mb-5">
              <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-primary to-orange-700 flex items-center justify-center">
                <Film className="w-5 h-5 text-primary-foreground" />
              </div>
              <div className="flex flex-col leading-none">
                <span className="font-display text-2xl tracking-wider text-foreground">
                  VIBESP
                </span>
                <span className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
                  Creative
                </span>
              </div>
            </Link>
            <p className="text-sm text-muted-foreground leading-relaxed mb-6 max-w-sm">
              Professional cinema LUTs and color grading presets crafted by
              Thiago Vibesp, a senior colorist based in Los Angeles. Trusted by
              2,500+ filmmakers worldwide.
            </p>
            <div className="flex gap-3">
              {[
                { icon: Instagram, href: "https://instagram.com/withvibesp", label: "Instagram" },
                { icon: Youtube, href: "https://youtube.com", label: "YouTube" },
                { icon: Facebook, href: "https://facebook.com/thiagovibespcreative", label: "Facebook" },
                { icon: Mail, href: "https://thiagovibesp.com/contact", label: "Email" },
              ].map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="w-9 h-9 rounded-lg bg-secondary/60 border border-border/60 flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary/40 transition-colors"
                >
                  <s.icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(FOOTER_LINKS).map(([title, links]) => (
            <div key={title}>
              <h3 className="text-xs uppercase tracking-[0.2em] text-foreground font-semibold mb-4">
                {title}
              </h3>
              <ul className="space-y-2.5">
                {links.map((l) => (
                  <li key={l.label}>
                    <Link
                      href={l.href}
                      className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 pt-8 border-t border-border/40 flex flex-col md:flex-row gap-4 md:items-center justify-between">
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} Vibesp Creative · ThiagoVibespCreative
            on Etsy · Los Angeles, California
          </p>
          <div className="flex gap-5 text-xs text-muted-foreground">
            <Link
              href="https://thiagovibesp.com/privacy"
              className="hover:text-foreground transition-colors"
            >
              Privacy Policy
            </Link>
            <Link
              href="https://thiagovibesp.com/terms"
              className="hover:text-foreground transition-colors"
            >
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
