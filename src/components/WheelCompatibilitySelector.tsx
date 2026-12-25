"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  SKATE_CATEGORIES,
  SKATE_MODELS_DB,
  SURFACE_OPTIONS,
  WEIGHT_OPTIONS,
  WHEEL_SETUPS_DB,
  type SurfaceType,
  type WeightBracket,
} from "@/lib/wheel-selector-data";
import AmazonButton from "@/components/AmazonButton";
import { openChat, PREFILL_SELECTOR_EVENT } from "@/lib/chat-constants";

interface SelectorProps {
  publishedSlugs?: string[];
  initialTab?: "selector" | "comparator";
}

function adjustDurometerLabel(
  skateType: "inline" | "quad",
  surface: SurfaceType,
  weight: WeightBracket
): string {
  const sObj = SURFACE_OPTIONS.find((s) => s.id === surface) || SURFACE_OPTIONS[1];
  const wObj = WEIGHT_OPTIONS.find((w) => w.id === weight) || WEIGHT_OPTIONS[1];

  if (skateType === "quad") {
    if (surface === "pista-interior") return weight === "pesado" ? "95A – 98A" : "92A – 96A";
    if (surface === "skatepark") return weight === "pesado" ? "99A – 101A" : "95A – 99A";
    if (surface === "asfalto-rugoso" || surface === "humedo") return "78A (máximo agarre calle)";
    return weight === "pesado" ? "82A – 84A híbrida" : "78A – 82A";
  }

  const base = 84 + sObj.durometerDelta + wObj.durometerDelta;
  const clampedLow = Math.max(76, Math.min(90, base));
  const clampedHigh = Math.min(92, clampedLow + 2);
  return `${clampedLow}A – ${clampedHigh}A`;
}

