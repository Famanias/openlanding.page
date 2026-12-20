export type CollectionFilter =
  | 'all'
  | 'original'
  | 'quick-ship'
  | 'motifs'
  | 'brick-murals';

export type ShapeId =
  | 'field-3x6'
  | 'field-2x8'
  | 'hex-3'
  | 'ogee-drop'
  | 'star-cross'
  | 'chaine-homme';

export type GlazeId =
  | 'monterey-celadon'
  | 'aromas-terracotta'
  | 'warm-alabaster'
  | 'salinas-cobalt'
  | 'dry-bisque-crackle'
  | 'kiln-carbon-matte'
  | 'kiln-mist'
  | 'specialty-mural';

export type GroutId = 'warm-alabaster' | 'bisque-sand' | 'kiln-charcoal';

export type ColorLevel = 1 | 2 | 3;

export type VariationLevel = 1 | 2 | 3 | 4;

export type ShippingRegion = 'continental-us' | 'ak-hi-ca';

export type PlateId =
  | 'hero-aromas-kiln-studio'
  | 'spec-glaze-warm-alabaster'
  | 'tile-monterey-celadon-kiln'
  | 'tile-ogee-cobalt'
  | 'tile-hex-crackle'
  | 'tile-star-terracotta'
  | 'tile-brick-mist'
  | 'tile-chaine-carbon'
  | 'tile-specialty-mural'
  | 'kiln-clay'
  | 'kiln-extrude'
  | 'kiln-spray'
  | 'kiln-fire'
  | 'spec-pac-heights'
  | 'spec-austin-bath'
  | 'spec-big-sur-hearth'
  | 'spec-sf-tasting'
  | 'studio-aromas-trade';

export const GLAZE_FALLBACK_PLATE_MAP: Record<GlazeId, PlateId | undefined> = {
  'monterey-celadon': 'tile-monterey-celadon-kiln',
  'aromas-terracotta': 'tile-star-terracotta',
  'warm-alabaster': 'spec-glaze-warm-alabaster',
  'salinas-cobalt': 'tile-ogee-cobalt',
  'dry-bisque-crackle': 'tile-hex-crackle',
  'kiln-carbon-matte': 'tile-chaine-carbon',
  'kiln-mist': 'tile-brick-mist',
  'specialty-mural': 'tile-specialty-mural',
};

export interface TileSpecimen {
  id: string;
  plateId: PlateId;
  name: string;
  shapeLabel: string;
  shapeId: ShapeId;
  glazeId: GlazeId;
  colorLevel: ColorLevel | null;
  colorLevelLabel: string;
  priceLabel: string;
  unitPrice: number;
  variationRating: string;
  variationDefault: VariationLevel;
  leadTimeLabel: string;
  isQuickShip: boolean;
  isCrazing: boolean;
  notes: string[];
  categories: CollectionFilter[];
  spanClass: 'tile-span-anchor' | 'tile-span-tall' | 'tile-span-wide' | 'tile-span-std';
  actionKind: 'spec' | 'trade';
  imagePrompt: string;
  ariaLabel: string;
  defaultGrout: GroutId;
}

export interface ShapeOption {
  id: ShapeId;
  label: string;
  dimensions: string;
  basePriceL1: number;
  isQuickShipEligible: boolean;
  leadTimeLabel: string;
  isMotif: boolean;
}

export interface GlazeOption {
  id: GlazeId;
  name: string;
  colorLevel: ColorLevel;
  colorLevelCode: 'L1' | 'L2' | 'L3';
  defaultVariation: VariationLevel;
  isCrazing: boolean;
  isQuickShip: boolean;
  cssBaseVar: string;
  cssDeepVar: string;
  cssLightVar: string;
  summary: string;
}

export interface GroutOption {
  id: GroutId;
  label: string;
  cssVar: string;
  isDarkContrasting: boolean;
}

export interface SampleSwatch {
  id: string;
  glazeId: GlazeId;
  glazeName: string;
  shapeLabel: string;
  colorLevelCode: 'L1' | 'L2' | 'L3' | 'Custom';
}

export interface TileScopeLot {
  id: string;
  shapeId: ShapeId;
  shapeLabel: string;
  glazeId: GlazeId;
  glazeName: string;
  colorLevelCode: 'L1' | 'L2' | 'L3';
  variation: VariationLevel;
  groutLabel: string;
  widthFt: number;
  heightFt: number;
  netSqFt: number;
  orderableSqFt: number;
  unitPrice: number;
  tileSubtotal: number;
  leadTimeLabel: string;
  isCrazing: boolean;
}

export interface KilnStage {
  number: string;
  title: string;
  detail: string;
  plateId: PlateId;
  imagePrompt: string;
  ariaLabel: string;
}

export interface LedgerRow {
  parameter: string;
  specification: string;
  specificationIsMono?: boolean;
  unitOrTier: string;
  unitIsPrice?: boolean;
  installationNote: string;
}

