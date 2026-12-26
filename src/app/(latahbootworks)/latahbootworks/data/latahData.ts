import type { MediaId } from './latahMedia';

export type BuildId =
  | 'builderpro'
  | 'hotshot'
  | 'falcon'
  | 'overlander'
  | 'lineman'
  | 'station'
  | 'ranger'
  | 'packer'
  | 'mocwork'
  | 'urbanlogger';
export type BuildFilter = 'all' | 'quick-ship' | 'made-to-order' | 'nfpa';
export type BuildSchedule = 'quick-ship' | 'made-to-order';
export type LastId = '55' | 'hnw';
export type LeatherId = 'seidel-brown' | 'seidel-tan' | 'max-black-roughout' | 'cxl-8' | 'wc-buck';
export type ToeId = 'soft' | 'celastic' | 'composite';
export type OutsoleId = 'v100-black' | 'v100-honey' | 'v100-redx' | '430-minilug' | '2021-wedge';
export type RepairTierId = 'resole' | 'standard-rebuild' | 'competitor-rebuild' | 'deep-clean';

export interface LeatherOption {
  id: LeatherId;
  name: string;
  weight: string;
  tannery: string;
  mediaId: MediaId;
  tokenVar: string;
  grainNote: string;
}

export interface LastOption {
  id: LastId;
  name: string;
  monoCode: string;
  heelPitch: string;
  heelProfile: string;
  summary: string;
}

export interface ToeOption {
  id: ToeId;
  name: string;
  upcharge: number;
}

export interface OutsoleOption {
  id: OutsoleId;
  name: string;
  compound: string;
}

export interface BootBuild {
  id: BuildId;
  name: string;
  shaftHeight: string;
  basePrice: number;
  mtoPrice?: number;
  priceLabel: string;
  categories: BuildFilter[];
  defaultSchedule: BuildSchedule;
  hasScheduleChoice: boolean;
  defaultLast: LastId;
  defaultLeather: LeatherId;
  availableLeathers: LeatherId[];
  defaultOutsole: OutsoleId;
  defaultToe: ToeId;
  mediaId: MediaId;
  leadTimeSummary: string;
  summary: string;
  specs: string[];
  nfpaLocked?: boolean;
}

export interface LifecycleStage {
  index: number;
  shortLabel: string;
  fullLabel: string;
  footbedMold: string;
  weltSpec: string;
  serviceNote: string;
  insoleDepthRatio: number;
  lugWearRatio: number;
  isResoled: boolean;
  isRebuilt: boolean;
}

export interface CraftStep {
  number: string;
  title: string;
  description: string;
  mediaId: MediaId;
  hasFilm?: boolean;
}

export interface WearScenario {
  id: string;
  title: string;
  featured?: boolean;
  buildId: BuildId;
  buildLabel: string;
  leatherLabel: string;
  outsoleOrLastLabel: string;
  mediaId: MediaId;
  summary: string;
  constructionNotes: string[];
  breakInNotes: string;
  servicePath: string;
}

export interface RepairServiceRow {
  id: RepairTierId | 'gusset';
  name: string;
  scope: string;
  price: number;
  priceDisplay: string;
  turnaround: string;
  imageSrc: string;
  imageAlt: string;
  isAddon?: boolean;
}

export const LEATHERS: Record<LeatherId, LeatherOption> = {
  'seidel-brown': {
    id: 'seidel-brown',
    name: 'Seidel 1964 Brown',
    weight: '7 to 8 oz',
    tannery: 'Seidel Tanning, Milwaukee',
    mediaId: 'hide-seidel-brown',
    tokenVar: '--color-hide-1964-brown',
    grainNote: 'Oil-tanned work leather struck through for faster waist flex and abrasion resistance.',
  },
  'seidel-tan': {
    id: 'seidel-tan',
    name: 'Seidel 1964 Tan',
    weight: '7 to 8 oz',
    tannery: 'Seidel Tanning, Milwaukee',
    mediaId: 'hide-seidel-tan',
    tokenVar: '--color-hide-1964-tan',
    grainNote: 'Full-thickness russet work hide that darkens with pine grease and shop wear.',
  },
  'max-black-roughout': {
    id: 'max-black-roughout',
    name: 'MaxSupport Black Roughout',
    weight: '7 to 8 oz',
    tannery: 'Seidel Tanning, Milwaukee',
    mediaId: 'hide-max-black-roughout',
    tokenVar: '--color-hide-max-black',
    grainNote: 'Flesh-out fireline and heavy-trade hide built to shrug off rock scree and ember heat.',
  },
  'cxl-8': {
    id: 'cxl-8',
    name: 'Horween Chromexcel #8',
    weight: '7 to 8 oz',
    tannery: 'Horween Leather, Chicago',
    mediaId: 'hide-cxl-8',
    tokenVar: '--color-hide-cxl-8',
    grainNote: 'Combination-tanned pull-up burgundy hide hot-stuffed with beeswax and natural tallow.',
  },
  'wc-buck': {
    id: 'wc-buck',
    name: 'Wickett & Craig Double Stuffed',
    weight: '7 to 8 oz',
    tannery: 'Wickett & Craig, Curwensville',
    mediaId: 'hide-wc-buck',
    tokenVar: '--color-hide-wc-buck',
    grainNote: 'Drum-dyed vegetable-tanned Buck Brown bridle leather with high wax content.',
  },
};

