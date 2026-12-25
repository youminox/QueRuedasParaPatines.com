#!/usr/bin/env node
/**
 * Builds data/seo-plan.json for QueRuedasParaPatines.com
 * Exact Approved Anti-Spam Volume:
 * - Total: 230 unique articles (0% cannibalization)
 * - Transactional: 125 (16 top-ranking, 45 single-product, 34 product-type, 18 vs-comparison, 12 brand)
 * - Informational: 105 (Spanish Google Trends + compatibility + maintenance + technique)
 * - Images: EXACTLY 20 transactional articles (all in Day-1 indexed wave)
 * - Day-1 Indexed Wave (20%): 46 articles (2026-12-25) covering all 8 clusters (5–6 per cluster)
 * - Vault Drip (80%): 184 articles scheduled daily at 20% monthly (~46/mo = 1–2/day across 120 days)
 */
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const OUT_PATH = path.join(ROOT, "data", "seo-plan.json");
const LAUNCH_DATE = "2026-12-25";

// Helper to add days to YYYY-MM-DD
function addDaysIso(baseIso, offsetDays) {
  const d = new Date(`${baseIso}T12:00:00Z`);
  d.setUTCDate(d.getUTCDate() + offsetDays);
  return d.toISOString().slice(0, 10);
}

// =========================================================================
// 1. TRANSACTIONAL ARTICLES (125 TOTAL)
// Subtypes: 16 top-ranking, 45 single-product, 34 product-type, 18 vs-comparison, 12 brand
// =========================================================================

// 16 TOP-RANKING (8 with requiresImage: true -> Day 1)
const TOP_RANKINGS = [
  {
    cluster: "ruedas-patines-linea",
    slug: "mejores-ruedas-patines-en-linea-calidad-precio",
    kw: "mejores ruedas patines en linea",
    title: "Mejores Ruedas para Patines en Línea Calidad-Precio",
    desc: "Comparativa de las mejores ruedas para patines en línea en Amazon: Rollerblade Hydrogen, Supreme, Powerslide Spinner, Undercover y Hyper Concrete.",
    models: ["Rollerblade Hydrogen 80mm 85A", "Rollerblade Supreme 80mm 85A", "Powerslide Spinner 80mm 88A", "Hyper Concrete +G 80mm 84A", "Undercover Team 80mm 86A"],
    img: "Editorial close-up of sleek translucent and matte white inline skate urethane wheels arranged on sunlit smooth concrete beside an anodized aluminum skate frame",
  },
  {
    cluster: "ruedas-patines-quad",
    slug: "mejores-ruedas-patines-4-ruedas-quad-exterior-interior",
    kw: "mejores ruedas patines 4 ruedas quad",
    title: "Mejores Ruedas para Patines de 4 Ruedas (Quad)",
    desc: "Ranking definitivo de ruedas para patines tradicionales quad exterior e interior: Radar Energy 57/62, Atom Pulse 65mm, Moxi Gummy y Sure-Grip Fame.",
    models: ["Radar Energy 62mm 78A", "Atom Pulse 65mm 78A", "Moxi Gummy 65mm 78A", "Atom Poison 84A", "Sure-Grip Fame 95A"],
    img: "Colorful pastel coral, mint, and amber translucent outdoor quad roller skate wheels lined up on a warm wooden boardwalk with soft ocean sunlight",
  },
  {
    cluster: "patines-en-linea",
    slug: "mejores-patines-en-linea-adultos-amazon",
    kw: "mejores patines en linea adultos",
    title: "Mejores Patines en Línea para Adultos en Amazon",
    desc: "Comparativa experta de los mejores patines en línea para adultos: Rollerblade Zetrablade, RB Cruiser, Twister XT, FR Skates FRX 80, Powerslide Next y K2 Kinetic.",
    models: ["Rollerblade RB Cruiser", "FR Skates FRX 80", "Rollerblade Zetrablade", "Powerslide Next Core 80", "K2 Kinetic 80 Pro", "Rollerblade Macroblade 80"],
    img: "Modern hardboot black and terracotta urban inline skates resting on a sunlit concrete promenade plaza overlooking trees with warm afternoon shadows",
  },
  {
    cluster: "patines-cuatro-ruedas",
    slug: "mejores-patines-4-ruedas-quad-adultos",
    kw: "mejores patines 4 ruedas quad adultos",
    title: "Mejores Patines de 4 Ruedas (Quad) para Adultos",
    desc: "Guía de compra de los mejores patines tradicionales de 4 ruedas en Amazon: Impala Quad, Moxi Beach Bunny, Rio Roller Script, Chaya Melrose Deluxe y Sure-Grip Boardwalk.",
    models: ["Sure-Grip Boardwalk Suede", "Moxi Beach Bunny", "Chaya Melrose Deluxe", "Rio Roller Script", "Impala Quad Rollerskates"],
    img: "Stylish vintage suede quad roller skates with soft peach and cream outdoor urethane wheels resting on a bright sunlit park stone ledge",
  },
  {
    cluster: "patines-en-linea",
    slug: "mejores-patines-infantiles-extensibles-ninos",
    kw: "mejores patines infantiles extensibles ninos",
    title: "Mejores Patines Infantiles Extensibles y Seguros",
    desc: "Top patines ajustables para niños y niñas en Amazon: Rollerblade Microblade, K2 Raider Pro, Marlee Pro, Fila J-One y Roces Orlando III con guía de tallas.",
    models: ["Rollerblade Microblade", "K2 Raider Pro", "K2 Marlee Pro", "Fila J-One", "Roces Orlando III"],
    img: "Adjustable kids inline skates in bright coral and navy tones paired with a neat protective helmet on a clean sunny residential paved courtyard",
  },
  {
    cluster: "rodamientos-frenos-herramientas",
    slug: "mejores-rodamientos-patines-abec-ilq-bones",
    kw: "mejores rodamientos para patines",
    title: "Mejores Rodamientos para Patines (ABEC, ILQ y Bones)",
    desc: "Comparativa de los mejores rodamientos 608 y 627 para patines: Bones Reds, Bones Swiss, Wicked ABEC 9, Wicked SUS Rustproof y Rollerblade Twincam ILQ-9.",
    models: ["Bones Reds", "Rollerblade Twincam ILQ-9 Pro", "Wicked ABEC 9", "Wicked SUS Rustproof", "Bones Swiss", "Zealous Bearings"],
    img: "Precision stainless steel 608 skate bearings with red and black rubber shields arranged neatly beside aluminum wheel spacers on a warm walnut workbench",
  },
  {
    cluster: "cascos-rodilleras-protecciones",
    slug: "mejores-cascos-patinaje-homologados-adultos-ninos",
    kw: "mejores cascos para patinar homologados",
    title: "Mejores Cascos para Patinar Homologados (EN 1078)",
    desc: "Ranking de los mejores cascos de patinaje con doble certificación CPSC y EN 1078: Triple Eight Dual Certified Sweatsaver, Gotham MIPS, Pro-Tec Classic y TSG Evolution.",
    models: ["Triple Eight Dual Certified Sweatsaver", "Pro-Tec Classic Certified", "Triple Eight Gotham MIPS", "TSG Evolution", "Rollerblade Urban Commuter"],
    img: "Matte charcoal and warm sand dual-certified skate helmets resting beside inline skates on a bright architectural concrete bench in natural daylight",
  },
  {
    cluster: "cascos-rodilleras-protecciones",
    slug: "mejores-sets-protecciones-patinaje-rodilleras-munequeras",
    kw: "mejores protecciones patinaje rodilleras munequeras",
    title: "Mejores Protecciones de Patinaje: Rodilleras y Muñequeras",
    desc: "Compara los mejores packs 3-en-1 de rodilleras, coderas y muñequeras en Amazon: 187 Killer Pads Six Pack, Triple Eight Saver Series, Ennui City Brace, Rollerblade Skate Gear y JBM.",
    models: ["187 Killer Pads Six Pack", "Triple Eight Saver Series 3-Pack", "Rollerblade Skate Gear 3-Pack", "Pro-Tec Street Gear 3-Pack", "JBM Set Protecciones 3 en 1"],
    img: "Complete black ergonomic skate protective gear set including heavy-duty knee pads, elbow pads, and splinted wrist guards neatly displayed on textured stone",
  },
  // Remaining 8 top-ranking (no image)
  {
    cluster: "patines-en-linea",
    slug: "mejores-patines-en-linea-principiantes",
    kw: "mejores patines en linea para principiantes",
    title: "Mejores Patines en Línea para Principiantes",
    desc: "Guía para comprar tus primeros patines en línea estables y cómodos: Rollerblade Zetrablade, K2 Kinetic 80 Pro, Fila Legacy Pro 80 y RB Cruiser.",
    models: ["Rollerblade Zetrablade", "K2 Kinetic 80 Pro", "Fila Legacy Pro 80", "Rollerblade RB Cruiser"],
  },
  {
    cluster: "patines-en-linea",
    slug: "mejores-patines-freeskate-urbano",
    kw: "mejores patines freeskate urbano",
    title: "Mejores Patines Freeskate Urbanos de Bota Rígida",
    desc: "Ranking de patines freeskate 4×80 mm con bota hardboot: Rollerblade Twister XT, FR Skates FR1 80, FRX 80, Powerslide Next Core 80 y RB Cruiser.",
    models: ["Rollerblade Twister XT", "FR Skates FR1 80", "Powerslide Next Core 80", "FR Skates FRX 80", "Rollerblade RB Cruiser"],
  },
  {
    cluster: "patines-en-linea",
    slug: "mejores-patines-fitness-rutas-largas",
    kw: "mejores patines fitness rutas largas",
    title: "Mejores Patines Fitness para Rutas Largas y Cardio",
    desc: "Top patines de bota blanda y ruedas de 84 a 110 mm para hacer kilómetros sin fatiga: Rollerblade Macroblade 90/100 3WD, Powerslide Phuzion Argon y K2 Alexis 84 Boa.",
    models: ["Rollerblade Macroblade 90", "Rollerblade Macroblade 100 3WD", "Powerslide Phuzion Argon", "K2 Alexis 84 Boa"],
  },
  {
    cluster: "patines-cuatro-ruedas",
    slug: "mejores-patines-4-ruedas-principiantes",
    kw: "mejores patines 4 ruedas principiantes",
    title: "Mejores Patines de 4 Ruedas para Principiantes",
    desc: "Selección honesta de patines quad estables y fáciles de dominar desde cero: Moxi Rainbow Rider, Rio Roller Script, Chaya Melrose Deluxe, Impala Quad y KRF School.",
    models: ["Moxi Rainbow Rider", "Chaya Melrose Deluxe", "Rio Roller Script", "Impala Quad Rollerskates", "KRF School PPH"],
  },
  {
    cluster: "patines-cuatro-ruedas",
    slug: "mejores-patines-4-ruedas-calle-exterior",
    kw: "mejores patines 4 ruedas exterior calle",
    title: "Mejores Patines de 4 Ruedas para Calle y Asfalto",
    desc: "Comparativa de patines quad que ya montan ruedas 78A blandas de serie para asfalto: Sure-Grip Boardwalk Suede, Moxi Lolly, Moxi Beach Bunny y Chaya Melrose Elite.",
    models: ["Sure-Grip Boardwalk Suede", "Moxi Lolly", "Moxi Beach Bunny", "Chaya Melrose Elite"],
  },
  {
    cluster: "rodamientos-frenos-herramientas",
    slug: "mejores-herramientas-kits-limpieza-patines",
    kw: "mejores herramientas kits limpieza patines",
    title: "Mejores Herramientas y Kits de Limpieza para Patines",
    desc: "Top llaves Allen, extractores de rodamientos y kits de mantenimiento en Amazon: Sonic Pro Skate Tool, Rollerblade Blade Tool Pro, Wicked Y-Tool y Bones Bearing Cleaner.",
    models: ["Sonic Pro Skate Tool", "Rollerblade Blade Tool Pro", "Powerslide Wicked Y-Tool", "Bones Bearing Cleaner Unit", "Bones Speed Cream"],
  },
  {
    cluster: "cascos-rodilleras-protecciones",
    slug: "mejores-rodilleras-patinaje-rampa-calle",
    kw: "mejores rodilleras patinaje skatepark calle",
    title: "Mejores Rodilleras para Patinaje Urbano y Skatepark",
    desc: "Comparativa de rodilleras de alta absorción de impactos para calle, derby y rampa: 187 Killer Pads Pro Knee, Fly Knee, Ennui Shock Sleeve y Triple Eight KP 22.",
    models: ["187 Killer Pads Pro Knee", "187 Killer Pads Fly Knee", "Ennui Shock Sleeve", "Triple Eight KP 22"],
  },
  {
    cluster: "cascos-rodilleras-protecciones",
    slug: "mejores-munequeras-patinaje-anti-fractura",
    kw: "mejores munequeras patinaje anti fractura",
    title: "Mejores Muñequeras de Patinaje con Férula Doble",
    desc: "Análisis de las muñequeras que mejor protegen el escafoides en caídas sobre asfalto: Ennui City Brace, Triple Eight Wristsaver II, 187 Killer Pads Derby Wrist y Rollerblade.",
    models: ["Ennui City Brace", "Triple Eight Wristsaver II", "187 Killer Pads Wrist Guard", "Rollerblade Bladegear XT Wrist"],
  },
];