export interface SpecDossier {
  id: string;
  title: string;
  plateId: PlateId;
  rowGroup: 'a' | 'b';
  imagePrompt: string;
  ariaLabel: string;
  summaryTags: string[];
  shapeId: ShapeId;
  shapeLabel: string;
  glazeName: string;
  colorLevelCode: 'L1' | 'L2' | 'L3';
  variationRating: string;
  groutPairing: string;
  groutId: GroutId;
  glazeId: GlazeId;
  firingNote: string;
  installationNote: string;
  swatches: SampleSwatch[];
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface SearchEntry {
  id: string;
  group: 'Glazes and shapes' | 'Kiln specs and pricing' | 'Showrooms and programs';
  title: string;
  detail: string;
  keywords: string;
  targetSection: string;
  loadSpec?: {
    shapeId: ShapeId;
    glazeId: GlazeId;
    variation: VariationLevel;
    groutId: GroutId;
  };
}

export const FILTER_OPTIONS: { id: CollectionFilter; label: string; rangeLabel: string }[] = [
  { id: 'all', label: 'All stock', rangeLabel: '$43 to $96/sq ft' },
  { id: 'original', label: 'Original Ceramic', rangeLabel: '$43 to $53/sq ft' },
  { id: 'quick-ship', label: 'Quick Ship', rangeLabel: '$43 to $45/sq ft' },
  { id: 'motifs', label: 'Motifs', rangeLabel: '$48 to $73/sq ft' },
  { id: 'brick-murals', label: 'Brick and murals', rangeLabel: '$45 to $96/sq ft' },
];

export const BENTO_TILES: TileSpecimen[] = [
  {
    id: 'monterey-celadon-3x6',
    plateId: 'tile-monterey-celadon-kiln',
    name: 'Monterey Celadon',
    shapeLabel: '3×6 Field',
    shapeId: 'field-3x6',
    glazeId: 'monterey-celadon',
    colorLevel: 1,
    colorLevelLabel: 'Color Level 1',
    priceLabel: '$43/sq ft',
    unitPrice: 43,
    variationRating: 'V3 Moderate',
    variationDefault: 3,
    leadTimeLabel: 'Quick Ship 3 to 5 business days',
    isQuickShip: true,
    isCrazing: false,
    notes: ['$43/sq ft', 'V3 Moderate', 'Quick Ship 3 to 5 days'],
    categories: ['original', 'quick-ship'],
    spanClass: 'tile-span-anchor',
    actionKind: 'spec',
    defaultGrout: 'warm-alabaster',
    imagePrompt:
      'Editorial studio close-up of handmade glossy Monterey Celadon 3x6 extruded ceramic tiles cooling on a scarred silicon-carbide kiln shelf beside raw unglazed Aromas granite clay bisque tiles, natural window light revealing subtle 1/16 inch edge undulation and pooled mineral glaze, no text.',
    ariaLabel:
      'Monterey Celadon 3 by 6 field tile plate showing running-bond glossy celadon ceramic courses beside raw bisque clay edge',
  },
  {
    id: 'salinas-cobalt-ogee',
    plateId: 'tile-ogee-cobalt',
    name: 'Salinas Cobalt',
    shapeLabel: 'Ogee Drop',
    shapeId: 'ogee-drop',
    glazeId: 'salinas-cobalt',
    colorLevel: 2,
    colorLevelLabel: 'Color Level 2',
    priceLabel: '$58/sq ft',
    unitPrice: 58,
    variationRating: 'V4 High drift',
    variationDefault: 4,
    leadTimeLabel: 'Made-to-Order 4 to 6 weeks',
    isQuickShip: false,
    isCrazing: false,
    notes: ['$58/sq ft', 'V4 High drift', '4 to 6 weeks'],
    categories: ['motifs'],
    spanClass: 'tile-span-tall',
    actionKind: 'spec',
    defaultGrout: 'bisque-sand',
    imagePrompt:
      'Studio daylight macro photograph on raw limestone showing interlocking Ogee Drop ceramic tiles in deep Salinas Cobalt mineral glaze with rich kiln drift and chamfered edges, no text.',
    ariaLabel:
      'Salinas Cobalt Ogee Drop tile plate showing interlocking teardrop ceramic geometry with high kiln variation',
  },
  {
    id: 'dry-bisque-crackle-hex',
    plateId: 'tile-hex-crackle',
    name: 'Dry Bisque Crackle',
    shapeLabel: '3″ Hexagon',
    shapeId: 'hex-3',
    glazeId: 'dry-bisque-crackle',
    colorLevel: 2,
    colorLevelLabel: 'Color Level 2',
    priceLabel: '$48/sq ft',
    unitPrice: 48,
    variationRating: 'V2 Slight',
    variationDefault: 2,
    leadTimeLabel: 'Made-to-Order 4 to 6 weeks',
    isQuickShip: false,
    isCrazing: true,
    notes: ['$48/sq ft', 'V2 Slight', 'Intentional crazing'],
    categories: ['motifs'],
    spanClass: 'tile-span-std',
    actionKind: 'spec',
    defaultGrout: 'kiln-charcoal',
    imagePrompt:
      'Studio daylight macro photograph of 3 inch hexagon ceramic tiles glazed in warm Dry Bisque Crackle showing fine intentional crazing hairlines and handmade bisque chamfers, no text.',
    ariaLabel:
      'Dry Bisque Crackle 3 inch hexagon tile plate showing honeycomb bond with fine intentional crackle lines',
  },
  {
    id: 'aromas-terracotta-star-cross',
    plateId: 'tile-star-terracotta',
    name: 'Aromas Terracotta',
    shapeLabel: 'Star & Cross',
    shapeId: 'star-cross',
    glazeId: 'aromas-terracotta',
    colorLevel: 2,
    colorLevelLabel: 'Color Level 2',
    priceLabel: '$64/sq ft',
    unitPrice: 64,
    variationRating: 'V3 Moderate',
    variationDefault: 3,
    leadTimeLabel: 'Made-to-Order 4 to 6 weeks',
    isQuickShip: false,
    isCrazing: false,
    notes: ['$64/sq ft', 'V3 Moderate', '4 to 6 weeks'],
    categories: ['motifs'],
    spanClass: 'tile-span-std',
    actionKind: 'spec',
    defaultGrout: 'warm-alabaster',
    imagePrompt:
      'Studio daylight macro photograph of handmade Star and Cross ceramic tiles glazed in warm Aromas Terracotta over granite clay body, crisp architectural mortar joints, no text.',
    ariaLabel:
      'Aromas Terracotta Star and Cross tile plate showing warm terracotta geometric tessellation',
  },
  {
    id: 'kiln-mist-thin-brick',
    plateId: 'tile-brick-mist',
    name: 'Kiln Mist',
    shapeLabel: 'Glazed Thin Brick',
    shapeId: 'field-2x8',
    glazeId: 'kiln-mist',
    colorLevel: 1,
    colorLevelLabel: 'Color Level 1',
    priceLabel: '$45/sq ft',
    unitPrice: 45,
    variationRating: 'V3 Moderate',
    variationDefault: 3,
    leadTimeLabel: 'Quick Ship 3 to 5 business days',
    isQuickShip: true,
    isCrazing: false,
    notes: ['$45/sq ft', 'V3 Moderate', 'Quick Ship 3 to 5 days'],
    categories: ['quick-ship', 'brick-murals'],
    spanClass: 'tile-span-wide',
    actionKind: 'spec',
    defaultGrout: 'bisque-sand',
    imagePrompt:
      'Wide editorial daylight studio photograph of extruded Glazed Thin Brick in pale Kiln Mist arranged in stretcher bond showing rough kiln-fired brick edges and matte mineral glaze, no text.',
    ariaLabel:
      'Kiln Mist glazed thin brick plate showing wide stretcher-bond architectural brick courses',
  },
  {
    id: 'kiln-carbon-chaine-homme',
    plateId: 'tile-chaine-carbon',
    name: 'Kiln Carbon Matte',
    shapeLabel: 'Chaine Homme',
    shapeId: 'chaine-homme',
    glazeId: 'kiln-carbon-matte',
    colorLevel: 3,
    colorLevelLabel: 'Color Level 3',
    priceLabel: '$73/sq ft',
    unitPrice: 73,
    variationRating: 'V1 Uniform',
    variationDefault: 1,
    leadTimeLabel: 'Made-to-Order 4 to 6 weeks',
    isQuickShip: false,
    isCrazing: false,
    notes: ['$73/sq ft', 'V1 Uniform', '4 to 6 weeks'],
    categories: ['motifs'],
    spanClass: 'tile-span-std',
    actionKind: 'spec',
    defaultGrout: 'kiln-charcoal',
    imagePrompt:
      'Macro studio photograph of interlocking Chaine Homme ceramic tiles in deep Kiln Carbon Matte glaze on raw limestone showing sharp satin edges, no text.',
    ariaLabel:
      'Kiln Carbon Matte Chaine Homme tile plate showing interlocking faceted dark ceramic geometry',
  },
  {
    id: 'specialty-glazes-murals',
    plateId: 'tile-specialty-mural',
    name: 'Specialty Glazes and Murals',
    shapeLabel: 'Handpainted Ceramic',
    shapeId: 'field-3x6',
    glazeId: 'specialty-mural',
    colorLevel: null,
    colorLevelLabel: 'Custom Cone-5 batch',
    priceLabel: '$72 to $96/sq ft',
    unitPrice: 72,
    variationRating: 'Custom Cone-5 batch',
    variationDefault: 3,
    leadTimeLabel: 'Made-to-Order 4 to 6 weeks',
    isQuickShip: false,
    isCrazing: false,
    notes: ['$72 to $96/sq ft', 'Custom Cone-5', '4 to 6 weeks'],
    categories: ['brick-murals'],
    spanClass: 'tile-span-std',
    actionKind: 'trade',
    defaultGrout: 'warm-alabaster',
    imagePrompt:
      'Studio photograph of handpainted Cone-5 ceramic mural tiles combining Monterey Celadon, Salinas Cobalt, and Aromas Terracotta geometric bands over warm bisque slip, no text.',
    ariaLabel:
      'Specialty Glazes and Murals plate showing handpainted geometric mineral relief bands',
  },
];

export const SHAPE_OPTIONS: ShapeOption[] = [
  {
    id: 'field-3x6',
    label: '3×6 Field',
    dimensions: '3″ × 6″ × 5/16″',
    basePriceL1: 43,
    isQuickShipEligible: true,
    leadTimeLabel: 'Quick Ship 3 to 5 business days',
    isMotif: false,
  },
  {
    id: 'field-2x8',
    label: '2×8 Field',
    dimensions: '2″ × 8″ × 5/16″',
    basePriceL1: 44,
    isQuickShipEligible: true,
    leadTimeLabel: 'Quick Ship 3 to 5 business days',
    isMotif: false,
  },
  {
    id: 'hex-3',
    label: '3″ Hexagon',
    dimensions: '3″ × 3″ × 5/16″',
    basePriceL1: 48,
    isQuickShipEligible: false,
    leadTimeLabel: 'Made-to-Order 4 to 6 weeks',
    isMotif: true,
  },
  {
    id: 'ogee-drop',
    label: 'Ogee Drop',
    dimensions: '5″ × 6″ × 5/16″',
    basePriceL1: 58,
    isQuickShipEligible: false,
    leadTimeLabel: 'Made-to-Order 4 to 6 weeks',
    isMotif: true,
  },
  {
    id: 'star-cross',
    label: 'Star & Cross',
    dimensions: '6″ × 6″ × 5/16″',
    basePriceL1: 64,
    isQuickShipEligible: false,
    leadTimeLabel: 'Made-to-Order 4 to 6 weeks',
    isMotif: true,
  },
  {
    id: 'chaine-homme',
    label: 'Chaine Homme',
    dimensions: '5″ × 7″ × 5/16″',
    basePriceL1: 73,
    isQuickShipEligible: false,
    leadTimeLabel: 'Made-to-Order 4 to 6 weeks',
    isMotif: true,
  },
];

export const GLAZE_OPTIONS: GlazeOption[] = [
  {
    id: 'monterey-celadon',
    name: 'Monterey Celadon',
    colorLevel: 1,
    colorLevelCode: 'L1',
    defaultVariation: 3,
    isCrazing: false,
    isQuickShip: true,
    cssBaseVar: '--color-glaze-celadon',
    cssDeepVar: '--color-glaze-celadon-deep',
    cssLightVar: '--color-glaze-celadon-light',
    summary: 'Translucent deep sea-teal glaze with directional mineral pooling.',
  },
  {
    id: 'aromas-terracotta',
    name: 'Aromas Terracotta',
    colorLevel: 1,
    colorLevelCode: 'L1',
    defaultVariation: 3,
    isCrazing: false,
    isQuickShip: false,
    cssBaseVar: '--color-glaze-terracotta',
    cssDeepVar: '--color-glaze-terracotta-deep',
    cssLightVar: '--color-glaze-terracotta-light',
    summary: 'Iron-rich quarry earth glaze fired warm over California granite clay.',
  },
  {
    id: 'warm-alabaster',
    name: 'Warm Alabaster',
    colorLevel: 1,
    colorLevelCode: 'L1',
    defaultVariation: 2,
    isCrazing: false,
    isQuickShip: true,
    cssBaseVar: '--color-glaze-alabaster',
    cssDeepVar: '--color-glaze-alabaster-deep',
    cssLightVar: '--color-glaze-alabaster-light',
    summary: 'Quiet lime-white mineral slip stocked for Quick Ship 2×8 and 3×6 runs.',
  },
  {
    id: 'salinas-cobalt',
    name: 'Salinas Cobalt',
    colorLevel: 2,
    colorLevelCode: 'L2',
    defaultVariation: 4,
    isCrazing: false,
    isQuickShip: false,
    cssBaseVar: '--color-glaze-cobalt',
    cssDeepVar: '--color-glaze-cobalt-deep',
    cssLightVar: '--color-glaze-cobalt-light',
    summary: 'Deep cobalt mineral coat breaking lighter across extruded chamfers.',
  },
  {
    id: 'dry-bisque-crackle',
    name: 'Dry Bisque Crackle',
    colorLevel: 2,
    colorLevelCode: 'L2',
    defaultVariation: 2,
    isCrazing: true,
    isQuickShip: false,
    cssBaseVar: '--color-glaze-bisque',
    cssDeepVar: '--color-glaze-bisque-deep',
    cssLightVar: '--color-glaze-bisque-light',
    summary: 'Intentional crackle webbing over warm bisque clay. Seal before dark grout.',
  },
  {
    id: 'kiln-carbon-matte',
    name: 'Kiln Carbon Matte',
    colorLevel: 3,
    colorLevelCode: 'L3',
    defaultVariation: 1,
    isCrazing: false,
    isQuickShip: false,
    cssBaseVar: '--color-glaze-carbon',
    cssDeepVar: '--color-glaze-carbon-deep',
    cssLightVar: '--color-glaze-carbon-light',
    summary: 'Satin iron-charcoal matte engineered for uniform V1 architectural planes.',
  },
];

export const GROUT_OPTIONS: GroutOption[] = [
  {
    id: 'warm-alabaster',
    label: 'Warm Alabaster',
    cssVar: '--color-grout-alabaster',
    isDarkContrasting: false,
  },
  {
    id: 'bisque-sand',
    label: 'Bisque Sand',
    cssVar: '--color-grout-sand',
    isDarkContrasting: false,
  },
  {
    id: 'kiln-charcoal',
    label: 'Kiln Charcoal',
    cssVar: '--color-grout-charcoal',
    isDarkContrasting: true,
  },
];

export const INITIAL_SWATCHES: SampleSwatch[] = [
  {
    id: 'swatch-monterey-celadon-3x6',
    glazeId: 'monterey-celadon',
    glazeName: 'Monterey Celadon',
    shapeLabel: '3×6 Field',
    colorLevelCode: 'L1',
  },
  {
    id: 'swatch-salinas-cobalt-ogee',
    glazeId: 'salinas-cobalt',
    glazeName: 'Salinas Cobalt',
    shapeLabel: 'Ogee Drop',
    colorLevelCode: 'L2',
  },
];

export const KILN_STAGES: KilnStage[] = [
  {
    number: '01',
    title: 'Reclaimed granite clay',
    detail: 'California granite clay pugged wet at 521 Quarry Rd.',
    plateId: 'kiln-clay',
    imagePrompt:
      'Documentary California pottery factory photograph of locally sourced recycled granite clay pugged wet inside an open-air studio yard, natural light, no text.',
    ariaLabel: 'Stage 01 kiln plate showing reclaimed granite clay blocks and wet pug cylinders',
  },
  {
    number: '02',
    title: '5/16″ wet extrusion',
    detail: 'Wire-cut to 5/16″ with 1/16″ to 1/8″ handmade edge variance.',
    plateId: 'kiln-extrude',
    imagePrompt:
      'Documentary pottery factory photograph of 5/16 inch wire-cut wet clay tile slabs resting on timber drying racks in California sunlight, no text.',
    ariaLabel: 'Stage 02 kiln plate showing 5/16 inch extruded clay slabs on timber drying racks',
  },
  {
    number: '03',
    title: 'Hand-sprayed mineral glaze',
    detail: 'Lead-free mineral glazes sprayed for subtle directional pooling.',
    plateId: 'kiln-spray',
    imagePrompt:
      'Documentary ceramic workshop photograph of hand-sprayed lead-free mineral glaze mist coating rows of raw bisque tiles, natural side light, no text.',
    ariaLabel: 'Stage 03 kiln plate showing mineral glaze mist applied across bisque tile rows',
  },
  {
    number: '04',
    title: 'Cone-5 vitrification',
    detail: 'Fired to 2,185 °F and hand-sorted across V1 to V4 variation.',
    plateId: 'kiln-fire',
    imagePrompt:
      'Documentary ceramic factory photograph of a refractory kiln car stacked with Cone-5 ceramic tiles vitrified at 2,185 degrees Fahrenheit, no text.',
    ariaLabel: 'Stage 04 kiln plate showing refractory kiln car stacked inside Cone-5 chamber',
  },
];

export const TOLERANCE_LEDGER: LedgerRow[] = [
  {
    parameter: 'Body thickness',
    specification: '5/16″',
    specificationIsMono: true,
    unitOrTier: 'Extruded recycled granite clay',
    installationNote: 'Standard architectural wall and floor grade',
  },
  {
    parameter: 'Handmade variance',
    specification: '1/16″ to 1/8″',
    specificationIsMono: true,
    unitOrTier: 'Non-modular edges',
    installationNote: 'Set with wedges rather than rigid spacers',
  },
  {
    parameter: 'Firing temperature',
    specification: '2,185 °F',
    specificationIsMono: true,
    unitOrTier: 'Cone 5 vitrification',
    installationNote: 'Sorted across V1 to V4 natural glaze drift',
  },
  {
    parameter: 'Original Ceramic field',
    specification: '$43, $48, $53/sq ft',
    unitOrTier: 'Color Levels 1 to 3',
    unitIsPrice: true,
    installationNote: '3×6 field and $44/sq ft 2×8 Quick Ship stock',
  },
  {
    parameter: 'Geometric motifs',
    specification: '$48 to $73+/sq ft',
    unitOrTier: 'Hexagon, Ogee, Star & Cross, Chaine Homme',
    unitIsPrice: true,
    installationNote: 'Made-to-Order 4 to 6 weeks from Aromas',
  },
  {
    parameter: 'Thin brick, murals, and recycled glass',
    specification: '$45 to $96/sq ft',
    unitOrTier: 'Glazed thin brick $45/sq ft and murals $72 to $96/sq ft',
    unitIsPrice: true,
    installationNote: 'Architectural brick, handpainted murals, and recycled glass lines',
  },
  {
    parameter: 'Small-batch setup and overage',
    specification: '+$95 under 25 sq ft',
    unitOrTier: '+15% recommended overage',
    unitIsPrice: true,
    installationNote: 'Setup fee waived automatically at 25 sq ft and above',
  },
  {
    parameter: 'Sample swatches and shipping',
    specification: '$3 per swatch',
    unitOrTier: 'First 5 samples free',
    unitIsPrice: true,
    installationNote: '$15 Continental US flat shipping or $20 Alaska, Hawaii, and Canada',
  },
];

export const SPEC_DOSSIERS: SpecDossier[] = [
  {
    id: 'pacific-heights-kitchen',
    title: 'Pacific Heights Kitchen',
    plateId: 'spec-pac-heights',
    rowGroup: 'a',
    imagePrompt:
      'Sunlit San Francisco kitchen backsplash clad in Monterey Celadon 3x6 extruded ceramic tile paired with honed soapstone counters and warm white oak cabinetry, architectural daylight, no text.',
    ariaLabel:
      'Representative elevation for Pacific Heights Kitchen showing Monterey Celadon 3 by 6 field tile above soapstone counter',
    summaryTags: ['3×6 Field', 'Monterey Celadon L1'],
    shapeId: 'field-3x6',
    shapeLabel: '3×6 Field',
    glazeId: 'monterey-celadon',
    glazeName: 'Monterey Celadon',
    colorLevelCode: 'L1',
    variationRating: 'V3 Moderate kiln drift',
    groutPairing: 'Warm Alabaster (3/16″ joint)',
    groutId: 'warm-alabaster',
    firingNote: 'Cone 5 at 2,185 °F on 5/16″ recycled granite clay body',
    installationNote:
      'Set with wedge shims in a running bond to accommodate natural 1/16″ to 1/8″ extruded edge undulation beneath floating shelves.',
    swatches: [
      {
        id: 'swatch-monterey-celadon-3x6',
        glazeId: 'monterey-celadon',
        glazeName: 'Monterey Celadon',
        shapeLabel: '3×6 Field',
        colorLevelCode: 'L1',
      },
      {
        id: 'swatch-warm-alabaster-2x8',
        glazeId: 'warm-alabaster',
        glazeName: 'Warm Alabaster',
        shapeLabel: '2×8 Field',
        colorLevelCode: 'L1',
      },
    ],
  },
  {
    id: 'austin-courtyard-bath',
    title: 'Austin Courtyard Bath',
    plateId: 'spec-austin-bath',
    rowGroup: 'a',
    imagePrompt:
      'Modernist Austin shower wall clad in Salinas Cobalt Ogee Drop ceramic tile with unlacquered brass fixtures and warm lime plaster ceiling, soft skylight, no text.',
    ariaLabel:
      'Representative elevation for Austin Courtyard Bath showing Salinas Cobalt Ogee Drop shower wall',
    summaryTags: ['Ogee Drop', 'Salinas Cobalt L2'],
    shapeId: 'ogee-drop',
    shapeLabel: 'Ogee Drop',
    glazeId: 'salinas-cobalt',
    glazeName: 'Salinas Cobalt',
    colorLevelCode: 'L2',
    variationRating: 'V4 High kiln drift',
    groutPairing: 'Bisque Sand (3/16″ joint)',
    groutId: 'bisque-sand',
    firingNote: 'Cone 5 at 2,185 °F, hand-sprayed translucent cobalt slip',
    installationNote:
      'Dry-lay all cartons before setting to balance V4 high kiln drift evenly across wet-wall sightlines.',
    swatches: [
      {
        id: 'swatch-salinas-cobalt-ogee',
        glazeId: 'salinas-cobalt',
        glazeName: 'Salinas Cobalt',
        shapeLabel: 'Ogee Drop',
        colorLevelCode: 'L2',
      },
    ],
  },
  {
    id: 'big-sur-coastal-hearth',
    title: 'Big Sur Coastal Hearth',
    plateId: 'spec-big-sur-hearth',
    rowGroup: 'b',
    imagePrompt:
      'Big Sur lime-plaster fireplace clad in Aromas Terracotta glazed thin brick beneath exposed Douglas fir ceiling beams, natural coastal afternoon light, no text.',
    ariaLabel:
      'Representative elevation for Big Sur Coastal Hearth showing Aromas Terracotta glazed thin brick fireplace',
    summaryTags: ['Glazed Thin Brick', 'Aromas Terracotta L1'],
    shapeId: 'field-2x8',
    shapeLabel: 'Glazed Thin Brick',
    glazeId: 'aromas-terracotta',
    glazeName: 'Aromas Terracotta',
    colorLevelCode: 'L1',
    variationRating: 'V3 Moderate kiln drift',
    groutPairing: 'Bisque Sand (3/8″ raked joint)',
    groutId: 'bisque-sand',
    firingNote: 'Cone 5 vitrified thin brick extruded from Aromas quarry clay',
    installationNote:
      'Use full 3/8″ mortar joints with a raked finish to mirror traditional masonry shadow depth across the hearth surround.',
    swatches: [
      {
        id: 'swatch-aromas-terracotta-brick',
        glazeId: 'aromas-terracotta',
        glazeName: 'Aromas Terracotta',
        shapeLabel: 'Glazed Thin Brick',
        colorLevelCode: 'L1',
      },
      {
        id: 'swatch-kiln-mist-brick',
        glazeId: 'kiln-mist',
        glazeName: 'Kiln Mist',
        shapeLabel: 'Glazed Thin Brick',
        colorLevelCode: 'L1',
      },
    ],
  },
  {
    id: 'sf-tasting-bar',
    title: 'San Francisco Tasting Bar',
    plateId: 'spec-sf-tasting',
    rowGroup: 'b',
    imagePrompt:
      'Hospitality tasting counter faced in Star and Cross Aromas Terracotta ceramic tile beneath pale oak bar top and warm brass footrail, architectural photography, no text.',
    ariaLabel:
      'Representative elevation for San Francisco Tasting Bar showing Star and Cross Aromas Terracotta counter front',
    summaryTags: ['Star & Cross', 'Aromas Terracotta L2'],
    shapeId: 'star-cross',
    shapeLabel: 'Star & Cross',
    glazeId: 'aromas-terracotta',
    glazeName: 'Aromas Terracotta',
    colorLevelCode: 'L2',
    variationRating: 'V3 Moderate kiln drift',
    groutPairing: 'Warm Alabaster (1/4″ joint)',
    groutId: 'warm-alabaster',
    firingNote: 'Cone 5 vitrified clay body suited to commercial vertical millwork',
    installationNote:
      'Start the tessellation from the centerline of the bar apron so full Star motifs frame both return corners.',
    swatches: [
      {
        id: 'swatch-aromas-terracotta-star',
        glazeId: 'aromas-terracotta',
        glazeName: 'Aromas Terracotta',
        shapeLabel: 'Star & Cross',
        colorLevelCode: 'L2',
      },
    ],
  },
];

export const TRADE_PERKS: string[] = [
  'Free to join',
  'Unlimited complimentary samples',
  'Preferred trade pricing',
  'Dedicated Aromas representative',
  'Complimentary 3D renderings',
];

export const SHOWROOM_CITIES: string[] = [
  'Aromas Factory (521 Quarry Rd, CA 95004)',
  'San Francisco Showroom',
  'Los Angeles Showroom',
  'Austin Showroom',
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-variance',
    question: 'Why do extruded Calera tiles carry 1/16″ to 1/8″ non-modular variance?',
    answer:
      'Every Original Ceramic tile is wet-extruded and wire-cut from locally sourced recycled California granite clay before firing to Cone 5 at 2,185 °F. Natural drying and kiln shrinkage produce subtle 1/16″ to 1/8″ dimensional variation. Installers should dry-lay courses and align them with setting wedges rather than rigid plastic spacers.',
  },
  {
    id: 'faq-crazing',
    question: 'How should I grout crackle or crazing glazes safely?',
    answer:
      'Glazes such as Dry Bisque Crackle carry intentional fine crazing hairlines that refract daylight across the wall plane. Always choose a non-contrasting mortar or apply two light coats of Grout Release Sealer ($42/qt) before grouting with dark pigments like Kiln Charcoal so mineral dust does not stain the glaze network.',
  },
  {
    id: 'faq-lead-times',
    question: 'What is the difference between Quick Ship and Made-to-Order?',
    answer:
      'Quick Ship stock covers stocked bestsellers such as 3×6 Monterey Celadon ($43/sq ft), 2×8 Warm Alabaster ($44/sq ft), and Kiln Mist Glazed Thin Brick ($45/sq ft), crating out of Aromas in 3 to 5 business days. Made-to-Order runs and geometric motifs are glazed and fired specifically to your lot in 4 to 6 weeks.',
  },
  {
    id: 'faq-setup-fee',
    question: 'When does the $95 small-batch setup fee apply?',
    answer:
      'Tile orders with an orderable area under 25 sq ft include a transparent $95 small-batch setup fee to cover custom spray-booth color changeovers and kiln loading. Orders of 25 sq ft or more automatically waive this fee. We recommend adding +15% overage on every wall or floor scope to cover cuts and sorting.',
  },
  {
    id: 'faq-samples',
    question: 'How do sample swatches and trade samples work?',
    answer:
      'Individual swatches cost $3 each, and your first 5 samples are always free in the Sample Box with flat shipping of $15 across the Continental US or $20 to Alaska, Hawaii, and Canada. Architects, interior designers, and builders enrolled in our free Architectural Trade Program receive unlimited complimentary samples plus dedicated Aromas support and 3D renderings.',
  },
];

