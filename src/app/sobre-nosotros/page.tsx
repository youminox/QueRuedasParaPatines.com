import type { Metadata } from "next";
import Link from "next/link";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_NAME, SITE_URL } from "@/lib/site";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: `Sobre Nosotros y Metodología Editorial — ${SITE_DOMAIN}`,
  description: `Descubre cómo investigamos, verificamos especificaciones de guías, durezas Shore A y evaluamos ruedas, patines y protecciones en ${SITE_DOMAIN}.`,
  alternates: { canonical: `${SITE_URL}/sobre-nosotros/` },
};

export default function SobreNosotrosPage() {
  return (
    <section className="py-12 sm:py-16">
      <div className="wrap max-w-4xl space-y-8">
        <div className="rounded-[2.25rem] bg-[#eeb892] p-7 sm:p-11">
          <span className="inline-flex rounded-full bg-[#221814] px-3.5 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-[#eeb892]">
            Metodología de Evaluación
          </span>
          <h1 className="mt-4 font-display text-3xl font-black tracking-tight text-[#221814] sm:text-5xl">
            Sobre {SITE_NAME}
          </h1>
          <p className="mt-3 text-base font-medium leading-relaxed text-[#3a2821]">
            <strong>{SITE_DOMAIN}</strong> es una guía técnica independiente en español dedicada a resolver compatibilidades de ruedas, configuraciones de patines en línea y quad, mantenimiento de rodamientos y selección honesta de equipamiento en Amazon España y USA/Latinoamérica.
          </p>
        </div>

        <div className="rounded-[2rem] border border-[#e6d4c3] bg-white p-7 sm:p-9 space-y-5">
          <h2 className="font-display text-2xl font-black text-[#221814]">
            Cómo Investigamos y Evaluamos cada Producto
          </h2>
          <p className="text-[15px] leading-relaxed text-[#3a2821]">
            Ningún análisis publicado en {SITE_DOMAIN} se basa en modelos inventados ni descripciones genéricas. Nuestro proceso editorial aplica cuatro filtros verificables:
          </p>
          <ul className="space-y-3 text-sm leading-relaxed text-[#3a2821]">
            <li>
              <strong className="text-[#221814]">1. Compatibilidad dimensional verificada:</strong> Cruzamos diámetros máximos de guía (231 mm, 243 mm, 255 mm, 273 mm, Hi-Lo y planchas quad), anclajes (165 mm, Trinity, UFS), separadores (6 mm vs 8 mm) y estándares de rodamientos (608 vs 627 de 7 mm) frente a fichas oficiales de fabricantes.
            </li>
            <li>
              <strong className="text-[#221814]">2. Física de uretano y superficie:</strong> Evaluamos la dureza real en escala Shore A / Shore D, el compuesto de rebote (SHR), el perfil de pisada (plano, redondo, elíptico o bullet) y el comportamiento en asfalto rugoso, carril bici, pista cubierta, skatepark y suelo húmedo.
            </li>
            <li>
              <strong className="text-[#221814]">3. Stock y consenso real de compradores en Amazon:</strong> Contrastamos disponibilidad, tallajes en centímetros (Mondopoint), durabilidad reportada y fallos recurrentes tanto en Amazon España como en Amazon USA/Latinoamérica.
            </li>
            <li>
              <strong className="text-[#221814]">4. Independencia comercial:</strong> Participamos en el Programa de Afiliados de Amazon, pero nuestras recomendaciones distinguen explícitamente puntos débiles y alternativas según peso, nivel y presupuesto.
            </li>
          </ul>
        </div>

        <div className="rounded-[2rem] border border-[#e6d4c3] bg-[#faf4ee] p-7 sm:p-9 space-y-4">
          <h2 className="font-display text-2xl font-black text-[#221814]">
            Titularidad y Contacto Editorial
          </h2>
          <p className="text-sm leading-relaxed text-[#543d33]">
            Este portal pertenece a{" "}
            <Link href="/carlos-eden-lingan-borja/" className="font-extrabold text-[#c85a32] underline">
              {LEGAL_OWNER.name}
            </Link>
            , domiciliado en {LEGAL_OWNER.address}. Para consultas técnicas, correcciones o colaboraciones, escríbenos a{" "}
            <a href={`mailto:${LEGAL_OWNER.email}`} className="font-bold text-[#221814] underline">
              {LEGAL_OWNER.email}
            </a>
            .
          </p>
        </div>
      </div>
    </section>
  );
}