// 45 SINGLE-PRODUCT (6 with requiresImage: true -> Day 1)
const SINGLE_PRODUCTS = [
  {
    cluster: "ruedas-patines-linea",
    slug: "rollerblade-hydrogen-80mm-85a-analisis-opiniones",
    kw: "rollerblade hydrogen 80mm 85a",
    title: "Rollerblade Hydrogen 80mm 85A: Análisis y Opiniones",
    desc: "Review técnica de las ruedas Rollerblade Hydrogen 80mm 85A fabricadas en EE. UU.: fórmula SHR, rebote en asfalto, durabilidad real y alternativas en Amazon.",
    models: ["Rollerblade Hydrogen 80mm 85A", "Rollerblade Supreme 80mm 85A", "Undercover Team 80mm 86A"],
    img: "Close-up editorial photograph of a set of 8 high-rebound matte white 80mm inline skate wheels with precision spoked hubs on smooth urban pavement",
  },
  {
    cluster: "ruedas-patines-quad",
    slug: "radar-energy-57-62-65-ruedas-quad-exterior-analisis",
    kw: "radar energy ruedas quad exterior",
    title: "Radar Energy 57, 62 y 65mm: Análisis Ruedas Quad",
    desc: "Análisis completo de las ruedas Radar Energy 78A para patines de 4 ruedas en calle: qué diámetro elegir (57, 62 o 65 mm), micro-hub y comparativa con Atom Pulse.",
    models: ["Radar Energy 57mm 78A", "Radar Energy 62mm 78A", "Radar Energy 65mm 78A", "Atom Pulse 65mm 78A"],
    img: "Four translucent aqua and warm amber 78A outdoor quad roller skate wheels stacked artistically on sunlit light concrete beside a roller skate truck",
  },
  {
    cluster: "patines-en-linea",
    slug: "rollerblade-zetrablade-patines-principiantes-analisis",
    kw: "rollerblade zetrablade analisis opiniones",
    title: "Rollerblade Zetrablade: Análisis, Tallas y Opiniones",
    desc: "Prueba y ficha técnica de los patines en línea Rollerblade Zetrablade para principiantes: guía monocasco 4×80mm, estabilidad, tallaje real y cuándo elegir el Elite.",
    models: ["Rollerblade Zetrablade", "Rollerblade Zetrablade Elite", "K2 Kinetic 80 Pro"],
    img: "Beginner fitness inline skates in matte black and soft gray resting beside a cycling path at golden hour with crisp wheel profile detail",
  },
  {
    cluster: "patines-en-linea",
    slug: "rollerblade-rb-cruiser-80-patines-freeskate-analisis",
    kw: "rollerblade rb cruiser 80 analisis",
    title: "Rollerblade RB Cruiser 80: Análisis Freeskate Urbano",
    desc: "Reseña a fondo de los Rollerblade RB Cruiser 80: horma ancha ventilada, guía de aluminio 243mm, ruedas 80mm 85A, pros/contras y comparativa con FRX 80.",
    models: ["Rollerblade RB Cruiser 80", "FR Skates FRX 80", "Powerslide Zoom Pro 80"],
    img: "Hardboot black urban freeskate inline skates with aluminum 4x80mm frame photographed at low angle on wide architectural concrete steps",
  },
  {
    cluster: "patines-en-linea",
    slug: "fr-skates-frx-80-patines-freeskate-analisis",
    kw: "fr skates frx 80 analisis opiniones",
    title: "FR Skates FRX 80: Análisis de la Guía X2R y Bota",
    desc: "Todo sobre los FR Skates FRX 80: carcasa rígida, guía X2R rockeable sin cambiar ruedas, ruedas Street Kings 85A y diferencias frente a FR3 y FR1.",
    models: ["FR Skates FRX 80", "FR Skates FR3 80", "Rollerblade RB Cruiser 80"],
    img: "Sleek urban freeskate hardboot inline skates angled on textured gray city asphalt showing metallic 243mm extruded aluminum frame and four crisp wheels",
  },
  {
    cluster: "rodamientos-frenos-herramientas",
    slug: "bones-reds-rodamientos-patines-analisis-opiniones",
    kw: "bones reds rodamientos patines analisis",
    title: "Bones Reds: Análisis de los Rodamientos Skate-Rated",
    desc: "Por qué los Bones Reds superan a muchos ABEC 9 baratos: jaula de nylon extraíble, escudo sin contacto, lubricación Speed Cream y cómo detectar falsificaciones en Amazon.",
    models: ["Bones Reds", "Bones Super Reds", "Wicked ABEC 9", "Rollerblade SG7"],
    img: "Macro studio-natural photograph of eight precision steel skate bearings with vibrant crimson rubber shields arranged in a circle on brushed stone",
  },
  // Remaining 39 single-product (no image)
  {
    cluster: "ruedas-patines-linea",
    slug: "rollerblade-supreme-ruedas-80mm-85a-analisis",
    kw: "rollerblade supreme ruedas 80mm 85a",
    title: "Rollerblade Supreme 80mm 85A: Análisis y Rendimiento",
    desc: "Evaluamos las ruedas Rollerblade Supreme 85A (80, 84, 90 y 110 mm): relación calidad-precio frente a Hydrogen, núcleo reforzado y desgaste en asfalto urbano.",
    models: ["Rollerblade Supreme 80mm 85A", "Rollerblade Hydrogen 80mm 85A", "Powerslide Spinner 80mm 88A"],
  },
  {
    cluster: "ruedas-patines-linea",
    slug: "hyper-concrete-plus-g-80mm-analisis",
    kw: "hyper concrete 80mm 84a analisis",
    title: "Hyper Concrete +G 80mm 84A: Análisis Freeskate",
    desc: "Por qué las Hyper Concrete +G siguen siendo referencia en slalom y freeskate: perfil completo redondo, agarre extremo en giros y durabilidad real del núcleo.",
    models: ["Hyper Concrete +G 80mm 84A", "Rollerblade Hydrogen 80mm 85A", "Undercover Team 80mm 86A"],
  },
  {
    cluster: "ruedas-patines-linea",
    slug: "powerslide-spinner-80mm-88a-analisis",
    kw: "powerslide spinner 80mm 88a",
    title: "Powerslide Spinner 80mm y 110mm 88A: Análisis",
    desc: "Opiniones y rendimiento de las ruedas Powerslide Spinner 88A: ideales para derrapes controlados y patinadores pesados, con pros y contras en asfalto rugoso.",
    models: ["Powerslide Spinner 80mm 88A", "Powerslide Spinner 110mm 88A", "Rollerblade Supreme 80mm 85A"],
  },
  {
    cluster: "ruedas-patines-linea",
    slug: "undercover-team-blank-80mm-86a-analisis",
    kw: "undercover team ruedas 80mm 86a",
    title: "Undercover Team y Blank 80mm 86A: Análisis Uretano",
    desc: "Análisis técnico de las ruedas Undercover Team 86A y Blank: compuesto PU alemán/EE. UU., velocidad en perfil bullet y comparación directa con Hydrogen.",
    models: ["Undercover Team 80mm 86A", "Undercover Blank 80mm 86A", "Rollerblade Hydrogen 80mm 85A"],
  },
  {
    cluster: "ruedas-patines-linea",
    slug: "labeda-asphalt-ruedas-hockey-exterior-analisis",
    kw: "labeda asphalt ruedas hockey exterior",
    title: "Labeda Asphalt 85A: Análisis Ruedas Hockey Calle",
    desc: "Review de las Labeda Asphalt 85A (72, 76 y 80 mm): la rueda de hockey línea más resistente al asfalto abrasivo, compatibilidad Hi-Lo y comparación con Labeda Gripper.",
    models: ["Labeda Asphalt 80mm 85A", "Labeda Asphalt 76mm 85A", "Labeda Gripper 76A"],
  },
  {
    cluster: "ruedas-patines-linea",
    slug: "luminous-led-ruedas-patines-en-linea-analisis",
    kw: "luminous led ruedas patines en linea",
    title: "Luminous LED Inline (72–110mm): Análisis sin Pilas",
    desc: "Cómo funcionan las ruedas luminosas Luminous LED 85A con espaciador magnético dinamo, cuánta velocidad restan y compatibilidad con guías 80 y 110 mm.",
    models: ["Luminous LED 80mm 85A", "Luminous LED 110mm 85A", "Powerslide Graphix LED"],
  },
  {
    cluster: "ruedas-patines-quad",
    slug: "atom-pulse-65mm-78a-ruedas-quad-analisis",
    kw: "atom pulse 65mm 78a analisis",
    title: "Atom Pulse 65mm 78A y Pulse Lite: Análisis Quad",
    desc: "Análisis de las Atom Pulse 65×37 mm 78A y Atom Pulse Lite 62×33 mm: tecnología Hollow Core, amortiguación en aceras rotas y duelo frente a Radar Energy.",
    models: ["Atom Pulse 65mm 78A", "Atom Pulse Lite 62mm 78A", "Radar Energy 62mm 78A"],
  },
  {
    cluster: "ruedas-patines-quad",
    slug: "moxi-gummy-65mm-78a-ruedas-quad-analisis",
    kw: "moxi gummy 65mm 78a analisis",
    title: "Moxi Gummy 65mm 78A: Análisis de Ruedas Exteriores",
    desc: "Todo sobre las ruedas Moxi Gummy 65×40 mm 78A: estabilidad máxima para principiantes en calle, peso real y cuándo conviene bajar a Moxi Fundae o Radar 57.",
    models: ["Moxi Gummy 65mm 78A", "Moxi Fundae 57mm", "Atom Pulse 65mm 78A"],
  },
  {
    cluster: "ruedas-patines-quad",
    slug: "atom-poison-savant-ruedas-hibridas-analisis",
    kw: "atom poison ruedas hibridas 84a",
    title: "Atom Poison y Poison Savant 84A: Análisis Híbridas",
    desc: "Por qué las Atom Poison 84A triunfan en roller derby y superficies mixtas: agarre sin sensación chiclosa en cemento pulido, madera resbaladiza y calle lisa.",
    models: ["Atom Poison 62mm 84A", "Atom Poison Savant 59mm 84A", "Sure-Grip Aerobic 85A"],
  },
  {
    cluster: "ruedas-patines-quad",
    slug: "sure-grip-fame-ruedas-pista-interior-analisis",
    kw: "sure grip fame ruedas 95a pista",
    title: "Sure-Grip Fame 57mm 95A: Análisis Pista e Indoor",
    desc: "Reseña de las ruedas Sure-Grip Fame 95A para pista cubierta, roller dance e iniciación artística: velocidad, deslizamiento controlado y comparación con RollerBones Team.",
    models: ["Sure-Grip Fame 57mm 95A", "RollerBones Team Logo 98A", "Sure-Grip Boardwalk 65mm 78A"],
  },
  {
    cluster: "ruedas-patines-quad",
    slug: "luminous-led-quad-62mm-85a-analisis",
    kw: "luminous led ruedas patines 4 ruedas quad",
    title: "Luminous LED Quad 62mm (85A / 97A): Análisis",
    desc: "Probamos las ruedas luminosas Luminous LED para patines de 4 ruedas: brillo nocturno sin pilas, ajuste de tuerca en el eje y elección entre 85A calle y 97A pista.",
    models: ["Luminous LED Quad 62mm 85A", "Luminous LED Quad 62mm 97A", "Radar Energy 62mm 78A"],
  },
  {
    cluster: "patines-en-linea",
    slug: "rollerblade-macroblade-80-analisis-opiniones",
    kw: "rollerblade macroblade 80 analisis",
    title: "Rollerblade Macroblade 80 y 80 ABT: Análisis Completo",
    desc: "Evaluación de los Rollerblade Macroblade 80: guía Twinblade de aluminio ampliable a 84 mm, bota transpirable, sistema de freno ABT y diferencias con Zetrablade.",
    models: ["Rollerblade Macroblade 80", "Rollerblade Macroblade 80 ABT", "Rollerblade Zetrablade"],
  },
  {
    cluster: "patines-en-linea",
    slug: "rollerblade-macroblade-100-3wd-analisis",
    kw: "rollerblade macroblade 100 3wd analisis",
    title: "Rollerblade Macroblade 100 3WD: Análisis Triskate",
    desc: "Reseña de los Rollerblade Macroblade 100 3WD para fitness avanzado: 3 ruedas Supreme 100mm 85A, rodamientos SG9, sujeción de caña alta y control en rutas.",
    models: ["Rollerblade Macroblade 100 3WD", "Rollerblade Macroblade 110 3WD", "Powerslide Phuzion Argon 100"],
  },
  {
    cluster: "patines-en-linea",
    slug: "rollerblade-twister-xt-analisis-opiniones",
    kw: "rollerblade twister xt analisis opiniones",
    title: "Rollerblade Twister XT: Análisis Freeskate de Gama Alta",
    desc: "Análisis en profundidad del Rollerblade Twister XT: ruedas Hydrogen 80mm 85A de serie, rodamientos ILQ-9 Classic Plus, botín Skate Liner Plus y ajuste de horma.",
    models: ["Rollerblade Twister XT", "FR Skates FR1 80", "Powerslide Next Core 80"],
  },
  {
    cluster: "patines-en-linea",
    slug: "rollerblade-microblade-patines-ninos-analisis",
    kw: "rollerblade microblade patines ninos",
    title: "Rollerblade Microblade: Análisis Patines Infantiles",
    desc: "Todo sobre los Rollerblade Microblade y Microblade Free 3WD para niños: ajuste de 4 tallas, guía híbrida 4×72 mm / 3×80 mm y seguridad del tobillo.",
    models: ["Rollerblade Microblade", "Rollerblade Microblade Free 3WD", "K2 Raider Pro"],
  },
  {
    cluster: "patines-en-linea",
    slug: "powerslide-next-core-80-analisis-opiniones",
    kw: "powerslide next core 80 analisis",
    title: "Powerslide Next Core 80: Análisis con Anclaje Trinity",
    desc: "Review del Powerslide Next Core Black 80: ventajas reales del sistema Trinity de 3 puntos, botín termomoldeable MYFIT Recall, ruedas Spinner 88A y rodamientos Wicked ABEC 9.",
    models: ["Powerslide Next Core 80", "Powerslide Next 110", "Rollerblade Twister XT"],
  },
  {
    cluster: "patines-en-linea",
    slug: "powerslide-phuzion-argon-analisis-opiniones",
    kw: "powerslide phuzion argon analisis",
    title: "Powerslide Phuzion Argon (80 / 100 / 110): Análisis",
    desc: "Análisis de la gama Powerslide Phuzion Argon: comodidad de bota fitness con soporte rígido Trinity, ruedas Infinity y qué diámetro elegir según tu experiencia.",
    models: ["Powerslide Phuzion Argon 80", "Powerslide Phuzion Argon 100", "Rollerblade Macroblade 100 3WD"],
  },
  {
    cluster: "patines-en-linea",
    slug: "fr-skates-fr1-80-analisis-opiniones",
    kw: "fr skates fr1 80 analisis opiniones",
    title: "FR Skates FR1 80: Análisis del Clásico Urbano",
    desc: "Por qué el FR Skates FR1 80 es uno de los patines más respetados del mundo: placas de aluminio de 7 agujeros, rodamientos MW9 Titalium, bota indestructibe y tallaje.",
    models: ["FR Skates FR1 80", "FR Skates FR3 80", "Rollerblade Twister XT"],
  },
  {
    cluster: "patines-en-linea",
    slug: "k2-kinetic-80-pro-analisis-opiniones",
    kw: "k2 kinetic 80 pro analisis opiniones",
    title: "K2 Kinetic 80 Pro: Análisis Softboot para Principiantes",
    desc: "Reseña de los K2 Kinetic 80 Pro: comodidad inmediata de la bota Softboot, lazada rápida Speed Lacing, guía F.B.I. antivibración y comparación con Rollerblade Zetrablade.",
    models: ["K2 Kinetic 80 Pro", "Rollerblade Zetrablade", "Fila Legacy Pro 80"],
  },
  {
    cluster: "patines-en-linea",
    slug: "k2-alexis-84-boa-analisis-opiniones",
    kw: "k2 alexis 84 boa analisis",
    title: "K2 Alexis 84 Boa y F.I.T. 84 Boa: Análisis Fitness",
    desc: "Prueba del sistema de cierre rápido BOA en los K2 Alexis 84 y F.I.T. 84: guía de aluminio, ruedas 84mm 80A, confort en rutas largas y mejoras recomendadas.",
    models: ["K2 Alexis 84 Boa", "K2 F.I.T. 84 Boa", "Rollerblade Macroblade 84"],
  },
  {
    cluster: "patines-en-linea",
    slug: "fila-legacy-pro-80-analisis-opiniones",
    kw: "fila legacy pro 80 analisis",
    title: "Fila Legacy Pro 80 y 84: Análisis Calidad-Precio",
    desc: "Opiniones sobre los patines en línea Fila Legacy Pro 80: chasis de aluminio serie 6000, ventilación Air Flow, ruedas 80mm 82A y comparativa en gama media fitness.",
    models: ["Fila Legacy Pro 80", "Fila Legacy Pro 84", "Rollerblade Macroblade 80"],
  },
  {
    cluster: "patines-en-linea",
    slug: "roces-m12-lo-patines-agresivos-analisis",
    kw: "roces m12 lo patines agresivos",
    title: "Roces M12 Lo: Análisis de Patines Agresivos UFS",
    desc: "Reseña del icónico Roces M12 Lo para street y skatepark: bota de poliuretano bio-based, configuración anti-rocker 58mm, soulplate y tallaje estrecho.",
    models: ["Roces M12 Lo", "Rollerblade Blank SK", "USD Sway"],
  },
  {
    cluster: "patines-cuatro-ruedas",
    slug: "impala-quad-rollerskates-analisis-opiniones",
    kw: "impala patines 4 ruedas analisis",
    title: "Impala Quad Rollerskates: Análisis Honesto y Opiniones",
    desc: "Review sin filtros de los patines virales Impala Quad: estética retro, plancha de aluminio, ruedas 58mm 82A, durabilidad real de la bota vegana y cuándo subir de gama.",
    models: ["Impala Quad Rollerskates", "Rio Roller Script", "Moxi Beach Bunny"],
  },
  {
    cluster: "patines-cuatro-ruedas",
    slug: "moxi-beach-bunny-patines-quad-analisis",
    kw: "moxi beach bunny analisis opiniones",
    title: "Moxi Beach Bunny: Análisis Patines Quad Exteriores",
    desc: "Evaluamos los Moxi Beach Bunny: plancha Marvel de aluminio, ruedas 58mm 78A para calle, freno ajustable de rosca imperial y diferencias clave con Moxi Lolly.",
    models: ["Moxi Beach Bunny", "Moxi Rainbow Rider", "Moxi Lolly", "Chaya Melrose Deluxe"],
  },
  {
    cluster: "patines-cuatro-ruedas",
    slug: "rio-roller-script-patines-quad-analisis",
    kw: "rio roller script analisis opiniones",
    title: "Rio Roller Script y Signature: Análisis Quad Retro",
    desc: "Análisis de los patines de 4 ruedas Rio Roller Script: confort interior vegano, plancha nylon ligero, ruedas Coaster 82A y mejoras recomendadas para calle.",
    models: ["Rio Roller Script", "Rio Roller Signature", "Impala Quad Rollerskates"],
  },
  {
    cluster: "patines-cuatro-ruedas",
    slug: "chaya-melrose-deluxe-patines-quad-analisis",
    kw: "chaya melrose deluxe analisis opiniones",
    title: "Chaya Melrose Deluxe y Elite: Análisis Patines Quad",
    desc: "Por qué los Chaya Melrose Deluxe son favoritos en calidad-precio: bota ultraacolchada, plancha Galaxy de aluminio, ruedas Sugar Rush 62mm 78A y rodamientos Wicked.",
    models: ["Chaya Melrose Deluxe", "Chaya Melrose Elite", "Moxi Beach Bunny"],
  },
  {
    cluster: "patines-cuatro-ruedas",
    slug: "sure-grip-boardwalk-patines-quad-analisis",
    kw: "sure grip boardwalk patines quad",
    title: "Sure-Grip Boardwalk Suede: Análisis Quad en Ante",
    desc: "Reseña completa del Sure-Grip Boardwalk de bota de ante genuino: adaptabilidad al pie ancho, plancha Rock Nylon irrompible y ruedas 65mm 78A para calle.",
    models: ["Sure-Grip Boardwalk Suede", "Moxi Lolly", "Chaya Melrose Elite"],
  },
  {
    cluster: "rodamientos-frenos-herramientas",
    slug: "bones-swiss-rodamientos-analisis-merecen-pena",
    kw: "bones swiss rodamientos patines",
    title: "Bones Swiss: Análisis — ¿Merecen la Pena frente a Reds?",
    desc: "Evaluación objetiva de los rodamientos suizos Bones Swiss: tolerancias, velocidad sostenida, vida útil real y para qué nivel de patinador justifican su precio.",
    models: ["Bones Swiss", "Bones Super Reds", "Bones Reds", "Rollerblade Twincam ILQ-9 Pro"],
  },
  {
    cluster: "rodamientos-frenos-herramientas",
    slug: "wicked-abec-9-rodamientos-powerslide-analisis",
    kw: "wicked abec 9 rodamientos analisis",
    title: "Wicked ABEC 9 (Powerslide): Análisis y Opiniones",
    desc: "Análisis de los rodamientos Wicked ABEC 9 de acero cromado y grasa Kyodo: rendimiento en freeskate y triskates, mantenimiento y comparación con Bones Reds.",
    models: ["Wicked ABEC 9", "Wicked SUS Rustproof", "Bones Reds"],
  },
  {
    cluster: "rodamientos-frenos-herramientas",
    slug: "rollerblade-twincam-ilq-9-pro-analisis",
    kw: "rollerblade twincam ilq 9 pro",
    title: "Rollerblade Twincam ILQ-9 Pro: Análisis de Precisión",
    desc: "Cómo rinden los Twincam ILQ-9 Pro de 6 bolas en velocidad y rutas urbanas: diseño SCRS protector de polvo, grasa TK Racing Gel y comparativa con Bones Super Reds.",
    models: ["Rollerblade Twincam ILQ-9 Pro", "Rollerblade SG7", "Bones Super Reds"],
  },
  {
    cluster: "rodamientos-frenos-herramientas",
    slug: "bones-speed-cream-lubricante-rodamientos-analisis",
    kw: "bones speed cream lubricante rodamientos",
    title: "Bones Speed Cream: Análisis del Lubricante Sintético",
    desc: "Por qué el aceite sintético de baja viscosidad Bones Speed Cream evita el agarrotamiento de rodamientos mejor que WD-40 o aceites espesos, y cómo aplicarlo.",
    models: ["Bones Speed Cream", "Bones Bearing Cleaner Unit", "Sonic Bio-Lube"],
  },
  {
    cluster: "cascos-rodilleras-protecciones",
    slug: "triple-eight-dual-certified-sweatsaver-casco-analisis",
    kw: "triple eight dual certified sweatsaver",
    title: "Triple Eight Dual Certified Sweatsaver: Análisis Casco",
    desc: "Review del casco más cómodo y seguro para patinaje: espuma EPS doble certificación CPSC + ASTM, forros lavables Sweatsaver y guía exacta de tallas por perímetro.",
    models: ["Triple Eight Dual Certified Sweatsaver", "Triple Eight Gotham MIPS", "Pro-Tec Classic Certified"],
  },
  {
    cluster: "cascos-rodilleras-protecciones",
    slug: "pro-tec-classic-skate-casco-analisis",
    kw: "pro tec classic certified casco patinaje",
    title: "Pro-Tec Classic Certified Skate: Análisis de Casco",
    desc: "Análisis del clásico casco Pro-Tec Classic Certified: carcasa ABS de alto impacto, 11 respiraderos, certificación EN 1078/CPSC y duelo frente a Triple Eight.",
    models: ["Pro-Tec Classic Certified", "Triple Eight Dual Certified Sweatsaver", "TSG Evolution"],
  },
  {
    cluster: "cascos-rodilleras-protecciones",
    slug: "187-killer-pads-six-pack-protecciones-analisis",
    kw: "187 killer pads six pack analisis",
    title: "187 Killer Pads Six Pack: Análisis Protecciones Pro",
    desc: "Por qué las rodilleras, coderas y muñequeras 187 Killer Pads Six Pack dominan el skatepark y roller derby: espuma multidensidad, carcasas contorneadas y durabilidad.",
    models: ["187 Killer Pads Six Pack", "Triple Eight Saver Series 3-Pack", "Pro-Tec Street Gear 3-Pack"],
  },
  {
    cluster: "cascos-rodilleras-protecciones",
    slug: "triple-eight-saver-series-3-pack-analisis",
    kw: "triple eight saver series 3 pack",
    title: "Triple Eight Saver Series 3-Pack: Análisis Urbano",
    desc: "Evaluamos el kit Triple Eight Saver Series (rodilleras, coderas y Wristsaver): comodidad en rutas largas, ajuste sin descalzar el patín y comparación con 187 Killer Pads.",
    models: ["Triple Eight Saver Series 3-Pack", "187 Killer Pads Six Pack", "Rollerblade Skate Gear 3-Pack"],
  },
  {
    cluster: "cascos-rodilleras-protecciones",
    slug: "ennui-city-brace-munequeras-analisis",
    kw: "ennui city brace munequeras patines",
    title: "Ennui City Brace: Análisis de la Muñequera Urbana Top",
    desc: "Reseña de las muñequeras Ennui City Brace (Powerslide) diseñadas con traumatólogos: férulas anatómicas palmar y dorsal, piel sintética resistente y ajuste por cordones.",
    models: ["Ennui City Brace", "Triple Eight Wristsaver II", "Rollerblade Bladegear XT"],
  },
  {
    cluster: "cascos-rodilleras-protecciones",
    slug: "rollerblade-skate-gear-3-pack-analisis",
    kw: "rollerblade skate gear 3 pack protecciones",
    title: "Rollerblade Skate Gear 3-Pack: Análisis Calidad-Precio",
    desc: "Análisis del set oficial Rollerblade Skate Gear 3-Pack para adultos y niños: diseño anatómico izquierdo/derecho, malla transpirable y su posición frente a JBM y Triple Eight.",
    models: ["Rollerblade Skate Gear 3-Pack", "Rollerblade Bladegear XT", "JBM Set Protecciones 3 en 1"],
  },
  {
    cluster: "cascos-rodilleras-protecciones",
    slug: "jbm-set-protecciones-patinaje-3-en-1-analisis",
    kw: "jbm set protecciones patinaje 3 en 1",
    title: "JBM Set Protecciones 3 en 1: Análisis Económico",
    desc: "Opiniones sinceras sobre el kit superventas JBM en Amazon: cuándo es suficiente para principiantes ocasionales y cuándo conviene invertir en Rollerblade o Triple Eight.",
    models: ["JBM Set Protecciones 3 en 1", "Rollerblade Skate Gear 3-Pack", "Triple Eight Saver Series 3-Pack"],
  },
  {
    cluster: "cascos-rodilleras-protecciones",
    slug: "athletico-skate-bag-bolsa-patines-analisis",
    kw: "athletico skate bag bolsa patines",
    title: "Athletico Skate Bag: Análisis de Bolsa Porta-Patines",
    desc: "Revisión de la bolsa triangular Athletico Skate Bag en Amazon: capacidad real para patines en línea o quad hasta talla 46, paneles de ventilación y compartimento para casco.",
    models: ["Athletico Skate Bag", "Rollerblade Skate Bag", "Rollerblade Backpack LT 20"],
  },
];

