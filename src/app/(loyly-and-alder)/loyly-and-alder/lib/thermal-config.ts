export type CabinId = 'kuru' | 'savu' | 'sisu';
export type CladdingId = 'charred-spruce' | 'western-red-cedar';
export type StoveId = 'electric-9kw' | 'harvia-wood';
export type ThermalPresetId = 'dry' | 'loyly' | 'plunge';

export interface CabinModel {
  id: CabinId;
  code: string;
  name: string;
  subtitle: string;
  capacity: string;
  footprint: string;
  footprintArea: string;
  basePrice: number;
  defaultKw: string;
  electricalNote: string;
  stoneChargeKg: number;
  wallThicknessMm: number;
  leadTimeWeeks: number;
  craneWeightKg: number;
  image: string;
  imageAlt: string;
  imageFocus: string;
  summary: string;
  specs: { label: string; value: string }[];
  includesPlunge?: boolean;
}

export interface MaterialStage {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  specLine: string;
  description: string;
  detailMetric: string;
  image: string;
  imageAlt: string;
  cropClass: string;
}

export interface SiteInstallation {
  id: string;
  index: string;
  title: string;
  location: string;
  coordinates: string;
  modelName: string;
  completedDate: string;
  foundation: string;
  electrical: string;
  craneDurationHours: number;
  pierDepthCm: number;
  ambientWinterC: number;
  image: string;
  imageAlt: string;
  imageFocus: string;
  architectNote: string;
  siteConstraints: string[];
  deliverables: { label: string; value: string }[];
}

export interface BagItem {
  key: string;
  cabinId: CabinId;
  cladding: CladdingId;
  stove: StoveId;
  includePlungeDeck: boolean;
  quantity: number;
}

export interface ThermalTelemetry {
  phase: 'hearth' | 'loyly' | 'plunge';
  phaseLabel: string;
  tempC: number;
  humidityPct: number;
  dewPointC: number;
  shortReadout: string;
}

export interface BenchPhysicsState {
  sliderValue: number; // 0 (Dry 92°C) -> 50 (Wet Löyly 78°C) -> 100 (Cold Plunge 3.8°C)
  preset: ThermalPresetId;
  chamberTempC: number;
  stoneCoreTempC: number;
  humidityPct: number;
  dewPointC: number;
  heartRateBpm: number;
  hrvRecoveryMs: number;
  vaporDensity: number; // 0..1
  frostIntensity: number; // 0..1
  thermalModeLabel: string;
  physiologicalNote: string;
}

export interface ConfiguratorSelection {
  cabinId: CabinId;
  cladding: CladdingId;
  stove: StoveId;
  includePlungeDeck: boolean;
}

export interface ConfigurationSummary {
  basePrice: number;
  claddingDelta: number;
  stoveDelta: number;
  plungeDelta: number;
  totalPrice: number;
  ampDrawLabel: string;
  breakerSpec: string;
  estimatedLeadWeeks: number;
  stoneMassKg: number;
}

export interface ReservationFormInput {
  fullName: string;
  email: string;
  postalCode: string;
  siteAccess: string;
  notes?: string;
}

export interface ReservationValidationResult {
  valid: boolean;
  errors: Partial<Record<keyof ReservationFormInput, string>>;
}

export interface SpecSheetDocument {
  id: 'piers' | 'wiring' | 'stove';
  code: string;
  title: string;
  subtitle: string;
  updated: string;
  rows: { spec: string; value: string; note: string }[];
  advisory: string;
}

export const PLUNGE_DECK_PRICE = 4200;
export const CEDAR_CLADDING_DELTA = 1450;
export const WOOD_STOVE_DELTA = 950;

