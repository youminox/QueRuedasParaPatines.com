import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ClusterHubView from "@/components/ClusterHubView";
import { getPublishedArticlesByCluster } from "@/lib/articles";
import { getClusterById, SITE_URL } from "@/lib/site";

export const revalidate = 86400;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ cluster: string; page: string }>;
}): Promise<Metadata> {
  const { cluster: id, page } = await params;
  const meta = getClusterById(id);
  if (!meta) return {};
  const pageNum = Math.max(1, Number(page) || 1);
  return {
    title: `${meta.seoTitle} — Página ${pageNum}`,
    description: meta.seoDescription,
    alternates: { canonical: `${SITE_URL}/categoria/${meta.id}/pagina/${pageNum}/` },
    robots: { index: true, follow: true },
  };
}

export default async function ClusterPaginatedPage({
  params,
}: {
  params: Promise<{ cluster: string; page: string }>;
}) {
  const { cluster: id, page } = await params;
  const meta = getClusterById(id);
  if (!meta) notFound();
  const pageNum = Math.max(1, Number(page) || 1);
  const articles = getPublishedArticlesByCluster(meta.id);

  return (
    <ClusterHubView
      title={meta.name}
      subtitle={meta.description}
      badge={`${meta.icon} ${meta.badge}`}
      articles={articles}
      currentPage={pageNum}
      basePath={`/categoria/${meta.id}`}
    />
  );
}