// 34 PRODUCT-TYPE (4 with requiresImage: true -> Day 1)
const PRODUCT_TYPES = [
  {
    cluster: "ruedas-patines-linea",
    slug: "mejores-ruedas-80mm-85a-freeskate-urbano",
    kw: "ruedas patines 80mm 85a freeskate",
    title: "Mejores Ruedas 80mm 85A para Freeskate Urbano",
    desc: "Selección de las mejores ruedas 80 mm 85A en Amazon para ciudad, saltos y derrapes: Rollerblade Hydrogen, Supreme, Hyper Concrete +G, Undercover Team y Powerslide Spinner.",
    models: ["Rollerblade Hydrogen 80mm 85A", "Rollerblade Supreme 80mm 85A", "Hyper Concrete +G 80mm 84A", "Undercover Team 80mm 86A"],
    img: "Four pairs of 80mm 85A freeskate inline wheels in ivory, charcoal, and warm coral lined up neatly on brushed concrete beside an Allen skate key",
  },
  {
    cluster: "ruedas-patines-linea",
    slug: "mejores-ruedas-luminosas-led-patines-sin-pilas",
    kw: "ruedas luminosas led patines sin pilas",
    title: "Mejores Ruedas Luminosas LED para Patines (Sin Pilas)",
    desc: "Comparativa de ruedas con luz LED magnética dinamo para patines en línea y quad (72, 76, 80, 110 y 62 mm): Luminous LED, Powerslide Graphix y opciones económicas.",
    models: ["Luminous LED 80mm 85A", "Luminous LED Quad 62mm 85A", "Luminous LED 110mm 85A", "AOWISH LED 72mm/80mm"],
    img: "Translucent glowing urethane LED skate wheels illuminating warm amber and electric white light on smooth dusk pavement in crisp editorial photography",
  },
  {
    cluster: "patines-en-linea",
    slug: "mejores-patines-3-ruedas-triskates-110mm",
    kw: "mejores patines 3 ruedas triskates 110mm",
    title: "Mejores Patines de 3 Ruedas (Triskates 100 y 110mm)",
    desc: "Top patines triskate de 3 ruedas en Amazon para velocidad y rutas largas: Powerslide Next 110, Rollerblade RB 110 3WD, Macroblade 100 3WD, FR Skates FR1 310 y Roces EGO.",
    models: ["Powerslide Next Core 110", "Rollerblade RB 110 3WD", "Rollerblade Macroblade 100 3WD", "FR Skates FR1 310", "Roces EGO 3x110"],
    img: "Sleek three-wheel 110mm triskate inline skates positioned diagonally on a sunny modern riverside bike path showing large urethane wheels and compact aluminum frame",
  },
  {
    cluster: "cascos-rodilleras-protecciones",
    slug: "mejores-mochilas-bolsas-porta-patines",
    kw: "mejores mochilas bolsas porta patines",
    title: "Mejores Mochilas y Bolsas Porta-Patines en Amazon",
    desc: "Compara mochilas técnicas con sujeción exterior y bolsas triangulares para transportar patines en línea o quad: Rollerblade Backpack LT 20, Athletico Skate Bag y KRF.",
    models: ["Rollerblade Backpack LT 20", "Rollerblade Pro Backpack LT 30", "Athletico Skate Bag", "KRF Mochila Portapatines"],
    img: "Modern charcoal technical skate backpack with inline skates securely strapped on the outside resting on an outdoor wooden park bench in golden sunlight",
  },
  // Remaining 30 product-type (no image)
  {
    cluster: "ruedas-patines-linea",
    slug: "mejores-ruedas-72mm-76mm-patines-ninos-slalom",
    kw: "ruedas patines 72mm 76mm",
    title: "Mejores Ruedas 72mm y 76mm para Niños y Slalom",
    desc: "Guía de recambio de ruedas de 72 y 76 mm para patines infantiles extensibles, guías cortas de talla pequeña y configuraciones rockering de freestyle slalom.",
    models: ["Rollerblade 72mm 80A", "Hyper Concrete +G 76mm 84A", "Luminous LED 72mm 85A", "AOWISH 72mm/76mm"],
  },
  {
    cluster: "ruedas-patines-linea",
    slug: "mejores-ruedas-84mm-90mm-patines-fitness-rutas",
    kw: "ruedas patines 84mm 90mm fitness",
    title: "Mejores Ruedas 84mm y 90mm para Fitness y Rutas",
    desc: "Comparativa de ruedas 84 y 90 mm para ganar velocidad de crucero sin perder estabilidad: Rollerblade Hydrogen 84/90, Supreme 90, K2 Booster 84 y Powerslide Infinity.",
    models: ["Rollerblade Hydrogen 90mm 85A", "Rollerblade Hydrogen 84mm 85A", "K2 Booster 84mm 82A", "Powerslide Infinity 90mm 85A"],
  },
  {
    cluster: "ruedas-patines-linea",
    slug: "mejores-ruedas-100mm-110mm-triskate-velocidad",
    kw: "ruedas patines 100mm 110mm triskate",
    title: "Mejores Ruedas 100mm y 110mm para Triskates",
    desc: "Análisis de ruedas grandes 100 y 110 mm resistentes al desgaste con 3 apoyos: Rollerblade Hydrogen 110, Undercover 110mm 86A, Powerslide Spinner 110 y Matter Image.",
    models: ["Rollerblade Hydrogen 110mm 85A", "Undercover Blank 110mm 86A", "Powerslide Spinner 110mm 88A", "Rollerblade Supreme 100mm 85A"],
  },
  {
    cluster: "ruedas-patines-linea",
    slug: "mejores-ruedas-125mm-patinaje-velocidad-maraton",
    kw: "ruedas patines 125mm velocidad maraton",
    title: "Mejores Ruedas 125mm para Maratón y Velocidad",
    desc: "Selección de ruedas de 125 mm de perfil bullet y doble densidad para triskates de larga distancia: Rollerblade Hydrogen 125, Matter One20Five y Powerslide Infinity 125.",
    models: ["Rollerblade Hydrogen 125mm 85A", "Powerslide Infinity 125mm 85A", "Undercover 125mm 86A"],
  },
  {
    cluster: "ruedas-patines-linea",
    slug: "mejores-ruedas-patines-agresivos-58mm-60mm",
    kw: "ruedas patines agresivos 58mm 60mm",
    title: "Mejores Ruedas para Patines Agresivos (58–60mm)",
    desc: "Comparativa de ruedas duras 88A–92A y anti-rockers para street y skatepark: Undercover Team 60mm 90A, Roces 58mm, Ground Control y perfiles flat vs round.",
    models: ["Undercover Team 60mm 90A", "Undercover Apex 58mm 88A", "Roces 58mm 88A", "Ground Control Anti-Rocker"],
  },
  {
    cluster: "ruedas-patines-linea",
    slug: "mejores-ruedas-hockey-linea-exterior-pista",
    kw: "ruedas hockey linea exterior interior",
    title: "Mejores Ruedas de Hockey Línea: Calle vs Pista",
    desc: "Diferencias críticas entre ruedas de hockey exterior 85A (Labeda Asphalt, Player's Choice) y pista Sport Court 74A–78A (Labeda Gripper, Revision Variant) en setups Hi-Lo.",
    models: ["Labeda Asphalt 85A", "Labeda Gripper 76A", "Player's Choice 82A/89A", "Revision Variant"],
  },
  {
    cluster: "ruedas-patines-linea",
    slug: "mejores-ruedas-patines-lluvia-asfalto-mojado",
    kw: "ruedas patines lluvia asfalto mojado",
    title: "Mejores Ruedas para Patinar en Lluvia y Suelo Mojado",
    desc: "Qué compuestos especiales y durezas ofrecen agarre real en asfalto húmedo: Powerslide Torrent Rain 84A, Rollerblade Hydrogen 85A y rodamientos inoxidables Wicked SUS.",
    models: ["Powerslide Torrent Rain 110mm/80mm", "Wicked SUS Rustproof", "Rollerblade Hydrogen 80mm 85A"],
  },
  {
    cluster: "ruedas-patines-linea",
    slug: "mejores-ruedas-patines-derrapes-slides-88a-90a",
    kw: "ruedas patines derrapes slides 88a",
    title: "Mejores Ruedas Duras 86A–90A para Derrapes (Slides)",
    desc: "Ruedas de alta dureza que rompen tracción de forma predecible en Power Slide y Parallel Slide sin quedarse cuadradas: Powerslide Spinner 88A, Undercover 86A/88A y Flying Eagle.",
    models: ["Powerslide Spinner 80mm 88A", "Undercover Team 80mm 86A", "Flying Eagle Sliding 88A"],
  },
  {
    cluster: "ruedas-patines-quad",
    slug: "mejores-ruedas-quad-78a-asfalto-rugoso",
    kw: "ruedas patines quad 78a asfalto calle",
    title: "Mejores Ruedas Quad 78A para Asfalto Rugoso y Calle",
    desc: "Las 5 mejores ruedas blandas 78A que absorben grietas y aceras rotas en patines de 4 ruedas: Atom Pulse 65mm, Radar Energy 57/62/65, Moxi Gummy, Sure-Grip Boardwalk y Chaya Big Softies.",
    models: ["Atom Pulse 65mm 78A", "Radar Energy 62mm 78A", "Moxi Gummy 65mm 78A", "Sure-Grip Boardwalk 65mm 78A", "Chaya Big Softies 65mm 78A"],
  },
  {
    cluster: "ruedas-patines-quad",
    slug: "mejores-ruedas-quad-pista-cubierta-indoor-95a",
    kw: "ruedas patines quad pista cubierta indoor",
    title: "Mejores Ruedas Quad para Pista Cubierta (92A–101A)",
    desc: "Comparativa de ruedas duras para madera, terrazo y pistas de patinaje: RollerBones Team 98A/101A, Sure-Grip Fame 95A y Radar Riva 96A.",
    models: ["RollerBones Team Logo 98A", "Sure-Grip Fame 95A", "Radar Riva 57mm 96A", "RollerBones Team 101A"],
  },
  {
    cluster: "ruedas-patines-quad",
    slug: "mejores-ruedas-quad-hibridas-82a-88a",
    kw: "ruedas quad hibridas 84a 85a calle pista",
    title: "Mejores Ruedas Quad Híbridas (82A–88A) Todo Uso",
    desc: "Si patinas tanto en pista lisa como en exteriores sin cambiar ruedas cada día: Atom Poison 84A, Moxi Fundae 57mm, Sure-Grip Aerobic 85A y Sonar Zen 85A.",
    models: ["Atom Poison 84A", "Moxi Fundae 57mm", "Sure-Grip Aerobic 85A", "Sonar Zen 62mm 85A"],
  },
  {
    cluster: "ruedas-patines-quad",
    slug: "mejores-ruedas-quad-skatepark-bowl-99a-101a",
    kw: "ruedas patines quad skatepark bowl",
    title: "Mejores Ruedas Quad para Skatepark y Bowl (98A–101A)",
    desc: "Ruedas compactas y duras diseñadas para bombear en rampas y deslizar en coping sin trabarse: Bont Park Flow 99A, RollerBones Bowl Bombers 101A y Moxi Fundae.",
    models: ["Bont Park Flow 58mm 99A", "RollerBones Bowl Bombers 101A", "Moxi Fundae 57mm"],
  },
  {
    cluster: "ruedas-patines-quad",
    slug: "mejores-ruedas-patinaje-artistico-pista-roll-line",
    kw: "ruedas patinaje artistico roll line",
    title: "Mejores Ruedas de Patinaje Artístico (Roll-Line y Pista)",
    desc: "Guía de compra de ruedas artísticas en escala Shore D (47D a 60D) para libre, figuras y calle: Roll-Line Giotto, Magnum, Ice y Helium con aviso de rodamientos 627.",
    models: ["Roll-Line Giotto 57mm", "Roll-Line Magnum 57mm", "Roll-Line Helium 64mm", "KRF Artístico"],
  },
  {
    cluster: "ruedas-patines-quad",
    slug: "mejores-ruedas-quad-roller-dance-jam",
    kw: "ruedas patines quad roller dance",
    title: "Mejores Ruedas Quad para Roller Dance y Ritmo",
    desc: "Por qué el diámetro 57 mm y bordes estrechos agilizan el footwork: Radar Energy 57 (calle), Moxi Fundae (mixto) y Sure-Grip Fame / RollerBones Team 98A (pista).",
    models: ["Radar Energy 57mm 78A", "Moxi Fundae 57mm", "Sure-Grip Fame 57mm 95A", "RollerBones Team 57mm 98A"],
  },
  {
    cluster: "patines-en-linea",
    slug: "mejores-patines-en-linea-baratos-menos-100-euros",
    kw: "patines en linea baratos menos 100 euros",
    title: "Mejores Patines en Línea Baratos (Menos de 100 €/$)",
    desc: "Qué modelos económicos por debajo de 100 €/$ realmente ofrecen tobillo firme y rodamientos decentes sin riesgo de lesiones: Rollerblade Zetrablade, K2 Kinetic y Fila.",
    models: ["Rollerblade Zetrablade", "K2 Kinetic 80", "Fila Plume / Legacy", "Roces Pic TIF"],
  },
  {
    cluster: "patines-en-linea",
    slug: "mejores-patines-en-linea-pies-anchos",
    kw: "patines en linea para pies anchos",
    title: "Mejores Patines en Línea para Pies Anchos",
    desc: "Modelos con horma generosa que evitan rozaduras y adormecimiento del empeine: Rollerblade RB Cruiser / RB 80, FR Skates FRX / FR1 y K2 Softboot.",
    models: ["Rollerblade RB Cruiser 80", "Rollerblade RB 110 3WD", "FR Skates FRX 80", "FR Skates FR1 80", "K2 Kinetic 80 Pro"],
  },
  {
    cluster: "patines-en-linea",
    slug: "mejores-patines-en-linea-personas-pesadas",
    kw: "patines en linea para personas pesadas sobrepeso",
    title: "Mejores Patines en Línea para Patinadores de +90 kg",
    desc: "Guía de patines con carcasa rígida, chasis de aluminio extruido y ruedas 85A–88A que soportan más de 90–100 kg sin doblarse ni deformar la bota.",
    models: ["Rollerblade RB Cruiser 80", "FR Skates FR1 80", "Powerslide Next Core 80", "Rollerblade Twister XT"],
  },
  {
    cluster: "patines-en-linea",
    slug: "mejores-patines-agresivos-street-skatepark",
    kw: "mejores patines agresivos street skatepark",
    title: "Mejores Patines Agresivos para Street y Skatepark",
    desc: "Comparativa de patines agresivos UFS con soulplate ancho y ruedas 58–60 mm: Roces M12 Lo, Rollerblade Blank SK, USD Sway y Them 909.",
    models: ["Roces M12 Lo", "Rollerblade Blank SK", "USD Sway 60", "Powerslide Zoom UFS"],
  },
  {
    cluster: "patines-cuatro-ruedas",
    slug: "mejores-patines-artisticos-iniciacion-ninos-adultos",
    kw: "mejores patines artisticos iniciacion",
    title: "Mejores Patines Artísticos de Iniciación (4 Ruedas)",
    desc: "Selección de patines de bota alta con soporte real de tobillo para escuelas de patinaje artístico: KRF School PPH, Roces RC1/RC2, Riedell Citizen y packs con Roll-Line.",
    models: ["KRF School PPH", "Roces RC1 Classic", "Riedell Citizen", "Rio Roller Signature"],
  },
  {
    cluster: "patines-cuatro-ruedas",
    slug: "mejores-patines-quad-roller-derby-velocidad",
    kw: "mejores patines quad roller derby",
    title: "Mejores Patines Quad para Roller Derby e Iniciación",
    desc: "Patines de caña baja con plancha reactiva y ruedas de agarre lateral para pista derby: Riedell Dart, Riedell R3, Chaya Ruby/Sapphire y Bont QuadStar.",
    models: ["Riedell Dart", "Riedell R3", "Bont QuadStar", "Chaya Melrose / Ruby"],
  },
  {
    cluster: "patines-cuatro-ruedas",
    slug: "mejores-patines-4-ruedas-ninos-extensibles",
    kw: "mejores patines 4 ruedas ninos extensibles",
    title: "Mejores Patines de 4 Ruedas para Niños y Niñas",
    desc: "Comparativa de patines tradicionales seguros para peques con ejes estables y tallas ajustables: Rio Roller Lumina, Roces Quaddy 3.0, KRF Angel y Impala Junior.",
    models: ["Roces Quaddy 3.0", "Rio Roller Script Junior", "KRF School Infantil", "Chicago Skates Adjustable Quad"],
  },
  {
    cluster: "rodamientos-frenos-herramientas",
    slug: "mejores-rodamientos-inoxidables-lluvia-humedad",
    kw: "rodamientos patines inoxidables lluvia",
    title: "Mejores Rodamientos Inoxidables para Lluvia y Costa",
    desc: "Evita rodamientos bloqueados por óxido tras patinar en asfalto mojado o paseo marítimo: Wicked SUS Rustproof, Rollerblade SG y Bones Swiss Ceramics.",
    models: ["Wicked SUS Rustproof", "Bones Swiss Ceramics", "Zealous Classic", "Bronson G3"],
  },
  {
    cluster: "rodamientos-frenos-herramientas",
    slug: "mejores-rodamientos-ceramicos-patinaje-velocidad",
    kw: "rodamientos ceramicos patines velocidad",
    title: "Mejores Rodamientos Cerámicos para Patines: ¿Valen la Pena?",
    desc: "Bolas de nitruro de silicio (Si3N4) frente a acero cromado: comparativa de Bones Super Swiss 6, Bones Ceramic, Wicked Ceramic y análisis real coste-beneficio.",
    models: ["Bones Swiss Ceramics", "Wicked Ceramic", "Bones Super Reds", "Rollerblade Twincam ILQ-9 Pro"],
  },
  {
    cluster: "rodamientos-frenos-herramientas",
    slug: "mejores-rodamientos-627-7mm-patinaje-artistico",
    kw: "rodamientos 627 7mm patinaje artistico",
    title: "Mejores Rodamientos 627 (7mm) para Patinaje Artístico",
    desc: "Recambios compatibles con ejes finos de 7 mm en planchas Roll-Line y competición artística: Roll-Line Speed Max, ABEC 9 627Z y Bones Swiss 7mm.",
    models: ["Roll-Line ABEC 9 627", "Roll-Line Speed Max 627", "Bones Swiss 7mm 627"],
  },
  {
    cluster: "rodamientos-frenos-herramientas",
    slug: "mejores-separadores-6mm-8mm-ejes-patines",
    kw: "separadores 6mm 8mm ejes patines",
    title: "Mejores Separadores (6mm vs 8mm) y Ejes de Recambio",
    desc: "Por qué unos separadores de aluminio CNC de 8 mm o escalonados de 6 mm evitan que las ruedas se frenen al apretar el eje, y qué kits comprar en Amazon.",
    models: ["Powerslide Wicked Separadores 8mm", "Rollerblade Separadores 8mm/6mm", "Sonic Aluminium Spacers"],
  },
  {
    cluster: "rodamientos-frenos-herramientas",
    slug: "mejores-tacos-freno-patines-en-linea-recambios",
    kw: "taco freno patines en linea recambio",
    title: "Mejores Tacos de Freno de Recambio para Patines en Línea",
    desc: "Cómo elegir el taco de goma compatible con Rollerblade (Standard y 3WD), K2, Powerslide HABS y soportes universales de freno trasero para freeskate.",
    models: ["Rollerblade Standard Brake Pad", "Rollerblade 3WD Brake Support", "K2 Brake Pad", "Powerslide HABS Brake"],
  },
  {
    cluster: "rodamientos-frenos-herramientas",
    slug: "mejores-frenos-delanteros-toe-stops-patines-quad",
    kw: "frenos delanteros toe stops patines quad",
    title: "Mejores Frenos Delanteros (Toe Stops) para Patines Quad",
    desc: "Comparativa de toe stops que no dejan marca negra en pista y resisten el asfalto: Chaya Cherry Bomb, Gumball Superball y Sure-Grip Bullseye (métrico vs imperial 5/8).",
    models: ["Chaya Cherry Bomb", "Gumball Toe Stops", "Sure-Grip Bullseye", "Roll-Line Ambra"],
  },
  {
    cluster: "cascos-rodilleras-protecciones",
    slug: "mejores-protecciones-patinaje-ninos-casco-rodilleras",
    kw: "protecciones patinaje ninos casco rodilleras",
    title: "Mejores Protecciones y Cascos de Patinaje para Niños",
    desc: "Sets infantiles cómodos que los niños sí aceptan ponerse: Triple Eight Little Tricky, Rollerblade Skate Gear Junior, K2 Prime Junior y cascos ajustables con dial.",
    models: ["Triple Eight Little Tricky", "Rollerblade Skate Gear Junior", "JBM Infantil", "Pro-Tec Classic Youth"],
  },
  {
    cluster: "cascos-rodilleras-protecciones",
    slug: "mejores-conos-freestyle-slalom-patinaje",
    kw: "conos freestyle slalom patinaje",
    title: "Mejores Conos de Freestyle Slalom para Patinar",
    desc: "Packs de 20 y 50 conos flexibles de PVC blando que no provocan tropiezos al pisarlos, incluyendo sets con cinta medidora de 50/80/120 cm y opciones luminosas.",
    models: ["Powerslide Slalom Cones", "FR Skates Conos Slalom", "KRF Pack 20 Conos Slalom"],
  },
  {
    cluster: "cascos-rodilleras-protecciones",
    slug: "mejores-calcetines-tecnicos-patinaje-antiampollas",
    kw: "calcetines tecnicos patinaje antiampollas",
    title: "Mejores Calcetines Técnicos para Patinar sin Ampollas",
    desc: "Por qué los calcetines de algodón provocan rozaduras en la caña y qué calcetines técnicos con refuerzo tibial elegir: Rollerblade High Performance, Powerslide y Ennui.",
    models: ["Rollerblade High Performance Socks", "Powerslide Urban Socks", "Ennui Ankle Booties"],
  },
];