export const CABIN_MODELS: CabinModel[] = [
  {
    id: 'kuru',
    code: '01 · TERRACE SERIES',
    name: 'Kuru 2-Person Terrace Cube',
    subtitle: '2.1 × 2.1 m · 6.8 kW · Gravel or Helical Plinth',
    capacity: '2 adults',
    footprint: '2.1 × 2.1 m',
    footprintArea: '4.4 m²',
    basePrice: 18400,
    defaultKw: '6.8 kW',
    electricalNote: '240V / 30A dedicated GFCI',
    stoneChargeKg: 140,
    wallThicknessMm: 42,
    leadTimeWeeks: 5,
    craneWeightKg: 1180,
    image: '/templates/lylyalder/model-kuru.jpg',
    imageAlt:
      'Kuru 2-person black charred-spruce cube sauna nestled on a dark gravel plinth among birch trees and ferns',
    imageFocus: 'object-center',
    summary:
      'Compact architectural cube framed for urban courtyards and forested gravel clearings, delivered wired and weather-sealed.',
    specs: [
      { label: 'Footprint', value: '2.1 × 2.1 × 2.38 m' },
      { label: 'Exterior Cladding', value: '22 mm Shou Sugi Ban Spruce' },
      { label: 'Interior Lining', value: '42 mm Knotless Thermo-Aspen' },
      { label: 'Electrical Feed', value: '240V / 30A GFCI (6.8 kW)' },
      { label: 'Olivine Stone Charge', value: '140 kg Split Diabase' },
      { label: 'Dry Crane Weight', value: '1,180 kg' },
    ],
  },
  {
    id: 'savu',
    code: '02 · PANORAMIC SERIES',
    name: 'Savu 4-Person Panoramic Glass',
    subtitle: '2.4 × 2.8 m · 9.0 kW · Corner Low-Iron Glazing',
    capacity: '4 adults',
    footprint: '2.4 × 2.8 m',
    footprintArea: '6.7 m²',
    basePrice: 26900,
    defaultKw: '9.0 kW',
    electricalNote: '240V / 50A dedicated GFCI',
    stoneChargeKg: 210,
    wallThicknessMm: 42,
    leadTimeWeeks: 6,
    craneWeightKg: 1640,
    image: '/templates/lylyalder/model-savu.jpg',
    imageAlt:
      'Savu 4-person charred-timber sauna with floor-to-ceiling corner glass perched on helical piers above a northern pine ridge at sunset',
    imageFocus: 'object-center',
    summary:
      'Two-tier floating aspen benches facing seamless 8mm low-iron corner glazing, balanced for ridge-line and lakeside orientation.',
    specs: [
      { label: 'Footprint', value: '2.4 × 2.8 × 2.46 m' },
      { label: 'Glazing System', value: '8 mm Dual-Pane Low-Iron Tempered' },
      { label: 'Heater Core', value: '9.0 kW Harvia Cilindro Wi-Fi' },
      { label: 'Electrical Feed', value: '240V / 50A GFCI' },
      { label: 'Olivine Stone Charge', value: '210 kg Split Diabase' },
      { label: 'Dry Crane Weight', value: '1,640 kg' },
    ],
  },
  {
    id: 'sisu',
    code: '03 · CONTRAST SUITE',
    name: 'Sisu 6-Person Contrast Suite + Plunge',
    subtitle: '3.6 × 2.8 m · Wood / Electric + 3.8 °C Tub',
    capacity: '6 adults',
    footprint: '3.6 × 2.8 m',
    footprintArea: '10.1 m²',
    basePrice: 38500,
    defaultKw: '9.0 kW + 1.5 HP Chiller',
    electricalNote: '240V / 50A + 120V / 15A Chiller',
    stoneChargeKg: 240,
    wallThicknessMm: 48,
    leadTimeWeeks: 8,
    craneWeightKg: 2380,
    image: '/templates/lylyalder/model-sisu.jpg',
    imageAlt:
      'Sisu 6-person black timber sauna cabin beside a recessed stainless and western red cedar cold-plunge deck surrounded by river basalt',
    imageFocus: 'object-center',
    summary:
      'Complete Nordic contrast-therapy deck pairing a six-seat architectural sauna chamber with an integrated 3.8 °C stainless cold-plunge basin.',
    includesPlunge: true,
    specs: [
      { label: 'Suite Footprint', value: '3.6 × 2.8 × 2.52 m + Plunge Apron' },
      { label: 'Cold-Plunge Basin', value: '316L Marine Stainless · 3.8 °C Loop' },
      { label: 'Filtration', value: 'Dual-Stage Ozone + 20-Micron Micron' },
      { label: 'Stove Charge', value: '240 kg Olivine Diabase Column' },
      { label: 'Electrical Feed', value: '240V / 50A + 120V / 15A GFCI' },
      { label: 'Dry Crane Weight', value: '2,380 kg (2-module pick)' },
    ],
  },
];