export const LEATHER_LIST: LeatherOption[] = Object.values(LEATHERS);

export const LASTS: Record<LastId, LastOption> = {
  '55': {
    id: '55',
    name: '55 High-Arch',
    monoCode: '55 Last',
    heelPitch: '12° logger heel',
    heelProfile: 'Stacked logger heel with high arch cradle',
    summary: 'High-arch logger stance built for grades, ladders, and 12-hour shifts.',
  },
  hnw: {
    id: 'hnw',
    name: 'HNW Moderate-Arch',
    monoCode: 'HNW Last',
    heelPitch: '5° block heel',
    heelProfile: 'Moderate-arch block heel with lower stance',
    summary: 'Moderate arch with a lower, flatter stance for shop floors and pavement.',
  },
};

export const TOE_OPTIONS: ToeOption[] = [
  { id: 'soft', name: 'Soft', upcharge: 0 },
  { id: 'celastic', name: 'Celastic', upcharge: 0 },
  { id: 'composite', name: 'Composite Safety Toe +$35', upcharge: 35 },
];

export const OUTSOLES: OutsoleOption[] = [
  { id: 'v100-black', name: 'Vibram V100 Black', compound: 'Heavy lug traction' },
  { id: 'v100-honey', name: 'Vibram V100 Honey', compound: 'Softer cold-weather lug' },
  { id: 'v100-redx', name: 'Vibram V100 Red-X', compound: 'NFPA heat-resistant fireline lug' },
  { id: '430-minilug', name: 'Vibram 430 Mini-Lug', compound: 'Low-profile oil-resistant mini-lug' },
  { id: '2021-wedge', name: 'Vibram 2021 Wedge', compound: 'Cushioned concrete-floor crepe wedge' },
];

export const SIZES: string[] = [
  '6',
  '6.5',
  '7',
  '7.5',
  '8',
  '8.5',
  '9',
  '9.5',
  '10',
  '10.5',
  '11',
  '11.5',
  '12',
  '12.5',
  '13',
  '13.5',
  '14',
];

export const WIDTHS: string[] = ['B', 'C', 'D', 'E', 'EE', 'F', 'FF', 'FFF'];

