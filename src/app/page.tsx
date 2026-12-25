import type { Metadata } from "next";
import Link from "next/link";
import {
  getFeaturedInformationalArticles,
  getFeaturedTransactionalArticlesWithImages,
  getPublishedArticleIndex,
} from "@/lib/articles";
import { CLUSTERS, LEGAL_OWNER, SITE_DOMAIN, SITE_NAME, SITE_URL } from "@/lib/site";
import { SUBTYPE_LABELS } from "@/lib/types";
import HeroJunoStage from "@/components/home/HeroJunoStage";
import CurvedMarqueeDivider from "@/components/home/CurvedMarqueeDivider";
import StickyWheelScrollSection from "@/components/home/StickyWheelScrollSection";
import DisciplineLineupShowcase from "@/components/home/DisciplineLineupShowcase";
import WheelCompatibilitySelector from "@/components/WheelCompatibilitySelector";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: `${SITE_DOMAIN} — ¿Qué Ruedas Llevan tus Patines? Selector y Comparador`,
  description:
    "Selector interactivo de ruedas compatibles para patines en línea y tradicionales de 4 ruedas (quad) según modelo, diámetro, dureza Shore A y superficie, más comparativas reales en Amazon.",
  alternates: { canonical: `${SITE_URL}/` },
  openGraph: {
    type: "website",
    locale: "es_ES",
    url: `${SITE_URL}/`,
    title: `${SITE_DOMAIN} — Selector de Ruedas para Patines y Comparativas`,
    description:
      "Guía técnica en español para elegir ruedas, patines Rollerblade, Powerslide, FR Skates, K2, Impala y Moxi, rodamientos 608/627 y protecciones homologadas.",
  },
};

const HOME_FAQS = [
  {
    q: "¿Cómo sé cuál es el diámetro máximo de rueda que cabe en mis patines en línea?",
    a: "Mira el lateral de la guía (chasis/frame): casi todos los fabricantes graban la medida exacta como 'MAX 80mm' o '243mm / 4x80'. Si no aparece impresa, mide el diámetro de tus ruedas actuales en milímetros y verifica el espacio libre hasta el tornillo central y la suela de la bota. Nunca montes ruedas más grandes que el límite de tu guía porque rozarán al girar.",
  },
  {
    q: "¿Qué dureza de ruedas (Shore A) conviene elegir para patinar en asfalto exterior?",
    a: "En patines en línea urbanos, el punto dulce para asfalto es 84A–86A con uretano SHR (como Rollerblade Hydrogen 85A), equilibrando agarre, rebote y resistencia a derrapes. En patines tradicionales de 4 ruedas (quad), las superficies rugosas piden ruedas mucho más blandas de 78A (como Radar Energy o Atom Pulse) para absorber grietas y vibraciones.",
  },
  {
    q: "¿Los rodamientos 608 sirven para cualquier rueda de patín en línea o quad?",
    a: "Sirven para el 95% de patines en línea y quad recreativos/urbanos (eje de 8 mm, o eje de 6 mm usando separadores escalonados de 6 mm). La gran excepción son las planchas de patinaje artístico italiano (como Roll-Line), que emplean ejes más finos de 7 mm y requieren obligatoriamente rodamientos 627.",
  },
  {
    q: "¿Cuándo conviene pasar de 4 ruedas de 80 mm a un triskate de 3×110 mm?",
    a: "Cuando ya dominas el equilibrio sobre un solo pie, el freno en T y el control en bajadas, y buscas hacer rutas urbanas más largas superando adoquines y grietas con menos esfuerzo. Para principiantes, saltos técnicos o máxima estabilidad lateral, una configuración 4×80 mm sigue siendo más segura y fácil de controlar.",
  },
];