export const MATERIAL_STAGES: MaterialStage[] = [
  {
    id: 'shou-sugi',
    index: '01',
    title: 'Shou Sugi Ban Exterior Cladding',
    subtitle: 'Kiln-Charred Nordic Spruce · 22 mm Profile',
    specLine: 'Class-A ember-sealed exterior · 40-year rot & snow-load envelope',
    description:
      'Every vertical board is flame-carbonized in our Duluth kiln, wire-brushed along the winter grain, and sealed with cold-pressed tung oil. The resulting carbon armor shrugs off Lake Superior freeze-thaw cycles without stain or chemical preservatives.',
    detailMetric: '0.18 W/m·K thermal envelope · Zero annual restaining',
    image: '/templates/lylyalder/material-macro.jpg',
    imageAlt: 'Macro study of deeply alligator-charred black shou sugi ban spruce cladding',
    cropClass: 'object-[10%_48%] scale-[1.48]',
  },
  {
    id: 'thermo-aspen',
    index: '02',
    title: 'Knotless Thermo-Aspen Benches',
    subtitle: 'Thermally Modified at 212 °C · 42 mm Slats',
    specLine: 'Resin-free clear grain · Low thermal conductivity against bare skin',
    description:
      'Kiln-baked without chemicals to strip sap and equilibrium moisture, Finnish thermo-aspen stays cool to the touch even when chamber air reaches 92 °C. Hidden stainless fasteners leave zero hot metal anywhere on the two-tier seating plane.',
    detailMetric: '6.2% equilibrium moisture · 0 resin pockets',
    image: '/templates/lylyalder/material-macro.jpg',
    imageAlt: 'Macro study of pale silky knotless thermo-aspen sauna bench slats',
    cropClass: 'object-[56%_50%] scale-[1.52]',
  },
  {
    id: 'low-iron-glass',
    index: '03',
    title: '8mm Low-Iron Tempered Glass',
    subtitle: 'Architectural Corner Glazing · Zero Green Cast',
    specLine: 'Dual-pane argon seal · Silicone butt-jointed framing',
    description:
      'Ordinary float glass shifts snow and pine tones green. Our 8mm low-iron structural units remove iron oxide distortion so twilight lakes, cedar reflections, and falling snow read with gallery clarity from the upper bench.',
    detailMetric: '91% visible light transmission · U-value 1.1',
    image: '/templates/lylyalder/material-macro.jpg',
    imageAlt: 'Macro study of 8mm low-iron tempered architectural glass edge catching blue twilight',
    cropClass: 'object-[92%_40%] scale-[1.55]',
  },
  {
    id: 'olivine-diabase',
    index: '04',
    title: 'Split Olivine Diabase Stove Charge',
    subtitle: '240 kg Thermal Mass · Quarried Satakunta, Finland',
    specLine: 'High specific heat capacity · Soft, oxygen-rich löyly vapor',
    description:
      'Dense, split-faced igneous stones store radiant energy deep inside the column heater. When cold ladle water fractures across 320 °C stone faces, steam atomizes softly instead of scorching the air—creating breathable, lingering löyly.',
    detailMetric: '3,050 kg/m³ stone density · 320 °C core surface',
    image: '/templates/lylyalder/stove-olivine-steam.jpg',
    imageAlt: 'Close-up of matte-black sauna stove packed with fractured dark olivine stones releasing steam',
    cropClass: 'object-[46%_56%] scale-[1.08]',
  },
];

