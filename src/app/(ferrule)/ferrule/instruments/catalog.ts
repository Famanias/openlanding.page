export type InkId = "iron-gall" | "oxblood" | "prussian" | "pine-gall";

export interface InkSpec {
  id: InkId;
  name: string;
  code: string;
  hex: string;
  lightHex: string;
  note: string;
  drySeconds: number;
  wetness: string;
  sheen: string;
  priceUsd: number;
  volumeMl: number;
}

export type NibGrindId = "ef" | "f" | "m" | "stub" | "arch";

export interface NibGrindSpec {
  id: NibGrindId;
  label: string;
  widthMm: number;
  strokeWidthPx: number;
  angleDeg: number;
  feel: string;
}

export type InstrumentId = "architect" | "ledger" | "pocket";

export interface InstrumentSpec {
  id: InstrumentId;
  index: string;
  tab: string;
  name: string;
  line: string;
  priceUsd: number;
  material: string;
  massGrams: number;
  lengthCappedMm: number;
  lengthPostedMm: number;
  nibSpec: string;
  defaultInk: InkId;
  defaultGrind: NibGrindId;
  grinds: NibGrindId[];
  penAsset: string;
  capAsset: string;
  penAspect: number;
  capAspect: number;
  /** Exact cap box width relative to pen width for single-pixel barrel matching. */
  capWidthPct: number;
  /** Exact cap box top offset (% of pen height) so barrel centerlines coincide. */
  capTopPct: number;
  /** Closed cap left offset (% of pen width) seated flush over the threads/shoulder. */
  capLeftClosedPct: number;
  /** Nib tip anchor inside the uncapped pen sprite for live SVG stroke alignment. */
  nibTipXPct: number;
  nibTipYPct: number;
  accentHex: string;
  glowRgba: string;
  strokePath: string;
}

export const INKS: readonly InkSpec[] = [
  {
    id: "iron-gall",
    name: "Iron Gall",
    code: "IG-01",
    hex: "#4E6178",
    lightHex: "#2D3A4B",
    note: "Slate blue-black that dries archival dark.",
    drySeconds: 18,
    wetness: "Moderate",
    sheen: "Matte graphite",
    priceUsd: 28,
    volumeMl: 50,
  },
  {
    id: "oxblood",
    name: "Oxblood",
    code: "OX-02",
    hex: "#C24A55",
    lightHex: "#8F2730",
    note: "Deep dried garnet with warm copper edge.",
    drySeconds: 22,
    wetness: "High flow",
    sheen: "Dark bronze",
    priceUsd: 28,
    volumeMl: 50,
  },
  {
    id: "prussian",
    name: "Prussian",
    code: "PR-03",
    hex: "#4F89B8",
    lightHex: "#255A82",
    note: "Mineral cobalt brewed for cotton rag.",
    drySeconds: 16,
    wetness: "Balanced",
    sheen: "Cool steel",
    priceUsd: 28,
    volumeMl: 50,
  },
  {
    id: "pine-gall",
    name: "Pine Gall",
    code: "PG-04",
    hex: "#4B9475",
    lightHex: "#245B46",
    note: "Muted forest iron-gall for long margins.",
    drySeconds: 19,
    wetness: "Balanced",
    sheen: "Dark moss",
    priceUsd: 28,
    volumeMl: 50,
  },
];

export const NIB_GRINDS: Record<NibGrindId, NibGrindSpec> = {
  ef: {
    id: "ef",
    label: "EF 0.3",
    widthMm: 0.3,
    strokeWidthPx: 2.0,
    angleDeg: 0,
    feel: "Crisp hairline for ledger figures",
  },
  f: {
    id: "f",
    label: "F 0.45",
    widthMm: 0.45,
    strokeWidthPx: 2.8,
    angleDeg: 0,
    feel: "Controlled daily correspondence",
  },
  m: {
    id: "m",
    label: "M 0.6",
    widthMm: 0.6,
    strokeWidthPx: 3.9,
    angleDeg: 0,
    feel: "Wet, glassy glide on cotton rag",
  },
  arch: {
    id: "arch",
    label: "Arch 0.9",
    widthMm: 0.9,
    strokeWidthPx: 5.2,
    angleDeg: 90,
    feel: "Narrow downstroke, broad crossbar",
  },
  stub: {
    id: "stub",
    label: "Stub 1.1",
    widthMm: 1.1,
    strokeWidthPx: 6.2,
    angleDeg: 0,
    feel: "Ribbon italic line variation",
  },
};