export const SEARCH_ENTRIES: SearchEntry[] = [
  {
    id: 's-monterey-celadon',
    group: 'Glazes and shapes',
    title: 'Monterey Celadon 3×6 Field',
    detail: 'Color Level 1, $43/sq ft, Quick Ship 3 to 5 business days',
    keywords: 'monterey celadon teal green 3x6 field quick ship l1 v3 original ceramic',
    targetSection: '#specifier',
    loadSpec: {
      shapeId: 'field-3x6',
      glazeId: 'monterey-celadon',
      variation: 3,
      groutId: 'warm-alabaster',
    },
  },
  {
    id: 's-warm-alabaster',
    group: 'Glazes and shapes',
    title: '2×8 Warm Alabaster Field',
    detail: 'Color Level 1, $44/sq ft, Quick Ship 3 to 5 business days',
    keywords: 'warm alabaster white 2x8 field quick ship l1 original ceramic',
    targetSection: '#specifier',
    loadSpec: {
      shapeId: 'field-2x8',
      glazeId: 'warm-alabaster',
      variation: 2,
      groutId: 'warm-alabaster',
    },
  },
  {
    id: 's-salinas-cobalt',
    group: 'Glazes and shapes',
    title: 'Salinas Cobalt Ogee Drop',
    detail: 'Color Level 2, $58/sq ft, V4 High drift motif',
    keywords: 'salinas cobalt blue ogee drop motif l2 v4',
    targetSection: '#specifier',
    loadSpec: {
      shapeId: 'ogee-drop',
      glazeId: 'salinas-cobalt',
      variation: 4,
      groutId: 'bisque-sand',
    },
  },
  {
    id: 's-dry-bisque-crackle',
    group: 'Glazes and shapes',
    title: 'Dry Bisque Crackle 3″ Hexagon',
    detail: 'Color Level 2, $48/sq ft, Intentional crazing glaze',
    keywords: 'dry bisque crackle crazing hexagon 3 inch grout release l2 v2',
    targetSection: '#specifier',
    loadSpec: {
      shapeId: 'hex-3',
      glazeId: 'dry-bisque-crackle',
      variation: 2,
      groutId: 'kiln-charcoal',
    },
  },
  {
    id: 's-aromas-terracotta',
    group: 'Glazes and shapes',
    title: 'Aromas Terracotta Star & Cross',
    detail: 'Color Level 2, $64/sq ft, Made-to-Order motif',
    keywords: 'aromas terracotta star cross motif clay l2 v3',
    targetSection: '#specifier',
    loadSpec: {
      shapeId: 'star-cross',
      glazeId: 'aromas-terracotta',
      variation: 3,
      groutId: 'warm-alabaster',
    },
  },
  {
    id: 's-chaine-homme',
    group: 'Glazes and shapes',
    title: 'Kiln Carbon Matte Chaine Homme',
    detail: 'Color Level 3, $73/sq ft, V1 Uniform architectural motif',
    keywords: 'kiln carbon matte black charcoal chaine homme l3 v1',
    targetSection: '#specifier',
    loadSpec: {
      shapeId: 'chaine-homme',
      glazeId: 'kiln-carbon-matte',
      variation: 1,
      groutId: 'kiln-charcoal',
    },
  },
  {
    id: 's-recycled-glass',
    group: 'Glazes and shapes',
    title: 'Recycled Glass and Specialty Murals',
    detail: 'Custom Cone-5 batch, murals $72 to $96/sq ft',
    keywords: 'recycled glass specialty glazes murals handpainted brick',
    targetSection: '#kiln',
  },
  {
    id: 's-grout-release',
    group: 'Kiln specs and pricing',
    title: 'Grout Release Sealer ($42/qt)',
    detail: 'Protects crackle and crazing glazes before dark mortar',
    keywords: 'grout release sealer crazing crackle stain 42 qt',
    targetSection: '#specifier',
  },
  {
    id: 's-tolerances',
    group: 'Kiln specs and pricing',
    title: '5/16″ extruded thickness and tolerances',
    detail: 'Cone 5, 2,185 °F firing with 1/16″ to 1/8″ edge variance',
    keywords: 'tolerance cone 5 2185 thickness 5/16 variance non-modular overage 15',
    targetSection: '#kiln',
  },
  {
    id: 's-small-batch',
    group: 'Kiln specs and pricing',
    title: 'Small-batch setup fee (+$95 under 25 sq ft)',
    detail: 'Automatically waived at 25 sq ft orderable area and above',
    keywords: 'small batch setup fee 95 25 sq ft pricing tiers',
    targetSection: '#faq',
  },
  {
    id: 's-trade',
    group: 'Showrooms and programs',
    title: 'Free Architectural Trade Program',
    detail: 'Unlimited complimentary samples, trade pricing, 3D renderings',
    keywords: 'trade architect designer builder free samples 3d rendering representative',
    targetSection: '#trade',
  },
  {
    id: 's-showrooms',
    group: 'Showrooms and programs',
    title: 'Aromas Factory and Showrooms',
    detail: '521 Quarry Rd, Aromas, CA plus SF, Los Angeles, and Austin',
    keywords: 'aromas factory quarry road san francisco los angeles austin showroom',
    targetSection: '#footer',
  },
];

