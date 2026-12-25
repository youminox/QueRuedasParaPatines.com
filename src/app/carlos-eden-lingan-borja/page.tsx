import type { Metadata } from "next";
import Link from "next/link";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_NAME, SITE_URL } from "@/lib/site";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: `CARLOS EDEN LINGAN BORJA (Charlie Lingan) — Propietario de ${SITE_DOMAIN}`,
  description:
    "Conoce a CARLOS EDEN LINGAN BORJA (Charlie Lingan), propietario legal, fundador y responsable editorial de QueRuedasParaPatines.com, nuestra misión técnica y contacto directo.",
  alternates: { canonical: `${SITE_URL}/carlos-eden-lingan-borja/` },
};

export default function CarlosEdenLinganBorjaPage() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    url: `${SITE_URL}/carlos-eden-lingan-borja/`,
    inLanguage: "es",
    mainEntity: {
      "@type": "Person",
      name: LEGAL_OWNER.name,
      alternateName: "Charlie Lingan",
      jobTitle: "Fundador, Propietario Legal y Responsable Editorial",
      email: LEGAL_OWNER.email,
      address: {
        "@type": "PostalAddress",
        addressLocality: "Lima",
        addressCountry: "PE",
      },
      sameAs: ["https://charlielingan.com"],
      worksFor: {
        "@type": "Organization",
        name: SITE_NAME,
        url: `${SITE_URL}/`,
      },
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />

      <section className="py-12 sm:py-16">
        <div className="wrap max-w-4xl space-y-8">
          <div className="rounded-[2.25rem] bg-[#eeb892] p-7 sm:p-11">
            <span className="inline-flex rounded-full bg-[#221814] px-3.5 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-[#eeb892]">
              Transparencia Editorial · Propietario Legal
            </span>
            <h1 className="mt-4 font-display text-3xl font-black tracking-tight text-[#221814] sm:text-5xl">
              {LEGAL_OWNER.name}
            </h1>
            <p className="mt-3 text-base font-medium leading-relaxed text-[#3a2821]">
              Fundador, propietario legal y director editorial de <strong>{SITE_DOMAIN}</strong>, domiciliado en {LEGAL_OWNER.address}. Esta página acredita la titularidad transparente del sitio conforme a las directrices de calidad E-E-A-T de Google, Google AdSense y el Acuerdo Operativo de Amazon Afiliados.
            </p>
          </div>

          <div className="rounded-[2rem] border border-[#e6d4c3] bg-white p-7 sm:p-9 space-y-5">
            <h2 className="font-display text-2xl font-black tracking-tight text-[#221814] sm:text-3xl">
              Por qué Charlie Lingan creó {SITE_DOMAIN}
            </h2>
            <p className="text-[15px] leading-relaxed text-[#3a2821]">
              Soy <strong>{LEGAL_OWNER.name}</strong> (conocido profesionalmente como <strong>Charlie Lingan</strong>) y creé <strong>{SITE_DOMAIN}</strong> con un propósito muy claro y práctico: ayudar a patinadores principiantes, urbanos y avanzados de España y Latinoamérica a elegir sin errores las ruedas, rodamientos, patines y protecciones que realmente encajan en su equipo y superficie.
            </p>
            <p className="text-[15px] leading-relaxed text-[#3a2821]">
              Al cambiar de ruedas o mejorar unos patines en línea o tradicionales de 4 ruedas, los errores más frecuentes cuestan dinero y seguridad: comprar ruedas de 84 mm para una guía que solo admite 80 mm, montar uretano demasiado blando en asfalto urbano o demasiado duro en acera irregular, confundir separadores de 6 mm y 8 mm o rodamientos 608 y 627 de 7 mm. Por eso construimos un selector interactivo de compatibilidad, un comparador de configuraciones y guías honestas sobre modelos reales de marcas como Rollerblade, Powerslide, FR Skates, K2, Radar, Atom, Bones y Triple Eight en Amazon.
            </p>
            <p className="text-[15px] leading-relaxed text-[#3a2821]">
              Puedes conocer más sobre mi trabajo digital, proyectos editoriales y trayectoria en mi sitio web oficial{" "}
              <a
                href="https://charlielingan.com"
                className="font-extrabold text-[#c85a32] underline decoration-[#c85a32]/60 underline-offset-4 hover:text-[#221814]"
              >
                charlielingan.com
              </a>
              .
            </p>
          </div>

          <div className="rounded-[2rem] border border-[#e6d4c3] bg-white p-7 sm:p-9 space-y-5">
            <h2 className="font-display text-2xl font-black tracking-tight text-[#221814]">
              Trayectoria y Respaldo Empresarial
            </h2>
            <p className="text-[15px] leading-relaxed text-[#3a2821]">
              Además de dirigir medios especializados de utilidad práctica para lectores hispanohablantes, respaldo mi actividad con experiencia directa en emprendimiento, comercio electrónico y gestión empresarial en proyectos propios:
            </p>
            <div className="grid gap-4 sm:grid-cols-3">
              <div className="rounded-3xl border border-[#e6d4c3] bg-[#faf4ee] p-5">
                <p className="font-display text-lg font-black text-[#221814]">You Minox</p>
                <p className="mt-1.5 text-xs leading-relaxed text-[#543d33]">
                  Proyecto especializado en comercio electrónico, posicionamiento de marca y operación directa al consumidor.
                </p>
              </div>
              <div className="rounded-3xl border border-[#e6d4c3] bg-[#faf4ee] p-5">
                <p className="font-display text-lg font-black text-[#221814]">Venzzio</p>
                <p className="mt-1.5 text-xs leading-relaxed text-[#543d33]">
                  Iniciativa comercial orientada a experiencia de compra digital, catálogo curado y crecimiento orgánico.
                </p>
              </div>
              <div className="rounded-3xl border border-[#e6d4c3] bg-[#faf4ee] p-5">
                <p className="font-display text-lg font-black text-[#221814]">Proflimsa</p>
                <p className="mt-1.5 text-xs leading-relaxed text-[#543d33]">
                  Respaldo empresarial enfocado en estándares operativos, abastecimiento y calidad de servicio en Perú.
                </p>
              </div>
            </div>
          </div>

          <div className="rounded-[2rem] bg-[#221814] p-7 sm:p-9 text-[#faf4ee] space-y-4">
            <h2 className="font-display text-2xl font-black text-white">
              Contacto Directo y Responsabilidad Editorial
            </h2>
            <p className="text-sm leading-relaxed text-[#e6d4c3]">
              Si tienes dudas sobre qué ruedas o rodamientos son compatibles con tus patines, detectas alguna ficha técnica que podamos mejorar o deseas comunicarte directamente conmigo sobre cualquier aspecto editorial o legal de <strong>{SITE_DOMAIN}</strong>, puedes escribirme directamente a:
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href={`mailto:${LEGAL_OWNER.email}`}
                className="inline-flex items-center gap-2 rounded-full bg-[#eeb892] px-6 py-3 text-sm font-extrabold text-[#221814] hover:bg-white transition-colors"
              >
                ✉ {LEGAL_OWNER.email}
              </a>
              <Link
                href="/sobre-nosotros/"
                className="inline-flex items-center gap-2 rounded-full border border-white/25 px-5 py-3 text-xs font-extrabold text-white hover:bg-white/10 transition-colors"
              >
                Ver Metodología Editorial →
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