export default function HomePage() {
  const published = getPublishedArticleIndex();
  const featuredWithPhotos = getFeaturedTransactionalArticlesWithImages(20);
  const featuredInfos = getFeaturedInformationalArticles(8);
  const publishedSlugs = published.map((a) => a.slug);

  const countByCluster = new Map<string, number>();
  for (const a of published) {
    countByCluster.set(a.cluster, (countByCluster.get(a.cluster) || 0) + 1);
  }

  const homeSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: `${SITE_URL}/`,
        name: SITE_NAME,
        alternateName: SITE_DOMAIN,
        inLanguage: "es",
      },
      {
        "@type": "Organization",
        "@id": `${SITE_URL}/#organization`,
        name: SITE_NAME,
        url: `${SITE_URL}/`,
        founder: {
          "@type": "Person",
          name: LEGAL_OWNER.name,
          alternateName: "Charlie Lingan",
          url: `${SITE_URL}/carlos-eden-lingan-borja/`,
        },
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homeSchema) }}
      />

      {/* 1. Hero Juno ("Protein Iced Tea") Adapted to Urethane Skate Wheels */}
      <HeroJunoStage
        activeCount={published.length}
        imagesCount={featuredWithPhotos.length}
      />

      {/* 2. Curved Arched Asphalt Marquee Divider */}
      <CurvedMarqueeDivider />

      {/* 3. Interactive Wheel Compatibility Selector & Setup Performance Comparator */}
      <WheelCompatibilitySelector publishedSlugs={publishedSlugs} />

      {/* 4. Juno Sticky Rotating Wheel + Flowing White Wave + 4 Alternating Tilted Cards */}
      <StickyWheelScrollSection />

      {/* 5. Juno 3-Pillar Discipline Showcase */}
      <DisciplineLineupShowcase />

      {/* 6. Mandatory Visual Gallery: EXCLUSIVELY the 20 Day-1 Transactional Articles with Real WebP Photos */}
      {featuredWithPhotos.length > 0 && (
        <section
          id="analisis-visuales"
          className="scroll-mt-20 border-y border-[#e6d4c3] bg-white py-16 sm:py-24"
        >
          <div className="wrap">
            <div className="reveal flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div className="max-w-2xl">
                <span className="font-script-note text-2xl font-bold text-[#c85a32]">
                  selección editorial con análisis real
                </span>
                <h2 className="mt-1 font-display text-3xl font-black tracking-tight text-[#221814] sm:text-5xl">
                  Rankings y Análisis Destacados en Amazon
                </h2>
                <p className="mt-2.5 text-sm sm:text-base text-[#543d33]">
                  Comparativas técnicas y reseñas a fondo de los modelos mejor valorados en Amazon España y USA/Latinoamérica: ruedas Hydrogen, Radar Energy, Atom Pulse, patines Rollerblade, Powerslide, FR Skates, K2, rodamientos Bones Reds y protecciones homologadas.
                </p>
              </div>
              <Link
                href="/guias/"
                className="inline-flex items-center gap-2 rounded-full bg-[#221814] px-5 py-2.5 text-xs font-extrabold text-[#faf4ee] hover:bg-[#3d2922] self-start"
              >
                Ver todas las guías →
              </Link>
            </div>

            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {featuredWithPhotos.map((item) => (
                <Link
                  key={item.slug}
                  href={`/${item.slug}/`}
                  className="qrpp-card group flex flex-col overflow-hidden rounded-3xl border border-[#e6d4c3] bg-[#faf4ee]/55"
                >
                  <div className="relative overflow-hidden bg-[#eeb892]/30">
                    <img
                      src={item.image!}
                      alt={item.imageAlt || item.title}
                      width={item.imageWidth || 840}
                      height={item.imageHeight || 560}
                      loading="lazy"
                      className="aspect-[3/2] w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                    {item.transactionalSubtype && (
                      <span className="absolute left-3 top-3 rounded-full bg-[#221814]/90 px-2.5 py-1 font-mono text-[10px] font-extrabold uppercase text-[#eeb892]">
                        {SUBTYPE_LABELS[item.transactionalSubtype]}
                      </span>
                    )}
                  </div>
                  <div className="flex flex-1 flex-col justify-between p-4">
                    <div>
                      <h3 className="font-display text-base font-black leading-snug text-[#221814] group-hover:text-[#c85a32] transition-colors">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-xs leading-relaxed text-[#543d33] line-clamp-2">
                        {item.metaDescription}
                      </p>
                    </div>
                    <div className="mt-4 flex items-center justify-between border-t border-[#e6d4c3] pt-3 text-[11px] font-bold text-[#221814]">
                      <span>{item.readTime}</span>
                      <span className="group-hover:translate-x-0.5 transition-transform">
                        Ver análisis →
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 7. 8 Thematic Cluster Hubs Bento Grid (<= 2 clicks from Home) */}
      <section id="categorias" className="scroll-mt-20 py-16 sm:py-24">
        <div className="wrap">
          <div className="reveal max-w-2xl">
            <span className="font-script-note text-2xl font-bold text-[#c85a32]">
              arquitectura por silos técnicos
            </span>
            <h2 className="mt-1 font-display text-3xl font-black tracking-tight text-[#221814] sm:text-5xl">
              Explora las 8 Categorías Especializadas
            </h2>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {CLUSTERS.map((c) => (
              <Link
                key={c.id}
                href={`/categoria/${c.id}/`}
                className="qrpp-card group flex flex-col justify-between rounded-3xl border border-[#e6d4c3] bg-white p-6"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#eeb892]/50 text-xl">
                      {c.icon}
                    </span>
                    <span className="rounded-full bg-[#faf4ee] px-3 py-1 font-mono text-[11px] font-bold text-[#543d33]">
                      {countByCluster.get(c.id) || 0} activas
                    </span>
                  </div>
                  <h3 className="mt-4 font-display text-lg font-black leading-snug text-[#221814] group-hover:text-[#c85a32] transition-colors">
                    {c.name}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#543d33]">
                    {c.description}
                  </p>
                </div>
                <p className="mt-4 border-t border-[#f0e3d6] pt-3 font-mono text-[10px] font-bold text-[#8c4a2b]">
                  {c.badge}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Featured Trending Informational Guides */}
      {featuredInfos.length > 0 && (
        <section id="guias" className="scroll-mt-20 border-t border-[#e6d4c3] bg-[#f6ebe0]/70 py-16 sm:py-24">
          <div className="wrap">
            <div className="reveal flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div className="max-w-2xl">
                <span className="font-script-note text-2xl font-bold text-[#c85a32]">
                  consultas en tendencia en Google
                </span>
                <h2 className="mt-1 font-display text-3xl font-black tracking-tight text-[#221814] sm:text-5xl">
                  Guías Técnicas: Mantenimiento, Compatibilidad y Aprendizaje
                </h2>
              </div>
              <Link
                href="/guias/"
                className="rounded-full border border-[#221814]/20 bg-white px-5 py-2.5 text-xs font-extrabold text-[#221814] hover:border-[#221814] self-start"
              >
                Explorar índice completo →
              </Link>
            </div>

            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {featuredInfos.map((info) => (
                <Link
                  key={info.slug}
                  href={`/${info.slug}/`}
                  className="qrpp-card group flex flex-col justify-between rounded-3xl border border-[#e6d4c3] bg-white p-5"
                >
                  <div>
                    <span className="rounded-full bg-[#faf4ee] px-2.5 py-1 font-mono text-[10px] font-bold uppercase text-[#c85a32]">
                      Guía Técnica
                    </span>
                    <h3 className="mt-3 font-display text-base font-black leading-snug text-[#221814] group-hover:text-[#c85a32] transition-colors">
                      {info.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-[#543d33] line-clamp-3">
                      {info.metaDescription}
                    </p>
                  </div>
                  <div className="mt-4 flex items-center justify-between border-t border-[#f0e3d6] pt-3 text-[11px] font-bold text-[#221814]">
                    <span>{info.readTime}</span>
                    <span>Leer guía →</span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 9. Home Technical FAQs */}
      <section className="py-16 sm:py-24">
        <div className="wrap max-w-4xl">
          <div className="text-center reveal">
            <span className="font-script-note text-2xl font-bold text-[#c85a32]">
              dudas frecuentes de taller y compra
            </span>
            <h2 className="mt-1 font-display text-3xl font-black tracking-tight text-[#221814] sm:text-5xl">
              Preguntas Clave sobre Ruedas y Patines
            </h2>
          </div>

          <div className="mt-10 space-y-3">
            {HOME_FAQS.map((faq) => (
              <details
                key={faq.q}
                className="group rounded-3xl border border-[#e6d4c3] bg-white p-5 sm:p-6"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-base sm:text-lg font-black text-[#221814]">
                  <span>{faq.q}</span>
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#f6ebe0] text-sm font-black text-[#221814] group-open:rotate-45 transition-transform">
                    +
                  </span>
                </summary>
                <p className="mt-3 border-t border-[#f0e3d6] pt-3 text-sm leading-relaxed text-[#543d33]">
                  {faq.a}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