export const BOOT_BUILDS: BootBuild[] = [
  {
    id: 'builderpro',
    name: 'BuilderPro 10″ Work',
    shaftHeight: '10″',
    basePrice: 624,
    mtoPrice: 704,
    priceLabel: '$624 to $704',
    categories: ['all', 'quick-ship', 'made-to-order'],
    defaultSchedule: 'quick-ship',
    hasScheduleChoice: true,
    defaultLast: '55',
    defaultLeather: 'seidel-brown',
    availableLeathers: ['seidel-brown', 'seidel-tan', 'max-black-roughout'],
    defaultOutsole: 'v100-black',
    defaultToe: 'celastic',
    mediaId: 'boot-builderpro',
    leadTimeSummary: 'Quick Ship 2 weeks ($624) or Made-to-Order 14 to 18 weeks ($704)',
    summary:
      'Flagship 10-inch Pacific Northwest work boot cut from 7 to 8 oz Seidel 1964 or MaxSupport hide over the 55 High-Arch or HNW Moderate-Arch last.',
    specs: [
      '270° double-row lock-stitch welt at 6 SPI',
      '5 mm oak-bark vegetable-tanned insole and 11-iron leather midsole',
      'Vibram V100 lug outsole with optional Composite Safety Toe (+$35)',
      'Quick Ship ships in 2 weeks; Made-to-Order builds in 14 to 18 weeks',
    ],
  },
  {
    id: 'hotshot',
    name: 'Hotshot NFPA Wildland',
    shaftHeight: '10″',
    basePrice: 684,
    priceLabel: '$684',
    categories: ['all', 'made-to-order', 'nfpa'],
    defaultSchedule: 'made-to-order',
    hasScheduleChoice: false,
    defaultLast: '55',
    defaultLeather: 'max-black-roughout',
    availableLeathers: ['max-black-roughout'],
    defaultOutsole: 'v100-redx',
    defaultToe: 'soft',
    mediaId: 'boot-hotshot',
    leadTimeSummary: 'NFPA-1977 certified build in 14 to 18 weeks',
    summary:
      'Certified wildland fireline logger boot stitched with Technora fireproof thread over the 55 High-Arch last and Vibram V100 Red-X outsole.',
    specs: [
      'NFPA-1977 certified wildland fireline construction',
      '7 to 8 oz fire-resistant MaxSupport Black Roughout hide',
      'Technora fireproof upper and welt thread with brass hardware',
      '55 High-Arch logger heel and Vibram V100 Red-X heat-resistant lug sole',
    ],
    nfpaLocked: true,
  },
  {
    id: 'falcon',
    name: 'Falcon 6″ Heritage',
    shaftHeight: '6″',
    basePrice: 629,
    priceLabel: '$629',
    categories: ['all', 'made-to-order'],
    defaultSchedule: 'made-to-order',
    hasScheduleChoice: false,
    defaultLast: 'hnw',
    defaultLeather: 'cxl-8',
    availableLeathers: ['cxl-8', 'seidel-brown', 'wc-buck'],
    defaultOutsole: '430-minilug',
    defaultToe: 'soft',
    mediaId: 'boot-falcon',
    leadTimeSummary: 'Made-to-Order 14 to 18 weeks',
    summary:
      'Six-inch shop and town stitchdown boot built on the HNW Moderate-Arch last with the full 5 mm oak-bark insole and Vibram 430 Mini-Lug outsole.',
    specs: [
      'HNW Moderate-Arch last with stacked leather block heel',
      'Horween Chromexcel #8, Seidel 1964 Brown, or Wickett & Craig Double Stuffed',
      'Full 5 mm oak-bark insole and 11-iron leather midsole',
      'Low-profile Vibram 430 Mini-Lug outsole ready for $239 Factory Resole',
    ],
  },
  {
    id: 'overlander',
    name: 'Overlander 8″ Tradesman',
    shaftHeight: '8″',
    basePrice: 634,
    priceLabel: '$634',
    categories: ['all', 'quick-ship', 'made-to-order'],
    defaultSchedule: 'quick-ship',
    hasScheduleChoice: false,
    defaultLast: 'hnw',
    defaultLeather: 'seidel-tan',
    availableLeathers: ['seidel-tan', 'seidel-brown', 'wc-buck'],
    defaultOutsole: 'v100-black',
    defaultToe: 'celastic',
    mediaId: 'boot-overlander',
    leadTimeSummary: 'Quick Ship select sizes in 2 weeks or Made-to-Order 14 to 18 weeks',
    summary:
      'Eight-inch tradesman stitchdown boot pairing the flatter HNW Moderate-Arch stance with heavy Vibram V100 lugs and 7 to 8 oz Seidel 1964 leather.',
    specs: [
      '8″ quarter height with rolled top collar and solid-brass #9 speed hooks',
      'HNW Moderate-Arch last for concrete slabs and mixed ground',
      'Seidel 1964 Tan or Seidel 1964 Brown 7 to 8 oz full-grain hide',
      'Vibram V100 lug outsole over 11-iron midsole and tempered steel shank',
    ],
  },
  {
    id: 'lineman',
    name: 'Lineman 10″ LTT',
    shaftHeight: '10″',
    basePrice: 694,
    priceLabel: '$694',
    categories: ['all', 'made-to-order'],
    defaultSchedule: 'made-to-order',
    hasScheduleChoice: false,
    defaultLast: '55',
    defaultLeather: 'seidel-brown',
    availableLeathers: ['seidel-brown', 'max-black-roughout', 'seidel-tan'],
    defaultOutsole: 'v100-black',
    defaultToe: 'celastic',
    mediaId: 'boot-lineman',
    leadTimeSummary: 'Made-to-Order 14 to 18 weeks',
    summary:
      'Ten-inch lace-to-toe pole and rigging stitchdown boot with double-layer lineman patches, 55 High-Arch shank support, and deep Vibram V100 lugs.',
    specs: [
      'Lace-to-toe vamp pattern locks forefoot volume on spurs and gaffs',
      '55 High-Arch last with reinforced steel shank and 11-iron midsole',
      '7 to 8 oz oil-tanned Seidel 1964 work leather with brass hardware',
      '270° lock-stitch welt over replaceable Vibram V100 Black lug sole',
    ],
  },
  {
    id: 'station',
    name: 'Station 12″ Engineer',
    shaftHeight: '12″',
    basePrice: 724,
    priceLabel: '$724',
    categories: ['all', 'made-to-order'],
    defaultSchedule: 'made-to-order',
    hasScheduleChoice: false,
    defaultLast: '55',
    defaultLeather: 'max-black-roughout',
    availableLeathers: ['max-black-roughout', 'seidel-brown', 'cxl-8'],
    defaultOutsole: '430-minilug',
    defaultToe: 'soft',
    mediaId: 'boot-station',
    leadTimeSummary: 'Made-to-Order 14 to 18 weeks',
    summary:
      'Twelve-inch pull-on Pacific Northwest engineer boot secured with solid-brass instep and collar roller buckles over the 55 High-Arch stacked heel.',
    specs: [
      '12″ pull-on shaft with dual antique brass roller buckles',
      '55 High-Arch last with 12° stacked leather logger heel',
      'Full 5 mm oak-bark insole and 11-iron leather midsole',
      'Trim Vibram 430 Mini-Lug outsole built for repeat Spokane resoles',
    ],
  },
  {
    id: 'ranger',
    name: 'Ranger 8″ Cap-Toe',
    shaftHeight: '8″',
    basePrice: 649,
    priceLabel: '$649',
    categories: ['all', 'quick-ship', 'made-to-order'],
    defaultSchedule: 'quick-ship',
    hasScheduleChoice: false,
    defaultLast: '55',
    defaultLeather: 'seidel-brown',
    availableLeathers: ['seidel-brown', 'seidel-tan', 'max-black-roughout'],
    defaultOutsole: 'v100-black',
    defaultToe: 'celastic',
    mediaId: 'boot-ranger',
    leadTimeSummary: 'Quick Ship select sizes in 2 weeks or Made-to-Order 14 to 18 weeks',
    summary:
      'Eight-inch four-row cap-toe work boot combining abrasion-shedding roughout lowers with smooth quarters over the 55 High-Arch logger heel.',
    specs: [
      'Four-row stitched leather toe cap over 7 to 8 oz Seidel 1964 hide',
      'Roughout vamp and heel counter paired with smooth 8″ quarters',
      '55 High-Arch logger stance with tempered steel arch shank',
      'Vibram V100 Black deep lug sole sewn 270° at 6 SPI',
    ],
  },
  {
    id: 'packer',
    name: 'Packer 8″ Western',
    shaftHeight: '8″',
    basePrice: 664,
    priceLabel: '$664',
    categories: ['all', 'made-to-order'],
    defaultSchedule: 'made-to-order',
    hasScheduleChoice: false,
    defaultLast: '55',
    defaultLeather: 'wc-buck',
    availableLeathers: ['wc-buck', 'seidel-tan', 'seidel-brown'],
    defaultOutsole: '430-minilug',
    defaultToe: 'soft',
    mediaId: 'boot-packer',
    leadTimeSummary: 'Made-to-Order 14 to 18 weeks',
    summary:
      'Eight-inch Western packer boot cut from Wickett & Craig Double Stuffed bridle leather with a tapered stirrup-ready heel and semi-pointed toe.',
    specs: [
      'Wickett & Craig Double Stuffed vegetable-tanned 7 to 8 oz hide',
      '55 High-Arch last with high-pitch tapered leather packer heel',
      'Stirrup-friendly low-profile Vibram 430 Mini-Lug outsole',
      'Hand-lasted 270° stitchdown waist built to be resoled and rebuilt',
    ],
  },
  {
    id: 'mocwork',
    name: 'MocWork 8″ Wedge',
    shaftHeight: '8″',
    basePrice: 619,
    priceLabel: '$619',
    categories: ['all', 'quick-ship', 'made-to-order'],
    defaultSchedule: 'quick-ship',
    hasScheduleChoice: false,
    defaultLast: 'hnw',
    defaultLeather: 'seidel-tan',
    availableLeathers: ['seidel-tan', 'seidel-brown', 'wc-buck'],
    defaultOutsole: '2021-wedge',
    defaultToe: 'soft',
    mediaId: 'boot-mocwork',
    leadTimeSummary: 'Quick Ship select sizes in 2 weeks or Made-to-Order 14 to 18 weeks',
    summary:
      'Eight-inch hand-sewn moc-toe roughout boot pairing our full 5 mm oak-bark stitchdown footbed with a shock-absorbing Vibram 2021 Wedge sole.',
    specs: [
      'Hand-stitched moc-toe seam in 7 to 8 oz Seidel 1964 Tan roughout',
      'HNW Moderate-Arch last tailored for concrete slabs and framing decks',
      'Full 5 mm oak-bark insole and 11-iron leather midsole under wedge',
      'Replaceable cream Vibram 2021 Wedge sole eligible for $239 resole',
    ],
  },
  {
    id: 'urbanlogger',
    name: 'Urban Logger 6″',
    shaftHeight: '6″',
    basePrice: 639,
    priceLabel: '$639',
    categories: ['all', 'quick-ship', 'made-to-order'],
    defaultSchedule: 'quick-ship',
    hasScheduleChoice: false,
    defaultLast: '55',
    defaultLeather: 'seidel-brown',
    availableLeathers: ['seidel-brown', 'wc-buck', 'cxl-8'],
    defaultOutsole: 'v100-honey',
    defaultToe: 'celastic',
    mediaId: 'boot-urbanlogger',
    leadTimeSummary: 'Quick Ship select sizes in 2 weeks or Made-to-Order 14 to 18 weeks',
    summary:
      'Six-inch compact logger boot bringing the 55 High-Arch stacked heel and softer cold-weather Vibram V100 Honey lugs into an everyday quarter height.',
    specs: [
      '6″ rolled-collar quarter with solid-brass eyelets and #9 speed hooks',
      '55 High-Arch 12° stacked logger heel with full leather midsole',
      '7 to 8 oz Seidel 1964 Brown full-grain work leather',
      'Cold-weather Vibram V100 Honey lug outsole sewn 270° at 6 SPI',
    ],
  },
];

