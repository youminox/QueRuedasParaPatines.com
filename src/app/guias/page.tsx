import type { Metadata } from "next";
import ClusterHubView from "@/components/ClusterHubView";
import { getPublishedArticleIndex } from "@/lib/articles";
import { SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: `Todas las Guías y Comparativas de Patines y Ruedas`,
  description: `Índice paginado de todas las comparativas de ruedas, patines en línea y quad, rodamientos, protecciones y guías técnicas publicadas en ${SITE_DOMAIN}.`,
  alternates: { canonical: `${SITE_URL}/guias/` },
};

export default function GuiasPage() {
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
      currentPage={1}
      basePath="/guias"
    />
  );
}
