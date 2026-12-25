"use client";

import { useEffect, useRef, useState } from "react";

const BENEFIT_CARDS = [
  {
    side: "left",
    tilt: "juno-tilt-left",
    icon: "📏",
    title: "DIÁMETRO EXACTO (MM)",
    doodle: "squiggle",
    text: "Cada guía tiene un tope físico: 72 mm en infantiles, 80 mm en freeskate 243 mm, 110 mm en triskates o 57–65 mm en quad. A mayor diámetro, más velocidad e inercia sobre baches; a menor diámetro, máxima estabilidad y aceleración.",
  },
  {
    side: "right",
    tilt: "juno-tilt-right",
    icon: "🧪",
    title: "DUREZA SHORE A",
    doodle: "zigzag",
    text: "78A–82A absorben el asfalto roto y agarran en calle (imprescindibles en quad exterior); 85A–88A multiplican la durabilidad y permiten derrapes en línea urbana; 95A–101A vuelan en pista interior y skatepark.",
  },
  {
    side: "left",
    tilt: "juno-tilt-left",
    icon: "⚡",
    title: "PERFIL Y REBOTE SHR",
    doodle: "heart",
    text: "El perfil afilado (bullet/elíptico) reduce fricción para velocidad; el perfil redondo da agarre en giros y slalom; el plano estabiliza saltos. Un uretano SHR devuelve energía en cada empuje sin aplanarse.",
  },
  {
    side: "right",
    tilt: "juno-tilt-right",
    icon: "⚙️",
    title: "EJES 8MM, 6MM Y 7MM",
    doodle: "cross",
    text: "Verifica tus separadores antes de montar ruedas nuevas: freeskate usa ejes de 8 mm, fitness básico suele llevar 6 mm (requiere separador escalonado) y las planchas artísticas italianas usan rodamientos 627 de 7 mm.",
  },
];

