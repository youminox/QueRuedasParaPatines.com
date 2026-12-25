"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import {
  detectUserAmazonRegion,
  setUserAmazonRegion,
  type AmazonStoreRegion,
} from "@/lib/amazon";
import { openChat } from "@/lib/chat-constants";

export default function Header() {
  const [region, setRegion] = useState<AmazonStoreRegion>("ES");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    setRegion(detectUserAmazonRegion());
    const onChange = (e: Event) => {
      const detail = (e as CustomEvent<AmazonStoreRegion>).detail;
      if (detail === "ES" || detail === "US") setRegion(detail);
    };
    window.addEventListener("qrpp-region-change", onChange);
    return () => window.removeEventListener("qrpp-region-change", onChange);
  }, []);

  const toggleRegion = (next: AmazonStoreRegion) => {
    setRegion(next);
    setUserAmazonRegion(next);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#221814]/10 bg-[#faf4ee]/92 backdrop-blur-md">
      <div className="wrap flex h-16 items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-2.5 group">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#221814] text-sm font-black text-[#eeb892] shadow-sm transition-transform group-hover:scale-105">
            🛼
          </span>
          <span className="font-display text-lg sm:text-xl font-black tracking-tight text-[#221814] lowercase">
            queruedasparapatines<span className="text-[#c85a32]">.com</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Navegación principal">
          <Link
            href="/selector/"
            className="rounded-full px-3.5 py-2 text-xs font-bold text-[#221814] hover:bg-[#eeb892]/45 transition-colors"
          >
            Selector y Comparador
          </Link>
          <Link
            href="/categoria/ruedas-patines-linea/"
            className="rounded-full px-3.5 py-2 text-xs font-bold text-[#543d33] hover:bg-[#eeb892]/45 hover:text-[#221814] transition-colors"
          >
            Ruedas Línea
          </Link>
          <Link
            href="/categoria/ruedas-patines-quad/"
            className="rounded-full px-3.5 py-2 text-xs font-bold text-[#543d33] hover:bg-[#eeb892]/45 hover:text-[#221814] transition-colors"
          >
            Ruedas Quad
          </Link>
          <Link
            href="/categoria/patines-en-linea/"
            className="rounded-full px-3.5 py-2 text-xs font-bold text-[#543d33] hover:bg-[#eeb892]/45 hover:text-[#221814] transition-colors"
          >
            Patines
          </Link>
          <Link
            href="/categoria/rodamientos-frenos-herramientas/"
            className="rounded-full px-3.5 py-2 text-xs font-bold text-[#543d33] hover:bg-[#eeb892]/45 hover:text-[#221814] transition-colors"
          >
            Rodamientos
          </Link>
          <Link
            href="/guias/"
            className="rounded-full px-3.5 py-2 text-xs font-bold text-[#543d33] hover:bg-[#eeb892]/45 hover:text-[#221814] transition-colors"
          >
            Guías
          </Link>
        </nav>

        <div className="flex items-center gap-2">
          <div
            className="inline-flex items-center rounded-full border border-[#221814]/15 bg-[#f6ebe0] p-0.5 text-[11px] font-bold"
            role="group"
            aria-label="Tienda Amazon preferida"
          >
            <button
              type="button"
              onClick={() => toggleRegion("ES")}
              className={`rounded-full px-2.5 py-1 transition-colors cursor-pointer ${
                region === "ES"
                  ? "bg-[#221814] text-[#faf4ee]"
                  : "text-[#543d33] hover:text-[#221814]"
              }`}
            >
              ES
            </button>
            <button
              type="button"
              onClick={() => toggleRegion("US")}
              className={`rounded-full px-2.5 py-1 transition-colors cursor-pointer ${
                region === "US"
                  ? "bg-[#221814] text-[#faf4ee]"
                  : "text-[#543d33] hover:text-[#221814]"
              }`}
            >
              US/Latam
            </button>
          </div>

          <button
            type="button"
            onClick={() => openChat()}
            className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-[#221814] px-4 py-2 text-xs font-extrabold text-[#faf4ee] hover:bg-[#3d2922] transition-colors cursor-pointer"
          >
            <span>💬</span>
            <span>Asesor</span>
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label="Abrir menú"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#221814]/15 bg-white text-sm font-bold text-[#221814] lg:hidden cursor-pointer"
          >
            {menuOpen ? "✕" : "☰"}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="border-t border-[#221814]/10 bg-[#faf4ee] px-5 py-4 lg:hidden">
          <div className="flex flex-col gap-2 text-sm font-bold text-[#221814]">
            <Link href="/selector/" onClick={() => setMenuOpen(false)} className="rounded-xl bg-[#eeb892]/50 px-3.5 py-2.5">
              🔍 Selector de Ruedas y Comparador
            </Link>
            <Link href="/categoria/ruedas-patines-linea/" onClick={() => setMenuOpen(false)} className="px-3.5 py-2">
              🛞 Ruedas para Patines en Línea
            </Link>
            <Link href="/categoria/ruedas-patines-quad/" onClick={() => setMenuOpen(false)} className="px-3.5 py-2">
              🛼 Ruedas para Patines Quad / 4 Ruedas
            </Link>
            <Link href="/categoria/patines-en-linea/" onClick={() => setMenuOpen(false)} className="px-3.5 py-2">
              ⚡ Patines en Línea (Rollerblade, Powerslide, FR, K2)
            </Link>
            <Link href="/categoria/patines-cuatro-ruedas/" onClick={() => setMenuOpen(false)} className="px-3.5 py-2">
              ✨ Patines Tradicionales de 4 Ruedas
            </Link>
            <Link href="/categoria/rodamientos-frenos-herramientas/" onClick={() => setMenuOpen(false)} className="px-3.5 py-2">
              ⚙️ Rodamientos, Frenos y Taller
            </Link>
            <Link href="/categoria/cascos-rodilleras-protecciones/" onClick={() => setMenuOpen(false)} className="px-3.5 py-2">
              🛡️ Cascos, Rodilleras y Mochilas
            </Link>
            <Link href="/guias/" onClick={() => setMenuOpen(false)} className="px-3.5 py-2">
              📚 Todas las Guías
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
