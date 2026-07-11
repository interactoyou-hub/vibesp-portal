import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/api/"],
    },
    sitemap: "https://thiagovibesp-portal.vercel.app/sitemap.xml",
    host: "https://thiagovibesp-portal.vercel.app",
  };
}
