import { getPublishedArticleIndex } from "@/lib/articles";
import { CLUSTERS, LAUNCH_DATE_ISO, SITE_URL } from "@/lib/site";

export const revalidate = 86400;

function escapeXml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function buildUrlSet(entries: { loc: string; lastmod: string; priority: string }[]): string {
  const body = entries
    .map(
      (e) => `  <url>
    <loc>${escapeXml(e.loc)}</loc>
    <lastmod>${escapeXml(e.lastmod)}</lastmod>
    <priority>${e.priority}</priority>
  </url>`
    )
    .join("\n");

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${body}
</urlset>`;
}

export async function GET(
  _req: Request,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;
  const cleanId = id.replace(/\.xml$/i, "");
  const published = getPublishedArticleIndex();

  let entries: { loc: string; lastmod: string; priority: string }[] = [];

  if (cleanId === "core") {
    const latestAll =
      published
        .map((a) => a.updatedAt || a.releaseAt)
        .filter(Boolean)
        .sort()
        .pop() || LAUNCH_DATE_ISO;

    const staticPaths = [
      { path: "/", priority: "1.0", lastmod: latestAll },
      { path: "/selector/", priority: "0.95", lastmod: latestAll },
      { path: "/guias/", priority: "0.85", lastmod: latestAll },
      { path: "/mapa-del-sitio/", priority: "0.80", lastmod: latestAll },
      { path: "/carlos-eden-lingan-borja/", priority: "0.75", lastmod: LAUNCH_DATE_ISO },
      { path: "/sobre-nosotros/", priority: "0.70", lastmod: LAUNCH_DATE_ISO },
      { path: "/aviso-afiliados-amazon/", priority: "0.40", lastmod: LAUNCH_DATE_ISO },
      { path: "/politica-de-privacidad/", priority: "0.40", lastmod: LAUNCH_DATE_ISO },
      { path: "/terminos-y-condiciones/", priority: "0.40", lastmod: LAUNCH_DATE_ISO },
      { path: "/aviso-legal/", priority: "0.40", lastmod: LAUNCH_DATE_ISO },
    ];

    entries = [
      ...staticPaths.map((s) => ({
        loc: `${SITE_URL}${s.path}`,
        lastmod: s.lastmod,
        priority: s.priority,
      })),
      ...CLUSTERS.map((c) => {
        const latestCluster =
          published
            .filter((a) => a.cluster === c.id)
            .map((a) => a.updatedAt || a.releaseAt)
            .sort()
            .pop() || LAUNCH_DATE_ISO;
        return {
          loc: `${SITE_URL}/categoria/${c.id}/`,
          lastmod: latestCluster,
          priority: "0.85",
        };
      }),
    ];
  } else if (cleanId === "comparativas") {
    entries = published
      .filter((a) => a.type === "transactional")
      .map((a) => ({
        loc: `${SITE_URL}/${a.slug}/`,
        lastmod: a.updatedAt || a.releaseAt || LAUNCH_DATE_ISO,
        priority: a.requiresImage ? "0.90" : "0.80",
      }));
  } else if (cleanId === "guias") {
    entries = published
      .filter((a) => a.type === "informational")
      .map((a) => ({
        loc: `${SITE_URL}/${a.slug}/`,
        lastmod: a.updatedAt || a.releaseAt || LAUNCH_DATE_ISO,
        priority: "0.75",
      }));
  } else {
    return new Response("Not Found", { status: 404 });
  }

  return new Response(buildUrlSet(entries), {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, s-maxage=86400, stale-while-revalidate=3600",
    },
  });
}