export const SITE_INSTALLATIONS: SiteInstallation[] = [
  {
    id: 'duluth-basalt',
    index: '01',
    title: 'North Shore Basalt Ledge',
    location: 'Duluth, Minnesota',
    coordinates: '46.8412° N, 91.9841° W',
    modelName: 'Savu 4-Person Panoramic Glass',
    completedDate: 'October 2025',
    foundation: '6× galvanized 14 cm helical piers anchored into diabase shelf',
    electrical: '240V / 50A GFCI trench feed · 42 m armored burial',
    craneDurationHours: 4.5,
    pierDepthCm: 14,
    ambientWinterC: -26,
    image: '/templates/lylyalder/hero-sauna-dusk.jpg',
    imageAlt: 'Charred-spruce panoramic sauna installed directly on a wet North Shore basalt rock ledge beside Lake Superior at dusk',
    imageFocus: 'object-center',
    architectNote:
      'Pinned 4.2 meters above Lake Superior winter spray without blasting native basalt. Pre-assembled in our Duluth yard and craned over white pines in a single autumn morning.',
    siteConstraints: [
      '18° exposed basalt slope with zero concrete truck access',
      '115 km/h lake-effect gust load rating with recessed hurricane ties',
      'Direct cedar ladder descent into 3.4 °C freshwater cove',
    ],
    deliverables: [
      { label: 'Pier Spec', value: '6× 14 cm Helical Steel' },
      { label: 'Electrical', value: '240V / 50A GFCI' },
      { label: 'Crane Set', value: '4.5 hours (45-ton boom)' },
      { label: 'Heat-Up at -20 °C', value: '41 minutes to 90 °C' },
    ],
  },
  {
    id: 'catskill-hemlock',
    index: '02',
    title: 'Catskill Hemlock Clearing',
    location: 'Phoenicia, New York',
    coordinates: '42.0819° N, 74.3106° W',
    modelName: 'Kuru 2-Person Terrace Cube',
    completedDate: 'January 2026',
    foundation: 'Compacted 30 cm crushed bluestone gravel plinth with cedar curb',
    electrical: 'Off-grid Harvia Wood-Fired M3 + 12V LiFePO4 accent LEDs',
    craneDurationHours: 3.2,
    pierDepthCm: 30,
    ambientWinterC: -17,
    image: '/templates/lylyalder/model-kuru.jpg',
    imageAlt: 'Kuru 2-person charred cedar sauna resting on a compacted gravel clearing surrounded by hemlocks and ferns',
    imageFocus: 'object-[50%_58%]',
    architectNote:
      'Set 65 meters off the main driveway behind a seasonal creek. Because bringing 240V underground risked hemlock root systems, the owner paired Kuru with a Finnish wood-fired firebox.',
    siteConstraints: [
      'Zero utility trenching allowed within 30 m of watershed stream',
      'Compact 3.1 m trail width requiring tracked telehandler placement',
      'Double-wall insulated Class-A chimney clearing snow drifts',
    ],
    deliverables: [
      { label: 'Base Prep', value: '30 cm Crushed Bluestone' },
      { label: 'Electrical', value: 'Off-Grid / 12V Lighting' },
      { label: 'Placement', value: '3.2 hours (Telehandler)' },
      { label: 'Firewood Load', value: '6.5 kg seasoned birch / cycle' },
    ],
  },
  {
    id: 'saimaa-birch',
    index: '03',
    title: 'Saimaa Birch Point',
    location: 'Savonlinna, Finland',
    coordinates: '61.8688° N, 28.8864° E',
    modelName: 'Sisu 6-Person Contrast Suite + Plunge',
    completedDate: 'May 2026',
    foundation: '8× frost-free micropiles supporting floating thermo-pine apron',
    electrical: '400V 3-phase / 16A EU feed + closed-loop 3.8 °C chiller',
    craneDurationHours: 5.8,
    pierDepthCm: 16,
    ambientWinterC: -29,
    image: '/templates/lylyalder/model-sisu.jpg',
    imageAlt: 'Sisu 6-person black timber sauna and recessed stainless cold-plunge deck on a birch-lined lake point in Finland',
    imageFocus: 'object-[50%_52%]',
    architectNote:
      'Engineered for year-round thermal contrast even when lake ice breaks unpredictably in April. The recessed 316L basin holds a steady 3.8 °C three steps from the glass sauna door.',
    siteConstraints: [
      'Barge delivery across narrow archipelago channel',
      'Integrated glycol freeze-protection for -29 °C winters',
      'Dual electric + wood-hearth switching for grid resilience',
    ],
    deliverables: [
      { label: 'Foundation', value: '8× 16 cm Frost Micropiles' },
      { label: 'Electrical', value: '240V / 50A eq. + Chiller' },
      { label: 'Rigging Time', value: '5.8 hours (Barge Crane)' },
      { label: 'Plunge Recovery', value: '3.8 °C constant (±0.2 °C)' },
    ],
  },
];

