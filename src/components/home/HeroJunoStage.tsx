"use client";

import Link from "next/link";
import { scrollToSelector } from "@/lib/chat-constants";

export default function HeroJunoStage({
  activeCount,
  imagesCount,
}: {
  activeCount: number;
  imagesCount: number;
}) {
  return (
    <section className="juno-hero pt-6 pb-10 sm:pt-10 sm:pb-14">
      <div className="wrap relative z-10">
        {/* Top oversized lowercase brand wordmark inspired by Juno ("Protein Iced Tea") */}
        <div className="text-center">
          <p className="font-display text-3xl font-black tracking-[-0.05em] text-[#221814] lowercase sm:text-6xl">
            queruedasparapatines
          </p>
          <p className="mt-1 font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-[#543d33]">
            Guía Técnica en Español · Patinaje en Línea y Quad · Comparativas Amazon
          </p>
        </div>

        {/* Main 2-column Juno composition: White Ring + Tilted Skate Wheel + 3 Floating Cream Badges (Left) | Stacked Two-Tone Headline + CTA (Right) */}
        <div className="mt-8 grid items-center gap-10 lg:grid-cols-12 lg:gap-6">
          {/* Left Visual Centerpiece */}
          <div className="relative mx-auto flex w-full max-w-[440px] items-center justify-center py-6 lg:col-span-6">
            {/* Handwritten callout + curved arrow (top-left) */}
            <div className="pointer-events-none absolute -top-2 left-2 z-20 sm:left-4">
              <p className="font-script-note text-xl font-bold leading-none text-[#221814] sm:text-2xl">
                Uretano real.
                <br />
                Medida exacta.
              </p>
              <svg
                width="54"
                height="44"
                viewBox="0 0 54 44"
                fill="none"
                className="mt-1 ml-6 text-[#221814]"
                aria-hidden="true"
              >
                <path
                  d="M8 4C18 14 26 24 22 38M22 38L14 31M22 38L31 32"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>

            {/* Signature Pure White Circular Ring */}
            <div className="relative flex h-[310px] w-[310px] items-center justify-center sm:h-[385px] sm:w-[385px]">
              <svg
                viewBox="0 0 400 400"
                className="absolute inset-0 h-full w-full"
                aria-hidden="true"
              >
                <circle
                  cx="200"
                  cy="200"
                  r="176"
                  fill="none"
                  stroke="#FFFFFF"
                  strokeWidth="12"
                  className="juno-ring-stroke"
                />
              </svg>

              {/* Centerpiece Tilted 80mm 85A High-Rebound Inline Wheel + 608 ILQ-9 Bearing + Quad 62mm 78A Wheel */}
              <div className="juno-wheel-float relative z-10 flex items-center justify-center">
                <svg
                  width="270"
                  height="285"
                  viewBox="0 0 270 285"
                  fill="none"
                  role="img"
                  aria-label="Ilustración 3D de rueda de patín en línea 80mm 85A de uretano de alto rebote con rodamiento 608 y rueda quad 62mm 78A"
                  className="drop-shadow-[0_26px_30px_rgba(34,24,20,0.28)]"
                >
                  <defs>
                    <radialGradient id="urethaneOuter" cx="35%" cy="30%" r="70%">
                      <stop offset="0%" stopColor="#FFF7F0" />
                      <stop offset="48%" stopColor="#F3DCC7" />
                      <stop offset="82%" stopColor="#D69973" />
                      <stop offset="100%" stopColor="#B86B43" />
                    </radialGradient>
                    <linearGradient id="hubAsphalt" x1="50" y1="50" x2="185" y2="185" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stopColor="#3B2A23" />
                      <stop offset="50%" stopColor="#221814" />
                      <stop offset="100%" stopColor="#140D0B" />
                    </linearGradient>
                    <linearGradient id="quadCoral" x1="150" y1="155" x2="250" y2="255" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stopColor="#F08B5E" />
                      <stop offset="55%" stopColor="#C85A32" />
                      <stop offset="100%" stopColor="#8E381B" />
                    </linearGradient>
                  </defs>

                  {/* Primary 80mm 85A Inline Wheel */}
                  <g transform="translate(12, 8)">
                    <circle cx="110" cy="116" r="102" fill="url(#urethaneOuter)" stroke="#FFFFFF" strokeWidth="3.5" />
                    <circle cx="110" cy="116" r="88" fill="none" stroke="#C85A32" strokeWidth="2" strokeDasharray="6 6" opacity="0.55" />
                    {/* Hub / Ventilated Core */}
                    <circle cx="110" cy="116" r="58" fill="url(#hubAsphalt)" />
                    {/* 6 Ventilated Spokes */}
                    <g stroke="#EEB892" strokeWidth="7" strokeLinecap="round" opacity="0.9">
                      <line x1="110" y1="68" x2="110" y2="92" />
                      <line x1="110" y1="140" x2="110" y2="164" />
                      <line x1="68" y1="92" x2="89" y2="104" />
                      <line x1="131" y1="128" x2="152" y2="140" />
                      <line x1="152" y1="92" x2="131" y2="104" />
                      <line x1="89" y1="128" x2="68" y2="140" />
                    </g>
                    {/* 608 Precision Bearing Center */}
                    <circle cx="110" cy="116" r="24" fill="#FAF4EE" stroke="#C85A32" strokeWidth="4" />
                    <circle cx="110" cy="116" r="11" fill="#221814" />
                    <text x="110" y="38" textAnchor="middle" fill="#221814" fontFamily="monospace" fontSize="11" fontWeight="900" letterSpacing="1.2">
                      80MM · 85A SHR
                    </text>
                    <text x="110" y="201" textAnchor="middle" fill="#221814" fontFamily="monospace" fontSize="10" fontWeight="800" letterSpacing="1">
                      608 ILQ-9
                    </text>
                  </g>

                  {/* Foreground 62mm 78A Quad Outdoor Wheel */}
                  <g transform="translate(152, 162)">
                    <circle cx="54" cy="54" r="50" fill="url(#quadCoral)" stroke="#FFFFFF" strokeWidth="3.5" />
                    <circle cx="54" cy="54" r="32" fill="#221814" />
                    <circle cx="54" cy="54" r="13" fill="#FAF4EE" stroke="#EEB892" strokeWidth="3" />
                    <circle cx="54" cy="54" r="5" fill="#221814" />
                    <text x="54" y="20" textAnchor="middle" fill="#FFFFFF" fontFamily="monospace" fontSize="9.5" fontWeight="900">
                      QUAD 78A
                    </text>
                    <text x="54" y="96" textAnchor="middle" fill="#FFFFFF" fontFamily="monospace" fontSize="9.5" fontWeight="900">
                      62MM
                    </text>
                  </g>
                </svg>
              </div>

              {/* 3 Floating Cream Circular Stat Badges overlapping the left arc of the white ring */}
              <div className="juno-badge-float-1 absolute -left-2 top-[22%] z-20 flex h-20 w-20 flex-col items-center justify-center rounded-full border border-white/80 bg-[#f6ebe0] text-center shadow-lg sm:-left-6 sm:h-24 sm:w-24">
                <span className="font-display text-base font-black leading-none text-[#221814] sm:text-lg">
                  57–125
                </span>
                <span className="mt-1 text-[10px] font-bold leading-tight text-[#543d33]">
                  mm diámetro
                </span>
              </div>

              <div className="juno-badge-float-2 absolute -left-4 top-[52%] z-20 flex h-20 w-20 flex-col items-center justify-center rounded-full border border-white/80 bg-[#f6ebe0] text-center shadow-lg sm:-left-8 sm:h-24 sm:w-24">
                <span className="font-display text-base font-black leading-none text-[#221814] sm:text-lg">
                  74A–101A
                </span>
                <span className="mt-1 text-[10px] font-bold leading-tight text-[#543d33]">
                  durómetro
                </span>
              </div>

              <div className="juno-badge-float-3 absolute left-6 bottom-[0%] z-20 flex h-20 w-20 flex-col items-center justify-center rounded-full border border-white/80 bg-[#f6ebe0] text-center shadow-lg sm:left-4 sm:h-24 sm:w-24">
                <span className="font-display text-base font-black leading-none text-[#221814] sm:text-lg">
                  0%
                </span>
                <span className="mt-1 text-[10px] font-bold leading-tight text-[#543d33]">
                  error guía
                </span>
              </div>
            </div>
          </div>

          {/* Right Column: Two-Tone Condensed Stacked Display Headline + Copy + Wavy Underline + Pill CTAs */}
          <div className="lg:col-span-6">
            <h1 className="font-display text-5xl font-black uppercase leading-[0.93] tracking-[-0.03em] sm:text-7xl">
              <span className="block text-white drop-shadow-[0_2px_10px_rgba(34,24,20,0.1)]">
                LA RUEDA
              </span>
              <span className="block text-[#221814]">EXACTA PARA</span>
              <span className="block text-[#221814]">TUS PATINES</span>
            </h1>

            <p className="mt-5 max-w-lg text-base font-medium leading-relaxed text-[#3a2821] sm:text-lg">
              Encuentra las ruedas compatibles para tus patines en línea o tradicionales de 4 ruedas según modelo, diámetro máximo de guía, dureza Shore A, superficie y modalidad. Compara configuraciones de velocidad, estabilidad y maniobrabilidad antes de comprar.
            </p>

            {/* Hand-drawn white wavy underline inspired by Juno */}
            <svg
              width="190"
              height="14"
              viewBox="0 0 190 14"
              fill="none"
              className="mt-4 text-white"
              aria-hidden="true"
            >
              <path
                d="M3 8C19 2 35 12 51 7C67 2 83 12 99 7C115 2 131 12 147 7C163 2 177 10 187 6"
                stroke="currentColor"
                strokeWidth="3.2"
                strokeLinecap="round"
              />
            </svg>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => scrollToSelector({ tab: "selector" })}
                className="inline-flex items-center gap-3 rounded-full bg-[#221814] px-6 py-3.5 text-sm font-extrabold text-[#faf4ee] shadow-lg hover:bg-[#3d2922] transition-transform hover:-translate-y-0.5 cursor-pointer"
              >
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#eeb892] text-xs font-black text-[#221814]">
                  →
                </span>
                <span>Elegir ruedas compatibles</span>
              </button>

              <button
                type="button"
                onClick={() => scrollToSelector({ tab: "comparator" })}
                className="inline-flex items-center gap-2 rounded-full bg-[#f6ebe0] px-5 py-3.5 text-sm font-extrabold text-[#221814] hover:bg-white transition-colors cursor-pointer"
              >
                <span>Comparar Configuraciones</span>
              </button>
            </div>

            <div className="mt-6 flex flex-wrap gap-2 text-xs font-bold text-[#4a342a]">
              <span className="rounded-full bg-white/60 px-3 py-1">
                ✓ {activeCount} guías activas hoy
              </span>
              <span className="rounded-full bg-white/60 px-3 py-1">
                ✓ {imagesCount} comparativas visuales Amazon
              </span>
              <span className="rounded-full bg-white/60 px-3 py-1">
                ✓ Línea y 4 Ruedas (ES / Latam)
              </span>
            </div>
          </div>
        </div>

        {/* Bottom-pinned Juno-inspired Pill Navigation Strip inside Hero */}
        <div className="mt-10 flex flex-wrap items-center justify-between gap-3 border-t border-[#221814]/12 pt-5">
          <div className="flex flex-wrap items-center gap-2">
            <a
              href="#selector-ruedas"
              className="rounded-full bg-[#e2a77d] px-4 py-2 text-xs font-extrabold text-[#221814] hover:bg-[#221814] hover:text-[#faf4ee] transition-colors"
            >
              Selector
            </a>
            <a
              href="#claves-uretano"
              className="rounded-full bg-[#e2a77d] px-4 py-2 text-xs font-extrabold text-[#221814] hover:bg-[#221814] hover:text-[#faf4ee] transition-colors"
            >
              Claves Técnicas
            </a>
            <a
              href="#disciplinas"
              className="rounded-full bg-[#e2a77d] px-4 py-2 text-xs font-extrabold text-[#221814] hover:bg-[#221814] hover:text-[#faf4ee] transition-colors"
            >
              Modalidades
            </a>
            <a
              href="#analisis-visuales"
              className="rounded-full bg-[#e2a77d] px-4 py-2 text-xs font-extrabold text-[#221814] hover:bg-[#221814] hover:text-[#faf4ee] transition-colors"
            >
              Top 20 Análisis
            </a>
          </div>

          <Link
            href="/selector/"
            className="inline-flex items-center gap-2 rounded-full bg-[#f6ebe0] py-1.5 pl-1.5 pr-4 text-xs font-extrabold text-[#221814] shadow-xs hover:bg-white transition-colors"
          >
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#221814] text-xs text-[#faf4ee]">
              →
            </span>
            <span>Abrir Selector Completo</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