export const LIFECYCLE_STAGES: LifecycleStage[] = [
  {
    index: 0,
    shortLabel: 'Year 00',
    fullLabel: 'Year 00 factory last',
    footbedMold: '5 mm flat oak-bark',
    weltSpec: '270° 6 SPI new',
    serviceNote: 'Spokane factory bench',
    insoleDepthRatio: 0,
    lugWearRatio: 0,
    isResoled: false,
    isRebuilt: false,
  },
  {
    index: 1,
    shortLabel: 'Year 01',
    fullLabel: 'Year 01 100-hour break-in',
    footbedMold: '100-hour arch pocket',
    weltSpec: '270° 6 SPI seated',
    serviceNote: 'Clean and grease ($110)',
    insoleDepthRatio: 0.72,
    lugWearRatio: 0.3,
    isResoled: false,
    isRebuilt: false,
  },
  {
    index: 2,
    shortLabel: 'Year 04',
    fullLabel: 'Year 04 factory resole',
    footbedMold: 'Custom molded insole',
    weltSpec: '270° 6 SPI restitched',
    serviceNote: 'Factory Resole ($239)',
    insoleDepthRatio: 0.88,
    lugWearRatio: 0.05,
    isResoled: true,
    isRebuilt: false,
  },
  {
    index: 3,
    shortLabel: 'Year 08',
    fullLabel: 'Year 08 standard rebuild',
    footbedMold: 'New 5 mm + 11-iron',
    weltSpec: '270° 6 SPI full bottom',
    serviceNote: 'Standard Rebuild ($339)',
    insoleDepthRatio: 0.15,
    lugWearRatio: 0,
    isResoled: false,
    isRebuilt: true,
  },
];