export const SPEC_SHEETS: Record<SpecSheetDocument['id'], SpecSheetDocument> = {
  piers: {
    id: 'piers',
    code: 'SPEC 01 · FOUNDATION',
    title: 'Helical Pier & Gravel Plinth Guide',
    subtitle: 'Four-season frost-heave footing standards for Kuru, Savu, and Sisu cabins.',
    updated: 'Rev 2026.4 · Duluth Structural Engineering',
    rows: [
      {
        spec: 'Helical Steel Piers (Recommended)',
        value: '4 to 8× 14 cm shafts',
        note: 'Driven below local frost line (120–180 cm); zero excavation or curing delay.',
      },
      {
        spec: 'Compacted Gravel Plinth',
        value: '25–30 cm ¾" clean crushed stone',
        note: 'Geotextile fabric underlayment + pressure-treated perimeter beam. ±6 mm level tolerance.',
      },
      {
        spec: 'Concrete Slab Pad',
        value: '15 cm reinforced 4,000 PSI',
        note: 'Include 1% drainage pitch away from sill plate and 5 cm conduit stub-up.',
      },
      {
        spec: 'Crane & Rigging Clearance',
        value: '3.4 m width · 4.2 m overhead',
        note: 'Cabins arrive pre-assembled with four recessed stainless lifting lugs.',
      },
    ],
    advisory:
      'Every reservation includes a 15-minute video & satellite yard review with our Duluth site engineer before footing work begins.',
  },
  wiring: {
    id: 'wiring',
    code: 'SPEC 02 · ELECTRICAL',
    title: '240V Wiring & Chiller Schedule',
    subtitle: 'Licensed electrician rough-in specifications (UL 875 & NEC Article 680 compliant).',
    updated: 'Rev 2026.4 · UL 875 Listed Assemblies',
    rows: [
      {
        spec: 'Kuru 2P (6.8 kW Electric)',
        value: '240V / 30A 2-Pole GFCI',
        note: '10/2 AWG copper with ground; weatherproof disconnect within sightline.',
      },
      {
        spec: 'Savu 4P & Sisu 6P (9.0 kW Electric)',
        value: '240V / 50A 2-Pole GFCI',
        note: '6/2 AWG copper with ground; hardwired to rear exterior junction box.',
      },
      {
        spec: 'Cold-Plunge 3.8 °C Chiller Loop',
        value: '120V / 15A Dedicated GFCI',
        note: 'Continuous ozone sanitation + titanium heat exchanger; draws 820W active.',
      },
      {
        spec: 'Wood-Fired Off-Grid Package',
        value: '12V DC / Optional 120V 15A',
        note: 'Low-voltage warm 2400K under-bench LEDs run 40+ hours per charge.',
      },
    ],
    advisory:
      'Do not use aluminum wiring on sauna heater feeds. Final torque check is logged during commissioning.',
  },
  stove: {
    id: 'stove',
    code: 'SPEC 03 · THERMAL CARE',
    title: 'Olivine Stone & Timber Care Protocol',
    subtitle: 'Maintaining soft löyly steam quality and exterior charred spruce longevity.',
    updated: 'Rev 2026.4 · Helsinki Hearth Guild',
    rows: [
      {
        spec: 'Stone Charge Refresh',
        value: 'Inspect every 12 months',
        note: 'Rinse dust before first firing; replace fractured diabase stones every 2–3 years.',
      },
      {
        spec: 'Ladle Water Quality',
        value: 'Fresh potable water (< 50 ppm)',
        note: 'Never pour chlorinated pool water or salt water over 320 °C heating elements.',
      },
      {
        spec: 'Interior Thermo-Aspen',
        value: 'Warm water + pH-neutral pine soap',
        note: 'Leave vent intake open 20 minutes post-session so residual heat dries benches.',
      },
      {
        spec: 'Shou Sugi Ban Exterior',
        value: 'Zero annual sealing required',
        note: 'Optional cold-pressed tung oil coat on south-facing walls every 7–10 years.',
      },
    ],
    advisory:
      'Always pre-heat with the intake damper half-open and upper exhaust cracked 15 mm for clean convection circulation.',
  },
};

