import { Header } from "@/components/portal/header";
import { Hero } from "@/components/portal/hero";
import { TrustBar } from "@/components/portal/trust-bar";
import { FeaturedProducts } from "@/components/portal/featured-products";
import { CategoryGrid } from "@/components/portal/category-grid";
import { BlogGrid } from "@/components/portal/blog-grid";
import { ProductShowcase } from "@/components/portal/product-showcase";
import { Testimonials } from "@/components/portal/testimonials";
import { CTASection } from "@/components/portal/cta-section";
import { Footer } from "@/components/portal/footer";
import { DownloadBanner } from "@/components/portal/download-banner";
import { products, categories, categoryLabels } from "@/data/products";
import { blogPosts } from "@/data/blog-posts";

const SITE_URL = "https://thiagovibesp-portal.vercel.app";

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: "Vibesp Creative",
      alternateName: "ThiagoVibespCreative",
      url: SITE_URL,
      logo: `${SITE_URL}/logo.png`,
      description:
        "Professional cinema LUTs and color grading presets for filmmakers worldwide.",
      founder: {
        "@type": "Person",
        name: "Thiago Vibesp",
        jobTitle: "Senior Colorist",
      },
      address: {
        "@type": "PostalAddress",
        addressLocality: "Los Angeles",
        addressRegion: "California",
        addressCountry: "United States",
      },
      sameAs: [
        "https://etsy.com/shop/thiagovibespcreative",
        "https://thiagovibesp.com",
        "https://instagram.com/withvibesp",
        "https://facebook.com/thiagovibespcreative",
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: "Vibesp Creative — Cinema LUTs & Color Grading Presets",
      description:
        "310+ professional cinema LUTs for BMPCC, Sony S-Log, ARRI Alexa, RED, Canon, Panasonic & DJI drones.",
      publisher: { "@id": `${SITE_URL}/#organization` },
      potentialAction: {
        "@type": "SearchAction",
        target: `${SITE_URL}/?q={search_term_string}`,
        "query-input": "required name=search_term_string",
      },
    },
    {
      "@type": "Store",
      "@id": `${SITE_URL}/#store`,
      name: "Vibesp Creative",
      url: "https://etsy.com/shop/thiagovibespcreative",
      parentOrganization: { "@id": `${SITE_URL}/#organization` },
      aggregateRating: {
        "@type": "AggregateRating",
        ratingValue: "4.5",
        reviewCount: "118",
        bestRating: "5",
        worstRating: "1",
      },
      offers: {
        "@type": "AggregateOffer",
        priceCurrency: "USD",
        offerCount: products.length.toString(),
      },
    },
    {
      "@type": "ItemList",
      name: "Cinema LUT Packs",
      itemListElement: products.slice(0, 20).map((p, i) => ({
        "@type": "ListItem",
        position: i + 1,
        item: {
          "@type": "Product",
          name: p.title,
          description: p.description,
          image: p.image,
          category: p.categoryLabel,
          url: p.etsyUrl,
          brand: { "@type": "Brand", name: "Vibesp Creative" },
          offers: {
            "@type": "Offer",
            url: p.etsyUrl,
            availability: "https://schema.org/InStock",
            priceCurrency: "USD",
          },
        },
      })),
    },
    {
      "@type": "Blog",
      "@id": `${SITE_URL}/#blog`,
      name: "The Cinematic Journal",
      description:
        "In-depth guides on cinematic color grading, LUT workflows, and camera color science.",
      url: `${SITE_URL}/#blog`,
      publisher: { "@id": `${SITE_URL}/#organization` },
      blogPost: blogPosts.map((post) => ({
        "@type": "BlogPosting",
        headline: post.title,
        description: post.excerpt,
        datePublished: post.date,
        dateModified: post.date,
        articleSection: post.category,
        keywords: post.tags.join(", "),
        timeRequired: `PT${post.readTime.replace(/\D/g, "")}M`,
        url: `${SITE_URL}/blog/${post.slug}`,
        author: {
          "@type": "Person",
          name: "Thiago Vibesp",
          url: "https://thiagovibesp.com/about",
        },
        publisher: { "@id": `${SITE_URL}/#organization` },
      })),
    },
  ],
};

export default function Home() {
  const featured = products.slice(0, 8);
  const popularCategories = categories.slice(0, 6);

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Header />
      <main className="flex-1">
        <DownloadBanner />
        <Hero />
        <TrustBar />
        <CategoryGrid
          categories={popularCategories}
          categoryLabels={categoryLabels}
          products={products}
        />
        <FeaturedProducts products={featured} />
        <BlogGrid posts={blogPosts.slice(0, 6)} />
        <ProductShowcase products={products.slice(8, 20)} />
        <Testimonials />
        <CTASection />
      </main>
      <Footer />
    </div>
  );
}