function Doodle({ type }: { type: string }) {
  if (type === "squiggle") {
    return (
      <svg width="42" height="12" viewBox="0 0 42 12" fill="none" aria-hidden="true">
        <path d="M2 7C8 2 14 10 20 6C26 2 32 10 40 5" stroke="#221814" strokeWidth="2.4" strokeLinecap="round" />
      </svg>
    );
  }
  if (type === "zigzag") {
    return (
      <svg width="40" height="12" viewBox="0 0 40 12" fill="none" aria-hidden="true">
        <path d="M2 10L9 2L16 10L23 2L30 10L38 2" stroke="#221814" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }
  if (type === "heart") {
    return (
      <svg width="24" height="20" viewBox="0 0 24 20" fill="none" aria-hidden="true">
        <path d="M12 17.5C12 17.5 3 12 3 6.5C3 3.8 5.2 2 7.6 2C9.4 2 11 3 12 4.6C13 3 14.6 2 16.4 2C18.8 2 21 3.8 21 6.5C21 12 12 17.5 12 17.5Z" stroke="#221814" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path d="M4 4L16 16M16 4L4 16" stroke="#221814" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
}

export default function StickyWheelScrollSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [rotDeg, setRotDeg] = useState(0);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    let rafId = 0;
    const update = () => {
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const total = rect.height + window.innerHeight;
      const progress = Math.min(1, Math.max(0, (window.innerHeight - rect.top) / total));
      // Smooth continuous rotation of the sticky urethane wheel as the user scrolls past the 4 technical pillars
      setRotDeg(progress * 180);
    };

    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <section
      id="claves-uretano"
      ref={sectionRef}
      className="relative overflow-x-clip bg-[#faf4ee] py-16 sm:py-24"
    >
      {/* Flowing Pure White Wave Path behind the sticky wheel (Juno signature) */}
      <svg
        viewBox="0 0 1440 900"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 h-full w-full"
        aria-hidden="true"
      >
        <path
          d="M-40 120 C 320 40, 480 340, 740 380 C 1020 420, 1180 180, 1480 260"
          stroke="#FFFFFF"
          strokeWidth="72"
          strokeLinecap="round"
          fill="none"
          opacity="0.88"
        />
        <path
          d="M-60 660 C 280 560, 560 820, 860 720 C 1140 620, 1280 780, 1500 710"
          stroke="#FFFFFF"
          strokeWidth="62"
          strokeLinecap="round"
          fill="none"
          opacity="0.85"
        />
      </svg>

      <div className="wrap relative z-10">
        <div className="text-center mb-10">
          <span className="font-script-note text-2xl font-bold text-[#c85a32]">
            ingeniería de rodadura real
          </span>
          <h2 className="mt-1 font-display text-3xl font-black tracking-tight text-[#221814] sm:text-5xl">
            4 Claves para Acertar con tus Ruedas a la Primera
          </h2>
        </div>

        <div className="relative grid gap-8 lg:grid-cols-12 lg:items-start">
          {/* Left Alternating Cards (1 & 3) */}
          <div className="space-y-8 lg:col-span-4 lg:space-y-24 lg:pt-4">
            {[BENEFIT_CARDS[0], BENEFIT_CARDS[2]].map((card) => (
              <div
                key={card.title}
                className={`${card.tilt} rounded-[2rem] bg-[#eeb892] p-6 sm:p-7 shadow-[0_18px_40px_-20px_rgba(34,24,20,0.28)]`}
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-xl shadow-xs">
                  {card.icon}
                </div>
                <h3 className="mt-4 font-display text-2xl font-black uppercase tracking-tight text-white sm:text-3xl">
                  {card.title}
                </h3>
                <div className="mt-2">
                  <Doodle type={card.doodle} />
                </div>
                <p className="mt-3 text-sm font-medium leading-relaxed text-[#221814]">
                  {card.text}
                </p>
              </div>
            ))}
          </div>

          {/* Center Sticky Rotating Urethane Wheel (Desktop sticky) */}
          <div className="hidden lg:col-span-4 lg:flex lg:justify-center">
            <div className="sticky top-28 flex flex-col items-center">
              <div
                className="transition-transform duration-150 ease-out"
                style={{ transform: `rotate(${rotDeg.toFixed(1)}deg)` }}
              >
                <svg
                  width="220"
                  height="220"
                  viewBox="0 0 220 220"
                  fill="none"
                  aria-hidden="true"
                  className="drop-shadow-[0_26px_30px_rgba(34,24,20,0.22)]"
                >
                  <defs>
                    <radialGradient id="stickyUrethane" cx="35%" cy="30%" r="70%">
                      <stop offset="0%" stopColor="#FFF7F0" />
                      <stop offset="55%" stopColor="#EEB892" />
                      <stop offset="100%" stopColor="#C85A32" />
                    </radialGradient>
                  </defs>
                  <circle cx="110" cy="110" r="102" fill="url(#stickyUrethane)" stroke="#FFFFFF" strokeWidth="5" />
                  <circle cx="110" cy="110" r="64" fill="#221814" />
                  <g stroke="#EEB892" strokeWidth="8" strokeLinecap="round">
                    <line x1="110" y1="56" x2="110" y2="82" />
                    <line x1="110" y1="138" x2="110" y2="164" />
                    <line x1="56" y1="110" x2="82" y2="110" />
                    <line x1="138" y1="110" x2="164" y2="110" />
                    <line x1="72" y1="72" x2="90" y2="90" />
                    <line x1="130" y1="130" x2="148" y2="148" />
                    <line x1="148" y1="72" x2="130" y2="90" />
                    <line x1="90" y1="130" x2="72" y2="148" />
                  </g>
                  <circle cx="110" cy="110" r="24" fill="#FAF4EE" stroke="#C85A32" strokeWidth="4" />
                  <circle cx="110" cy="110" r="10" fill="#221814" />
                </svg>
              </div>
              <p className="mt-5 font-script-note text-2xl font-bold text-[#221814]">
                rebote, agarre y durabilidad
              </p>
            </div>
          </div>

          {/* Right Alternating Cards (2 & 4) */}
          <div className="space-y-8 lg:col-span-4 lg:space-y-24 lg:pt-20">
            {[BENEFIT_CARDS[1], BENEFIT_CARDS[3]].map((card) => (
              <div
                key={card.title}
                className={`${card.tilt} rounded-[2rem] bg-[#eeb892] p-6 sm:p-7 shadow-[0_18px_40px_-20px_rgba(34,24,20,0.28)]`}
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-xl shadow-xs">
                  {card.icon}
                </div>
                <h3 className="mt-4 font-display text-2xl font-black uppercase tracking-tight text-white sm:text-3xl">
                  {card.title}
                </h3>
                <div className="mt-2">
                  <Doodle type={card.doodle} />
                </div>
                <p className="mt-3 text-sm font-medium leading-relaxed text-[#221814]">
                  {card.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