export function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

export function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

/**
 * Pure thermal cycle telemetry calculation driven by normalized page scroll (0..1)
 * and the global [L] Löyly atmospheric toggle.
 */
export function computeThermalTelemetry(
  scrollProgress: number,
  loylyActive: boolean
): ThermalTelemetry {
  const p = clamp(scrollProgress, 0, 1);

  let tempC: number;
  let humidityPct: number;
  let phase: ThermalTelemetry['phase'];
  let phaseLabel: string;

  if (p < 0.42) {
    const localT = p / 0.42;
    tempC = lerp(92.0, 78.0, localT);
    humidityPct = lerp(18, 44, localT);
    phase = localT < 0.55 ? 'hearth' : 'loyly';
    phaseLabel = phase === 'hearth' ? 'HEARTH' : 'LÖYLY';
  } else if (p < 0.72) {
    const localT = (p - 0.42) / 0.3;
    tempC = lerp(78.0, 24.0, localT);
    humidityPct = lerp(44, 62, localT);
    phase = localT < 0.65 ? 'loyly' : 'plunge';
    phaseLabel = phase === 'loyly' ? 'LÖYLY' : 'PLUNGE';
  } else {
    const localT = (p - 0.72) / 0.28;
    tempC = lerp(24.0, 3.8, localT);
    humidityPct = lerp(62, 78, localT);
    phase = 'plunge';
    phaseLabel = 'PLUNGE';
  }

  // Global [L] Löyly Steam toggle injects live ladle vapor shift
  if (loylyActive) {
    if (phase === 'hearth') {
      tempC = Math.max(78.0, tempC - 6.5);
      humidityPct = Math.min(54, humidityPct + 22);
      phaseLabel = 'LÖYLY STEAM';
    } else if (phase === 'loyly') {
      humidityPct = Math.min(58, humidityPct + 12);
      phaseLabel = 'LÖYLY STEAM';
    } else {
      humidityPct = Math.min(86, humidityPct + 6);
    }
  }

  const roundedTemp = Math.round(tempC * 10) / 10;
  const roundedRh = Math.round(humidityPct);
  // Simplified Magnus-Tetens dew point approximation
  const dewPointC = Math.round((roundedTemp - (100 - roundedRh) / 5) * 10) / 10;

  const shortReadout =
    phase === 'plunge'
      ? `${roundedTemp.toFixed(1)} °C PLUNGE · RECOVERY`
      : `${roundedTemp.toFixed(1)} °C ${phaseLabel} · ${roundedRh}% RH`;

  return {
    phase,
    phaseLabel,
    tempC: roundedTemp,
    humidityPct: roundedRh,
    dewPointC,
    shortReadout,
  };
}