export default function WheelCompatibilitySelector({
  publishedSlugs = [],
  initialTab = "selector",
}: SelectorProps) {
  const [tab, setTab] = useState<"selector" | "comparator">(initialTab);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<string>("Todos");
  const [surface, setSurface] = useState<SurfaceType>("urbano-mixto");
  const [weight, setWeight] = useState<WeightBracket>("medio");
  const [setupAId, setSetupAId] = useState<string>("inline-4x80-flat");
  const [setupBId, setSetupBId] = useState<string>("inline-3x110-triskate");
  const publishedSet = useMemo(() => new Set(publishedSlugs), [publishedSlugs]);

  useEffect(() => {
    const onPrefill = (ev: Event) => {
      const detail = (
        ev as CustomEvent<{ query?: string; skateType?: string; tab?: "selector" | "comparator" }>
      ).detail;
      if (detail?.tab) setTab(detail.tab);
      if (detail?.skateType) setCategory(detail.skateType);
      if (typeof detail?.query === "string") setQuery(detail.query);
    };
    window.addEventListener(PREFILL_SELECTOR_EVENT, onPrefill);
    return () => window.removeEventListener(PREFILL_SELECTOR_EVENT, onPrefill);
  }, []);

  const filteredModels = useMemo(() => {
    const q = query.trim().toLowerCase();
    return SKATE_MODELS_DB.filter((item) => {
      if (category !== "Todos" && item.category !== category) return false;
      if (!q) return true;
      const hay = `${item.brand} ${item.model} ${item.category} ${item.stockSetup} ${item.frameMount} ${item.recommendedWheelName} ${item.criticalNote}`.toLowerCase();
      return hay.includes(q);
    });
  }, [query, category]);

  const activeSurface = SURFACE_OPTIONS.find((s) => s.id === surface) || SURFACE_OPTIONS[1];
  const setupA = WHEEL_SETUPS_DB.find((s) => s.id === setupAId) || WHEEL_SETUPS_DB[0];
  const setupB = WHEEL_SETUPS_DB.find((s) => s.id === setupBId) || WHEEL_SETUPS_DB[3];

  const metrics: { key: keyof typeof setupA.scores; label: string; desc: string }[] = [
    { key: "velocidad", label: "Velocidad & Inercia", desc: "Capacidad para mantener ritmo en rectas largas" },
    { key: "estabilidad", label: "Estabilidad", desc: "Aplomo en frenadas, saltos y centro de gravedad" },
    { key: "maniobrabilidad", label: "Maniobrabilidad / Giro", desc: "Agilidad en curvas cerradas, conos y ciudad" },
    { key: "comodidad", label: "Comodidad / Absorción", desc: "Filtrado de grietas, baches y vibración del asfalto" },
  ];

  return (
    <section id="selector-ruedas" className="scroll-mt-20 py-14 sm:py-20">
      <div className="wrap">
        <div className="reveal flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <span className="font-script-note text-2xl font-bold text-[#c85a32]">
              herramienta interactiva gratuita
            </span>
            <h2 className="mt-1 font-display text-3xl font-black tracking-tight text-[#221814] sm:text-5xl">
              Selector de Ruedas y Comparador de Configuraciones
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#543d33]">
              Identifica qué diámetro máximo, dureza Shore A y separadores admite tu patín (Rollerblade, Powerslide, FR Skates, K2, Oxelo, Impala, Moxi, Rio Roller, Chaya) o compara dos setups según velocidad, estabilidad, maniobrabilidad y comodidad.
            </p>
          </div>

          <div
            className="inline-flex rounded-full border border-[#221814]/15 bg-[#f6ebe0] p-1 self-start"
            role="tablist"
          >
            <button
              type="button"
              role="tab"
              aria-selected={tab === "selector"}
              onClick={() => setTab("selector")}
              className={`rounded-full px-4 py-2 text-xs font-extrabold transition-colors cursor-pointer ${
                tab === "selector"
                  ? "bg-[#221814] text-[#faf4ee]"
                  : "text-[#543d33] hover:text-[#221814]"
              }`}
            >
              🔍 Selector por Patín ({SKATE_MODELS_DB.length})
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={tab === "comparator"}
              onClick={() => setTab("comparator")}
              className={`rounded-full px-4 py-2 text-xs font-extrabold transition-colors cursor-pointer ${
                tab === "comparator"
                  ? "bg-[#221814] text-[#faf4ee]"
                  : "text-[#543d33] hover:text-[#221814]"
              }`}
            >
              ⚖️ Comparador de Setups ({WHEEL_SETUPS_DB.length})
            </button>
          </div>
        </div>

        <div className="mt-7 rounded-[2rem] border border-[#e6d4c3] bg-white p-5 sm:p-7 shadow-sm">
          {tab === "selector" ? (
            <>
              <div className="grid gap-3 md:grid-cols-12">
                <div className="md:col-span-5">
                  <label htmlFor="skate-search" className="block font-mono text-[10px] font-bold uppercase tracking-wider text-[#785b4c] mb-1">
                    Modelo o marca de patines
                  </label>
                  <input
                    id="skate-search"
                    type="search"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Ej: Rollerblade Zetrablade, FRX 80, Oxelo MF500, Impala, Moxi..."
                    className="w-full rounded-2xl border border-[#e6d4c3] bg-[#faf4ee] px-4 py-3 text-sm font-medium text-[#221814] placeholder:text-[#785b4c] focus:border-[#221814] focus:outline-none"
                  />
                </div>

                <div className="md:col-span-4">
                  <label htmlFor="surface-select" className="block font-mono text-[10px] font-bold uppercase tracking-wider text-[#785b4c] mb-1">
                    Superficie principal
                  </label>
                  <select
                    id="surface-select"
                    value={surface}
                    onChange={(e) => setSurface(e.target.value as SurfaceType)}
                    className="w-full rounded-2xl border border-[#e6d4c3] bg-[#faf4ee] px-4 py-3 text-sm font-semibold text-[#221814] focus:border-[#221814] focus:outline-none"
                  >
                    {SURFACE_OPTIONS.map((opt) => (
                      <option key={opt.id} value={opt.id}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="md:col-span-3">
                  <label htmlFor="weight-select" className="block font-mono text-[10px] font-bold uppercase tracking-wider text-[#785b4c] mb-1">
                    Peso del patinador
                  </label>
                  <select
                    id="weight-select"
                    value={weight}
                    onChange={(e) => setWeight(e.target.value as WeightBracket)}
                    className="w-full rounded-2xl border border-[#e6d4c3] bg-[#faf4ee] px-4 py-3 text-sm font-semibold text-[#221814] focus:border-[#221814] focus:outline-none"
                  >
                    {WEIGHT_OPTIONS.map((opt) => (
                      <option key={opt.id} value={opt.id}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-2">
                {SKATE_CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setCategory(cat)}
                    className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition-colors cursor-pointer ${
                      category === cat
                        ? "bg-[#221814] text-[#faf4ee]"
                        : "border border-[#e6d4c3] bg-[#faf4ee] text-[#543d33] hover:border-[#221814]"
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              <div className="mt-4 rounded-2xl border border-[#eeb892]/60 bg-[#faf4ee] px-4 py-3 text-xs text-[#3a2821]">
                <span className="font-extrabold text-[#c85a32]">Ajuste técnico activo:</span>{" "}
                {activeSurface.note}
              </div>

              <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {filteredModels.slice(0, 12).map((item) => {
                  const computedDurometer = adjustDurometerLabel(item.skateType, surface, weight);
                  const hasGuide =
                    item.relatedGuideSlug && publishedSet.has(item.relatedGuideSlug);
                  return (
                    <div
                      key={item.id}
                      className="flex flex-col justify-between rounded-3xl border border-[#e6d4c3] bg-[#faf4ee]/50 p-5"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <span className="rounded-full bg-[#221814] px-2.5 py-0.5 font-mono text-[10px] font-extrabold text-[#eeb892]">
                            {item.brand}
                          </span>
                          <span className="font-mono text-[10px] font-bold text-[#785b4c]">
                            Máx. {item.maxDiameterMm} mm
                          </span>
                        </div>

                        <h3 className="mt-2.5 font-display text-lg font-black text-[#221814]">
                          {item.model}
                        </h3>
                        <p className="mt-1 text-[11px] font-semibold text-[#785b4c]">
                          {item.frameMount}
                        </p>

                        <dl className="mt-3 space-y-1.5 rounded-2xl bg-white p-3 text-xs border border-[#f0e3d6]">
                          <div className="flex justify-between gap-2">
                            <dt className="text-[#785b4c]">Diámetros:</dt>
                            <dd className="font-bold text-right text-[#221814]">{item.recommendedDiameters}</dd>
                          </div>
                          <div className="flex justify-between gap-2">
                            <dt className="text-[#785b4c]">Dureza ideal:</dt>
                            <dd className="font-extrabold text-right text-[#c85a32]">{computedDurometer}</dd>
                          </div>
                          <div className="flex justify-between gap-2">
                            <dt className="text-[#785b4c]">Eje / Separador:</dt>
                            <dd className="font-semibold text-right text-[#221814]">{item.axleAndSpacer}</dd>
                          </div>
                          <div className="flex justify-between gap-2">
                            <dt className="text-[#785b4c]">Rodamiento:</dt>
                            <dd className="font-semibold text-right text-[#221814]">{item.bearingType}</dd>
                          </div>
                        </dl>

                        <p className="mt-3 text-xs leading-relaxed text-[#3a2821]">
                          <strong className="text-[#221814]">Mejora top:</strong> {item.recommendedWheelName}. {item.criticalNote}
                        </p>
                      </div>

                      <div className="mt-4 flex flex-wrap items-center gap-2 pt-3 border-t border-[#e6d4c3]">
                        <AmazonButton
                          queryES={item.queryES}
                          queryUS={item.queryUS}
                          label="Ver ruedas compatibles"
                          compact
                        />
                        {hasGuide && (
                          <Link
                            href={`/${item.relatedGuideSlug}/`}
                            className="rounded-full border border-[#221814]/20 bg-white px-3 py-1.5 text-[11px] font-extrabold text-[#221814] hover:border-[#221814]"
                          >
                            Ver análisis →
                          </Link>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>

              {filteredModels.length === 0 && (
                <div className="mt-6 rounded-3xl border border-[#e6d4c3] bg-[#faf4ee] p-6 text-center">
                  <p className="font-display text-lg font-black text-[#221814]">
                    ¿No encuentras tu modelo exacto de patines?
                  </p>
                  <p className="mt-1 text-xs text-[#543d33]">
                    Pregunta en nuestro chat técnico indicando la medida grabada en tu guía (ej. 243 mm / Max 80 mm) o la marca de tu plancha quad.
                  </p>
                  <button
                    type="button"
                    onClick={() => openChat(`¿Qué ruedas compatibles lleva mi patín ${query}?`)}
                    className="mt-4 inline-flex items-center gap-2 rounded-full bg-[#221814] px-5 py-2.5 text-xs font-extrabold text-[#faf4ee] cursor-pointer"
                  >
                    💬 Consultar al Asesor Técnico
                  </button>
                </div>
              )}
            </>
          ) : (
            <div>
              <div className="grid gap-4 md:grid-cols-2">
                <div className="rounded-2xl border border-[#e6d4c3] bg-[#faf4ee] p-4">
                  <label htmlFor="setup-a" className="block font-mono text-[10px] font-extrabold uppercase tracking-wider text-[#c85a32]">
                    Configuración A
                  </label>
                  <select
                    id="setup-a"
                    value={setupAId}
                    onChange={(e) => setSetupAId(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-[#e6d4c3] bg-white px-3.5 py-2.5 text-sm font-bold text-[#221814] focus:border-[#221814] focus:outline-none"
                  >
                    {WHEEL_SETUPS_DB.map((s) => (
                      <option key={s.id} value={s.id}>
                        {s.name}
                      </option>
                    ))}
                  </select>
                  <p className="mt-2 text-xs text-[#543d33]">{setupA.bestFor}</p>
                </div>

                <div className="rounded-2xl border border-[#e6d4c3] bg-[#faf4ee] p-4">
                  <label htmlFor="setup-b" className="block font-mono text-[10px] font-extrabold uppercase tracking-wider text-[#221814]">
                    Configuración B
                  </label>
                  <select
                    id="setup-b"
                    value={setupBId}
                    onChange={(e) => setSetupBId(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-[#e6d4c3] bg-white px-3.5 py-2.5 text-sm font-bold text-[#221814] focus:border-[#221814] focus:outline-none"
                  >
                    {WHEEL_SETUPS_DB.map((s) => (
                      <option key={s.id} value={s.id}>
                        {s.name}
                      </option>
                    ))}
                  </select>
                  <p className="mt-2 text-xs text-[#543d33]">{setupB.bestFor}</p>
                </div>
              </div>

              {/* 4-Metric Visual Bars */}
              <div className="mt-6 space-y-5 rounded-3xl border border-[#e6d4c3] bg-[#faf4ee]/60 p-5 sm:p-6">
                {metrics.map((m) => {
                  const valA = setupA.scores[m.key];
                  const valB = setupB.scores[m.key];
                  return (
                    <div key={m.key}>
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <span className="font-display text-sm font-black text-[#221814]">
                          {m.label}
                        </span>
                        <span className="text-[11px] text-[#785b4c]">{m.desc}</span>
                      </div>

                      <div className="mt-2 space-y-2">
                        <div className="flex items-center gap-3">
                          <span className="w-32 shrink-0 truncate font-mono text-[11px] font-bold text-[#c85a32]">
                            A: {setupA.shortLabel}
                          </span>
                          <div className="h-3 flex-1 overflow-hidden rounded-full bg-[#e6d4c3]/60">
                            <div
                              className="h-full rounded-full bg-[#c85a32] transition-all duration-300"
                              style={{ width: `${valA}%` }}
                            />
                          </div>
                          <span className="w-10 text-right font-mono text-xs font-extrabold text-[#221814]">
                            {valA}
                          </span>
                        </div>

                        <div className="flex items-center gap-3">
                          <span className="w-32 shrink-0 truncate font-mono text-[11px] font-bold text-[#221814]">
                            B: {setupB.shortLabel}
                          </span>
                          <div className="h-3 flex-1 overflow-hidden rounded-full bg-[#e6d4c3]/60">
                            <div
                              className="h-full rounded-full bg-[#221814] transition-all duration-300"
                              style={{ width: `${valB}%` }}
                            />
                          </div>
                          <span className="w-10 text-right font-mono text-xs font-extrabold text-[#221814]">
                            {valB}
                          </span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Side-by-Side Pros/Cons & Amazon CTAs */}
              <div className="mt-6 grid gap-5 md:grid-cols-2">
                {[
                  { label: "Configuración A", item: setupA, accent: "border-[#c85a32]/40" },
                  { label: "Configuración B", item: setupB, accent: "border-[#221814]/30" },
                ].map(({ label, item, accent }) => (
                  <div key={label} className={`rounded-3xl border ${accent} bg-white p-5 flex flex-col justify-between`}>
                    <div>
                      <span className="rounded-full bg-[#f6ebe0] px-3 py-1 font-mono text-[10px] font-extrabold uppercase text-[#221814]">
                        {label} · {item.configBadge}
                      </span>
                      <h3 className="mt-3 font-display text-lg font-black text-[#221814]">
                        {item.name}
                      </h3>
                      <p className="mt-1 font-mono text-xs text-[#785b4c]">
                        Diámetro: {item.diameterMm} · Dureza: {item.durometer} · Perfil: {item.profileShape}
                      </p>
                      <ul className="mt-3 space-y-1 text-xs text-emerald-950">
                        {item.pros.map((p) => (
                          <li key={p}>+ {p}</li>
                        ))}
                      </ul>
                      <ul className="mt-2 space-y-1 text-xs text-amber-950">
                        {item.cons.map((c) => (
                          <li key={c}>− {c}</li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-4 pt-3 border-t border-[#f0e3d6] flex flex-wrap items-center justify-between gap-2">
                      <span className="text-xs font-bold text-[#221814]">
                        Top: {item.recommendedWheel}
                      </span>
                      <AmazonButton queryES={item.queryES} queryUS={item.queryUS} compact />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
