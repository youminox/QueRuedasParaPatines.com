import type { Metadata } from "next";
import Link from "next/link";
import { getPublishedArticleIndex } from "@/lib/articles";
import { CLUSTERS, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: `Mapa del Sitio — Todas las Guías y Categorías Activas`,
  description: `Índice HTML rastreable de ${SITE_DOMAIN}: portada, selector interactivo de ruedas y comparador de configuraciones, 8 categorías especializadas y todas las guías publicadas hoy.`,
  alternates: { canonical: `${SITE_URL}/mapa-del-sitio/` },
};

export default function MapaDelSitioPage() {
  const published = getPublishedArticleIndex();

  return (
    <section className="py-12 sm:py-16">
      <div className="wrap max-w-5xl">
        <div className="rounded-[2.25rem] bg-[#eeb892] p-7 sm:p-10">
          <span className="inline-flex rounded-full bg-[#221814] px-3.5 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-[#eeb892]">
            Índice HTML Completo
          </span>
          <h1 className="mt-3 font-display text-3xl font-black tracking-tight text-[#221814] sm:text-5xl">
            Mapa del Sitio de {SITE_DOMAIN}
          </h1>
          <p className="mt-3 max-w-3xl text-sm sm:text-base text-[#3a2821]">
            Acceso directo a la portada, el selector interactivo de ruedas y comparador de configuraciones, las 8 categorías técnicas, las páginas editoriales y los {published.length} artículos activos publicados hoy.
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          <div className="rounded-3xl border border-[#e6d4c3] bg-white p-6">
            <h2 className="font-display text-xl font-black text-[#221814]">
              Páginas Principales y Herramientas
            </h2>
            <ul className="mt-4 space-y-2 text-sm font-semibold text-[#543d33]">
              <li><Link href="/" className="hover:text-[#c85a32] underline">Portada — {SITE_DOMAIN}</Link></li>
              <li><Link href="/selector/" className="hover:text-[#c85a32] underline">Selector Interactivo de Ruedas y Comparador de Setups</Link></li>
              <li><Link href="/guias/" className="hover:text-[#c85a32] underline">Índice General de Guías y Comparativas</Link></li>
              <li><Link href="/sobre-nosotros/" className="hover:text-[#c85a32] underline">Sobre Nosotros y Metodología Editorial</Link></li>
              <li><Link href="/carlos-eden-lingan-borja/" className="hover:text-[#c85a32] underline">Propietario Editorial — CARLOS EDEN LINGAN BORJA</Link></li>
              <li><Link href="/aviso-afiliados-amazon/" className="hover:text-[#c85a32] underline">Aviso de Afiliados de Amazon</Link></li>
              <li><Link href="/politica-de-privacidad/" className="hover:text-[#c85a32] underline">Política de Privacidad</Link></li>
              <li><Link href="/terminos-y-condiciones/" className="hover:text-[#c85a32] underline">Términos y Condiciones</Link></li>
              <li><Link href="/aviso-legal/" className="hover:text-[#c85a32] underline">Aviso Legal y Contacto</Link></li>
            </ul>
          </div>

          <div className="rounded-3xl border border-[#e6d4c3] bg-white p-6">
            <h2 className="font-display text-xl font-black text-[#221814]">
              Las 8 Categorías Especializadas
            </h2>
            <ul className="mt-4 space-y-2 text-sm font-semibold text-[#543d33]">
              {CLUSTERS.map((c) => (
                <li key={c.id}>
                  <Link href={`/categoria/${c.id}/`} className="hover:text-[#c85a32] underline">
                    {c.icon} {c.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 space-y-8">
          {CLUSTERS.map((cluster) => {
            const items = published.filter((a) => a.cluster === cluster.id);
            if (!items.length) return null;
            return (
              <div key={cluster.id} className="rounded-3xl border border-[#e6d4c3] bg-white p-6">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#f0e3d6] pb-3">
                  <h2 className="font-display text-xl font-black text-[#221814]">
                    <Link href={`/categoria/${cluster.id}/`} className="hover:text-[#c85a32]">
                      {cluster.icon} {cluster.name}
                    </Link>
                  </h2>
                  <span className="rounded-full bg-[#faf4ee] px-3 py-1 font-mono text-xs font-bold text-[#543d33]">
                    {items.length} activas
                  </span>
                </div>
                <ul className="mt-4 grid gap-2.5 sm:grid-cols-2 text-xs font-semibold text-[#3a2821]">
                  {items.map((a) => (
                    <li key={a.slug}>
                      <Link href={`/${a.slug}/`} className="hover:text-[#c85a32] hover:underline">
                        {a.type === "transactional" ? "★ " : "• "}
                        {a.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