// 18 VS-COMPARISON (2 with requiresImage: true -> Day 1)
const VS_COMPARISONS = [
  {
    cluster: "patines-en-linea",
    slug: "rollerblade-zetrablade-vs-k2-kinetic-80-pro-comparativa",
    kw: "rollerblade zetrablade vs k2 kinetic 80",
    title: "Rollerblade Zetrablade vs K2 Kinetic 80 Pro: ¿Cuál Elegir?",
    desc: "Duelo definitivo entre los dos patines de iniciación más vendidos en Amazon: estabilidad de caña, comodidad Softboot, guía 4×80 mm, ejes y veredicto según tu pie.",
    models: ["Rollerblade Zetrablade", "K2 Kinetic 80 Pro"],
    img: "Side-by-side comparison photography of two sleek black and slate fitness inline skates facing each other on a clean sunlit concrete park path",
  },
  {
    cluster: "ruedas-patines-quad",
    slug: "radar-energy-vs-atom-pulse-ruedas-quad-exterior",
    kw: "radar energy vs atom pulse",
    title: "Radar Energy vs Atom Pulse: Mejores Ruedas Quad Calle",
    desc: "Comparamos cara a cara Radar Energy (57/62/65 mm 78A) y Atom Pulse / Pulse Lite (62/65 mm 78A): absorción de grietas, peso, agilidad en giros y cuál comprar.",
    models: ["Radar Energy 62mm 78A", "Atom Pulse 65mm 78A", "Atom Pulse Lite 62mm 78A"],
    img: "Side-by-side macro photograph comparing wide translucent aqua 65mm quad wheels against slimmer coral 62mm micro-hub quad wheels on textured asphalt",
  },
  // Remaining 16 vs-comparison (no image)
  {
    cluster: "patines-en-linea",
    slug: "rollerblade-rb-cruiser-vs-fr-skates-frx-80",
    kw: "rollerblade rb cruiser vs frx 80",
    title: "Rollerblade RB Cruiser vs FR Skates FRX 80: Comparativa",
    desc: "Enfrentamos los dos mejores patines freeskate de entrada: carcasa ventilada vs guía rockeable X2R, horma ancha, ruedas 85A y cuál ofrece más durabilidad.",
    models: ["Rollerblade RB Cruiser 80", "FR Skates FRX 80"],
  },
  {
    cluster: "patines-en-linea",
    slug: "fr-skates-fr1-80-vs-rollerblade-twister-xt",
    kw: "fr1 80 vs rollerblade twister xt",
    title: "FR Skates FR1 80 vs Rollerblade Twister XT: Gama Alta",
    desc: "Comparativa de los dos reyes del freeskate urbano: horma ancha vs estrecha, ruedas Hydrogen 85A vs Street Invaders 84A, botín interior y placa de aluminio.",
    models: ["FR Skates FR1 80", "Rollerblade Twister XT"],
  },
  {
    cluster: "patines-en-linea",
    slug: "powerslide-next-80-vs-rollerblade-rb-80",
    kw: "powerslide next 80 vs rollerblade rb 80",
    title: "Powerslide Next 80 vs Rollerblade RB 80: Trinity vs 165mm",
    desc: "Diferencias clave entre el anclaje Trinity de Powerslide Next y el clásico 165 mm de Rollerblade RB 80: altura al suelo, horma, ruedas 88A vs 85A y recambios.",
    models: ["Powerslide Next Core 80", "Rollerblade RB 80", "Rollerblade RB Cruiser 80"],
  },
  {
    cluster: "patines-en-linea",
    slug: "rollerblade-macroblade-80-vs-macroblade-90",
    kw: "rollerblade macroblade 80 vs 90",
    title: "Rollerblade Macroblade 80 vs Macroblade 90: ¿Qué Diámetro?",
    desc: "Comparativa entre ruedas de 80 mm 82A y 90 mm 85A dentro de la gama fitness Macroblade: velocidad punta, esfuerzo en cuestas, estabilidad y qué nivel necesita cada uno.",
    models: ["Rollerblade Macroblade 80", "Rollerblade Macroblade 90"],
  },
  {
    cluster: "patines-en-linea",
    slug: "rollerblade-microblade-vs-k2-raider-pro",
    kw: "rollerblade microblade vs k2 raider pro",
    title: "Rollerblade Microblade vs K2 Raider Pro: Patines Niños",
    desc: "Comparamos los dos patines infantiles líderes en Amazon: ajuste 4 vs 5 tallas, guía híbrida 3WD de Rollerblade frente a comodidad Softboot y lazada rápida de K2.",
    models: ["Rollerblade Microblade", "K2 Raider Pro"],
  },
  {
    cluster: "ruedas-patines-linea",
    slug: "rollerblade-hydrogen-vs-rollerblade-supreme",
    kw: "rollerblade hydrogen vs supreme",
    title: "Rollerblade Hydrogen vs Supreme: ¿Compensa el Precio?",
    desc: "Frente a frente las dos ruedas 85A más vendidas de Rollerblade: uretano USA vs estándar, rebote en asfalto, kilómetros reales antes del cambio y relación calidad-precio.",
    models: ["Rollerblade Hydrogen 80mm 85A", "Rollerblade Supreme 80mm 85A"],
  },
  {
    cluster: "ruedas-patines-linea",
    slug: "rollerblade-hydrogen-vs-undercover-team",
    kw: "rollerblade hydrogen vs undercover team",
    title: "Rollerblade Hydrogen vs Undercover Team: Duelo Uretano",
    desc: "Comparamos las dos ruedas premium favoritas en freeskate y triskates: perfil, agarre en curva (85A vs 86A), resistencia a derrapes y durabilidad del núcleo.",
    models: ["Rollerblade Hydrogen 80mm 85A", "Undercover Team 80mm 86A"],
  },
  {
    cluster: "ruedas-patines-linea",
    slug: "hyper-concrete-vs-powerslide-spinner",
    kw: "hyper concrete vs powerslide spinner",
    title: "Hyper Concrete +G vs Powerslide Spinner: 84A vs 88A",
    desc: "Agarre blando y perfil redondo (84A) contra deslizamiento y larga vida útil (88A): cuál elegir según tu peso, estilo de frenado y tipo de asfalto.",
    models: ["Hyper Concrete +G 80mm 84A", "Powerslide Spinner 80mm 88A"],
  },
  {
    cluster: "ruedas-patines-quad",
    slug: "moxi-gummy-vs-radar-energy-62",
    kw: "moxi gummy vs radar energy",
    title: "Moxi Gummy 65mm vs Radar Energy 62mm: Calle en Quad",
    desc: "Ancho de pisada (40 mm vs 32 mm), peso real y facilidad para cruzar pies en la calle: por qué muchos patinadores cambian sus Moxi Gummy por Radar Energy.",
    models: ["Moxi Gummy 65mm 78A", "Radar Energy 62mm 78A"],
  },
  {
    cluster: "patines-cuatro-ruedas",
    slug: "impala-quad-vs-rio-roller-script",
    kw: "impala quad vs rio roller script",
    title: "Impala Quad vs Rio Roller Script: Duelo Retro Económico",
    desc: "Comparamos dos de los patines de 4 ruedas más buscados en Amazon: plancha aluminio vs nylon, acolchado de bota, calidad de costuras y rendimiento en exterior.",
    models: ["Impala Quad Rollerskates", "Rio Roller Script"],
  },
  {
    cluster: "patines-cuatro-ruedas",
    slug: "moxi-beach-bunny-vs-chaya-melrose-deluxe",
    kw: "moxi beach bunny vs chaya melrose deluxe",
    title: "Moxi Beach Bunny vs Chaya Melrose Deluxe: Quad Exterior",
    desc: "Dos patines quad de gama media con plancha metálica y ruedas 78A: comodidad desde el primer día, soporte de tobillo, frenos y cuál rinde mejor en asfalto.",
    models: ["Moxi Beach Bunny", "Chaya Melrose Deluxe"],
  },
  {
    cluster: "rodamientos-frenos-herramientas",
    slug: "bones-reds-vs-wicked-abec-9",
    kw: "bones reds vs wicked abec 9",
    title: "Bones Reds vs Wicked ABEC 9: ¿Qué Rodamiento Comprar?",
    desc: "Skate-Rated frente a clasificación ABEC 9: velocidad real en calle, facilidad de limpieza con escudo desmontable, resistencia a impactos y precio por juego de 16.",
    models: ["Bones Reds", "Wicked ABEC 9"],
  },
  {
    cluster: "rodamientos-frenos-herramientas",
    slug: "twincam-ilq-9-vs-bones-super-reds",
    kw: "twincam ilq 9 vs bones super reds",
    title: "Twincam ILQ-9 vs Bones Super Reds: Precisión y Duración",
    desc: "Diseño de 6 bolas de Twincam frente al acero pulido de Bones Super Reds: lubricación con gel vs aceite Speed Cream y cuál aguanta más kilómetros urbanos.",
    models: ["Rollerblade Twincam ILQ-9 Pro", "Bones Super Reds"],
  },
  {
    cluster: "cascos-rodilleras-protecciones",
    slug: "triple-eight-sweatsaver-vs-pro-tec-classic",
    kw: "triple eight sweatsaver vs pro tec classic",
    title: "Triple Eight Sweatsaver vs Pro-Tec Classic: Mejor Casco",
    desc: "Comparamos los dos cascos más populares de skate y patinaje: espuma de doble certificación, transpiración, peso real, ajuste de almohadillas y tabla de tallas.",
    models: ["Triple Eight Dual Certified Sweatsaver", "Pro-Tec Classic Certified"],
  },
  {
    cluster: "cascos-rodilleras-protecciones",
    slug: "187-killer-pads-vs-triple-eight-saver-series",
    kw: "187 killer pads vs triple eight saver series",
    title: "187 Killer Pads vs Triple Eight Saver Series: Protecciones",
    desc: "Protección pesada para rampa y caídas de rodilla frente a ligereza y transpiración para rutas urbanas: qué pack 3-en-1 se adapta mejor a tu modalidad.",
    models: ["187 Killer Pads Six Pack", "Triple Eight Saver Series 3-Pack"],
  },
  {
    cluster: "compatibilidad-configuraciones",
    slug: "patines-4x80mm-vs-triskate-3x110mm-cual-comprar",
    kw: "patines 4x80mm vs 3x110mm cual comprar",
    title: "Patines 4×80mm vs Triskate 3×110mm: ¿Cuál Comprar?",
    desc: "Comparativa de compra entre 4 ruedas de 80 mm y 3 ruedas de 110 mm: velocidad, estabilidad en frenadas, coste de recambios y modelos recomendados en cada formato.",
    models: ["Rollerblade RB Cruiser 80", "Rollerblade RB 110 3WD", "Powerslide Next Core 80", "Powerslide Next 110"],
  },
];

