import type { Metadata } from "next";
import Link from "next/link";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: `Aviso Legal y Contacto — ${SITE_DOMAIN}`,
  description: `Datos identificativos del titular legal y canales oficiales de contacto de ${SITE_DOMAIN}.`,
  alternates: { canonical: `${SITE_URL}/aviso-legal/` },
};

export default function AvisoLegalPage() {
  return (
    <section className="py-12 sm:py-16">
      <div className="wrap max-w-4xl space-y-6">
        <div className="rounded-[2rem] bg-[#eeb892] p-7 sm:p-10">
          <h1 className="font-display text-3xl font-black text-[#221814] sm:text-4xl">
            Aviso Legal y Contacto
          </h1>
          <p className="mt-2 text-sm text-[#3a2821]">
            Información del titular del dominio {SITE_DOMAIN}
          </p>
        </div>

        <div className="rounded-[2rem] border border-[#e6d4c3] bg-white p-7 sm:p-9 space-y-4 text-sm leading-relaxed text-[#3a2821]">
          <ul className="space-y-2 rounded-2xl bg-[#faf4ee] p-5">
            <li><strong>Sitio web:</strong> {SITE_DOMAIN} ({SITE_URL})</li>
            <li>
              <strong>Propietario y responsable legal:</strong>{" "}
              <Link href="/carlos-eden-lingan-borja/" className="font-extrabold text-[#c85a32] underline">
                {LEGAL_OWNER.name}
              </Link>
            </li>
            <li><strong>Domicilio:</strong> {LEGAL_OWNER.address}</li>
            <li>
              <strong>Correo electrónico oficial:</strong>{" "}
              <a href={`mailto:${LEGAL_OWNER.email}`} className="font-bold text-[#c85a32] underline">
                {LEGAL_OWNER.email}
              </a>
            </li>
          </ul>

          <p>
            Para consultas técnicas, solicitudes de rectificación, privacidad o avisos legales relacionados con {SITE_DOMAIN}, puedes escribir directamente a{" "}
            <a href={`mailto:${LEGAL_OWNER.email}`} className="font-bold text-[#221814] underline">
              {LEGAL_OWNER.email}
            </a>.
          </p>
        </div>
      </div>
    </section>
  );
}