export const CRAFT_STEPS: CraftStep[] = [
  {
    number: '01',
    title: 'Clicking and skiving',
    description: 'Steel dies cut 7–8 oz American hides, matched per pair for grain density.',
    mediaId: 'step-clicking',
  },
  {
    number: '02',
    title: 'Hand-lasting',
    description: 'Damp leather is hand-pulled tight over wooden 55 and HNW lasts.',
    mediaId: 'step-lasting',
    hasFilm: true,
  },
  {
    number: '03',
    title: '270° lock-stitch welt',
    description: 'Upper, oak-bark insole, and midsole stitched together at 6 SPI.',
    mediaId: 'step-welt',
  },
  {
    number: '04',
    title: 'Heel stacking and burnish',
    description: 'Stacked leather lifts sanded to pitch and sealed with hot pine wax.',
    mediaId: 'step-heel',
  },
];

export const FITSHEET_STEPS = [
  {
    step: '01',
    title: 'Trace seated',
    detail: 'Outline both feet upright on the paper Fit-Sheet.',
  },
  {
    step: '02',
    title: 'Measure width',
    detail: 'Record ball, instep, and heel girth in inches.',
  },
  {
    step: '03',
    title: 'Last match',
    detail: 'Send a photo so our fitters confirm size (6–14, B–FFF).',
  },
];

