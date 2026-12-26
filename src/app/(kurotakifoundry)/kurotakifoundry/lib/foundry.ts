export type PatinaId = 'raw-cast' | 'smoked-ochre' | 'verdigris-sea' | 'obsidian-wax';

export type CommissionCategory = 'all' | 'facade' | 'acoustic' | 'residence';

export interface ApertureChapter {
  id: string;
  index: string;
  shortLabel: string;
  title: string;
  subtitle: string;
  description: string;
  alloyNote: string;
  image: string;
  imageAlt: string;
  range: [number, number];
  startTempC: number;
  endTempC: number;
}

export interface PatinaFinish {
  id: PatinaId;
  name: string;
  japaneseName: string;
  alloy: string;
  ratio: string;
  curingTime: string;
  maintenance: string;
  coastalLifespan: string;
  description: string;
  bladeGradient: string;
  bladeEdge: string;
  surfaceHex: string;
  highlightHex: string;
  shadowTint: string;
  reflectance: number; // 0.1 - 0.6
  code: string;
}

export interface CommissionWork {
  id: string;
  accessionNo: string;
  title: string;
  location: string;
  year: string;
  category: Exclude<CommissionCategory, 'all'>;
  categoryLabel: string;
  architect: string;
  dimensions: string;
  patinaId: PatinaId;
  alloyFormula: string;
  performanceLabel: string;
  performanceValue: string;
  image: string;
  imageAlt: string;
  aspectClass: string;
  summary: string;
  provenance: string;
  technicalNotes: string[];
}

export interface DossierFormInput {
  fullName: string;
  email: string;
  practice: string;
  projectType: string;
  patinaId: PatinaId;
  timeline: string;
  notes: string;
}

export interface DossierFormErrors {
  fullName?: string;
  email?: string;
  projectType?: string;
}

export interface SavedDossierRequest extends DossierFormInput {
  reference: string;
  submittedAt: string;
}

export interface ApertureState {
  progress: number;
  activeChapterIndex: 0 | 1 | 2;
  chapterProgress: number;
  temperatureC: number;
  bladeAngleDeg: number;
  openingRatio: number;
  openingPercent: number;
  seamSplitPercent: number;
  warmth: number;
}

export interface DaylightStudyResult {
  hour: number;
  formattedTime: string;
  solarElevationDeg: number;
  bladePitchDeg: number;
  lightTransmissionPct: number;
  shadowOffsetPx: number;
  shadowOpacity: number;
  colorTempK: number;
  lightLabel: string;
  ambientHex: string;
  beamHex: string;
}

export const APERTURE_CHAPTERS: ApertureChapter[] = [
  {
    id: 'chapter-pour',
    index: '01',
    shortLabel: 'The Pour',
    title: 'Molten bronze meets volcanic sand.',
    subtitle: 'Kanazawa Kiln · 1,180°C',
    description: 'Hand-poured copper and tin into black Ishikawa sand.',
    alloyNote: '88 Cu · 10 Sn · 2 Zn',
    image: '/templates/kurotakifoundry/foundry-molten-pour.jpg',
    imageAlt:
      'Master foundry worker pouring incandescent molten bronze from a graphite crucible into a dark sand-cast mold.',
    range: [0, 0.34],
    startTempC: 1180,
    endTempC: 890,
  },
  {
    id: 'chapter-mold',
    index: '02',
    shortLabel: 'The Mold',
    title: 'Carved before the metal cools.',
    subtitle: 'Hand-Dressed Channels · ±0.4 mm',
    description: 'Brass trowels cut shadow edges directly into cedar flasks.',
    alloyNote: 'Seasoned cedar · Sifted black sand',
    image: '/templates/kurotakifoundry/artisan-sand-mold.jpg',
    imageAlt:
      'Craftsperson hands refining sharp geometric grooves inside a black volcanic sand-casting mold with a brass trowel.',
    range: [0.34, 0.68],
    startTempC: 890,
    endTempC: 140,
  },
  {
    id: 'chapter-daylight',
    index: '03',
    shortLabel: 'Daylight',
    title: 'Heavy metal balanced like air.',
    subtitle: 'Kinetic Louvers · 63% Heat Cut',
    description: 'Pivoting fins turn harsh sun into calm gallery shadow.',
    alloyNote: 'Counterweighted solar tracking',
    image: '/templates/kurotakifoundry/museum-daylight-gallery.jpg',
    imageAlt:
      'Quiet brutalist concrete museum gallery illuminated by sharp golden stripes cast through towering bronze louver shutters.',
    range: [0.68, 1],
    startTempC: 140,
    endTempC: 22,
  },
];

