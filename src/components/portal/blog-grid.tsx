"use client";

import Link from "next/link";
import { ArrowUpRight, Clock, Calendar } from "lucide-react";
import type { BlogPost } from "@/data/blog-posts";

interface BlogGridProps {
  posts: BlogPost[];
}

// Generate a deterministic hero image based on category
const CATEGORY_HERO: Record<string, string> = {
  BMPCC: "https://images.unsplash.com/photo-1485846234645-a62644f84728?w=800&auto=format&fit=crop&q=80",
  Sony: "https://images.unsplash.com/photo-1518930259200-3e5b6f3b3b1b?w=800&auto=format&fit=crop&q=80",
  ARRI: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=800&auto=format&fit=crop&q=80",
  RED: "https://images.unsplash.com/photo-1598899134739-24c46f58b8c0?w=800&auto=format&fit=crop&q=80",
  Panasonic: "https://images.unsplash.com/photo-1500916434205-0c77489c6cf7?w=800&auto=format&fit=crop&q=80",
  Canon: "https://images.unsplash.com/photo-1452780212940-6f5c0d14d848?w=800&auto=format&fit=crop&q=80",
  Workflow: "https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?w=800&auto=format&fit=crop&q=80",
  Education: "https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=800&auto=format&fit=crop&q=80",
  Wedding: "https://images.unsplash.com/photo-1519741497674-611481863552?w=800&auto=format&fit=crop&q=80",
  Drones: "https://images.unsplash.com/photo-1473968512647-3e447244af8f?w=800&auto=format&fit=crop&q=80",
};

export function BlogGrid({ posts }: BlogGridProps) {
  const [featured, ...rest] = posts;

  return (
    <section id="blog" className="py-24">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <div className="text-xs uppercase tracking-[0.3em] text-primary mb-3">
              The Cinematic Journal
            </div>
            <h2 className="font-display text-4xl md:text-6xl tracking-wider text-foreground mb-4">
              Guides & Tutorials
            </h2>
            <p className="text-muted-foreground text-lg leading-relaxed">
              In-depth guides on cinematic color grading, LUT workflows, and the
              science of camera color. Written by working colorists.
            </p>
          </div>
          <Link
            href="https://thiagovibesp.com/blog"
            className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:text-primary/80 transition-colors group"
          >
            Read the blog
            <ArrowUpRight className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Featured post - large */}
          {featured && (
            <Link
              href={`https://thiagovibesp.com/blog/${featured.slug}`}
              className="lg:col-span-2 lg:row-span-2 group relative overflow-hidden rounded-2xl border border-border/60 bg-card hover:border-primary/40 transition-all min-h-[400px] flex"
            >
              <div className="absolute inset-0">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={CATEGORY_HERO[featured.category] || CATEGORY_HERO.Education}
                  alt={featured.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-card via-card/80 to-card/20" />
                <div className="absolute inset-0 bg-gradient-to-r from-card/60 via-transparent to-transparent" />
              </div>
              <div className="relative z-10 mt-auto p-8 max-w-2xl">
                <div className="flex items-center gap-3 mb-4">
                  <span className="px-3 py-1 rounded-full bg-primary text-primary-foreground text-[10px] uppercase tracking-wider font-medium">
                    Featured
                  </span>
                  <span className="text-[10px] uppercase tracking-wider text-muted-foreground">
                    {featured.category}
                  </span>
                </div>
                <h3 className="font-display text-3xl md:text-5xl tracking-wider text-foreground mb-4 leading-tight group-hover:text-primary transition-colors">
                  {featured.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed mb-5 line-clamp-3">
                  {featured.excerpt}
                </p>
                <div className="flex items-center gap-4 text-xs text-muted-foreground">
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5" />
                    {new Date(featured.date).toLocaleDateString("en-US", {
                      year: "numeric",
                      month: "short",
                      day: "numeric",
                    })}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5" />
                    {featured.readTime} read
                  </span>
                </div>
              </div>
            </Link>
          )}

          {/* Other posts */}
          {rest.map((post) => (
            <Link
              key={post.slug}
              href={`https://thiagovibesp.com/blog/${post.slug}`}
              className="cinema-card group relative overflow-hidden rounded-2xl border border-border/60 bg-card hover:border-primary/40 transition-all flex flex-col"
            >
              <div className="aspect-video overflow-hidden bg-secondary/40">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={CATEGORY_HERO[post.category] || CATEGORY_HERO.Education}
                  alt={post.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  loading="lazy"
                />
              </div>
              <div className="p-5 flex-1 flex flex-col">
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-[10px] uppercase tracking-wider text-primary">
                    {post.category}
                  </span>
                  <span className="text-[10px] text-muted-foreground">·</span>
                  <span className="inline-flex items-center gap-1 text-[10px] text-muted-foreground">
                    <Clock className="w-3 h-3" />
                    {post.readTime}
                  </span>
                </div>
                <h3 className="text-base font-medium text-foreground leading-snug mb-3 line-clamp-3 group-hover:text-primary transition-colors">
                  {post.title}
                </h3>
                <p className="text-xs text-muted-foreground leading-relaxed line-clamp-2 mt-auto">
                  {post.excerpt}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
