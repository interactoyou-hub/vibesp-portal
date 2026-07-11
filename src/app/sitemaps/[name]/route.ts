// Dynamic sitemap chunk handler - serves /sitemaps/[name].xml
// e.g. /sitemaps/static.xml, /sitemaps/products.xml, /sitemaps/brand-model-look-usecase-1.xml
import { getAllSitemapChunks } from "@/lib/sitemap-generator";

export const revalidate = 3600;
export const dynamic = "force-dynamic";

interface Params {
  params: Promise<{ name: string }>;
}

export async function GET(_req: Request, { params }: Params) {
  const { name } = await params;
  const chunks = getAllSitemapChunks();
  const chunk = chunks.find((c) => c.name === name);

  if (!chunk) {
    return new Response("Sitemap not found", { status: 404 });
  }

  const urls = chunk.urls
    .map(
      (u) => `    <url>
      <loc>${u.url}</loc>
      <lastmod>${u.lastModified.toISOString()}</lastmod>
      <changefreq>${u.changeFrequency}</changefreq>
      <priority>${u.priority.toFixed(1)}</priority>
    </url>`
    )
    .join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>`;

  return new Response(xml, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=3600",
    },
  });
}
