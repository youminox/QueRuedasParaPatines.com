import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ClusterHubView from "@/components/ClusterHubView";
import { getPublishedArticlesByCluster } from "@/lib/articles";
import { CLUSTERS, getClusterById, SITE_URL } from "@/lib/site";

export const revalidate = 86400;

export function generateStaticParams() {
  return CLUSTERS.map((c) => ({ cluster: c.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ cluster: string }>;
}): Promise<Metadata> {
  const { cluster: id } = await params;
  const meta = getClusterById(id);
  if (!meta) return {};
  return {
    title: meta.seoTitle,
    description: meta.seoDescription,
    alternates: { canonical: `${SITE_URL}/categoria/${meta.id}/` },
  };
}

export default async function ClusterPage({
  params,
}: {
  params: Promise<{ cluster: string }>;
}) {
  const { cluster: id } = await params;
  const meta = getClusterById(id);
  if (!meta) notFound();
  const articles = getPublishedArticlesByCluster(meta.id);

  return (
    <ClusterHubView
      title={meta.name}
      subtitle={meta.description}
      badge={`${meta.icon} ${meta.badge}`}
      articles={articles}
      currentPage={1}
      basePath={`/categoria/${meta.id}`}
    />
  );
}
