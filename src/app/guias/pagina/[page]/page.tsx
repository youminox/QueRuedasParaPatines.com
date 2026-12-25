import type { Metadata } from "next";
import ClusterHubView from "@/components/ClusterHubView";
import { getPublishedArticleIndex } from "@/lib/articles";
import { SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const revalidate = 86400;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ page: string }>;
}): Promise<Metadata> {
  const { page } = await params;
  const pageNum = Math.max(1, Number(page) || 1);
  return {
    title: `Guías y Comparativas de Patines — Página ${pageNum}`,
    description: `Listado de artículos técnicos y comparativas de patinaje en ${SITE_DOMAIN}, página ${pageNum}.`,
    alternates: { canonical: `${SITE_URL}/guias/pagina/${pageNum}/` },
  };
}

export default async function GuiasPaginatedPage({
  params,
}: {
  params: Promise<{ page: string }>;
}) {
  const { page } = await params;
  const pageNum = Math.max(1, Number(page) || 1);
  const articles = getPublishedArticleIndex().sort((a, b) => {
    if (a.type !== b.type) return a.type === "transactional" ? -1 : 1;
    if (a.requiresImage !== b.requiresImage) return a.requiresImage ? -1 : 1;
    return b.releaseAt.localeCompare(a.releaseAt);
  });

  return (
    <ClusterHubView
      title="Guías Técnicas y Comparativas de Patinaje"
      subtitle="Explora todas las reseñas de ruedas, patines en línea y 4 ruedas, rodamientos, protecciones y tutoriales de mantenimiento y aprendizaje activos hoy."
      badge="Biblioteca Técnica · Línea y Quad"
      articles={articles}
      currentPage={pageNum}
      basePath="/guias"
    />
  );
}
