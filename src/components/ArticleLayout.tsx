import Link from "next/link";
import ReadingProgress from "@/components/ReadingProgress";
import AmazonProductCard from "@/components/AmazonProductCard";
import { getClusterById, LEGAL_OWNER, SITE_NAME, SITE_URL } from "@/lib/site";
import { SUBTYPE_LABELS, type ArticleCardDTO, type ArticleData } from "@/lib/types";

function slugifyId(text: string, idx: number): string {
  const base = text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 48);
  return base || `seccion-${idx + 1}`;
}

export default function ArticleLayout({
  article,
  related,
  isPublished,
}: {
  article: ArticleData;
  related: ArticleCardDTO[];
  isPublished: boolean;
}) {
  const cluster = getClusterById(article.cluster);
  const showImage = Boolean(article.type === "transactional" && article.requiresImage && article.image);

  const tocItems: { id: string; label: string }[] = [];
  if (article.comparisonTable?.rows?.length) {
    tocItems.push({ id: "tabla-comparativa", label: "Tabla comparativa rápida" });
  }
  if (article.products && article.products.length > 0) {
    tocItems.push({
      id: "modelos-analizados",
      label:
        article.type === "transactional"
          ? article.transactionalSubtype === "single-product"
            ? "Análisis del modelo y alternativas"
            : "Modelos recomendados en Amazon"
          : "Equipamiento y recambios recomendados",
    });
  }
  article.sections.forEach((sec, idx) => {
    tocItems.push({ id: sec.id || slugifyId(sec.heading, idx), label: sec.heading });
  });
  if (article.buyersGuide?.heading) {
    tocItems.push({ id: "guia-de-compra", label: article.buyersGuide.heading });
  }
  if (article.faqs?.length) {
    tocItems.push({ id: "preguntas-frecuentes", label: "Preguntas frecuentes" });
  }

  const canonicalUrl = `${SITE_URL}/${article.slug}/`;
  const schemaGraph: Record<string, unknown>[] = [
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Inicio", item: `${SITE_URL}/` },
        ...(cluster
          ? [
              {
                "@type": "ListItem",
                position: 2,
                name: cluster.shortName,
                item: `${SITE_URL}/categoria/${cluster.id}/`,
              },
              { "@type": "ListItem", position: 3, name: article.title, item: canonicalUrl },
            ]
          : [{ "@type": "ListItem", position: 2, name: article.title, item: canonicalUrl }]),
      ],
    },
    {
      "@type": "Article",
      headline: article.title,
      description: article.metaDescription,
      inLanguage: "es",
      datePublished: article.publishedAt || article.releaseAt,
      dateModified: article.updatedAt || article.releaseAt,
      mainEntityOfPage: canonicalUrl,
      ...(showImage && article.image ? { image: [`${SITE_URL}${article.image}`] } : {}),
      author: {
        "@type": "Person",
        name: LEGAL_OWNER.name,
        alternateName: "Charlie Lingan",
        url: `${SITE_URL}/carlos-eden-lingan-borja/`,
      },
      publisher: {
        "@type": "Organization",
        name: SITE_NAME,
        url: `${SITE_URL}/`,
      },
    },
  ];

  if (
    article.type === "transactional" &&
    article.products &&
    article.products.length > 1 &&
    (article.transactionalSubtype === "top-ranking" ||
      article.transactionalSubtype === "product-type" ||
      article.transactionalSubtype === "brand" ||
      article.transactionalSubtype === "vs-comparison")
  ) {
    schemaGraph.push({
      "@type": "ItemList",
      name: article.title,
      itemListOrder: "https://schema.org/ItemListOrderDescending",
      numberOfItems: article.products.length,
      itemListElement: article.products.map((p, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: p.name,
      })),
    });
  }

  return (
    <>
      <ReadingProgress />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({ "@context": "https://schema.org", "@graph": schemaGraph }),
        }}
      />

      <article className="pb-16">
        {/* Editorial Hero Header — Dual Variant (With Photo vs Typographic Without Photo) */}
        <header className="border-b border-[#221814]/10 bg-[#eeb892]/55 pt-8 pb-10 sm:pt-12 sm:pb-14">
          <div className="wrap">
            <nav aria-label="Migas de pan" className="flex flex-wrap items-center gap-2 text-xs font-semibold text-[#543d33]">
              <Link href="/" className="hover:text-[#221814]">
                Inicio
              </Link>
              <span>/</span>
              {cluster && (
                <>
                  <Link href={`/categoria/${cluster.id}/`} className="hover:text-[#221814]">
                    {cluster.shortName}
                  </Link>
                  <span>/</span>
                </>
              )}
              <span className="text-[#221814] line-clamp-1">{article.title}</span>
            </nav>

            <div className={`mt-6 grid gap-8 ${showImage ? "lg:grid-cols-12 lg:items-center" : "max-w-4xl"}`}>
              <div className={showImage ? "lg:col-span-7" : ""}>
                <div className="flex flex-wrap items-center gap-2">
                  {cluster && (
                    <Link
                      href={`/categoria/${cluster.id}/`}
                      className="rounded-full bg-[#221814] px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-[#eeb892]"
                    >
                      {cluster.icon} {cluster.shortName}
                    </Link>
                  )}
                  {article.type === "transactional" && article.transactionalSubtype ? (
                    <span className="rounded-full bg-white px-3 py-1 text-[11px] font-extrabold text-[#221814]">
                      {SUBTYPE_LABELS[article.transactionalSubtype]}
                    </span>
                  ) : (
                    <span className="rounded-full bg-white px-3 py-1 text-[11px] font-extrabold text-[#221814]">
                      Guía Técnica
                    </span>
                  )}
                  <span className="font-mono text-[11px] font-bold text-[#543d33]">
                    {article.readTime} · {article.releaseAt}
                  </span>
                  {!isPublished && (
                    <span className="rounded-full bg-amber-900 px-2.5 py-0.5 font-mono text-[10px] font-bold text-amber-100">
                      Programado ({article.releaseAt})
                    </span>
                  )}
                </div>

                <h1 className="mt-4 font-display text-3xl font-black leading-[1.08] tracking-tight text-[#221814] sm:text-5xl">
                  {article.title}
                </h1>

                <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#4a342a]">
                  {article.metaDescription}
                </p>

                {article.skateSpecBadge && (
                  <div className="mt-5 flex flex-wrap gap-2">
                    {article.skateSpecBadge.diameterMm && (
                      <span className="rounded-full border border-[#221814]/15 bg-white/85 px-3 py-1 font-mono text-[11px] font-bold text-[#221814]">
                        Diámetro: {article.skateSpecBadge.diameterMm}
                      </span>
                    )}
                    {article.skateSpecBadge.durometer && (
                      <span className="rounded-full border border-[#221814]/15 bg-white/85 px-3 py-1 font-mono text-[11px] font-bold text-[#221814]">
                        Dureza: {article.skateSpecBadge.durometer}
                      </span>
                    )}
                    {article.skateSpecBadge.skateType && (
                      <span className="rounded-full border border-[#221814]/15 bg-white/85 px-3 py-1 font-mono text-[11px] font-bold text-[#221814]">
                        Tipo: {article.skateSpecBadge.skateType}
                      </span>
                    )}
                    {article.skateSpecBadge.bearingStandard && (
                      <span className="rounded-full border border-[#221814]/15 bg-white/85 px-3 py-1 font-mono text-[11px] font-bold text-[#221814]">
                        Rodamiento: {article.skateSpecBadge.bearingStandard}
                      </span>
                    )}
                    {article.skateSpecBadge.idealSurface && (
                      <span className="rounded-full border border-[#221814]/15 bg-white/85 px-3 py-1 font-mono text-[11px] font-bold text-[#221814]">
                        Superficie: {article.skateSpecBadge.idealSurface}
                      </span>
                    )}
                  </div>
                )}
              </div>

              {showImage && article.image && (
                <div className="lg:col-span-5">
                  <div className="overflow-hidden rounded-[2rem] border-4 border-white bg-white shadow-xl">
                    <img
                      src={article.image}
                      alt={article.imageAlt || article.title}
                      width={article.imageWidth || 840}
                      height={article.imageHeight || 560}
                      className="aspect-[3/2] w-full object-cover"
                    />
                  </div>
                </div>
              )}
            </div>
          </div>
        </header>

        <div className="wrap mt-8 grid gap-10 lg:grid-cols-12">
          {/* Main Editorial Column */}
          <div className="lg:col-span-8 space-y-8">
            {/* Affiliate Disclosure Banner */}
            <div className="rounded-2xl border border-[#e6d4c3] bg-white px-4 py-3 text-xs leading-relaxed text-[#543d33]">
              <strong className="text-[#221814]">Transparencia editorial:</strong> Como Afiliado de Amazon,{" "}
              <strong>QueRuedasParaPatines.com</strong> puede recibir una comisión por compras elegibles en Amazon España y Amazon USA/Latinoamérica sin coste adicional para ti.{" "}
              <Link href="/aviso-afiliados-amazon/" className="font-bold text-[#c85a32] underline">
                Más detalles
              </Link>
              .
            </div>

            {/* Direct Answer / Quick Verdict Box (Featured Snippets & AI Overviews) */}
            <section className="rounded-3xl border-2 border-[#eeb892] bg-white p-6 shadow-xs">
              <span className="inline-flex rounded-full bg-[#221814] px-3 py-1 font-mono text-[10px] font-extrabold uppercase tracking-wider text-[#eeb892]">
                {article.type === "transactional" ? "Veredicto Rápido" : "Respuesta Directa"}
              </span>
              <p className="mt-3 text-[15px] font-medium leading-relaxed text-[#221814]">
                {article.directAnswer}
              </p>
            </section>

            {/* Mobile TOC */}
            {tocItems.length > 0 && (
              <nav
                aria-label="Tabla de contenidos"
                className="rounded-3xl border border-[#e6d4c3] bg-[#f6ebe0]/60 p-5 lg:hidden"
              >
                <p className="font-display text-sm font-black uppercase tracking-wider text-[#221814]">
                  Índice de contenidos
                </p>
                <ol className="mt-3 space-y-1.5 text-xs font-semibold text-[#543d33]">
                  {tocItems.map((t, i) => (
                    <li key={t.id}>
                      <a href={`#${t.id}`} className="hover:text-[#c85a32] hover:underline">
                        {i + 1}. {t.label}
                      </a>
                    </li>
                  ))}
                </ol>
              </nav>
            )}

            {/* Quick Comparison Table Above the Fold */}
            {article.comparisonTable && article.comparisonTable.rows.length > 0 && (
              <section id="tabla-comparativa" className="scroll-mt-24">
                <h2 className="font-display text-2xl font-black tracking-tight text-[#221814]">
                  {article.comparisonTable.caption || "Tabla Comparativa Técnica"}
                </h2>
                <div className="qrpp-table-wrap mt-4">
                  <table className="qrpp-table">
                    <thead>
                      <tr>
                        {article.comparisonTable.headers.map((h) => (
                          <th key={h}>{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {article.comparisonTable.rows.map((row, rIdx) => (
                        <tr key={rIdx}>
                          {row.map((cell, cIdx) => (
                            <td key={cIdx} className={cIdx === 0 ? "font-bold text-[#221814]" : ""}>
                              {cell}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>
            )}

            {/* Transactional Products Section (Above body sections for high commercial conversion) */}
            {article.type === "transactional" && article.products && article.products.length > 0 && (
              <section id="modelos-analizados" className="scroll-mt-24 space-y-5">
                <h2 className="font-display text-2xl font-black tracking-tight text-[#221814] sm:text-3xl">
                  {article.transactionalSubtype === "single-product"
                    ? "Ficha Técnica del Modelo y Alternativas en Amazon"
                    : "Análisis de los Mejores Modelos en Amazon"}
                </h2>
                {article.products.map((prod, idx) => (
                  <AmazonProductCard key={prod.name} product={prod} index={idx} />
                ))}
              </section>
            )}

            {/* Deep Editorial Sections */}
            {article.sections.map((sec, idx) => {
              const secId = sec.id || slugifyId(sec.heading, idx);
              return (
                <section key={secId} id={secId} className="scroll-mt-24 space-y-4">
                  {sec.level === 3 ? (
                    <h3 className="font-display text-xl font-black tracking-tight text-[#221814]">
                      {sec.heading}
                    </h3>
                  ) : (
                    <h2 className="font-display text-2xl font-black tracking-tight text-[#221814] sm:text-3xl">
                      {sec.heading}
                    </h2>
                  )}

                  {sec.paragraphs?.map((p, pIdx) => (
                    <p key={pIdx} className="text-[15px] leading-relaxed text-[#3a2821]">
                      {p}
                    </p>
                  ))}

                  {sec.bullets && sec.bullets.length > 0 && (
                    <ul className="space-y-2 rounded-2xl border border-[#e6d4c3] bg-white p-5 text-sm text-[#3a2821]">
                      {sec.bullets.map((b, bIdx) => (
                        <li key={bIdx} className="flex gap-2.5">
                          <span className="font-black text-[#c85a32]">▸</span>
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {sec.callout && (
                    <aside className="rounded-2xl border-l-4 border-[#c85a32] bg-[#f6ebe0] p-5">
                      <p className="font-mono text-xs font-extrabold uppercase tracking-wider text-[#c85a32]">
                        {sec.callout.label}
                      </p>
                      <p className="mt-1.5 text-sm font-medium leading-relaxed text-[#221814]">
                        {sec.callout.text}
                      </p>
                    </aside>
                  )}

                  {sec.table && sec.table.rows.length > 0 && (
                    <div className="qrpp-table-wrap">
                      <table className="qrpp-table">
                        <thead>
                          <tr>
                            {sec.table.headers.map((h) => (
                              <th key={h}>{h}</th>
                            ))}
                          </tr>
                        </thead>
                        <tbody>
                          {sec.table.rows.map((row, rIdx) => (
                            <tr key={rIdx}>
                              {row.map((cell, cIdx) => (
                                <td key={cIdx} className={cIdx === 0 ? "font-bold text-[#221814]" : ""}>
                                  {cell}
                                </td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </section>
              );
            })}

            {/* Contextual Amazon Card(s) for Informational Guides */}
            {article.type === "informational" && article.products && article.products.length > 0 && (
              <section id="modelos-analizados" className="scroll-mt-24 space-y-5">
                <h2 className="font-display text-2xl font-black tracking-tight text-[#221814]">
                  Equipamiento y Recambios Recomendados en Amazon
                </h2>
                {article.products.map((prod) => (
                  <AmazonProductCard key={prod.name} product={prod} />
                ))}
              </section>
            )}

            {/* Buyers Guide Section */}
            {article.buyersGuide && (
              <section
                id="guia-de-compra"
                className="scroll-mt-24 rounded-3xl border border-[#e6d4c3] bg-white p-6 sm:p-8 space-y-4"
              >
                <h2 className="font-display text-2xl font-black tracking-tight text-[#221814]">
                  {article.buyersGuide.heading}
                </h2>
                {article.buyersGuide.paragraphs.map((p, i) => (
                  <p key={i} className="text-[15px] leading-relaxed text-[#3a2821]">
                    {p}
                  </p>
                ))}
              </section>
            )}

            {/* FAQs Accordion */}
            {article.faqs && article.faqs.length > 0 && (
              <section id="preguntas-frecuentes" className="scroll-mt-24 space-y-4">
                <h2 className="font-display text-2xl font-black tracking-tight text-[#221814]">
                  Preguntas Frecuentes
                </h2>
                <div className="space-y-3">
                  {article.faqs.map((faq) => (
                    <details
                      key={faq.question}
                      className="group rounded-2xl border border-[#e6d4c3] bg-white p-5"
                    >
                      <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-base font-extrabold text-[#221814]">
                        <span>{faq.question}</span>
                        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#f6ebe0] text-xs font-black text-[#221814] group-open:rotate-45 transition-transform">
                          +
                        </span>
                      </summary>
                      <p className="mt-3 border-t border-[#f0e3d6] pt-3 text-sm leading-relaxed text-[#543d33]">
                        {faq.answer}
                      </p>
                    </details>
                  ))}
                </div>
              </section>
            )}

            {/* Author & Editorial Methodology E-E-A-T Box */}
            <section className="rounded-3xl border border-[#e6d4c3] bg-[#f6ebe0]/80 p-6">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <span className="font-mono text-[10px] font-extrabold uppercase tracking-wider text-[#c85a32]">
                    Verificación Editorial · E-E-A-T
                  </span>
                  <h3 className="mt-1 font-display text-lg font-black text-[#221814]">
                    Equipo Técnico de {SITE_NAME} · Dirigido por{" "}
                    <Link href="/carlos-eden-lingan-borja/" className="underline hover:text-[#c85a32]">
                      {LEGAL_OWNER.name}
                    </Link>
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#543d33]">
                    Contrastamos especificaciones oficiales de fabricantes (Rollerblade, Powerslide, FR Skates, K2, Radar, Atom, Bones, Triple Eight), medidas de guías, durezas Shore A y reseñas verificadas en Amazon España y USA/Latinoamérica.
                  </p>
                </div>
                <Link
                  href="/sobre-nosotros/"
                  className="rounded-full bg-[#221814] px-4 py-2 text-xs font-extrabold text-[#faf4ee] hover:bg-[#3d2922]"
                >
                  Metodología →
                </Link>
              </div>
            </section>
          </div>

          {/* Sticky Desktop Sidebar */}
          <aside className="lg:col-span-4 space-y-6">
            <div className="sticky top-24 space-y-6">
              {tocItems.length > 0 && (
                <nav
                  aria-label="Tabla de contenidos escritorio"
                  className="hidden lg:block rounded-3xl border border-[#e6d4c3] bg-white p-5 shadow-xs"
                >
                  <p className="font-display text-xs font-black uppercase tracking-wider text-[#c85a32]">
                    En esta guía
                  </p>
                  <ol className="mt-3 space-y-2 text-xs font-semibold text-[#543d33]">
                    {tocItems.map((t, i) => (
                      <li key={t.id}>
                        <a href={`#${t.id}`} className="hover:text-[#221814] hover:underline">
                          {i + 1}. {t.label}
                        </a>
                      </li>
                    ))}
                  </ol>
                </nav>
              )}

              <div className="rounded-3xl bg-[#221814] p-6 text-[#faf4ee]">
                <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#eeb892]">
                  Herramienta Interactiva
                </span>
                <h3 className="mt-2 font-display text-xl font-black text-white">
                  ¿Qué ruedas caben en tu patín?
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#e6d4c3]">
                  Comprueba el diámetro máximo de tu guía, la dureza Shore A ideal según tu peso y superficie, y compara configuraciones de velocidad y maniobrabilidad.
                </p>
                <Link
                  href="/selector/"
                  className="mt-4 inline-flex items-center gap-2 rounded-full bg-[#eeb892] px-4 py-2.5 text-xs font-extrabold text-[#221814] hover:bg-white transition-colors"
                >
                  Abrir Selector de Ruedas →
                </Link>
              </div>

              {related.length > 0 && (
                <div className="rounded-3xl border border-[#e6d4c3] bg-white p-5">
                  <p className="font-display text-xs font-black uppercase tracking-wider text-[#221814]">
                    Guías Relacionadas Activas
                  </p>
                  <ul className="mt-3 space-y-3">
                    {related.map((r) => (
                      <li key={r.slug} className="border-b border-[#f0e3d6] pb-3 last:border-0 last:pb-0">
                        <Link
                          href={`/${r.slug}/`}
                          className="group block text-xs font-bold leading-snug text-[#221814] hover:text-[#c85a32]"
                        >
                          {r.title}
                        </Link>
                        <span className="mt-1 block font-mono text-[10px] text-[#785b4c]">
                          {r.type === "transactional" && r.transactionalSubtype
                            ? SUBTYPE_LABELS[r.transactionalSubtype]
                            : "Guía Técnica"}{" "}
                          · {r.readTime}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </aside>
        </div>
      </article>
    </>
  );
}
