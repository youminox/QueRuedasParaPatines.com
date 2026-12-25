import type { Metadata } from "next";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: `Política de Privacidad — ${SITE_DOMAIN}`,
  description: `Política de privacidad y tratamiento de datos personales de ${SITE_DOMAIN}, propiedad de ${LEGAL_OWNER.name}.`,
  alternates: { canonical: `${SITE_URL}/politica-de-privacidad/` },
};

export default function PrivacidadPage() {
  return (
    <section className="py-12 sm:py-16">
      <div className="wrap max-w-4xl space-y-6">
        <div className="rounded-[2rem] bg-[#eeb892] p-7 sm:p-10">
          <h1 className="font-display text-3xl font-black text-[#221814] sm:text-4xl">
            Política de Privacidad
          </h1>
          <p className="mt-2 text-sm text-[#3a2821]">
            Última actualización: 25 de diciembre de 2026 · {SITE_DOMAIN}
          </p>
        </div>

        <div className="rounded-[2rem] border border-[#e6d4c3] bg-white p-7 sm:p-9 space-y-5 text-sm leading-relaxed text-[#3a2821]">
          <h2 className="font-display text-xl font-black text-[#221814]">1. Responsable del Tratamiento</h2>
          <p>
            El sitio web <strong>{SITE_DOMAIN}</strong> es propiedad de <strong>{LEGAL_OWNER.name}</strong>, domiciliado en <strong>{LEGAL_OWNER.address}</strong>, con correo electrónico de contacto{" "}
            <a href={`mailto:${LEGAL_OWNER.email}`} className="font-bold text-[#c85a32] underline">
              {LEGAL_OWNER.email}
            </a>.
          </p>

          <h2 className="font-display text-xl font-black text-[#221814]">2. Datos Recopilados y Finalidad</h2>
          <p>
            La navegación por {SITE_DOMAIN} es libre y no exige registro. Únicamente procesamos: (a) preferencias técnicas locales almacenadas en tu navegador (como la región seleccionada de Amazon ES o US/Latam en `localStorage`); (b) los mensajes que envíes voluntariamente a nuestro asistente técnico de chat online para resolver consultas sobre patines y ruedas; y (c) datos de contacto cuando nos escribes voluntariamente por correo electrónico.
          </p>

          <h2 className="font-display text-xl font-black text-[#221814]">3. Publicidad (Google AdSense) y Enlaces de Afiliado (Amazon)</h2>
          <p>
            Este sitio puede mostrar anuncios gestionados por Google AdSense y enlaces de afiliado hacia Amazon (`amazon.es` y `amazon.com`). Google y sus socios pueden utilizar cookies para mostrar anuncios relevantes basados en visitas previas. Puedes consultar o desactivar la personalización de anuncios desde la configuración de anuncios de Google. Al hacer clic en un enlace hacia Amazon, serás redirigido a la tienda oficial bajo las políticas de privacidad propias de Amazon.
          </p>

          <h2 className="font-display text-xl font-black text-[#221814]">4. Derechos del Usuario</h2>
          <p>
            Puedes solicitar acceso, rectificación o eliminación de cualquier consulta enviada por correo o chat escribiendo a{" "}
            <a href={`mailto:${LEGAL_OWNER.email}`} className="font-bold text-[#c85a32] underline">
              {LEGAL_OWNER.email}
            </a>.
          </p>
        </div>
      </div>
    </section>
  );
}
