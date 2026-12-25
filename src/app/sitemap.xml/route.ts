import { SITE_URL } from "@/lib/site";

export const revalidate = 86400;

export async function GET() {
  return Response.redirect(`${SITE_URL}/sitemap-index.xml`, 301);
}