export interface FooterDirectoryLink {
  label: string;
  href: string;
  filter?: CollectionFilter;
}

export interface FooterDirectoryColumn {
  heading: string;
  links: FooterDirectoryLink[];
}

export const FOOTER_DIRECTORY: FooterDirectoryColumn[] = [
  {
    heading: 'Tile collections',
    links: [
      { label: 'Original Ceramic', href: '#glazes', filter: 'original' },
      { label: 'Quick Ship stock', href: '#glazes', filter: 'quick-ship' },
      { label: 'Geometric motifs', href: '#glazes', filter: 'motifs' },
      { label: 'Glazed thin brick', href: '#glazes', filter: 'brick-murals' },
      { label: 'Specialty glazes and murals', href: '#glazes', filter: 'brick-murals' },
    ],
  },
  {
    heading: 'Specification and care',
    links: [
      { label: 'V1 to V4 glaze bench', href: '#specifier' },
      { label: 'Crackle and grout release', href: '#faq' },
      { label: '5/16″ extruded tolerances', href: '#kiln' },
      { label: 'First 5 samples free', href: '#open-bag' },
      { label: 'Architectural trade program', href: '#trade' },
    ],
  },
  {
    heading: 'Aromas factory and showrooms',
    links: [
      { label: 'Aromas Factory: 521 Quarry Rd, CA', href: '#trade' },
      { label: 'San Francisco Showroom', href: '#trade' },
      { label: 'Los Angeles Showroom', href: '#trade' },
      { label: 'Austin Showroom', href: '#trade' },
      { label: 'Trade and 3D rendering desk', href: '#trade' },
    ],
  },
];
