export const SITE_DOMAIN = "QueRuedasParaPatines.com";
export const SITE_NAME = "Qué Ruedas Para Patines";
export const SITE_URL = "https://queruedasparapatines.com";
export const SITE_TAGLINE =
  "Selector de Ruedas Compatibles para Patines en Línea y Quad, Comparador de Configuraciones y Guías Amazon";
export const ADSENSE_CLIENT = "ca-pub-1070738569472471";
export const LAUNCH_DATE_ISO = "2026-12-25";
export const ITEMS_PER_HUB_PAGE = 24;

export const LEGAL_OWNER = {
  name: "CARLOS EDEN LINGAN BORJA",
  address: "Lima, Peru",
  email: "info@charlielingan.com",
  domain: SITE_DOMAIN,
  url: SITE_URL,
};

export interface ClusterMeta {
  id: string;
  name: string;
  shortName: string;
  icon: string;
  badge: string;
  accent: string;
  description: string;
  seoTitle: string;
  seoDescription: string;
}

export const CLUSTERS: ClusterMeta[] = [
  {
    id: "ruedas-patines-linea",
    name: "Ruedas para Patines en Línea",
    shortName: "Ruedas Línea",
    icon: "🛞",
    badge: "58–125 mm · 74A–90A · Hydrogen · Undercover · Labeda · LED",
    accent: "#C85A32",
    description:
      "Comparativas de uretano SHR, rebote, perfiles elípticos y redondos para freeskate 80 mm, triskates 110 mm, fitness, hockey línea, agresivo y ruedas luminosas LED sin pilas.",
    seoTitle: "Ruedas para Patines en Línea (72mm, 80mm, 90mm, 110mm y LED)",
    seoDescription:
      "Analizamos Rollerblade Hydrogen, Supreme, Powerslide Spinner, Undercover, Hyper Concrete, Labeda Asphalt y Luminous LED por agarre, desgaste y compatibilidad.",
  },
  {
    id: "ruedas-patines-quad",
    name: "Ruedas para Patines Quad / 4 Ruedas",
    shortName: "Ruedas Quad",
    icon: "🛼",
    badge: "57–65 mm · 78A Calle · 84A Híbridas · 95A–101A Pista y Park",
    accent: "#B84E2E",
    description:
      "Guías especializadas en ruedas para patines tradicionales de 4 ruedas: blandas 78A para asfalto (Radar Energy, Atom Pulse, Moxi Gummy), híbridas derby, artístico Roll-Line y skatepark.",
    seoTitle: "Ruedas para Patines de 4 Ruedas (Quad): Exterior, Pista y Park",
    seoDescription:
      "Compara Radar Energy 57/62/65, Atom Pulse, Atom Poison, Moxi Gummy, Sure-Grip Boardwalk, Roll-Line, Bont Park Flow y Luminous Quad en Amazon.",
  },
  {
    id: "patines-en-linea",
    name: "Patines en Línea: Freeskate, Fitness y Niños",
    shortName: "Patines en Línea",
    icon: "⚡",
    badge: "Rollerblade · Powerslide · FR Skates · K2 · Fila · Roces",
    accent: "#9E4627",
    description:
      "Reseñas técnicas y duelos de patines en línea para adultos y niños: iniciación fitness, bota rígida freeskate 4×80 mm, triskates 3×110 mm, agresivo UFS y extensibles infantiles.",
    seoTitle: "Patines en Línea: Análisis de Rollerblade, Powerslide, FR Skates y K2",
    seoDescription:
      "Compara Rollerblade Zetrablade, Macroblade, RB Cruiser, Twister XT, FR Skates FRX/FR1, Powerslide Next, K2 Kinetic y Microblade infantil.",
  },
  {
    id: "patines-cuatro-ruedas",
    name: "Patines Tradicionales de 4 Ruedas (Quad)",
    shortName: "Patines Quad",
    icon: "✨",
    badge: "Impala · Moxi · Rio Roller · Chaya · Sure-Grip · Riedell",
    accent: "#C26D45",
    description:
      "Análisis completos de patines tradicionales de 4 ruedas para paseo exterior, estilo retro, roller dance, iniciación artística, derby y skatepark con planchas de nylon y aluminio.",
    seoTitle: "Patines Tradicionales de 4 Ruedas (Quad): Exterior, Retro y Artístico",
    seoDescription:
      "Descubre las diferencias reales entre Impala Quad, Moxi Beach Bunny y Lolly, Rio Roller Script, Chaya Melrose Deluxe, Sure-Grip Boardwalk y KRF School.",
  },
  {
    id: "rodamientos-frenos-herramientas",
    name: "Rodamientos, Separadores, Frenos y Taller",
    shortName: "Rodamientos y Taller",
    icon: "⚙️",
    badge: "Bones Reds · ILQ-9 · Wicked ABEC 9 · Separadores 8mm · Frenos",
    accent: "#6B4E3D",
    description:
      "Todo sobre rodamientos 608 y 627 (ABEC, ILQ y Skate-Rated), limpieza con alcohol isopropílico, lubricantes como Bones Speed Cream, llaves T/Y, separadores CNC y tacos de freno.",
    seoTitle: "Rodamientos (ABEC/ILQ), Separadores, Frenos y Herramientas de Patines",
    seoDescription:
      "Compara Bones Reds, Bones Swiss, Wicked ABEC 9, Rollerblade Twincam ILQ-9, lubricantes, herramientas Sonic/Wicked, tacos de freno y toe stops.",
  },
  {
    id: "cascos-rodilleras-protecciones",
    name: "Cascos, Rodilleras, Muñequeras y Mochilas",
    shortName: "Protecciones y Bolsas",
    icon: "🛡️",
    badge: "Triple Eight · 187 Killer Pads · Pro-Tec · Ennui · Mochilas",
    accent: "#4A5568",
    description:
      "Seguridad homologada (EN 1078 / CPSC) y transporte: cascos Sweatsaver y Pro-Tec, rodilleras de rampa 187 Killer Pads, muñequeras Ennui City Brace, sets 3-en-1 y mochilas portapatines.",
    seoTitle: "Cascos Homologados, Rodilleras, Muñequeras y Mochilas para Patinar",
    seoDescription:
      "Guías de compra de Triple Eight Sweatsaver, Pro-Tec Classic, 187 Killer Pads Six Pack, Ennui City Brace, Rollerblade Skate Gear, JBM y Athletico Skate Bag.",
  },
  {
    id: "compatibilidad-configuraciones",
    name: "Compatibilidad por Modelo y Configuraciones",
    shortName: "Compatibilidad y Setups",
    icon: "📐",
    badge: "Guías 165mm / Trinity / UFS · Rockering · Hi-Lo · 4x80 vs 3x110",
    accent: "#8C4A2B",
    description:
      "Guías técnicas de compatibilidad exacta por modelo de patín (Rollerblade, Oxelo, FR, Powerslide, Impala, Moxi), rotación de ruedas, sistemas de anclaje y ajustes de ejes y gomas.",
    seoTitle: "Compatibilidad de Ruedas por Modelo de Patín y Configuraciones Técnicas",
    seoDescription:
      "Verifica qué ruedas caben en tu guía, cómo rotarlas según tu desgaste, diferencias entre 4x80mm, 3x110mm, rockering banana, separadores 6mm/8mm y planchas quad.",
  },
  {
    id: "tecnica-aprendizaje-patinaje",
    name: "Aprendizaje, Frenado, Rutas y Modalidades",
    shortName: "Técnica y Aprendizaje",
    icon: "🏁",
    badge: "Freno en T · Cuestas · Talla Mondopoint · Fitness · Slalom · Dance",
    accent: "#593A28",
    description:
      "Artículos informativos basados en tendencias de búsqueda en español: cómo aprender desde cero, dominar el freno en T y derrapes, bajar cuestas, elegir talla exacta y evitar dolores.",
    seoTitle: "Guías de Aprendizaje, Frenado, Tallas Mondopoint y Modalidades de Patinaje",
    seoDescription:
      "Aprende a frenar con seguridad, medir tu pie en centímetros, elegir entre patines en línea o 4 ruedas, quemar calorías patinando e iniciarte en slalom o roller dance.",
  },
];

export function getClusterById(id: string): ClusterMeta | undefined {
  return CLUSTERS.find((c) => c.id === id);
}