// 12 BRAND GUIDES (0 images)
const BRAND_GUIDES = [
  {
    cluster: "patines-en-linea",
    slug: "mejores-patines-ruedas-rollerblade-guia-marca",
    kw: "mejores patines rollerblade modelos",
    title: "Patines y Ruedas Rollerblade: Guía de Gamas y Modelos",
    desc: "Mapa completo del catálogo Rollerblade en Amazon: Zetrablade, Macroblade, RB Cruiser, Twister XT, Microblade infantil y diferencia entre ruedas Hydrogen y Supreme.",
    models: ["Rollerblade Zetrablade", "Rollerblade Macroblade 80", "Rollerblade RB Cruiser", "Rollerblade Twister XT", "Rollerblade Hydrogen"],
  },
  {
    cluster: "patines-en-linea",
    slug: "mejores-patines-ruedas-powerslide-trinity",
    kw: "mejores patines powerslide modelos",
    title: "Patines y Ruedas Powerslide: Guía de Gamas Trinity",
    desc: "Descubre qué modelo Powerslide elegir en Amazon: Next Core 80/110, Zoom Pro, Phuzion Argon, Swell, ruedas Spinner y rodamientos Wicked.",
    models: ["Powerslide Next Core 80", "Powerslide Zoom Pro 80", "Powerslide Phuzion Argon", "Powerslide Spinner"],
  },
  {
    cluster: "patines-en-linea",
    slug: "mejores-patines-fr-skates-frx-fr3-fr1",
    kw: "mejores patines fr skates frx fr3 fr1",
    title: "FR Skates (FRX vs FR3 vs FR1): Guía Completa de Marca",
    desc: "Diferencias técnicas exactas entre FRX 80, FR3 80, FR1 80 y versiones triskate 310 de FR Skates: cierres, placas de aluminio, rodamientos y qué gama compensa más.",
    models: ["FR Skates FRX 80", "FR Skates FR3 80", "FR Skates FR1 80", "FR Skates FR1 310"],
  },
  {
    cluster: "patines-en-linea",
    slug: "mejores-patines-k2-skates-softboot-boa",
    kw: "mejores patines k2 skates modelos",
    title: "Patines K2 Skates: Comparativa Softboot y Cierre BOA",
    desc: "Guía del catálogo K2 en Amazon: Kinetic 80 Pro, F.I.T. y Alexis 84/90 Boa, Trio LT 100 e infantiles Raider/Marlee Pro con análisis de sus ruedas Booster.",
    models: ["K2 Kinetic 80 Pro", "K2 Alexis 84 Boa", "K2 F.I.T. 84 Boa", "K2 Raider Pro"],
  },
  {
    cluster: "patines-en-linea",
    slug: "mejores-patines-fila-skates-fitness-urbano",
    kw: "mejores patines fila skates modelos",
    title: "Patines Fila Skates: Comparativa Legacy, Houdini y J-One",
    desc: "Analizamos los modelos de Fila Skates más vendidos en Amazon España y Latam: gama fitness Legacy Pro, freeskate Houdini/NRK e infantiles J-One.",
    models: ["Fila Legacy Pro 80", "Fila Houdini", "Fila NRK", "Fila J-One"],
  },
  {
    cluster: "patines-en-linea",
    slug: "mejores-patines-roces-agresivo-urbano-infantil",
    kw: "mejores patines roces modelos",
    title: "Patines Roces: Guía de Modelos M12, EGO y Orlando",
    desc: "La marca italiana histórica en Amazon: agresivos Roces M12 Lo, triskates EGO 3×110, quad RC1/RC2 y los míticos infantiles extensibles Orlando III.",
    models: ["Roces M12 Lo", "Roces EGO 3x110", "Roces Orlando III", "Roces RC1"],
  },
  {
    cluster: "patines-cuatro-ruedas",
    slug: "mejores-patines-impala-quad-linea-guia",
    kw: "mejores patines impala quad linea",
    title: "Patines Impala: Guía de Modelos Quad y Lightspeed",
    desc: "Analizamos toda la oferta de Impala Skate en Amazon: patines tradicionales de 4 ruedas, Impala Lightspeed en línea, sets de protecciones y ruedas de mejora.",
    models: ["Impala Quad Rollerskates", "Impala Lightspeed Inline", "Impala Protective Pack"],
  },
  {
    cluster: "patines-cuatro-ruedas",
    slug: "mejores-patines-moxi-rainbow-beach-bunny-lolly",
    kw: "mejores patines moxi modelos",
    title: "Patines Moxi: Diferencias entre Rainbow, Beach Bunny y Lolly",
    desc: "Comparativa completa de la gama Moxi Skates en Amazon: Rainbow Rider, Beach Bunny, Panther y Lolly en ante, además de sus ruedas Gummy 65mm y Fundae.",
    models: ["Moxi Rainbow Rider", "Moxi Beach Bunny", "Moxi Panther", "Moxi Lolly", "Moxi Gummy"],
  },
  {
    cluster: "patines-cuatro-ruedas",
    slug: "mejores-patines-rio-roller-script-signature-mayhem",
    kw: "mejores patines rio roller modelos",
    title: "Patines Rio Roller: Comparativa Script, Signature y Mayhem",
    desc: "Guía de compra de Rio Roller en Amazon: modelos veganos retro, versiones derby Mayhem II, ruedas Coaster 82A y compatibilidad con mejoras 78A.",
    models: ["Rio Roller Script", "Rio Roller Signature", "Rio Roller Mayhem II", "Rio Roller Coaster"],
  },
  {
    cluster: "patines-cuatro-ruedas",
    slug: "mejores-patines-chaya-melrose-karma-guia",
    kw: "mejores patines chaya melrose karma",
    title: "Patines Chaya: Guía de Gamas Melrose, Deluxe y Karma",
    desc: "Cómo elegir dentro del catálogo Chaya (Powerslide): Melrose Deluxe, Melrose Elite, Karma Pro de skatepark, frenos Cherry Bomb y ruedas Big Softies 78A.",
    models: ["Chaya Melrose Deluxe", "Chaya Melrose Elite", "Chaya Karma Pro", "Chaya Cherry Bomb"],
  },
  {
    cluster: "rodamientos-frenos-herramientas",
    slug: "rodamientos-bones-bearings-guia-gamas",
    kw: "rodamientos bones bearings modelos diferencias",
    title: "Rodamientos Bones: Reds vs Super Reds vs Big Balls vs Swiss",
    desc: "Desglosamos toda la familia Bones Bearings en Amazon: diferencias de acero, bolas grandes Big Balls, cerámicos, limpiador unitario y lubricante Speed Cream.",
    models: ["Bones Reds", "Bones Super Reds", "Bones Big Balls Reds", "Bones Swiss", "Bones Speed Cream"],
  },
  {
    cluster: "cascos-rodilleras-protecciones",
    slug: "protecciones-cascos-triple-eight-guia-marca",
    kw: "protecciones cascos triple eight modelos",
    title: "Cascos y Protecciones Triple Eight: Guía de Marca",
    desc: "Catálogo completo Triple Eight en Amazon: cascos Dual Certified Sweatsaver y Gotham MIPS, packs Saver Series, muñequeras Wristsaver II y culottes Bumsaver.",
    models: ["Triple Eight Dual Certified Sweatsaver", "Triple Eight Gotham MIPS", "Triple Eight Saver Series 3-Pack", "Triple Eight Bumsaver"],
  },
];

