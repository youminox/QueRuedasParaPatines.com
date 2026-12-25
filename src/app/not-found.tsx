import Link from "next/link";

export default function NotFound() {
  return (
    <section className="py-20">
      <div className="wrap max-w-xl text-center">
        <span className="inline-flex rounded-full bg-[#eeb892] px-4 py-1 font-mono text-xs font-extrabold text-[#221814]">
          Error 404
        </span>
        <h1 className="mt-4 font-display text-4xl font-black text-[#221814]">
          Página no encontrada
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-[#543d33]">
          La guía o comparativa que buscas no existe o cambió de dirección. Usa nuestro Selector Interactivo de Ruedas o explora las categorías activas.
        </p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <Link
            href="/"
            className="rounded-full bg-[#221814] px-6 py-3 text-xs font-extrabold text-[#faf4ee]"
          >
            Volver al Inicio
          </Link>
          <Link
            href="/selector/"
            className="rounded-full border border-[#221814]/20 bg-white px-6 py-3 text-xs font-extrabold text-[#221814]"
          >
            Abrir Selector de Ruedas
          </Link>
        </div>
      </div>
    </section>
  );
}