export const WEAR_SCENARIOS: WearScenario[] = [
  {
    id: 'wildland',
    title: 'Wildland fireline duty',
    featured: true,
    buildId: 'hotshot',
    buildLabel: 'Hotshot NFPA',
    leatherLabel: 'MaxSupport Black Roughout',
    outsoleOrLastLabel: 'Vibram V100 Red-X',
    mediaId: 'wear-wildland',
    summary:
      'Steep basalt grades, hot ash, and side-hill line digging demand roughout abrasion resistance, Technora thread, and the 12° 55 High-Arch logger stance.',
    constructionNotes: [
      'NFPA-1977 certified build with fire-resistant MaxSupport Black Roughout hide',
      'Technora flame-resistant upper and welt thread throughout',
      'Vibram V100 Red-X lug compound formulated for elevated ground heat',
    ],
    breakInNotes:
      'The 5 mm oak-bark insole and stacked arch require roughly 80 to 100 hours of progressive wear before molding into a locked heel cup and arch cradle.',
    servicePath:
      'Eligible for $239 Factory Resole once Vibram V100 Red-X lugs round down, and $339 Standard Rebuild while the 10″ roughout quarters remain sound.',
  },
  {
    id: 'ironwork',
    title: 'Structural iron and concrete',
    buildId: 'builderpro',
    buildLabel: 'BuilderPro 10″',
    leatherLabel: 'Composite Safety Toe +$35',
    outsoleOrLastLabel: '55 High-Arch',
    mediaId: 'wear-ironwork',
    summary:
      'Steel beams, rebar decks, and heavy ladder rungs transfer fatigue directly into the midfoot without a tempered steel shank and full leather midsole.',
    constructionNotes: [
      '7 to 8 oz Seidel 1964 work leather resists weld sparks and form-tie abrasion',
      'Optional Composite Safety Toe (+$35) adds non-metallic impact protection',
      'Tempered steel shank bridges ladder rungs over the 11-iron leather midsole',
    ],
    breakInNotes:
      'Start with medium-weight wool socks and lace firmly across the instep so the 55 High-Arch waist settles evenly under your navicular bone.',
    servicePath:
      'Replace worn heel caps and V100 lugs with a $239 Factory Resole, or rebuild the entire lower stack for $339 after several seasons.',
  },
  {
    id: 'timber',
    title: 'Inland Northwest timber',
    buildId: 'overlander',
    buildLabel: 'Overlander 8″',
    leatherLabel: 'Seidel 1964 Brown',
    outsoleOrLastLabel: 'Vibram V100 Black',
    mediaId: 'wear-timber',
    summary:
      'Mixed slash, muddy skid trails, and workshop floors suit an 8-inch quarter with moderate arch height and deep V100 traction.',
    constructionNotes: [
      '8″ quarter shields ankles from brush without the bulk of a 10″ shaft',
      'HNW Moderate-Arch last balances all-day trail grip with shop-floor posture',
      'Seidel 1964 Brown oiled hide sheds snowmelt and cedar pitch when brushed',
    ],
    breakInNotes:
      'Oiled 1964 work hide flexes noticeably faster across the ankle gusset while the 5 mm vegetable-tanned insole forms a custom footbed.',
    servicePath:
      'Annual $110 Deep Clean and Condition preserves stitching before scheduling a $239 Factory Resole or $339 Standard Rebuild.',
  },
  {
    id: 'heritage',
    title: 'Multi-year heritage resole',
    buildId: 'falcon',
    buildLabel: 'Falcon 6″',
    leatherLabel: 'Horween Chromexcel #8',
    outsoleOrLastLabel: 'Vibram 430 Mini-Lug',
    mediaId: 'wear-heritage',
    summary:
      'Built on the same 5 mm oak-bark insole and 11-iron leather midsole as our work boots, the 6-inch Falcon ages through repeated resoles without discarding the broken-in upper.',
    constructionNotes: [
      'Horween Chromexcel #8 pull-up hide develops tonal depth along flex creases',
      'Vibram 430 Mini-Lug outsole keeps a trim profile while gripping wet pavement',
      '270° lock-stitch welt allows straightforward sole removal at our Spokane bench',
    ],
    breakInNotes:
      'Chromexcel breaks in smoothly across the quarters while the oak-bark insole firms into your arch over the first season.',
    servicePath:
      'When the mini-lug tread flattens, a $239 Factory Resole installs fresh Vibram 430 rubber and a new stacked leather heel cap while preserving your molded footbed.',
  },
];

