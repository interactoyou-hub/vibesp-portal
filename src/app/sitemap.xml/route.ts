// Sitemap index - points to all individual sitemap files
import { getAllSitemapChunks } from "@/lib/sitemap-generator";

const SITE_URL = "https://thiagovibesp-portal.vercel.app";

export const revalidate = 3600; // revalidate every hour

export async function GET() {
  const chunks = getAllSitemapChunks();

  const urls = chunks
    .map((chunk) => {
      const lastMod = new Date().toISOString();
      return `    <sitemap>
      <loc>${SITE_URL}/sitemaps/${chunk.name}</loc>
      <lastmod>${lastMod}</lastmod>
    </sitemap>`;
    })
    .join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</sitemapindex>`;

  return new Response(xml, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=3600",
    },
  });
}
