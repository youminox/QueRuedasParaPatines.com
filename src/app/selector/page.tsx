import type { Metadata } from "next";
import WheelCompatibilitySelector from "@/components/WheelCompatibilitySelector";
import { getPublishedArticleIndex } from "@/lib/articles";
import { SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: `Selector de Ruedas Compatibles y Comparador de Configuraciones`,
  description: `Encuentra el diámetro máximo, dureza Shore A y rodamientos compatibles para tus patines en línea o quad en ${SITE_DOMAIN}, y compara setups por velocidad, estabilidad y comodidad.`,
  alternates: { canonical: `${SITE_URL}/selector/` },
};

export default function SelectorPage() {
  const publishedSlugs = getPublishedArticleIndex().map((a) => a.slug);

  return (
    <div className="pt-4">
      <WheelCompatibilitySelector publishedSlugs={publishedSlugs} initialTab="selector" />
    </div>
  );
}