export const INSTRUMENTS: readonly InstrumentSpec[] = [
  {
    id: "architect",
    index: "01",
    tab: "ARCHITECT",
    name: "The Architect",
    line: "Solid brass. Ebonite feed. 14k nib.",
    priceUsd: 280,
    material: "Raw C36000 Hex Brass",
    massGrams: 54,
    lengthCappedMm: 141,
    lengthPostedMm: 162,
    nibSpec: "14k Gold · Flat Architect",
    defaultInk: "iron-gall",
    defaultGrind: "arch",
    grinds: ["ef", "m", "arch"],
    penAsset: "architect-pen",
    capAsset: "architect-cap",
    penAspect: 8.0,
    capAspect: 4.5498,
    capWidthPct: 68.5,
    capTopPct: -24.5,
    capLeftClosedPct: 60.6,
    nibTipXPct: 82,
    nibTipYPct: 50,
    accentHex: "#C4A15D",
    glowRgba: "rgba(196, 161, 93, 0.22)",
    strokePath: "M 0 112 C 74 44, 152 162, 232 82 C 304 12, 378 134, 464 68 C 520 26, 588 106, 650 58",
  },
  {
    id: "ledger",
    index: "02",
    tab: "LEDGER",
    name: "The Ledger",
    line: "Fluted obsidian. Brass piston. Ink window.",
    priceUsd: 340,
    material: "Turned Ebonite & Brass",
    massGrams: 31,
    lengthCappedMm: 146,
    lengthPostedMm: 170,
    nibSpec: "14k Two-Tone · Piston Fill",
    defaultInk: "prussian",
    defaultGrind: "f",
    grinds: ["ef", "f", "m"],
    penAsset: "ledger-pen",
    capAsset: "ledger-cap",
    penAspect: 8.0402,
    capAspect: 3.3333,
    capWidthPct: 50.4,
    capTopPct: -20.0,
    capLeftClosedPct: 60.5,
    nibTipXPct: 82,
    nibTipYPct: 50,
    accentHex: "#4F89B8",
    glowRgba: "rgba(79, 137, 184, 0.24)",
    strokePath: "M 0 92 C 88 158, 166 28, 256 106 C 334 170, 404 34, 488 88 C 552 128, 604 42, 650 74",
  },
  {
    id: "pocket",
    index: "03",
    tab: "FORGE",
    name: "The Forge",
    line: "Hammered copper. Hex barrel. Rose-gold nib.",
    priceUsd: 310,
    material: "Hammered C110 Copper",
    massGrams: 58,
    lengthCappedMm: 141,
    lengthPostedMm: 162,
    nibSpec: "14k Rose Gold · Sealed Feed",
    defaultInk: "oxblood",
    defaultGrind: "stub",
    grinds: ["f", "m", "stub"],
    penAsset: "pocket-pen",
    capAsset: "pocket-cap",
    penAspect: 7.9602,
    capAspect: 4.2667,
    capWidthPct: 54.0,
    capTopPct: -1.1,
    capLeftClosedPct: 60.6,
    nibTipXPct: 82,
    nibTipYPct: 50,
    accentHex: "#B86F4B",
    glowRgba: "rgba(184, 111, 75, 0.24)",
    strokePath: "M 0 74 C 68 164, 150 40, 234 128 C 306 184, 386 18, 466 96 C 534 152, 594 46, 650 64",
  },
];

export function getInk(id: InkId): InkSpec {
  return INKS.find((ink) => ink.id === id) ?? INKS[0];
}

export function getInstrument(id: InstrumentId): InstrumentSpec {
  return INSTRUMENTS.find((item) => item.id === id) ?? INSTRUMENTS[0];
}