/**
 * Computes Section 2 Thermal Vapor & Heart-Rate Recovery Bench physics from a continuous 0..100 slider.
 * 0 = Dry Finnish (92°C / 18% RH), 50 = Wet Löyly (78°C / 44% RH), 100 = Cold Plunge (3.8°C)
 */
export function computeBenchState(sliderValue: number): BenchPhysicsState {
  const s = clamp(sliderValue, 0, 100);

  let chamberTempC: number;
  let stoneCoreTempC: number;
  let humidityPct: number;
  let heartRateBpm: number;
  let hrvRecoveryMs: number;
  let vaporDensity: number;
  let frostIntensity: number;
  let preset: ThermalPresetId;
  let thermalModeLabel: string;
  let physiologicalNote: string;

  if (s <= 50) {
    const t = s / 50;
    chamberTempC = lerp(92.0, 78.0, t);
    stoneCoreTempC = lerp(320, 295, t);
    humidityPct = lerp(18, 44, t);
    heartRateBpm = lerp(118, 134, t);
    hrvRecoveryMs = lerp(46, 38, t);
    vaporDensity = lerp(0.18, 0.94, t);
    frostIntensity = 0;

    if (s < 24) {
      preset = 'dry';
      thermalModeLabel = 'DRY FINNISH HEARTH';
      physiologicalNote =
        'Radiant cedar dry heat dilates peripheral vessels and initiates heat-shock protein synthesis.';
    } else {
      preset = 'loyly';
      thermalModeLabel = 'WET LÖYLY VAPOR';
      physiologicalNote =
        'Ladle water flashes on 320 °C olivine stones, lifting dew point and accelerating deep perspiration.';
    }
  } else {
    const t = (s - 50) / 50;
    chamberTempC = lerp(78.0, 3.8, t);
    stoneCoreTempC = lerp(295, 18, t);
    humidityPct = lerp(44, 82, t);
    heartRateBpm = lerp(134, 58, t);
    hrvRecoveryMs = lerp(38, 84, t);
    vaporDensity = lerp(0.94, 0.14, t);
    frostIntensity = clamp((t - 0.15) / 0.85, 0, 1);
    preset = s >= 72 ? 'plunge' : 'loyly';
    thermalModeLabel = preset === 'plunge' ? '3.8 °C GLACIAL PLUNGE' : 'TRANSITION COOL-DOWN';
    physiologicalNote =
      preset === 'plunge'
        ? 'Cold immersion triggers rapid vasoconstriction, norepinephrine surge, and parasympathetic rebound.'
        : 'Stepping into cool northern air stabilizes pulse before full cold-water immersion.';
  }

  const roundedTemp = Math.round(chamberTempC * 10) / 10;
  const roundedRh = Math.round(humidityPct);
  const dewPointC = Math.round((roundedTemp - (100 - roundedRh) / 5) * 10) / 10;

  return {
    sliderValue: s,
    preset,
    chamberTempC: roundedTemp,
    stoneCoreTempC: Math.round(stoneCoreTempC),
    humidityPct: roundedRh,
    dewPointC,
    heartRateBpm: Math.round(heartRateBpm),
    hrvRecoveryMs: Math.round(hrvRecoveryMs),
    vaporDensity: Math.round(vaporDensity * 100) / 100,
    frostIntensity: Math.round(frostIntensity * 100) / 100,
    thermalModeLabel,
    physiologicalNote,
  };
}

export function presetToSliderValue(preset: ThermalPresetId): number {
  if (preset === 'dry') return 6;
  if (preset === 'loyly') return 50;
  return 100;
}

export function getCabinById(id: CabinId): CabinModel {
  return CABIN_MODELS.find((m) => m.id === id) ?? CABIN_MODELS[1];
}