export const PATINA_FINISHES: PatinaFinish[] = [
  {
    id: 'raw-cast',
    name: 'Raw Sand-Cast',
    japaneseName: 'Suna-Hada',
    alloy: 'Architectural Tin Bronze',
    ratio: '88 Cu / 10 Sn / 2 Zn',
    curingTime: 'Air-stabilized · 14 days',
    maintenance: 'Self-weathering; no lacquer',
    coastalLifespan: '45+ years',
    description: 'Unsealed volcanic mold grain that softens direct glare.',
    bladeGradient: 'linear-gradient(110deg, #4b3827 0%, #8f6c47 45%, #37281b 100%)',
    bladeEdge: '#b79263',
    surfaceHex: '#6e5236',
    highlightHex: '#c69e6d',
    shadowTint: 'rgba(34, 24, 15, 0.56)',
    reflectance: 0.42,
    code: 'RC',
  },
  {
    id: 'smoked-ochre',
    name: 'Smoked Ochre',
    japaneseName: 'Ibushi-Ōdo',
    alloy: 'Warm Architectural Bronze',
    ratio: '86 Cu / 9 Sn / 5 Zn',
    curingTime: 'Kiln-fumed · 6 torch passes',
    maintenance: 'Annual beeswax wipe on interiors',
    coastalLifespan: '40+ years',
    description: 'Rice-straw fumed ochre tuned for timber and limestone.',
    bladeGradient: 'linear-gradient(110deg, #5d361d 0%, #b56d38 44%, #3c2212 100%)',
    bladeEdge: '#d78f56',
    surfaceHex: '#8d5128',
    highlightHex: '#dc9359',
    shadowTint: 'rgba(42, 23, 12, 0.54)',
    reflectance: 0.48,
    code: 'SO',
  },
  {
    id: 'verdigris-sea',
    name: 'Verdigris Sea',
    japaneseName: 'Rokushō',
    alloy: 'Marine Phosphor Bronze',
    ratio: '90 Cu / 8 Sn / 0.3 P',
    curingTime: 'Salt-mist cured · 28 days',
    maintenance: 'Zero recoating required',
    coastalLifespan: '60+ years',
    description: 'Salt-mist mineral oxidation built for coastal wind.',
    bladeGradient: 'linear-gradient(110deg, #273e3a 0%, #557b72 48%, #1d2d2a 100%)',
    bladeEdge: '#80a89e',
    surfaceHex: '#3f6159',
    highlightHex: '#86b2a6',
    shadowTint: 'rgba(18, 32, 29, 0.55)',
    reflectance: 0.31,
    code: 'VS',
  },
  {
    id: 'obsidian-wax',
    name: 'Obsidian Wax',
    japaneseName: 'Kuro-Urushi',
    alloy: 'Dense Bell Bronze',
    ratio: '82 Cu / 16 Sn / 2 Ni',
    curingTime: 'Hot ferric nitrate · 3 coats',
    maintenance: 'Buffed microcrystalline wax',
    coastalLifespan: '50+ years',
    description: 'Deep iron-black surface absorbing harsh midday glare.',
    bladeGradient: 'linear-gradient(110deg, #1b1917 0%, #443b33 48%, #12100e 100%)',
    bladeEdge: '#7b6855',
    surfaceHex: '#28231e',
    highlightHex: '#7d6a56',
    shadowTint: 'rgba(10, 9, 8, 0.68)',
    reflectance: 0.19,
    code: 'OW',
  },
];

