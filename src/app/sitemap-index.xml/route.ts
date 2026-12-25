import { getPublishedArticleIndex } from "@/lib/articles";
import { LAUNCH_DATE_ISO, SITE_URL } from "@/lib/site";

export const revalidate = 86400;

function maxDate(dates: string[]): string {
  const valid = dates.filter(Boolean).sort();
  return valid[valid.length - 1] || LAUNCH_DATE_ISO;
}

export async function GET() {
  const published = getPublishedArticleIndex();
  const transLastMod = maxDate(
    published.filter((a) => a.type === "transactional").map((a) => a.updatedAt || a.releaseAt)
  );
  const infoLastMod = maxDate(
    published.filter((a) => a.type === "informational").map((a) => a.updatedAt || a.releaseAt)
  );
  const coreLastMod = maxDate([LAUNCH_DATE_ISO, transLastMod, infoLastMod]);

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <sitemap>
    <loc>${SITE_URL}/sitemaps/core.xml</loc>
    <lastmod>${coreLastMod}</lastmod>
  </sitemap>
  <sitemap>
    <loc>${SITE_URL}/sitemaps/comparativas.xml</loc>
    <lastmod>${transLastMod}</lastmod>
  </sitemap>
  <sitemap>
    <loc>${SITE_URL}/sitemaps/guias.xml</loc>
    <lastmod>${infoLastMod}</lastmod>
  </sitemap>
</sitemapindex>`;

  return new Response(xml, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, s-maxage=86400, stale-while-revalidate=3600",
    },
  });
}