// =========================================================================
// 2. INFORMATIONAL ARTICLES (105 TOTAL — 0 IMAGES, SPANISH GOOGLE TRENDS & TECH)
// =========================================================================
const INFORMATIONAL_ITEMS = [
  // Cluster: ruedas-patines-linea (12)
  { cluster: "ruedas-patines-linea", slug: "como-elegir-ruedas-patines-en-linea-diametro-dureza", kw: "como elegir ruedas patines en linea", title: "Cómo Elegir Ruedas para Patines en Línea: Diámetro y Dureza", desc: "Guía técnica completa para escoger el diámetro en milímetros (58 a 125 mm), la dureza Shore A y el perfil exacto según tu peso, modalidad y superficie.", models: ["Rollerblade Hydrogen 80mm 85A", "Powerslide Spinner 80mm 88A"] },
  { cluster: "ruedas-patines-linea", slug: "tabla-durezas-ruedas-patines-shore-a-que-significa", kw: "dureza ruedas patines tabla 78a 82a 85a 88a", title: "Tabla de Durezas de Ruedas de Patines (74A a 101A)", desc: "Qué significa el número con letra A (durómetro Shore A) grabado en tus ruedas y qué dureza elegir según asfalto, pista interior, skatepark y tu peso.", models: ["Rollerblade Supreme 80mm 85A", "Radar Energy 62mm 78A"] },
  { cluster: "ruedas-patines-linea", slug: "perfiles-ruedas-patines-bullet-redondo-plano", kw: "perfiles ruedas patines bullet redondo plano", title: "Perfiles de Ruedas de Patines: Bullet, Redondo y Plano", desc: "Cómo cambia la huella de contacto entre una rueda afilada (bullet/elíptica), redonda (full radius) y plana en velocidad, giros y saltos.", models: ["Hyper Concrete +G 80mm 84A", "Rollerblade Hydrogen 110mm 85A"] },
  { cluster: "ruedas-patines-linea", slug: "que-es-uretano-shr-rebote-ruedas-patines", kw: "que es uretano shr rebote ruedas patines", title: "Qué es el Uretano SHR y el Rebote en Ruedas de Patines", desc: "Por qué dos ruedas de 80 mm 85A ruedan tan distinto: el secreto del poliuretano Super High Rebound, el núcleo ventilado y la pérdida de energía en cada zancada.", models: ["Rollerblade Hydrogen 80mm 85A", "Undercover Team 80mm 86A"] },
  { cluster: "ruedas-patines-linea", slug: "cuando-cambiar-ruedas-patines-senales-desgaste", kw: "cuando cambiar ruedas patines desgaste", title: "Cuándo Cambiar las Ruedas de tus Patines: 6 Señales", desc: "Aprende a medir los milímetros restantes, detectar ruedas cuadradas (flat-spots), grietas en el núcleo o pérdida de agarre antes de arriesgarte a una caída.", models: ["Rollerblade Supreme 80mm 85A", "Sonic Pro Skate Tool"] },
  { cluster: "ruedas-patines-linea", slug: "por-que-se-desgastan-mas-ruedas-por-dentro-solucion", kw: "por que se desgastan ruedas patines por dentro", title: "Por Qué se Desgastan tus Ruedas por Dentro y Solución", desc: "El desgaste biselado en el canto interior es normal por el empuje lateral: aprende a corregirlo con rotación periódica y revisando la alineación de la guía.", models: ["Rollerblade Blade Tool Pro", "Rollerblade Hydrogen 80mm 85A"] },
  { cluster: "ruedas-patines-linea", slug: "ruedas-80mm-vs-84mm-vs-90mm-diferencias-rendimiento", kw: "ruedas 80mm vs 84mm vs 90mm patines", title: "Ruedas 80mm vs 84mm vs 90mm: Diferencias Reales", desc: "Comparativa técnica de aceleración, altura al suelo, filtración de baches y fatiga muscular entre 80, 84 y 90 mm en patinaje urbano y fitness.", models: ["Rollerblade Hydrogen 84mm 85A", "Rollerblade Hydrogen 90mm 85A"] },
  { cluster: "ruedas-patines-linea", slug: "se-pueden-mezclar-ruedas-diferente-dureza-diametro", kw: "mezclar ruedas diferente dureza diametro patines", title: "¿Se Pueden Mezclar Ruedas de Distinta Dureza o Diámetro?", desc: "Cuándo funciona combinar durezas (como en hockey o derrapes) o diámetros (rockering y Hi-Lo) y cuándo arruina tu estabilidad y postura.", models: ["Hyper Concrete +G 76mm/80mm", "Labeda Asphalt 76mm/80mm"] },
  { cluster: "ruedas-patines-linea", slug: "por-que-ruedas-led-frenan-un-poco-como-mejorarlas", kw: "ruedas led patines frenan mas solucion", title: "Por Qué las Ruedas LED Frenan un Poco y Cómo Optimizarlas", desc: "La física del espaciador magnético dinamo: cuánta resistencia genera la bobina LED, cómo lubricar los rodamientos y qué truco evita que se apaguen.", models: ["Luminous LED 80mm 85A", "Bones Speed Cream"] },
  { cluster: "ruedas-patines-linea", slug: "que-dureza-ruedas-elegir-segun-tu-peso-corporal", kw: "dureza ruedas patines segun peso", title: "Qué Dureza de Ruedas Elegir Según tu Peso Corporal", desc: "Tabla práctica de ajuste de durómetro para patinadores de menos de 60 kg, 60–85 kg y más de 90 kg en línea y quad sin perder agarre ni aplastar el uretano.", models: ["Powerslide Spinner 80mm 88A", "Rollerblade Hydrogen 80mm 85A"] },
  { cluster: "ruedas-patines-linea", slug: "como-evitar-flat-spots-ruedas-cuadradas-derrapes", kw: "evitar flat spots ruedas cuadradas patines", title: "Cómo Evitar Flat-Spots (Ruedas Cuadradas) al Derrapar", desc: "Por qué aparecen zonas planas que vibran al rodar tras frenar en T o hacer slides, cómo corregir el ángulo de entrada y qué compuestos resisten mejor.", models: ["Undercover Team 80mm 86A", "Powerslide Spinner 80mm 88A"] },
  { cluster: "ruedas-patines-linea", slug: "ruedas-doble-densidad-dual-durometer-como-funcionan", kw: "ruedas doble densidad patines como funcionan", title: "Ruedas de Doble Densidad: Cómo Funcionan y Cuándo Valen", desc: "Explicación del anillo interior blando con banda exterior dura en velocidad y hockey: agarre en curvas cerradas sin sacrificar rodadura en recta.", models: ["Labeda Gripper", "Rollerblade Hydrogen 110mm 85A"] },

  // Cluster: ruedas-patines-quad (11)
  { cluster: "ruedas-patines-quad", slug: "como-elegir-ruedas-patines-4-ruedas-quad-guia", kw: "como elegir ruedas patines 4 ruedas quad", title: "Cómo Elegir Ruedas para Patines de 4 Ruedas (Quad)", desc: "Todo sobre diámetro (55–65 mm), ancho de contacto (30–40 mm), dureza (78A a 101A) y borde redondeado o biselado para patinar en calle, pista o skatepark.", models: ["Radar Energy 62mm 78A", "Atom Pulse 65mm 78A"] },
  { cluster: "ruedas-patines-quad", slug: "diferencia-ruedas-quad-57mm-62mm-65mm", kw: "diferencia ruedas quad 57mm 62mm 65mm", title: "Ruedas Quad 57mm vs 62mm vs 65mm: Guía de Medidas", desc: "Cómo cambia el tacto, la velocidad y la agilidad entre 57 mm (dance/ágil), 62 mm (equilibrio) y 65 mm (máxima comodidad en asfalto rugoso).", models: ["Radar Energy 57mm 78A", "Radar Energy 62mm 78A", "Atom Pulse 65mm 78A"] },
  { cluster: "ruedas-patines-quad", slug: "escala-shore-d-vs-shore-a-ruedas-patinaje-artistico", kw: "escala shore d vs shore a ruedas patinaje artistico", title: "Escala Shore D vs Shore A en Patinaje Artístico (47D–60D)", desc: "Tabla de equivalencia aproximada entre la escala Shore D usada por Roll-Line y la escala Shore A tradicional para acertar según la pista de madera, cemento o terrazo.", models: ["Roll-Line Giotto 57mm", "Roll-Line Magnum 57mm"] },
  { cluster: "ruedas-patines-quad", slug: "como-cambiar-ruedas-patines-4-ruedas-paso-a-paso", kw: "como cambiar ruedas patines 4 ruedas quad", title: "Cómo Cambiar las Ruedas de Patines de 4 Ruedas Paso a Paso", desc: "Tutorial con llave de 1/2 pulgada (13 mm): cómo sacar rodamientos sin dañar el escudo, cuánto apretar la tuerca autoblocante y cuándo reemplazar las tuercas.", models: ["Sonic Pro Skate Tool", "Radar Energy 62mm 78A"] },
  { cluster: "ruedas-patines-quad", slug: "por-que-necesitas-8-ruedas-y-16-rodamientos-en-quad", kw: "cuantas ruedas y rodamientos llevan patines quad", title: "Packs de 4 vs 8 Ruedas Quad: Evita el Error Más Común", desc: "Por qué marcas como Radar, Atom y Moxi venden packs de 4 unidades, cuántos rodamientos 608 necesitas y por qué tener un juego extra montado ahorra horas.", models: ["Radar Energy 62mm 78A", "Bones Reds"] },
  { cluster: "ruedas-patines-quad", slug: "ancho-rueda-quad-31mm-vs-38mm-estabilidad-agilidad", kw: "ancho rueda patines quad 31mm vs 38mm", title: "Ancho de Rueda Quad (31mm vs 38mm): Estabilidad o Giro", desc: "El parámetro olvidado al comprar ruedas quad: cómo el ancho de pisada afecta los cruces, giros de baile y la capacidad de evitar grietas en aceras.", models: ["Radar Energy 57mm 78A", "Moxi Gummy 65mm 78A"] },
  { cluster: "ruedas-patines-quad", slug: "wheel-bite-roce-ruedas-65mm-patines-quad-solucion", kw: "wheel bite roce ruedas 65mm patines quad", title: "Roce de Ruedas Grandes (Wheel Bite) en Quad: Solución", desc: "Qué hacer si al montar ruedas de 65 mm rozan contra la bota o los tornillos al girar: ajuste de gomas (cushions), tuerca del kingpin y arandelas.", models: ["Atom Pulse Lite 62mm 78A", "Sure-Grip Cushions"] },
  { cluster: "ruedas-patines-quad", slug: "como-limpiar-ruedas-quad-pista-recuperar-agarre", kw: "como limpiar ruedas patines quad agarre", title: "Cómo Limpiar Ruedas Quad para Recuperar el Agarre", desc: "Cómo eliminar la capa gris de polvo y cera de pista sin resecar el uretano: agua tibia, jabón neutro y qué disolventes nunca debes tocar.", models: ["Sure-Grip Fame 57mm 95A", "Bones Bearing Cleaner Unit"] },
  { cluster: "ruedas-patines-quad", slug: "nucleo-nylon-vs-aluminio-ruedas-patines-quad", kw: "nucleo nylon vs aluminio ruedas quad", title: "Núcleo de Nylon vs Aluminio en Ruedas Quad y Derby", desc: "Diferencias de peso, rigidez en curvas rápidas y respuesta de empuje entre ruedas sin núcleo, núcleo de nylon y núcleo mecanizado de aluminio.", models: ["Atom Poison Savant", "Radar Energy 62mm 78A"] },
  { cluster: "ruedas-patines-quad", slug: "tuercas-autoblocantes-eje-patines-quad-cuando-cambiar", kw: "tuercas autoblocantes eje patines quad", title: "Tuercas Autoblocantes de Patines Quad: Ajuste y Cambio", desc: "Por qué el aro de nylon de la tuerca pierde agarre tras varios cambios de rueda, el riesgo de perder una rueda en marcha y qué medida 5/16 comprar.", models: ["Powerslide Wicked Y-Tool", "Sure-Grip Lock Nuts"] },
  { cluster: "ruedas-patines-quad", slug: "como-rotar-ruedas-patines-4-ruedas-esquema", kw: "como rotar ruedas patines 4 ruedas quad", title: "Cómo Rotar las Ruedas de Patines de 4 Ruedas (Esquema)", desc: "Patrón en X de rotación para patines quad que equilibra el desgaste de las ruedas interiores delanteras y traseras alargando la vida útil del juego.", models: ["Atom Pulse 65mm 78A", "Sonic Pro Skate Tool"] },

  // Cluster: patines-en-linea (10)
  { cluster: "patines-en-linea", slug: "patines-bota-rigida-hardboot-vs-bota-blanda-softboot", kw: "patines bota rigida vs bota blanda", title: "Patines Bota Rígida (Hardboot) vs Bota Blanda (Softboot)", desc: "Ventajas y desventajas reales de soporte de tobillo, ventilación, transferencia de empuje y durabilidad para acertar entre fitness y freeskate.", models: ["Rollerblade RB Cruiser 80", "Rollerblade Macroblade 80"] },
  { cluster: "patines-en-linea", slug: "patines-en-linea-vs-patines-4-ruedas-cual-elegir", kw: "patines en linea vs patines 4 ruedas cual elegir", title: "Patines en Línea vs 4 Ruedas (Quad): ¿Cuál Elegir?", desc: "Comparativa clara para principiantes y adultos: estabilidad estática frente a estabilidad longitudinal, asfalto exterior, frenado y curva de aprendizaje.", models: ["Rollerblade Zetrablade", "Chaya Melrose Deluxe"] },
  { cluster: "patines-en-linea", slug: "como-elegir-talla-patines-medir-pie-mondopoint", kw: "como elegir talla patines medir pie mondopoint", title: "Cómo Elegir tu Talla de Patines: Medir en Mondopoint", desc: "Nunca compres patines por tu talla de zapatillas sin medir el pie en centímetros: método exacto contra la pared y margen ideal según bota rígida o blanda.", models: ["Rollerblade RB Cruiser 80", "FR Skates FRX 80"] },
  { cluster: "patines-en-linea", slug: "como-ablandar-botines-patines-nuevos-sin-ampollas", kw: "como ablandar patines nuevos sin ampollas", title: "Cómo Ablandar Patines Nuevos (Break-In) sin Ampollas", desc: "Cuánto tarda en ceder el botín de espuma, trucos con calcetines técnicos, termomoldeado seguro y cuándo un punto de presión indica talla errónea.", models: ["Rollerblade High Performance Socks", "Ennui Ankle Booties"] },
  { cluster: "patines-en-linea", slug: "como-lavar-quitar-mal-olor-botines-patines", kw: "como lavar botines patines quitar mal olor", title: "Cómo Lavar y Quitar el Mal Olor de los Botines de Patines", desc: "Limpieza segura de botines extraíbles (liners) y botas fijas sin deformar espumas ni despegar colas, más consejos de secado rápido tras sesiones intensas.", models: ["Rollerblade Skate Bag", "Athletico Skate Bag"] },
  { cluster: "patines-en-linea", slug: "guia-aluminio-vs-composite-plastico-patines-en-linea", kw: "guia aluminio vs plastico patines en linea", title: "Guía de Aluminio vs Composite en Patines en Línea", desc: "Diferencias reales de transmisión de energía, absorción de vibraciones, peso y resistencia a saltos entre guías de aluminio extruido, estampado y composite.", models: ["Rollerblade Macroblade 80", "Rollerblade Twister XT"] },
  { cluster: "patines-en-linea", slug: "cuando-quitar-freno-taco-patines-en-linea", kw: "cuando quitar freno taco patines en linea", title: "Cuándo Quitar el Freno de Taco en Patines en Línea", desc: "Qué técnicas debes dominar antes de desmontar el freno trasero y cómo sustituir el tornillo largo por un eje estándar de 8 mm o 6 mm sin holguras.", models: ["Rollerblade Standard Brake Pad", "Rollerblade Blade Tool Pro"] },
  { cluster: "patines-en-linea", slug: "que-patines-elegir-segun-edad-ninos-guia", kw: "que patines comprar ninos segun edad", title: "Qué Patines Elegir para Niños Según su Edad (3 a 12 Años)", desc: "De 4 ruedas evolutivos a patines en línea extensibles: señales de coordinación motora, peso máximo del patín y por qué evitar ruedas de plástico rígido.", models: ["Rollerblade Microblade", "K2 Raider Pro"] },
  { cluster: "patines-en-linea", slug: "cierre-boa-vs-cordones-vs-carraca-patines", kw: "cierre boa vs cordones carraca patines", title: "Cierre BOA vs Cordones vs Carraca Micrométrica en Patines", desc: "Cómo afecta cada sistema de ajuste a la sujeción del talón (heel lock), velocidad al calzarlos y facilidad de reparación si se rompe un cable o correa.", models: ["K2 Alexis 84 Boa", "FR Skates FR1 80"] },
  { cluster: "patines-en-linea", slug: "diferencia-patines-freeskate-fitness-velocidad-agresivo", kw: "tipos patines en linea modalidades diferencias", title: "Tipos de Patines en Línea: Fitness, Freeskate, Triskate y Agresivo", desc: "Mapa visual de las 5 disciplinas del patinaje en línea para no equivocarte de categoría al comprar tu próximo par.", models: ["Rollerblade RB Cruiser 80", "Powerslide Next Core 110"] },

  // Cluster: patines-cuatro-ruedas (9)
  { cluster: "patines-cuatro-ruedas", slug: "plancha-nylon-vs-aluminio-patines-4-ruedas-quad", kw: "plancha nylon vs aluminio patines quad", title: "Plancha de Nylon vs Aluminio en Patines de 4 Ruedas", desc: "Peso, flexión, respuesta en saltos y límite de peso recomendado para decidir entre planchas de nylon reforzado y aluminio fundido o CNC.", models: ["Sure-Grip Boardwalk Suede", "Chaya Melrose Deluxe"] },
  { cluster: "patines-cuatro-ruedas", slug: "como-ajustar-ejes-trucks-y-gomas-cushions-patines-quad", kw: "como ajustar ejes trucks gomas patines quad", title: "Cómo Ajustar los Trucks y Gomas (Cushions) en Quad", desc: "Si tus patines de 4 ruedas nuevos no giran al inclinarte, los trucks vienen apretados de fábrica: aprende a regular el kingpin y elegir dureza de bushings.", models: ["Sonic Pro Skate Tool", "Sure-Grip Super Cushions"] },
  { cluster: "patines-cuatro-ruedas", slug: "bota-tacon-alto-vs-plana-patines-4-ruedas", kw: "patines 4 ruedas tacon alto vs bota plana", title: "Patines Quad con Tacón vs Bota Plana: Centro de Gravedad", desc: "Por qué las botas artísticas y retro llevan tacón (desplaza el peso hacia delante evitando caídas de espaldas) y cuándo conviene bota plana de derby.", models: ["Moxi Beach Bunny", "Riedell Dart"] },
  { cluster: "patines-cuatro-ruedas", slug: "freno-delantero-fijo-bolt-on-vs-ajustable-rosca-quad", kw: "freno fijo vs ajustable rosca patines quad", title: "Freno Delantero Fijo vs Ajustable en Patines Quad", desc: "Diferencias clave entre toe stops de tornillo fijo (bolt-on), rosca métrica europea y rosca imperial 5/8 pulgada, y cómo regular su altura ideal.", models: ["Chaya Cherry Bomb", "Gumball Toe Stops"] },
  { cluster: "patines-cuatro-ruedas", slug: "como-medir-rosca-freno-metrico-vs-imperial-quad", kw: "rosca metrica vs imperial freno patines quad", title: "Rosca Métrica vs Imperial (5/8) en Frenos de Patines Quad", desc: "Cómo saber en 30 segundos qué rosca usa tu plancha antes de pedir un toe stop de recambio en Amazon y evitar dañar el hilo del chasis.", models: ["Chaya Cherry Bomb", "Sure-Grip Bullseye"] },
  { cluster: "patines-cuatro-ruedas", slug: "bota-ante-cuero-vs-vinilo-vegano-patines-quad", kw: "bota ante vs vinilo vegano patines quad", title: "Bota de Ante (Suede) vs Vinilo Vegano en Patines Quad", desc: "Comodidad, adaptación al ancho del pie, soporte rígido de tobillo, transpiración y resistencia a raspones en asfalto entre materiales.", models: ["Sure-Grip Boardwalk Suede", "Impala Quad Rollerskates"] },
  { cluster: "patines-cuatro-ruedas", slug: "como-instalar-protectores-puntera-toe-guards-quad", kw: "protectores puntera toe guards patines quad", title: "Protectores de Puntera (Toe Guards) en Quad: Cómo Ponerlos", desc: "Evita pelar la punta de tus patines Impala, Moxi o Sure-Grip en la primera caída instalando correctamente toe caps de piel o silicona.", models: ["Moxi Beach Bunny", "Sure-Grip Toe Guards"] },
  { cluster: "patines-cuatro-ruedas", slug: "que-son-jam-plugs-cuando-usar-patines-quad", kw: "que son jam plugs patines quad", title: "Qué Son los Jam Plugs y Cuándo Quitar el Freno en Quad", desc: "Cómo sustituir el toe stop delantero por tapones jam plugs para roller dance y giros en punta, y por qué no deben usarse en calle con cuestas.", models: ["Sure-Grip Fame 57mm 95A", "Rio Roller Script"] },
  { cluster: "patines-cuatro-ruedas", slug: "mantenimiento-completo-patines-4-ruedas-checklist", kw: "mantenimiento patines 4 ruedas quad", title: "Mantenimiento Completo de Patines de 4 Ruedas: Checklist", desc: "Revisión mensual de tuercas de ejes, holgura de pivot cups, desgaste de gomas, altura del freno delantero y limpieza de rodamientos.", models: ["Bones Speed Cream", "Powerslide Wicked Y-Tool"] },

  // Cluster: rodamientos-frenos-herramientas (14)
  { cluster: "rodamientos-frenos-herramientas", slug: "como-limpiar-lubricar-rodamientos-patines-paso-a-paso", kw: "como limpiar y lubricar rodamientos patines", title: "Cómo Limpiar y Lubricar Rodamientos de Patines Paso a Paso", desc: "Guía de taller para desmontar escudos, desengrasar con alcohol isopropílico o cítrico, secar sin óxido y aplicar 2 gotas de aceite sintético.", models: ["Bones Bearing Cleaner Unit", "Bones Speed Cream"] },
  { cluster: "rodamientos-frenos-herramientas", slug: "abec-5-7-9-vs-ilq-vs-skate-rated-verdad-velocidad", kw: "diferencia abec 5 7 9 ilq rodamientos patines", title: "ABEC 5, 7, 9 vs ILQ vs Skate-Rated: La Verdad Real", desc: "Por qué un ABEC 9 barato no te hará ir más rápido que un Bones Reds: qué mide realmente la escala industrial ABEC y qué importa al patinar.", models: ["Bones Reds", "Rollerblade Twincam ILQ-9 Pro"] },
  { cluster: "rodamientos-frenos-herramientas", slug: "nunca-uses-wd40-en-rodamientos-patines-que-usar", kw: "se puede usar wd40 en rodamientos patines", title: "Por Qué Nunca Debes Usar WD-40 en Rodamientos de Patines", desc: "El error que arruina miles de juegos cada año: el WD-40 disuelve la grasa y deja las bolas secas. Descubre qué lubricantes (aceite vs grasa) sí funcionan.", models: ["Bones Speed Cream", "Bones Reds"] },
  { cluster: "rodamientos-frenos-herramientas", slug: "diferencia-rodamientos-608-8mm-vs-627-7mm", kw: "diferencia rodamientos 608 vs 627 patines", title: "Rodamientos 608 (8mm) vs 627 (7mm): Cómo Identificarlos", desc: "Dimensiones exactas (22×7 mm exterior; 8 mm vs 7 mm interior) para no equivocarte al comprar rodamientos para patines en línea, quad o artísticos.", models: ["Bones Reds", "Roll-Line ABEC 9 627"] },
  { cluster: "rodamientos-frenos-herramientas", slug: "separadores-6mm-vs-8mm-por-que-se-frenan-ruedas", kw: "separadores 6mm vs 8mm ruedas patines se frenan", title: "Separadores 6mm vs 8mm: Por Qué se Frenan tus Ruedas", desc: "Si al apretar el tornillo la rueda deja de girar libre, te falta el separador interior o estás usando la medida incorrecta. Diagnóstico y solución.", models: ["Powerslide Wicked Separadores 8mm", "Sonic Pro Skate Tool"] },
  { cluster: "rodamientos-frenos-herramientas", slug: "como-sacar-rodamientos-ruedas-patines-sin-extractor", kw: "como sacar rodamientos ruedas patines sin herramienta", title: "Cómo Sacar Rodamientos de las Ruedas sin Dañarlos", desc: "Método seguro usando el propio eje del patín o un extractor en T, cómo lidiar con separadores flotantes de 8 mm y cómo asentarlos a fondo al montar.", models: ["Rollerblade Blade Tool Pro", "Sonic Pro Skate Tool"] },
  { cluster: "rodamientos-frenos-herramientas", slug: "como-quitar-tornillo-eje-pasado-barrido-patines", kw: "como quitar tornillo pasado eje patines", title: "Cómo Sacar un Tornillo de Eje Pasado (Barrido) en Patines", desc: "Soluciones paso a paso cuando la llave Allen de 4 mm patina en el eje: truco de goma/Torx T25, extractor inverso y cómo aplicar fijador de roscas azul.", models: ["Sonic Pro Skate Tool", "Powerslide Wicked Y-Tool"] },
  { cluster: "rodamientos-frenos-herramientas", slug: "rodamientos-escudo-goma-rs-vs-metalico-zz-sellados", kw: "rodamientos escudo goma rs vs metalico zz patines", title: "Escudos de Rodamientos: Goma (2RS), Metal (ZZ) y Abiertos", desc: "Por qué los escudos de goma desmontables facilitan el mantenimiento en calle y cuándo los sellados con laberinto protegen mejor contra el polvo fino.", models: ["Bones Reds", "Wicked ABEC 9"] },
  { cluster: "rodamientos-frenos-herramientas", slug: "aceite-vs-grasa-lubricar-rodamientos-patines", kw: "aceite vs grasa rodamientos patines", title: "Aceite vs Grasa para Rodamientos de Patines: Cuál Elegir", desc: "Giro ultrasilencioso y máxima velocidad punta (aceite sintético) frente a intervalos largos sin mantenimiento y resistencia al agua (grasa ligera).", models: ["Bones Speed Cream", "Wicked SUS Rustproof"] },
  { cluster: "rodamientos-frenos-herramientas", slug: "que-hacer-si-se-mojan-patines-rodamientos-lluvia", kw: "que hacer si se mojan rodamientos patines lluvia", title: "Qué Hacer Inmediatamente si se Mojan tus Rodamientos", desc: "Protocolo de rescate en las primeras 2 horas tras pisar un charco: desmontaje, desplazamiento de humedad, secado y re-lubricación antes de que se suelden.", models: ["Bones Bearing Cleaner Unit", "Wicked SUS Rustproof"] },
  { cluster: "rodamientos-frenos-herramientas", slug: "por-que-hacen-ruido-clac-crujido-ruedas-patines", kw: "por que hacen ruido crujido ruedas patines", title: "Por Qué Hacen Ruido o 'Clac' tus Ruedas al Patinar", desc: "Guía de diagnóstico sonoro: arena dentro de rodamientos, holgura de separador, eje flojo, núcleo despegado o vibración de guía metálica.", models: ["Powerslide Wicked Separadores 8mm", "Bones Speed Cream"] },
  { cluster: "rodamientos-frenos-herramientas", slug: "fijador-roscas-azul-loctite-ejes-patines-seguridad", kw: "fijador roscas ejes patines no se aflojen", title: "Cómo Evitar que se Aflojen los Tornillos de tus Patines", desc: "Por qué los ejes de patines traen pasta azul de fábrica, cómo reaplicar fijador de roscas medio (azul, nunca rojo) y par de apriete correcto.", models: ["Rollerblade Blade Tool Pro", "Sonic Pro Skate Tool"] },
  { cluster: "rodamientos-frenos-herramientas", slug: "como-saber-si-un-rodamiento-esta-roto-o-solo-sucio", kw: "como saber si rodamiento patines esta roto o sucio", title: "Cómo Saber si un Rodamiento Está Roto o Solo Sucio", desc: "Por qué la prueba de girar la rueda en el aire engaña: el test bajo carga, holgura axial, ruido metálico seco y cuándo conviene cambiar el juego completo.", models: ["Bones Reds", "Wicked ABEC 9"] },
  { cluster: "rodamientos-frenos-herramientas", slug: "arandelas-speed-rings-patines-para-que-sirven", kw: "arandelas speed rings patines para que sirven", title: "Arandelas (Speed Rings) en Patines Quad y Línea: Uso Real", desc: "Dónde colocar exactamente las arandelas metálicas entre el truck, el rodamiento y la tuerca en patines quad para reducir fricción y proteger el escudo.", models: ["Bones Reds", "Powerslide Wicked Y-Tool"] },

  // Cluster: cascos-rodilleras-protecciones (8)
  { cluster: "cascos-rodilleras-protecciones", slug: "como-elegir-talla-casco-patinaje-certificaciones-en1078", kw: "como elegir talla casco patinaje en 1078", title: "Cómo Elegir Talla de Casco de Patinaje y Certificaciones", desc: "Mide el perímetro craneal correctamente, diferencia un casco certificado EN 1078 / CPSC de un casco blando sin espuma EPS y ajusta las correas en Y.", models: ["Triple Eight Dual Certified Sweatsaver", "Pro-Tec Classic Certified"] },
  { cluster: "cascos-rodilleras-protecciones", slug: "casco-bici-vs-casco-skate-patinaje-diferencias", kw: "casco bici vs casco skate patinaje diferencias", title: "Casco de Bicicleta vs Casco de Patinaje: Diferencias Clave", desc: "Por qué los patinadores caen frecuentemente hacia atrás y necesitan cobertura occipital profunda y carcasa ABS resistente a golpes múltiples.", models: ["Triple Eight Gotham MIPS", "Pro-Tec Classic Certified"] },
  { cluster: "cascos-rodilleras-protecciones", slug: "como-ponerse-bien-munequeras-rodilleras-patinar", kw: "como ponerse bien munequeras rodilleras patinar", title: "Cómo Colocar Bien Muñequeras y Rodilleras al Patinar", desc: "El error típico de llevar la férula rígida al revés o las rodilleras flojas que giran al deslizar: guía de ajuste correcto y talla exacta.", models: ["Ennui City Brace", "187 Killer Pads Six Pack"] },
  { cluster: "cascos-rodilleras-protecciones", slug: "como-lavar-protecciones-casco-patinaje-sin-danarlos", kw: "como lavar rodilleras munequeras casco patinaje", title: "Cómo Lavar Rodilleras, Muñequeras y Casco sin Dañarlos", desc: "Cómo eliminar sudor y bacterias de espumas EVA, velcros y almohadillas Sweatsaver a mano sin degradar los plásticos ni el adhesivo del casco.", models: ["Triple Eight Dual Certified Sweatsaver", "Triple Eight Saver Series 3-Pack"] },
  { cluster: "cascos-rodilleras-protecciones", slug: "cuando-reemplazar-casco-patinaje-tras-golpe", kw: "cuando cambiar casco patinaje golpe", title: "Cuándo Debes Reemplazar tu Casco de Patinaje (Regla EPS)", desc: "Por qué la espuma interna EPS absorbe un único gran impacto aunque el exterior parezca intacto, caducidad de materiales y señales de fatiga.", models: ["Triple Eight Dual Certified Sweatsaver", "Pro-Tec Classic Certified"] },
  { cluster: "cascos-rodilleras-protecciones", slug: "protecciones-esenciales-patinaje-urbano-nocturno", kw: "seguridad patinaje urbano nocturno luces reflectantes", title: "Seguridad en Patinaje Urbano Nocturno: Visibilidad y Equipo", desc: "Cómo hacerte visible ante coches y bicicletas: ruedas LED dinamo, luces clip recargables, chalecos ligeros y normativa vial básica para patinadores.", models: ["Luminous LED 80mm 85A", "Rollerblade Backpack LT 20"] },
  { cluster: "cascos-rodilleras-protecciones", slug: "que-llevar-en-mochila-patinaje-kit-emergencia", kw: "que llevar mochila patinaje kit herramientas", title: "Qué Llevar en tu Mochila de Patinaje: Kit de Emergencia", desc: "Checklist ligero para cualquier ruta urbana: llave Allen de 4 mm, 1 tornillo y separador de repuesto, tiritas hidrocoloides, agua y zapatillas plegables.", models: ["Rollerblade Backpack LT 20", "Rollerblade Blade Tool Pro"] },
  { cluster: "cascos-rodilleras-protecciones", slug: "como-caer-con-rodilleras-sin-romperte-munecas", kw: "como caer en patines sin lesionarse", title: "Cómo Caer en Patines sin Lesionarte: Técnica con Rodilleras", desc: "Aprende el reflejo seguro de bajar el centro de gravedad, caer hacia delante deslizando sobre las carcasas de rodilleras y evitar apoyar brazos estirados.", models: ["187 Killer Pads Six Pack", "Ennui City Brace"] },

  // Cluster: compatibilidad-configuraciones (23)
  { cluster: "compatibilidad-configuraciones", slug: "que-ruedas-llevan-patines-oxelo-mf500-fit500", kw: "que ruedas llevan patines oxelo mf500 fit500", title: "Qué Ruedas Llevan los Patines Oxelo MF500, FIT500 y FIT100", desc: "Guía verificada de medidas máximas, ejes (6 mm vs 8 mm) y mejores recambios en Amazon para los patines Oxelo de Decathlon según tu talla.", models: ["Rollerblade Hydrogen 80mm 85A", "Rollerblade Supreme 80mm 85A"] },
  { cluster: "compatibilidad-configuraciones", slug: "que-ruedas-llevan-patines-rollerblade-zetrablade-macroblade-rb", kw: "que ruedas llevan patines rollerblade", title: "Qué Ruedas Llevan los Patines Rollerblade (Por Modelo)", desc: "Tabla de compatibilidad exacta para Zetrablade, Macroblade 80/84/90/3WD, RB Cruiser, Twister XT y Microblade: diámetros máximos y separadores.", models: ["Rollerblade Hydrogen 80mm 85A", "Rollerblade Supreme 80mm 85A"] },
  { cluster: "compatibilidad-configuraciones", slug: "que-ruedas-llevan-patines-fr-skates-frx-fr3-fr1", kw: "que ruedas llevan patines fr skates frx fr1", title: "Qué Ruedas Llevan los Patines FR Skates (FRX, FR3, FR1 y 310)", desc: "Compatibilidad de guías X2R, 4D 243 mm y 310 en FR Skates, cómo activar el rockering integrado y qué ruedas mejoran las Street Kings originales.", models: ["Hyper Concrete +G 80mm 84A", "Rollerblade Hydrogen 80mm 85A"] },
  { cluster: "compatibilidad-configuraciones", slug: "que-ruedas-llevan-patines-powerslide-next-zoom-phuzion", kw: "que ruedas llevan patines powerslide", title: "Qué Ruedas Llevan los Patines Powerslide (Next, Zoom, Phuzion)", desc: "Diámetro máximo según longitud de guía Trinity Elite (231, 243, 255 y 275 mm) y mejores recambios en 80, 90, 100 y 110 mm.", models: ["Powerslide Spinner 80mm 88A", "Undercover Team 80mm 86A"] },
  { cluster: "compatibilidad-configuraciones", slug: "que-ruedas-llevan-patines-k2-kinetic-alexis-raider", kw: "que ruedas llevan patines k2", title: "Qué Ruedas Llevan los Patines K2 (Kinetic, Alexis y Raider)", desc: "Guía de compatibilidad de diámetros (70 a 90 mm) y advertencia clave sobre separadores de 6 mm al sustituir las ruedas 80A de serie en K2.", models: ["K2 Booster 80mm 82A", "Rollerblade Supreme 80mm 85A"] },
  { cluster: "compatibilidad-configuraciones", slug: "que-ruedas-llevan-patines-impala-moxi-rio-roller", kw: "que ruedas llevan patines impala moxi rio roller", title: "Qué Ruedas Poner a Patines Impala, Moxi y Rio Roller", desc: "Mejoras compatibles en diámetro (57 a 65 mm) y dureza (78A calle vs 95A pista) para transformar la rodadura de tus patines quad.", models: ["Radar Energy 62mm 78A", "Atom Pulse 65mm 78A"] },
  { cluster: "compatibilidad-configuraciones", slug: "como-rotar-ruedas-patines-en-linea-4-y-3-ruedas", kw: "como rotar ruedas patines en linea esquema", title: "Cómo Rotar Ruedas de Patines en Línea (4 y 3 Ruedas)", desc: "Esquemas visuales exactos (1-3 / 2-4 invertido en 4 ruedas y rotación circular en triskates 3×110) para duplicar la vida útil y evitar desgaste en cuña.", models: ["Sonic Pro Skate Tool", "Rollerblade Blade Tool Pro"] },
  { cluster: "compatibilidad-configuraciones", slug: "que-es-rockering-patines-banana-natural-anti-rocker", kw: "que es rockering patines configuracion", title: "Qué es el Rockering en Patines: Flat, Banana y Anti-Rocker", desc: "Cómo configurar ruedas 76-80-80-76 mm o ejes excéntricos para slalom y wizard, frente a configuración flat urbana y anti-rocker agresivo.", models: ["Hyper Concrete +G 80mm 84A", "FR Skates FRX 80"] },
  { cluster: "compatibilidad-configuraciones", slug: "sistemas-anclaje-guias-165mm-vs-trinity-vs-ufs", kw: "anclaje guias patines 165mm vs trinity vs ufs", title: "Anclajes de Guías de Patines: 165mm vs Trinity vs UFS", desc: "Qué guías son compatibles con tu bota antes de comprar un chasis triskate o de aluminio CNC: medidas entre tornillos, altura de talón y ventajas.", models: ["Powerslide Next Core 80", "FR Skates FR1 80"] },
  { cluster: "compatibilidad-configuraciones", slug: "como-alinear-ajustar-guia-lateralmente-pronacion", kw: "como alinear guia patines lateralmente pronacion", title: "Cómo Alinear la Guía Lateralmente para Corregir Pronación", desc: "Si tus tobillos se meten hacia dentro al patinar, desplazar la guía 2–4 mm hacia el interior en botas 165 mm o Trinity mejora el equilibrio al instante.", models: ["Rollerblade Blade Tool Pro", "Rollerblade Twister XT"] },
  { cluster: "compatibilidad-configuraciones", slug: "configuracion-hi-lo-patines-hockey-como-funciona", kw: "configuracion hi lo patines hockey", title: "Configuración Hi-Lo en Patines (76/80mm): Cómo Funciona", desc: "Por qué los patines de hockey usan dos ruedas pequeñas delante y dos grandes detrás, cómo rotarlas sin mezclar diámetros y cómo afecta la aceleración.", models: ["Labeda Asphalt 76mm/80mm 85A", "Labeda Gripper"] },
  { cluster: "compatibilidad-configuraciones", slug: "como-medir-diametro-maximo-rueda-cabe-en-guia", kw: "como saber diametro maximo rueda patines", title: "Cómo Medir el Diámetro Máximo de Rueda que Cabe en tu Guía", desc: "Paso a paso con regla o calibre para averiguar si tus patines admiten 76, 80, 84, 90 o 110 mm aunque el texto lateral de la guía se haya borrado.", models: ["Rollerblade Supreme 80mm 85A", "Rollerblade Hydrogen 80mm 85A"] },
  { cluster: "compatibilidad-configuraciones", slug: "longitud-guia-patines-231mm-243mm-255mm-273mm", kw: "longitud guia patines 231mm 243mm 255mm", title: "Longitud de Guía (231, 243, 255 y 273mm): Estabilidad vs Giro", desc: "Cómo elegir el largo de chasis según el número de tu pie: por qué una guía de 243 mm resulta corta en talla 45 y larga en talla 37.", models: ["Rollerblade Twister XT", "Powerslide Next Core 80"] },
  { cluster: "compatibilidad-configuraciones", slug: "se-pueden-poner-ruedas-mas-pequenas-en-guia-grande", kw: "poner ruedas mas pequenas en guia grande patines", title: "¿Se Pueden Poner Ruedas Más Pequeñas en una Guía Grande?", desc: "Qué ocurre si montas ruedas de 76 mm en una guía de 80 mm o 100 mm en una de 110 mm: centro de gravedad más bajo y límite de separación entre ejes.", models: ["Rollerblade Supreme 80mm 85A", "Powerslide Spinner 100mm 88A"] },
  { cluster: "compatibilidad-configuraciones", slug: "configuracion-ruedas-velocidad-vs-estabilidad-matriz", kw: "configuracion ruedas patines velocidad estabilidad", title: "Velocidad, Estabilidad o Maniobrabilidad: Configura tu Setup", desc: "Cómo equilibrar diámetro, largo de guía, rockering y dureza según tu objetivo prioritario con ejemplos listos para usar en ciudad y rutas.", models: ["Rollerblade Hydrogen 90mm 85A", "Rollerblade Hydrogen 80mm 85A"] },
  { cluster: "compatibilidad-configuraciones", slug: "wizard-skating-que-es-configuracion-4x90-5x80", kw: "wizard skating configuracion 4x90 5x80", title: "Wizard Skating: Qué es y Qué Configuración (4×90 / 5×80) Usa", desc: "El estilo de moda en YouTube y redes: por qué las guías largas con rockering sutil de 1 mm permiten giros fluidos y alta estabilidad en calle.", models: ["Rollerblade Hydrogen 90mm 85A", "FR Skates FR1 80"] },
  { cluster: "compatibilidad-configuraciones", slug: "ancho-estandar-rueda-patines-en-linea-24mm", kw: "ancho estandar rueda patines en linea 24mm", title: "Ancho Estándar de Ruedas en Línea (24mm): Compatibilidad", desc: "Por qué casi todas las ruedas inline miden exactamente 24 mm de ancho en el núcleo, qué excepciones existen en agresivo y por qué no sirven en quad.", models: ["Rollerblade Hydrogen 80mm 85A", "Powerslide Wicked Separadores 8mm"] },
  { cluster: "compatibilidad-configuraciones", slug: "convertir-patines-4-ruedas-en-3-ruedas-triskate", kw: "convertir patines 4 ruedas en 3 ruedas triskate", title: "Cómo Convertir tus Patines 4×80mm a Triskate 3×110mm", desc: "Qué botas permiten cambiar solo la guía (anclaje 165 mm o Trinity), qué modelos remachados no se pueden modificar y cuánto cuesta la conversión.", models: ["Powerslide Next Core 110", "Rollerblade RB 110 3WD"] },
  { cluster: "compatibilidad-configuraciones", slug: "que-ruedas-llevan-patines-fila-legacy-houdini-roces", kw: "que ruedas llevan patines fila roces", title: "Qué Ruedas Llevan los Patines Fila (Legacy/Houdini) y Roces", desc: "Tabla de compatibilidad rápida para los modelos más populares de Fila Skates y Roces en España y Latinoamérica, incluyendo tallas infantiles.", models: ["Fila Legacy Pro 80", "Rollerblade Supreme 80mm 85A"] },
  { cluster: "compatibilidad-configuraciones", slug: "configuracion-patines-para-carril-bici-y-adoquines", kw: "mejores ruedas patines adoquines asfalto malo", title: "Mejor Configuración de Ruedas para Adoquines y Asfalto Malo", desc: "Por qué el diámetro manda más que la blandura al cruzar adoquines: soluciones reales en línea (90–110 mm 85A) y quad (65 mm 78A).", models: ["Atom Pulse 65mm 78A", "Rollerblade Hydrogen 110mm 85A"] },
  { cluster: "compatibilidad-configuraciones", slug: "diferencia-ruedas-patines-vs-patinete-scooter-compatibilidad", kw: "ruedas patinete scooter sirven para patines", title: "¿Sirven las Ruedas de Patinete Scooter en Patines en Línea?", desc: "Aunque algunas comparten 100 o 110 mm y rodamientos 608, el peso del núcleo metálico y el perfil plano de scooter penalizan el patinaje: análisis técnico.", models: ["Rollerblade Hydrogen 110mm 85A", "Powerslide Spinner 110mm 88A"] },
  { cluster: "compatibilidad-configuraciones", slug: "ruedas-interiores-vs-exteriores-cambia-agarre-temperatura", kw: "como afecta temperatura calor frio ruedas patines", title: "Cómo Afectan el Calor y el Frío al Agarre de tus Ruedas", desc: "El uretano se ablanda en asfalto a 40 °C en verano y se endurece en invierno: cómo ajustar la dureza según tu clima para evitar desgaste prematuro.", models: ["Rollerblade Hydrogen 80mm 85A", "Radar Energy 62mm 78A"] },
  { cluster: "compatibilidad-configuraciones", slug: "guia-completa-rotacion-ruedas-rockering-sin-perderlo", kw: "como rotar ruedas patines con rockering", title: "Cómo Rotar Ruedas en Setup Rockering sin Perder el Perfil", desc: "El truco para invertir cantos y cambiar del patín izquierdo al derecho manteniendo la diferencia de milímetros entre extremos y ruedas centrales.", models: ["Hyper Concrete +G 80mm 84A", "Sonic Pro Skate Tool"] },

  // Cluster: tecnica-aprendizaje-patinaje (18)
  { cluster: "tecnica-aprendizaje-patinaje", slug: "como-aprender-a-patinar-desde-cero-adultos", kw: "como aprender a patinar desde cero adultos", title: "Cómo Aprender a Patinar desde Cero siendo Adulto (Plan)", desc: "Plan progresivo en 5 sesiones seguras: postura base de rodillas flexionadas, paso limón, equilibrio a un pie y primera frenada sin miedo a caerte.", models: ["Rollerblade Zetrablade", "Triple Eight Saver Series 3-Pack"] },
  { cluster: "tecnica-aprendizaje-patinaje", slug: "como-frenar-en-patines-en-linea-tecnicas-taco-t-cuna", kw: "como frenar en patines en linea", title: "Cómo Frenar en Patines en Línea: Taco, Cuña y Freno en T", desc: "Explicación paso a paso de las 4 frenadas imprescindibles según tu nivel: freno de taco, cuña (plow stop), freno en T sin girar y Power Stop.", models: ["Rollerblade Standard Brake Pad", "Rollerblade RB Cruiser 80"] },
  { cluster: "tecnica-aprendizaje-patinaje", slug: "como-frenar-en-patines-de-4-ruedas-quad", kw: "como frenar en patines 4 ruedas quad", title: "Cómo Frenar en Patines de 4 Ruedas (Quad): 4 Métodos", desc: "Domina la cuña (plow stop), el giro en T, la parada con freno delantero (toe stop) hacia atrás y el giro rápido 180° en calle sin tropezar.", models: ["Chaya Cherry Bomb", "Chaya Melrose Deluxe"] },
  { cluster: "tecnica-aprendizaje-patinaje", slug: "como-bajar-cuestas-en-patines-sin-coger-velocidad", kw: "como bajar cuestas en patines sin velocidad", title: "Cómo Bajar Cuestas en Patines con Control Total", desc: "Técnica de slalom en S ancha, cuña sostenida y freno en T alternado para bajar pendientes urbanas sin embalarte ni quemar tus ruedas.", models: ["Rollerblade Hydrogen 80mm 85A", "Ennui City Brace"] },
  { cluster: "tecnica-aprendizaje-patinaje", slug: "como-hacer-freno-en-t-sin-girar-error-comun", kw: "como hacer freno en t patines sin girar", title: "Freno en T en Patines: Cómo Evitar Girar en Círculos", desc: "Por qué el 90% de principiantes gira involuntariamente al arrastrar el pie trasero y los 3 ajustes de cadera, hombro y apoyo que lo resuelven en un día.", models: ["Rollerblade RB Cruiser 80", "Rollerblade Supreme 80mm 85A"] },
  { cluster: "tecnica-aprendizaje-patinaje", slug: "cuantas-calorias-se-queman-patinando-beneficios", kw: "cuantas calorias se queman patinando", title: "Cuántas Calorías se Queman Patinando y Beneficios Reales", desc: "Gasto calórico real en 30 y 60 minutos según ritmo (fitness, urbano o rutas intensas), impacto reducido en rodillas frente al running y grupos musculares.", models: ["Rollerblade Macroblade 80", "Powerslide Phuzion Argon"] },
  { cluster: "tecnica-aprendizaje-patinaje", slug: "dolor-planta-pie-tobillos-espinillas-patinar-causas", kw: "dolor planta pie tobillos al patinar solucion", title: "Dolor de Planta del Pie, Tobillo o Espinilla al Patinar", desc: "Las 5 causas técnicas del dolor (tensión de dedos, cordones muy apretados en empeine, pronación o horma estrecha) y cómo solucionarlo rápido.", models: ["Rollerblade High Performance Socks", "Rollerblade RB Cruiser 80"] },
  { cluster: "tecnica-aprendizaje-patinaje", slug: "como-girar-en-patines-giro-paralelo-y-cruce-piernas", kw: "como girar en patines paralelo cruce", title: "Cómo Girar en Patines: Giro en A, Paralelo y Cruce (Crossover)", desc: "Progresión técnica para pasar de giros rígidos a curvas fluidas inclinando los cantos internos/externos y dominando el cruce de piernas.", models: ["FR Skates FRX 80", "Hyper Concrete +G 80mm 84A"] },
  { cluster: "tecnica-aprendizaje-patinaje", slug: "como-patinar-hacia-atras-en-linea-y-quad", kw: "como patinar hacia atras patines", title: "Cómo Patinar Hacia Atrás en Patines en Línea y Quad", desc: "Ejercicios de paso limón inverso, transición Mohawk y postura de seguridad mirando sobre el hombro para dominar el patinaje de espaldas.", models: ["FR Skates FRX 80", "Radar Energy 57mm 78A"] },
  { cluster: "tecnica-aprendizaje-patinaje", slug: "como-saltar-bordillos-bajar-escaleras-patines-urbano", kw: "como saltar bordillos escaleras patines", title: "Cómo Saltar Bordillos y Superar Obstáculos en Ciudad", desc: "Posición tijera (scissor stance) para pasar rejillas y juntas, técnica de salto limpio con aterrizaje amortiguado y por qué una bota rígida protege tus tobillos.", models: ["Rollerblade Twister XT", "Powerslide Next Core 80"] },
  { cluster: "tecnica-aprendizaje-patinaje", slug: "iniciacion-freestyle-slalom-trucos-basicos-conos", kw: "freestyle slalom patines trucos basicos conos", title: "Freestyle Slalom en Patines: Distancias y Primeros Trucos", desc: "Distancias oficiales de conos (50, 80 y 120 cm), primeros pasos (Fish, Snake, Cross, Crazy) y por qué el rockering cambia el deporte.", models: ["Powerslide Slalom Cones", "FR Skates FRX 80"] },
  { cluster: "tecnica-aprendizaje-patinaje", slug: "roller-dance-guia-iniciacion-pasos-basicos-equipamiento", kw: "roller dance iniciacion pasos basicos", title: "Roller Dance: Guía de Iniciación, Pasos y Ruedas Ideales", desc: "Cómo empezar en el baile sobre patines quad o línea: pasos base (Downtown, Crazy Legs, Zero), elección de ruedas 57 mm y ajuste suelto de trucks.", models: ["Radar Energy 57mm 78A", "Rio Roller Script"] },
  { cluster: "tecnica-aprendizaje-patinaje", slug: "roller-derby-reglas-basicas-posiciones-equipamiento", kw: "roller derby reglas equipamiento patines", title: "Roller Derby: Reglas Básicas, Posiciones y Equipamiento", desc: "Cómo funciona un partido (Jammer, Blocker, Pivot), protecciones obligatorias, protector bucal y qué ruedas 84A–95A rinden mejor en pista.", models: ["Riedell Dart", "187 Killer Pads Six Pack", "Atom Poison 84A"] },
  { cluster: "tecnica-aprendizaje-patinaje", slug: "como-empezar-en-skatepark-con-patines-rampa-bowl", kw: "empezar skatepark patines rampa bombeo", title: "Cómo Empezar en el Skatepark con Patines (Línea y Quad)", desc: "Aprende a bombear en mini-ramps, hacer giros en transición (kickturns), elegir ruedas duras 90A–99A y las normas de etiqueta del skatepark.", models: ["187 Killer Pads Six Pack", "Bont Park Flow 58mm 99A", "Roces M12 Lo"] },
  { cluster: "tecnica-aprendizaje-patinaje", slug: "derrapes-patines-en-linea-power-slide-parallel-magic", kw: "derrapes patines power slide parallel slide", title: "Derrapes en Patines en Línea: Power Slide, Soul y Parallel", desc: "Guía paso a paso para pasar del freno en T a derrapes urbanos que te detienen en pocos metros, con dureza recomendada de ruedas (85A–88A).", models: ["Powerslide Spinner 80mm 88A", "Rollerblade Twister XT"] },
  { cluster: "tecnica-aprendizaje-patinaje", slug: "patinar-en-ciudad-normativa-vial-espana-latam", kw: "normativa patines en linea calle acera carril bici", title: "Dónde se Puede Patinar en Ciudad: Acera, Carril Bici y Ley", desc: "Reglas de convivencia y circulación para patinadores urbanos en España y principales ciudades de Latinoamérica: prioridades, velocidad y seguridad.", models: ["Triple Eight Dual Certified Sweatsaver", "Luminous LED 80mm 85A"] },
  { cluster: "tecnica-aprendizaje-patinaje", slug: "como-patinar-mas-rapido-tecnica-doble-empuje", kw: "como patinar mas rapido tecnica doble empuje", title: "Cómo Patinar Más Rápido: Postura, Zancada y Doble Empuje", desc: "Por qué dar pasos cortos te cansa sin avanzar: baja la cadera, aprovecha el deslizamiento sobre canto exterior y elige ruedas de alto rebote.", models: ["Rollerblade Hydrogen 110mm 85A", "Rollerblade Macroblade 100 3WD"] },
  { cluster: "tecnica-aprendizaje-patinaje", slug: "como-ensenar-a-patinar-a-ninos-sin-miedo-juegos", kw: "como ensenar a patinar a ninos sin miedo", title: "Cómo Enseñar a Patinar a Niños sin Miedo: 7 Juegos Clave", desc: "Trucos prácticos sobre césped y pavimento liso para que los niños cojan equilibrio solos sin depender de agarrarles las manos ni viciar su postura.", models: ["Rollerblade Microblade", "Triple Eight Little Tricky"] },
];