export const COMMISSIONS: CommissionWork[] = [
  {
    id: 'komatsu-gallery',
    accessionNo: 'KTF.2025.01',
    title: 'Komatsu Light Pavilion',
    location: 'Ishikawa',
    year: '2025',
    category: 'facade',
    categoryLabel: 'Facade System',
    architect: 'Morimoto & Partners',
    dimensions: '14.2 m × 28.0 m · 84 fins',
    patinaId: 'smoked-ochre',
    alloyFormula: '86 Cu / 9 Sn / 5 Zn · Hollow sand cast',
    performanceLabel: 'Solar Heat Cut',
    performanceValue: '63% peak summer cut',
    image: '/templates/kurotakifoundry/museum-daylight-gallery.jpg',
    imageAlt:
      'Concrete gallery hall crossed by golden light cast through Komatsu Light Pavilion bronze fins.',
    aspectClass: 'aspect-[16/10]',
    summary:
      'Pivoting daylight louvers sweeping 115 degrees to bathe a concrete archive wing in seasonal shadow.',
    provenance: 'Commissioned for the permanent ceramic & timber archive, delivered in 16 weeks.',
    technicalNotes: [
      '4.8 m fins balanced on sealed marine bronze bearings',
      'Acoustically damped hollow rib eliminates wind whistle up to 38 m/s',
      'Integrated drip lip protects concrete elevations from runoff',
    ],
  },
  {
    id: 'enryaku-bell',
    accessionNo: 'KTF.2024.08',
    title: 'Silent Courtyard Bell',
    location: 'Kyoto',
    year: '2024',
    category: 'acoustic',
    categoryLabel: 'Acoustic Bell',
    architect: 'Takahashi Landscape Studio',
    dimensions: '1.65 m Ø × 2.18 m · 2,480 kg',
    patinaId: 'verdigris-sea',
    alloyFormula: '78 Cu / 22 Sn · Tuned bell bronze',
    performanceLabel: 'Resonance',
    performanceValue: '64 Hz · 58 s decay',
    image: '/templates/kurotakifoundry/acoustic-temple-bell.jpg',
    imageAlt:
      'Contemporary sand-cast bronze acoustic bell suspended over a shallow black reflecting pool.',
    aspectClass: 'aspect-[4/3]',
    summary:
      'Single-pour bell suspended beneath charred cedar with a mineral sea-salt verdigris rim.',
    provenance: 'Private contemplation sanctuary outside Sakyo Ward, Kyoto.',
    technicalNotes: [
      'Tuned wall taper from 142 mm at sound bow to 68 mm at shoulder',
      'Forged silicon-bronze shackles isolate frame vibration',
      '58-second fundamental decay across shallow black courtyard water',
    ],
  },
  {
    id: 'noto-cliff-house',
    accessionNo: 'KTF.2026.02',
    title: 'Noto Headland Residence',
    location: 'Noto Peninsula',
    year: '2026',
    category: 'residence',
    categoryLabel: 'Coastal Residence',
    architect: 'Aoki Spatial Works',
    dimensions: '21.6 m × 6.4 m · 18 screens',
    patinaId: 'raw-cast',
    alloyFormula: '90 Cu / 8 Sn / 0.3 P · Marine bronze',
    performanceLabel: 'Coastal Rating',
    performanceValue: '60 yr salt-mist rating',
    image: '/templates/kurotakifoundry/coastal-residence-facade.jpg',
    imageAlt:
      'Cliffside modern residence wrapped in folding bronze louver screens glowing warmly above the misty sea.',
    aspectClass: 'aspect-[4/3]',
    summary:
      'Bifold storm shutters sheltering cliffside glazing from winter gales and opening like lanterns at dusk.',
    provenance: 'Private residence perched 42 m above the western headland.',
    technicalNotes: [
      'Concealed stainless tension pins allow single-hand folding in ocean wind',
      'Continuous bronze drip threshold clears winter sleet past limestone plinth',
      'Unsealed matte skin deepens warmer each autumn in salt air',
    ],
  },
  {
    id: 'kanazawa-colonnade',
    accessionNo: 'KTF.2023.11',
    title: 'Foundry Street Colonnade',
    location: 'Kanazawa',
    year: '2023',
    category: 'facade',
    categoryLabel: 'Facade System',
    architect: 'Kurotaki Internal Atelier',
    dimensions: '34.0 m × 9.2 m · 112 fins',
    patinaId: 'obsidian-wax',
    alloyFormula: '82 Cu / 16 Sn / 2 Ni · Cast screen',
    performanceLabel: 'Cast Tolerance',
    performanceValue: '±0.4 mm tolerance',
    image: '/templates/kurotakifoundry/hero-bronze-louvers.jpg',
    imageAlt:
      'Tall dark vertical sand-cast bronze louver facade catching a narrow beam of late-afternoon amber sunlight.',
    aspectClass: 'aspect-[16/10]',
    summary:
      'West-facing architectural weathering wall along the Asano River measuring decade-long patina shift.',
    provenance: 'Permanent architectural screen at Kurotaki Foundry headquarters.',
    technicalNotes: [
      '280 mm fin depth clips low west sun while preserving oblique views',
      'Ferric-nitrate obsidian finish eliminates specular street glare',
      'Modular cleat brackets permit archival sample plate inspection',
    ],
  },
];

export const FOUNDRY_METRICS = [
  { value: '1928', label: 'Founded in Kanazawa' },
  { value: '±0.4 mm', label: 'Cast tolerance' },
  { value: '63%', label: 'Solar heat cut' },
  { value: '60 yr', label: 'Coastal patina life' },
];

export function clamp01(value: number): number {
  if (Number.isNaN(value)) return 0;
  return Math.max(0, Math.min(1, value));
}

export function lerp(start: number, end: number, t: number): number {
  return start + (end - start) * clamp01(t);
}

/**
 * Computes continuous scroll choreography state for the pinned Kinetic Aperture section.
 */
