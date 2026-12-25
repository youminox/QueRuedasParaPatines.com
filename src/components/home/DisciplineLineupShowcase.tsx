import Link from "next/link";

const LINEUP = [
  {
    id: "linea",
    scriptLabel: "Línea & Triskate",
    badge: "72–125 mm · 80A–90A SHR",
    title: "Ruedas y Patines en Línea",
    desc: "Freeskate 4×80 mm, triskates 3×110 mm, fitness, hockey línea y agresivo con modelos reales de Rollerblade, Powerslide, FR Skates y K2.",
    href: "/categoria/ruedas-patines-linea/",
    bg: "bg-[#f4d78b]",
    scale: "lg:scale-95",
    code: "4×80 · 3×110",
  },
  {
    id: "quad",
    scriptLabel: "Tradicional 4 Ruedas",
    badge: "57–65 mm · 78A Calle / 98A Pista",
    title: "Universo Quad y Artístico",
    desc: "Ruedas blandas 78A para asfalto (Radar Energy, Atom Pulse, Moxi Gummy), híbridas derby, pista interior y skatepark para Impala, Moxi, Rio Roller y Chaya.",
    href: "/categoria/ruedas-patines-quad/",
    bg: "bg-[#eeb892]",
    scale: "lg:scale-105 lg:-translate-y-3",
    code: "57–65 MM",
  },
  {
    id: "rodamientos",
    scriptLabel: "Precisión & Seguridad",
    badge: "608 / 627 · EN 1078 / CPSC",
    title: "Rodamientos y Protecciones",
    desc: "Bones Reds, Wicked ABEC 9, Twincam ILQ-9, herramientas de taller, cascos Triple Eight/Pro-Tec, rodilleras 187 Killer Pads y muñequeras Ennui.",
    href: "/categoria/rodamientos-frenos-herramientas/",
    bg: "bg-[#e7a593]",
    scale: "lg:scale-95",
    code: "ILQ-9 · CPSC",
  },
];

export default function DisciplineLineupShowcase() {
  return (
    <section
      id="disciplinas"
      className="relative overflow-hidden bg-[#faf4ee] py-16 sm:py-24"
    >
      {/* Subtle corner decorative floating badges inspired by Juno depth-of-field parallax */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-6 top-12 hidden h-16 w-16 items-center justify-center rounded-full bg-[#eeb892]/50 font-mono text-xs font-black text-[#221814]/45 blur-[1px] lg:flex"
      >
        85A
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-8 top-20 hidden h-20 w-20 items-center justify-center rounded-full bg-[#f4d78b]/50 font-mono text-xs font-black text-[#221814]/45 blur-[1px] lg:flex"
      >
        78A
      </div>

      <div className="wrap relative z-10">
        {/* Juno Two-Tone Stacked Centered Display Heading */}
        <div className="mx-auto max-w-3xl text-center reveal">
          <h2 className="font-display text-4xl font-black leading-[1.02] tracking-[-0.03em] text-[#221814] sm:text-6xl">
            Rodadura a medida, justo como la exige tu superficie.
            <span className="mt-1 block text-[#c85a32]">
              ¿Qué patinaje practicas hoy?
            </span>
          </h2>
        </div>

        {/* 3-Pillar Lineup Showcase with Handwritten Labels + Curved Arrows */}
        <div className="mt-14 grid items-stretch gap-6 lg:grid-cols-3 lg:gap-8">
          {LINEUP.map((item, idx) => (
            <div key={item.id} className="flex flex-col items-center">
              <div className="mb-3 flex flex-col items-center">
                <span className="font-script-note text-2xl font-bold text-[#221814]">
                  {item.scriptLabel}
                </span>
                <svg
                  width="36"
                  height="26"
                  viewBox="0 0 36 26"
                  fill="none"
                  className="text-[#221814]"
                  aria-hidden="true"
                >
                  <path
                    d={
                      idx === 0
                        ? "M6 2C12 10 18 16 24 22M24 22L16 21M24 22L23 14"
                        : idx === 2
                          ? "M30 2C24 10 18 16 12 22M12 22L20 21M12 22L13 14"
                          : "M18 2V22M18 22L12 16M18 22L24 16"
                    }
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>

              <Link
                href={item.href}
                className={`qrpp-card group flex h-full w-full flex-col justify-between rounded-[2.25rem] ${item.bg} p-7 text-left shadow-md ${item.scale}`}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="rounded-full bg-white/80 px-3 py-1 font-mono text-[11px] font-black text-[#221814]">
                      {item.code}
                    </span>
                    <span className="text-[11px] font-extrabold text-[#221814]/75">
                      {item.badge}
                    </span>
                  </div>

                  <h3 className="mt-6 font-display text-2xl font-black tracking-tight text-[#221814] sm:text-3xl">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm font-medium leading-relaxed text-[#3a2821]">
                    {item.desc}
                  </p>
                </div>

                <div className="mt-7 inline-flex items-center gap-2 font-display text-xs font-extrabold uppercase tracking-wider text-[#221814]">
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#221814] text-[#faf4ee] transition-transform group-hover:translate-x-1">
                    →
                  </span>
                  <span>Explorar comparativas</span>
                </div>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