// Assemble flat typed arrays
const allTrans = [
  ...TOP_RANKINGS.map((x) => ({ ...x, type: "transactional", transactionalSubtype: "top-ranking" })),
  ...SINGLE_PRODUCTS.map((x) => ({ ...x, type: "transactional", transactionalSubtype: "single-product" })),
  ...PRODUCT_TYPES.map((x) => ({ ...x, type: "transactional", transactionalSubtype: "product-type" })),
  ...VS_COMPARISONS.map((x) => ({ ...x, type: "transactional", transactionalSubtype: "vs-comparison" })),
  ...BRAND_GUIDES.map((x) => ({ ...x, type: "transactional", transactionalSubtype: "brand" })),
];

const allInfo = INFORMATIONAL_ITEMS.map((x) => ({
  ...x,
  type: "informational",
  transactionalSubtype: null,
}));

const CLUSTERS = [
  "ruedas-patines-linea",
  "ruedas-patines-quad",
  "patines-en-linea",
  "patines-cuatro-ruedas",
  "rodamientos-frenos-herramientas",
  "cascos-rodilleras-protecciones",
  "compatibilidad-configuraciones",
  "tecnica-aprendizaje-patinaje",
];

// -------------------------------------------------------------------------
// DAY-1 WAVE SELECTION (EXACTLY 46 = 20% of 230):
// - All 20 requiresImage transactional articles
// - 6 extra non-image transactional articles (ensuring balanced cluster coverage)
// - 20 informational articles (covering all 8 clusters so every cluster has 5-6 Day-1 indexed articles!)
// -------------------------------------------------------------------------
const imageTrans = allTrans.filter((x) => Boolean(x.img));
const nonImageTrans = allTrans.filter((x) => !x.img);

