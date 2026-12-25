import type { Metadata } from "next";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: `Aviso de Afiliados de Amazon — ${SITE_DOMAIN}`,
  description: `Divulgación oficial del Programa de Afiliados de Amazon en ${SITE_DOMAIN} (España y USA/Latinoamérica).`,
  alternates: { canonical: `${SITE_URL}/aviso-afiliados-amazon/` },
};

export default function AvisoAfiliadosPage() {
  return (
    <section className="py-12 sm:py-16">
      <div className="wrap max-w-4xl space-y-6">
        <div className="rounded-[2rem] bg-[#eeb892] p-7 sm:p-10">
          <h1 className="font-display text-3xl font-black text-[#221814] sm:text-4xl">
            Aviso de Afiliados de Amazon
          </h1>
          <p className="mt-2 text-sm text-[#3a2821]">
            Cumplimiento del Acuerdo Operativo del Programa de Afiliados · {SITE_DOMAIN}
          </p>
        </div>

        <div className="rounded-[2rem] border border-[#e6d4c3] bg-white p-7 sm:p-9 space-y-5 text-sm leading-relaxed text-[#3a2821]">
          <p className="rounded-2xl bg-[#faf4ee] p-5 font-bold text-[#221814]">
            En calidad de Afiliado de Amazon, {SITE_DOMAIN} (propiedad de {LEGAL_OWNER.name}) obtiene ingresos por las compras adscritas que cumplen los requisitos aplicables.
          </p>
          <p>
            <strong>{SITE_DOMAIN}</strong> participa en el Programa de Afiliados de Amazon EU (`amazon.es`, identificador `charlielingan-21`) y en el Programa de Afiliados de Amazon Services LLC (`amazon.com`, identificador `charlielingan-20`), programas de publicidad para afiliados diseñados para ofrecer a sitios web un modo de obtener comisiones por publicidad mediante enlaces a Amazon.es y Amazon.com.
          </p>
          <p>
            Hacer clic en nuestros enlaces y adquirir ruedas, patines, rodamientos, cascos o accesorios en Amazon <strong>no supone ningún coste adicional</strong> para el comprador: el precio final es exactamente el mismo que accediendo directamente a la tienda.
          </p>
          <p>
            Amazon y el logotipo de Amazon son marcas comerciales de Amazon.com, Inc. o de sus filiales. Si tienes preguntas sobre nuestras recomendaciones o políticas de afiliación, puedes contactar a <strong>{LEGAL_OWNER.name}</strong> en{" "}
            <a href={`mailto:${LEGAL_OWNER.email}`} className="font-bold text-[#c85a32] underline">
              {LEGAL_OWNER.email}
            </a>.
          </p>
        </div>
      </div>
    </section>
  );
}
