const TICKER_ITEMS = [
  "80MM 85A FREESKATE URBANO",
  "ROLLERBLADE HYDROGEN HIGH-REBOUND",
  "RADAR ENERGY 57 / 62 / 65MM 78A",
  "ATOM PULSE QUAD EXTERIOR",
  "TRISKATE 3×110MM VELOCIDAD Y RUTAS",
  "BONES REDS 608 & WICKED ILQ-9 PRO",
  "FR SKATES FRX / FR1 · POWERSLIDE NEXT",
  "SEPARADORES 8MM vs 6MM · EJE 7MM ARTÍSTICO",
  "LUMINOUS LED SIN PILAS (DINAMO)",
  "TRIPLE EIGHT & 187 KILLER PADS",
];

export default function CurvedMarqueeDivider() {
  const repeated = [...TICKER_ITEMS, ...TICKER_ITEMS];

  return (
    <div className="relative overflow-hidden bg-[#faf4ee]">
      {/* Top sunset peach extension smoothly arched by the dark asphalt ribbon */}
      <div className="h-8 bg-[#eeb892]" aria-hidden="true" />

      {/* Arched Asphalt Ribbon inspired by Juno's curved marquee divider */}
      <div className="relative -mt-6">
        <div
          className="relative -mx-8 -rotate-1 bg-[#221814] py-4 shadow-md sm:py-5"
          style={{ borderRadius: "100% 100% 0 0 / 28px 28px 0 0" }}
        >
          <div className="juno-marquee-track flex items-center gap-8 whitespace-nowrap font-display text-sm font-black uppercase tracking-wider text-[#faf4ee] sm:text-base">
            {repeated.map((item, idx) => (
              <span key={idx} className="inline-flex items-center gap-8">
                <span>{item}</span>
                <span className="text-[#eeb892]">•</span>
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Handwritten annotation + curved arrow pointing downward */}
      <div className="wrap pt-5 text-center">
        <p className="font-script-note text-2xl font-bold text-[#221814] sm:text-3xl">
          por qué acertar con diámetro, dureza y perfil cambia tu patinaje
        </p>
        <svg
          width="32"
          height="32"
          viewBox="0 0 32 32"
          fill="none"
          className="mx-auto mt-1 text-[#221814]"
          aria-hidden="true"
        >
          <path
            d="M16 4C14 12 18 19 16 27M16 27L10 21M16 27L22 21"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    </div>
  );
}
