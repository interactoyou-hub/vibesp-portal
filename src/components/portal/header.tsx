"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Menu, X, Film } from "lucide-react";

const NAV_ITEMS = [
  { label: "Shop", href: "https://thiagovibesp.com/shop" },
  { label: "LUTs", href: "https://thiagovibesp.com/luts/bmpcc" },
  { label: "Blog", href: "#blog" },
  { label: "Categories", href: "#categories" },
  { label: "About", href: "https://thiagovibesp.com/about" },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-500 ${
        scrolled
          ? "bg-background/85 backdrop-blur-xl border-b border-border/60"
          : "bg-transparent"
      }`}
    >
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <div className="relative w-9 h-9 rounded-lg bg-gradient-to-br from-primary to-orange-700 flex items-center justify-center shadow-lg shadow-primary/20">
              <Film className="w-5 h-5 text-primary-foreground" />
              <div className="absolute inset-0 rounded-lg ring-1 ring-primary/40" />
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

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-1">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="px-4 py-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors relative group"
              >
                {item.label}
                <span className="absolute inset-x-4 -bottom-0.5 h-px bg-primary scale-x-0 group-hover:scale-x-100 transition-transform origin-left" />
              </Link>
            ))}
          </nav>

          {/* CTA */}
          <div className="hidden md:flex items-center gap-3">
            <Button
              asChild
              variant="ghost"
              size="sm"
              className="text-muted-foreground hover:text-foreground"
            >
              <Link href="https://thiagovibesp.com/blog">Blog</Link>
            </Button>
            <Button
              asChild
              size="sm"
              className="bg-primary text-primary-foreground hover:bg-primary/90 pulse-glow"
            >
              <Link href="https://etsy.com/shop/thiagovibespcreative">
                Shop on Etsy
              </Link>
            </Button>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden p-2 text-foreground"
            aria-label="Toggle menu"
          >
            {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile nav */}
        {menuOpen && (
          <div className="md:hidden border-t border-border/60 bg-background/95 backdrop-blur-xl">
            <nav className="flex flex-col py-4">
              {NAV_ITEMS.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="px-6 py-3 text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-secondary/40 transition-colors"
                >
                  {item.label}
                </Link>
              ))}
              <div className="px-6 pt-4">
                <Button
                  asChild
                  className="w-full bg-primary text-primary-foreground"
                >
                  <Link href="https://etsy.com/shop/thiagovibespcreative">
                    Shop on Etsy
                  </Link>
                </Button>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