if (imageTrans.length !== 20) {
  throw new Error(`Expected 20 image items, got ${imageTrans.length}`);
}

const day1Set = new Set(imageTrans.map((x) => x.slug));
const day1ClusterCount = new Map(CLUSTERS.map((c) => [c, 0]));
for (const item of imageTrans) {
  day1ClusterCount.set(item.cluster, (day1ClusterCount.get(item.cluster) || 0) + 1);
}

// Pick 6 more non-image transactional prioritizing clusters with fewest Day-1 items (especially compatibilidad-configuraciones & brands/vs)
const extraTransPool = [...nonImageTrans].sort((a, b) => {
  const ca = day1ClusterCount.get(a.cluster) || 0;
  const cb = day1ClusterCount.get(b.cluster) || 0;
  return ca - cb;
});

let pickedExtraTrans = 0;
// First force 1 from compatibilidad-configuraciones if it has 0
for (const item of nonImageTrans) {
  if (pickedExtraTrans >= 6) break;
  if (item.cluster === "compatibilidad-configuraciones" && !day1Set.has(item.slug)) {
    day1Set.add(item.slug);
    day1ClusterCount.set(item.cluster, (day1ClusterCount.get(item.cluster) || 0) + 1);
    pickedExtraTrans++;
  }
}
for (const item of extraTransPool) {
  if (pickedExtraTrans >= 6) break;
  if (day1Set.has(item.slug)) continue;
  const cur = day1ClusterCount.get(item.cluster) || 0;
  if (cur < 5) {
    day1Set.add(item.slug);
    day1ClusterCount.set(item.cluster, cur + 1);
    pickedExtraTrans++;
  }
}
for (const item of extraTransPool) {
  if (pickedExtraTrans >= 6) break;
  if (!day1Set.has(item.slug)) {
    day1Set.add(item.slug);
    day1ClusterCount.set(item.cluster, (day1ClusterCount.get(item.cluster) || 0) + 1);
    pickedExtraTrans++;
  }
}

// Pick 20 informational items balancing all 8 clusters to 5–6 total Day-1 articles each
let pickedInfo = 0;
while (pickedInfo < 20) {
  // Find cluster with lowest Day-1 count that still has available unpicked info articles
  const sortedClusters = [...CLUSTERS].sort(
    (a, b) => (day1ClusterCount.get(a) || 0) - (day1ClusterCount.get(b) || 0)
  );
  let addedInPass = false;
  for (const cl of sortedClusters) {
    if (pickedInfo >= 20) break;
    const candidate = allInfo.find((x) => x.cluster === cl && !day1Set.has(x.slug));
    if (candidate) {
      day1Set.add(candidate.slug);
      day1ClusterCount.set(cl, (day1ClusterCount.get(cl) || 0) + 1);
      pickedInfo++;
      addedInPass = true;
      break;
    }
  }
  if (!addedInPass) break;
}

// -------------------------------------------------------------------------
// VAULT ROUND-ROBIN SCHEDULING (184 items across 120 days: 2026-12-26 -> 2027-04-24)
// 184 / 120 = 1.533/day -> 64 days with 2 articles, 56 days with 1 article (evenly interleaved!)
// -------------------------------------------------------------------------
const vaultTransByCluster = new Map(CLUSTERS.map((c) => [c, []]));
const vaultInfoByCluster = new Map(CLUSTERS.map((c) => [c, []]));

for (const item of allTrans) {
  if (!day1Set.has(item.slug)) vaultTransByCluster.get(item.cluster).push(item);
}
for (const item of allInfo) {
  if (!day1Set.has(item.slug)) vaultInfoByCluster.get(item.cluster).push(item);
}

const orderedVault = [];
let wantTrans = true;
let cCursor = 0;
const totalVaultCount = allTrans.length + allInfo.length - day1Set.size;

while (orderedVault.length < totalVaultCount) {
  let found = null;
  for (let tries = 0; tries < CLUSTERS.length * 2; tries++) {
    const cl = CLUSTERS[(cCursor + tries) % CLUSTERS.length];
    const primaryMap = wantTrans ? vaultTransByCluster : vaultInfoByCluster;
    const fallbackMap = wantTrans ? vaultInfoByCluster : vaultTransByCluster;
    if (tries < CLUSTERS.length && primaryMap.get(cl).length > 0) {
      found = primaryMap.get(cl).shift();
      cCursor = (cCursor + tries + 1) % CLUSTERS.length;
      break;
    }
    if (tries >= CLUSTERS.length && fallbackMap.get(cl).length > 0) {
      found = fallbackMap.get(cl).shift();
      cCursor = (cCursor + tries + 1) % CLUSTERS.length;
      break;
    }
  }
  if (!found) break;
  orderedVault.push(found);
  wantTrans = !wantTrans;
}

// Assign daily release dates across 120 days (max 2 per day, strictly uniform)
// Distribute 184 items across 120 slots: day d (1..120) gets floor(d*184/120) - floor((d-1)*184/120) items (always 1 or 2!)
const vaultReleaseMap = new Map();
let vIdx = 0;
for (let day = 1; day <= 120; day++) {
  const targetCum = Math.round((day * orderedVault.length) / 120);
  const prevCum = Math.round(((day - 1) * orderedVault.length) / 120);
  const countToday = targetCum - prevCum;
  const iso = addDaysIso(LAUNCH_DATE, day);
  for (let k = 0; k < countToday && vIdx < orderedVault.length; k++) {
    vaultReleaseMap.set(orderedVault[vIdx].slug, iso);
    vIdx++;
  }
}

// Assemble full plan ordered: Day-1 image trans -> Day-1 non-image trans -> Day-1 info -> Vault chronological
const day1Items = [
  ...imageTrans,
  ...nonImageTrans.filter((x) => day1Set.has(x.slug)),
  ...allInfo.filter((x) => day1Set.has(x.slug)),
];

const combinedOrdered = [...day1Items, ...orderedVault];

// Build secondary keywords & searchIntentSummary cleanly
const plan = combinedOrdered.map((item, idx) => {
  const isDay1 = day1Set.has(item.slug);
  const releaseAt = isDay1 ? LAUNCH_DATE : vaultReleaseMap.get(item.slug);
  const isTrans = item.type === "transactional";
  const reqImg = Boolean(isTrans && item.img);

  return {
    id: idx + 1,
    type: item.type,
    transactionalSubtype: item.transactionalSubtype,
    cluster: item.cluster,
    slug: item.slug,
    primaryKeyword: item.kw,
    secondaryKeywords: [
      `${item.kw} amazon`,
      `${item.kw} espana`,
      `${item.kw} opiniones`,
      item.models[0] ? item.models[0].toLowerCase() : item.cluster.replace(/-/g, " "),
    ],
    searchIntentSummary: isTrans
      ? `Intención comercial (${item.transactionalSubtype}) para comparar y comprar ${item.kw} en Amazon España y USA/Latinoamérica.`
      : `Intención informativa y técnica en español para resolver dudas prácticas sobre ${item.kw}.`,
    title: item.title,
    metaDescription: item.desc,
    relatedClusterSlugs: [],
    amazonBrandsModels: item.models,
    targetWords: isTrans ? "1200-1800" : "900-1300",
    minWords: isTrans ? 1100 : 850,
    requiresImage: reqImg,
    uniqueVisualBrief: reqImg ? item.img : null,
    seoStatus: isDay1 ? "indexed" : "vault",
    releaseAt,
    status: "pending",
  };
});

// Populate relatedClusterSlugs strictly enforcing target.releaseAt <= item.releaseAt
for (const item of plan) {
  const eligibleSame = plan.filter(
    (c) => c.slug !== item.slug && c.cluster === item.cluster && c.releaseAt <= item.releaseAt
  );
  const eligibleOther = plan.filter(
    (c) => c.slug !== item.slug && c.cluster !== item.cluster && c.seoStatus === "indexed" && c.releaseAt <= item.releaseAt
  );
  const picked = [];
  // Prioritize 1 pillar top-ranking + 2 same-cluster + 1 cross-cluster Day-1
  const sameSorted = [...eligibleSame].sort((a, b) => {
    if (a.transactionalSubtype === "top-ranking" && b.transactionalSubtype !== "top-ranking") return -1;
    if (b.transactionalSubtype === "top-ranking" && a.transactionalSubtype !== "top-ranking") return 1;
    return a.releaseAt.localeCompare(b.releaseAt);
  });
  for (const s of sameSorted) {
    if (picked.length >= 3) break;
    picked.push(s.slug);
  }
  for (const o of eligibleOther) {
    if (picked.length >= 4) break;
    if (!picked.includes(o.slug)) picked.push(o.slug);
  }
  item.relatedClusterSlugs = picked;
}

fs.mkdirSync(path.dirname(OUT_PATH), { recursive: true });
fs.writeFileSync(
  OUT_PATH,
  "[\n" + plan.map((x) => "  " + JSON.stringify(x)).join(",\n") + "\n]\n",
  "utf8"
);

console.log(`Built ${plan.length} entries in data/seo-plan.json`);
console.log(`Day-1 per cluster:`, Object.fromEntries(day1ClusterCount));
