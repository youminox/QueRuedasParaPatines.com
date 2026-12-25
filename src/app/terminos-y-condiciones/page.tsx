import type { Metadata } from "next";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: `Términos y Condiciones — ${SITE_DOMAIN}`,
  description: `Condiciones de uso, propiedad intelectual y limitación de responsabilidad de ${SITE_DOMAIN}.`,
  alternates: { canonical: `${SITE_URL}/terminos-y-condiciones/` },
};

export default function TerminosPage() {
  return (
    <section className="py-12 sm:py-16">
      <div className="wrap max-w-4xl space-y-6">
        <div className="rounded-[2rem] bg-[#eeb892] p-7 sm:p-10">
          <h1 className="font-display text-3xl font-black text-[#221814] sm:text-4xl">
            Términos y Condiciones de Uso
          </h1>
          <p className="mt-2 text-sm text-[#3a2821]">
            Titular: {LEGAL_OWNER.name} · {LEGAL_OWNER.address}
          </p>
        </div>

        <div className="rounded-[2rem] border border-[#e6d4c3] bg-white p-7 sm:p-9 space-y-5 text-sm leading-relaxed text-[#3a2821]">
          <h2 className="font-display text-xl font-black text-[#221814]">1. Objeto y Aceptación</h2>
          <p>
            El acceso y uso de <strong>{SITE_DOMAIN}</strong> implica la aceptación de estos términos. El sitio ofrece herramientas orientativas de compatibilidad de ruedas, comparadores de configuración y guías editoriales sobre equipamiento de patinaje en línea y tradicional de 4 ruedas.
          </p>

          <h2 className="font-display text-xl font-black text-[#221814]">2. Carácter Informativo y Seguridad Deportiva</h2>
          <p>
            El patinaje es un deporte con riesgo de caídas. Antes de comprar recambios o modificar guías, verifica siempre la medida impresa en tu chasis/plancha, el apriete correcto de ejes/tuercas autoblocantes y utiliza casco homologado y protecciones adecuadas. Los precios y disponibilidad en Amazon pueden variar en cualquier momento y dependen exclusivamente de Amazon o sus vendedores.
          </p>

          <h2 className="font-display text-xl font-black text-[#221814]">3. Propiedad Intelectual</h2>
          <p>
            Los textos, tablas comparativas, diseño y código de {SITE_DOMAIN} pertenecen a <strong>{LEGAL_OWNER.name}</strong>. Todas las marcas comerciales mencionadas (Rollerblade, Powerslide, FR Skates, K2, Fila, Roces, Impala, Moxi, Radar, Atom, Bones, Triple Eight, 187 Killer Pads, etc.) pertenecen a sus respectivos propietarios y se citan únicamente con fines informativos y comparativos.
          </p>

          <h2 className="font-display text-xl font-black text-[#221814]">4. Contacto</h2>
          <p>
            Para cualquier consulta legal sobre estos términos escribe a{" "}
            <a href={`mailto:${LEGAL_OWNER.email}`} className="font-bold text-[#c85a32] underline">
              {LEGAL_OWNER.email}
            </a>.
          </p>
        </div>
      </div>
    </section>
  );
}