export const REPAIR_LEDGER: RepairServiceRow[] = [
  {
    id: 'resole',
    name: 'Factory Resole',
    scope: 'New Vibram sole, heel cap, and 270° lock-stitch row.',
    price: 239,
    priceDisplay: '$239',
    turnaround: '3–4 weeks',
    imageSrc: '/templates/latahbootworks/aistudio/repair-factory-resole_6eaabd52.webp',
    imageAlt:
      'Broken-in dark brown work boot resting on an oak cobbler bench with a freshly lock-stitched Vibram V100 lug sole beside the stripped old sole and waxed white thread',
  },
  {
    id: 'standard-rebuild',
    name: 'Standard Rebuild',
    scope: 'Full bottom rebuild: new insole, midsole, steel shank, heel stack, and sole.',
    price: 339,
    priceDisplay: '$339',
    turnaround: '4–6 weeks',
    imageSrc: '/templates/latahbootworks/aistudio/repair-standard-rebuild_7cdcc132.webp',
    imageAlt:
      'Seasoned dark brown boot upper stripped at the vamp beside brand-new pale oak-bark insole, thick leather midsole, curved steel shank, heel lifts, brass tacks, and Vibram lug outsole',
  },
  {
    id: 'competitor-rebuild',
    name: 'Competitor PNW Rebuild',
    scope: 'Full stitchdown rebuild for qualifying PNW boot makes.',
    price: 379,
    priceDisplay: '$379',
    turnaround: '4–6 weeks',
    imageSrc: '/templates/latahbootworks/aistudio/repair-competitor-pnw-rebuild_46727dd8.webp',
    imageAlt:
      'Qualifying Pacific Northwest two-tone logger boot upper hand-tacked on a wooden last over a cobbler jack post with brass lasting nails, pincers, and hammer on the bench',
  },
  {
    id: 'deep-clean',
    name: 'Deep Clean & Condition',
    scope: 'Saddle soap scrub, eyelet check, grease, and fresh laces.',
    price: 110,
    priceDisplay: '$110',
    turnaround: '2–3 weeks',
    imageSrc: '/templates/latahbootworks/aistudio/repair-deep-clean-condition_d839b4c2.webp',
    imageAlt:
      'Side-by-side pair of work boots comparing a dusty unconditioned left boot with a freshly scrubbed, greased, and brushed chestnut-brown right boot beside saddle soap, grease, brush, and fresh laces',
  },
  {
    id: 'gusset',
    name: 'Gusset Replacement',
    scope: 'New stitched tongue gusset added to any resole or rebuild.',
    price: 40,
    priceDisplay: '+$40',
    turnaround: 'Included with service',
    imageSrc: '/templates/latahbootworks/aistudio/repair-gusset-replacement_9ec9102d.webp',
    imageAlt:
      'Close-up inside the open unlaced throat of a worn work boot showing a brand-new supple russet-tan stitched bellows tongue gusset beside the retired old gusset and stitching awl',
    isAddon: true,
  },
];

export const CARE_KIT_PRICE = 38;
export const GUSSET_ADDON_PRICE = 40;
export const COMPOSITE_TOE_PRICE = 35;