export function calculateConfiguration(
  selection: ConfiguratorSelection
): ConfigurationSummary {
  const cabin = getCabinById(selection.cabinId);
  const claddingDelta =
    selection.cladding === 'western-red-cedar' ? CEDAR_CLADDING_DELTA : 0;
  const stoveDelta = selection.stove === 'harvia-wood' ? WOOD_STOVE_DELTA : 0;
  // Sisu already includes its integrated plunge deck; adding plunge deck applies to Kuru & Savu
  const plungeDelta =
    selection.includePlungeDeck && !cabin.includesPlunge ? PLUNGE_DECK_PRICE : 0;

  const totalPrice = cabin.basePrice + claddingDelta + stoveDelta + plungeDelta;

  let ampDrawLabel: string;
  let breakerSpec: string;

  if (selection.stove === 'harvia-wood') {
    if (selection.includePlungeDeck || cabin.includesPlunge) {
      ampDrawLabel = 'Off-Grid + 15A';
      breakerSpec = 'Wood-fired hearth · 120V / 15A GFCI for 3.8 °C chiller';
    } else {
      ampDrawLabel = 'Off-Grid';
      breakerSpec = 'Zero 240V wiring · 12V LiFePO4 warm interior LEDs included';
    }
  } else if (cabin.id === 'kuru') {
    ampDrawLabel = selection.includePlungeDeck ? '30A + 15A' : '30A';
    breakerSpec = selection.includePlungeDeck
      ? '240V / 30A GFCI stove + 120V / 15A chiller feed'
      : '240V / 30A dedicated 2-pole GFCI circuit';
  } else {
    ampDrawLabel = '50A';
    breakerSpec =
      selection.includePlungeDeck || cabin.includesPlunge
        ? '240V / 50A GFCI stove + 120V / 15A chiller loop'
        : '240V / 50A dedicated 2-pole GFCI circuit';
  }

  return {
    basePrice: cabin.basePrice,
    claddingDelta,
    stoveDelta,
    plungeDelta,
    totalPrice,
    ampDrawLabel,
    breakerSpec,
    estimatedLeadWeeks:
      cabin.leadTimeWeeks + (selection.includePlungeDeck && !cabin.includesPlunge ? 1 : 0),
    stoneMassKg: cabin.stoneChargeKg,
  };
}

export function calculateBagSubtotal(items: BagItem[]): number {
  return items.reduce((sum, item) => {
    const summary = calculateConfiguration({
      cabinId: item.cabinId,
      cladding: item.cladding,
      stove: item.stove,
      includePlungeDeck: item.includePlungeDeck,
    });
    return sum + summary.totalPrice * item.quantity;
  }, 0);
}

export function validateReservationForm(
  input: ReservationFormInput
): ReservationValidationResult {
  const errors: Partial<Record<keyof ReservationFormInput, string>> = {};
  const trimmedName = input.fullName.trim();
  const trimmedEmail = input.email.trim();
  const trimmedPostal = input.postalCode.trim();

  if (trimmedName.length < 2) {
    errors.fullName = 'Please enter your full name for the site dossier.';
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  if (!emailPattern.test(trimmedEmail)) {
    errors.email = 'Enter a valid email address so we can send CAD footings.';
  }

  if (trimmedPostal.length < 3) {
    errors.postalCode = 'Enter your ZIP or postal code for frost-line sizing.';
  }

  if (!input.siteAccess.trim()) {
    errors.siteAccess = 'Select your yard crane or access condition.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function generateBuildTicketCode(
  cabinId: CabinId,
  postalCode: string
): string {
  const digits = postalCode.replace(/\D/g, '');
  const numericSeed =
    digits.length >= 3
      ? parseInt(digits.slice(-3), 10)
      : 419;
  const offset = cabinId === 'kuru' ? 11 : cabinId === 'savu' ? 0 : 27;
  const serial = ((numericSeed + offset) % 899) + 100;
  return `LA-2026-${serial}`;
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(amount);
}