export function computeApertureState(rawProgress: number): ApertureState {
  const progress = clamp01(rawProgress);
  const activeChapterIndex: 0 | 1 | 2 =
    progress < 0.34 ? 0 : progress < 0.68 ? 1 : 2;
  const chapter = APERTURE_CHAPTERS[activeChapterIndex];
  const [start, end] = chapter.range;
  const chapterProgress = clamp01((progress - start) / Math.max(0.0001, end - start));

  const temperatureC = Math.round(
    lerp(chapter.startTempC, chapter.endTempC, chapterProgress)
  );

  let openingRatio: number;
  if (progress < 0.22) {
    openingRatio = lerp(0.14, 0.92, progress / 0.22);
  } else if (progress < 0.38) {
    openingRatio = lerp(0.92, 0.48, (progress - 0.22) / 0.16);
  } else if (progress < 0.56) {
    openingRatio = lerp(0.48, 0.88, (progress - 0.38) / 0.18);
  } else if (progress < 0.72) {
    openingRatio = lerp(0.88, 0.36, (progress - 0.56) / 0.16);
  } else {
    openingRatio = lerp(0.36, 1, (progress - 0.72) / 0.28);
  }

  const bladeAngleDeg = Math.round(lerp(4, 78, openingRatio) * 10) / 10;
  const openingPercent = Math.round(openingRatio * 100);
  const seamSplitPercent = Math.round(lerp(0, 100, openingRatio));
  const warmth = Math.round(lerp(1, 0.32, progress) * 100) / 100;

  return {
    progress,
    activeChapterIndex,
    chapterProgress,
    temperatureC,
    bladeAngleDeg,
    openingRatio,
    openingPercent,
    seamSplitPercent,
    warmth,
  };
}

/**
 * Computes physical daylight shadow behavior for the interactive Patina & Louver study.
 */
export function computeDaylightStudy(
  rawHour: number,
  finishId: PatinaId
): DaylightStudyResult {
  const hour = Math.max(6, Math.min(18, rawHour));
  const finish =
    PATINA_FINISHES.find((item) => item.id === finishId) ?? PATINA_FINISHES[0];

  const normalizedArc = (hour - 6) / 12;
  const solarCurve = Math.sin(normalizedArc * Math.PI);
  const solarElevationDeg = Math.round(8 + solarCurve * 64);
  const bladePitchDeg = Math.round((normalizedArc - 0.5) * 96);

  const baseTransmission = 18 + solarCurve * 44;
  const lightTransmissionPct = Math.round(
    Math.min(82, baseTransmission + finish.reflectance * 22)
  );

  const shadowOffsetPx = Math.round((0.5 - normalizedArc) * 180);
  const shadowOpacity = Math.round((0.35 + solarCurve * 0.38) * 100) / 100;
  const colorTempK = Math.round(2900 + solarCurve * 2500);

  let lightLabel = 'High Zenith';
  if (hour < 8.5) lightLabel = 'First Light';
  else if (hour < 10.5) lightLabel = 'Morning Oblique';
  else if (hour < 14) lightLabel = 'High Zenith';
  else if (hour < 16.5) lightLabel = 'Warm Afternoon';
  else lightLabel = 'Low Amber Dusk';

  const hoursInt = Math.floor(hour);
  const minutesInt = Math.round((hour - hoursInt) * 60);
  const formattedTime = `${String(hoursInt).padStart(2, '0')}:${String(
    minutesInt
  ).padStart(2, '0')}`;

  const ambientHex =
    solarCurve > 0.72 ? '#EAE4DA' : solarCurve > 0.38 ? '#E6DDD0' : '#D9CCBD';
  const beamHex =
    solarCurve > 0.72
      ? 'rgba(255, 244, 224, 0.72)'
      : solarCurve > 0.38
        ? 'rgba(244, 206, 152, 0.68)'
        : 'rgba(222, 146, 78, 0.62)';

  return {
    hour,
    formattedTime,
    solarElevationDeg,
    bladePitchDeg,
    lightTransmissionPct,
    shadowOffsetPx,
    shadowOpacity,
    colorTempK,
    lightLabel,
    ambientHex,
    beamHex,
  };
}

export function filterCommissions(
  commissions: CommissionWork[],
  category: CommissionCategory
): CommissionWork[] {
  if (category === 'all') return commissions;
  return commissions.filter((work) => work.category === category);
}

export function validateDossierForm(input: DossierFormInput): {
  valid: boolean;
  errors: DossierFormErrors;
} {
  const errors: DossierFormErrors = {};

  if (!input.fullName.trim() || input.fullName.trim().length < 2) {
    errors.fullName = 'Enter your full name.';
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!input.email.trim()) {
    errors.email = 'Enter a studio or work email address.';
  } else if (!emailPattern.test(input.email.trim())) {
    errors.email = 'Enter a valid email address.';
  }

  if (!input.projectType.trim()) {
    errors.projectType = 'Select a project typology.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function generateDossierRef(sequence: number, patinaId: PatinaId): string {
  const finish =
    PATINA_FINISHES.find((item) => item.id === patinaId) ?? PATINA_FINISHES[0];
  const seq = String(Math.max(1, sequence)).padStart(2, '0');
  return `KTF-2026-${finish.code}${seq}`;
}
