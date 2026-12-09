export type FinishId = 'olive' | 'slate' | 'ochre';

export interface FinishOption {
  id: FinishId;
  label: string;
  swatchClass: string;
  tokenVar: string;
  note: string;
}

export interface PackSpec {
  id: 'harbor-38l' | 'rolltop-24l' | 'locker-45l';
  name: string;
  shortName: string;
  volumeL: number;
  price: number;
  dimensionsIn: string;
  lengthIn: number;
  widthIn: number;
  depthIn: number;
  weightLbs: number;
  weightKg: number;
  carryClass: string;
  summary: string;
  closureNote: string;
  airlineNotes: string[];
  hardwareSpec: string;
  imagePrompt: string;
}

export interface AddonPouch {
  id: 'wax-tin' | 'bridle-tag' | 'cube-trio';
  name: string;
  price: number;
  weightLbs: number;
  weightKg: number;
  summary: string;
  detail: string;
}

export type ShellId = 'poly-600d' | 'unlined-duck' | 'headland-dual';

export interface ShellAssembly {
  id: ShellId;
  label: string;
  shortLabel: string;
  hydrostaticMm: number;
  martindaleRubs: number;
  constructionNote: string;
}

export interface CraftLayer {
  id: string;
  indexLabel: string;
  title: string;
  summary: string;
  specLeftLabel: string;
  specLeftValue: string;
  specRightLabel: string;
  specRightValue: string;
  plateKey: 'duck' | 'liner' | 'brass' | 'leather';
  imagePrompt: string;
}

export interface FieldDispatch {
  id: string;
  serial: string;
  title: string;
  packId: PackSpec['id'];
  packName: string;
  finishId: FinishId;
  workshop: 'Portland, Maine' | 'Aberdeen, Scotland';
  benchSummary: string;
  fieldRoute: string;
  inspectionNotes: string;
  checklist: string[];
  plateKey: 'ferry' | 'overhead' | 'rewax';
  imagePrompt: string;
}

export type TripLengthId = 'short' | 'week' | 'expedition';
export type ClimateId = 'coastal' | 'alpine' | 'commute';
export type AirlineTierId = 'regional' | 'mainline' | 'cargo';

export const FINISH_OPTIONS: FinishOption[] = [
  {
    id: 'olive',
    label: 'Waxed Olive',
    swatchClass: 'swatch-olive',
    tokenVar: '--color-swatch-olive',
    note: '18 oz dry-waxed shelter olive',
  },
  {
    id: 'slate',
    label: 'Storm Slate',
    swatchClass: 'swatch-slate',
    tokenVar: '--color-swatch-slate',
    note: '18 oz North Atlantic storm slate',
  },
  {
    id: 'ochre',
    label: 'Saddle Ochre',
    swatchClass: 'swatch-ochre',
    tokenVar: '--color-swatch-ochre',
    note: '18 oz warm oiled ochre',
  },
];

export const PACKS: PackSpec[] = [
  {
    id: 'harbor-38l',
    name: '38L Harbor Weekender',
    shortName: '38L Harbor Weekender',
    volumeL: 38,
    price: 385,
    dimensionsIn: '21.5 × 13.8 × 9.0 in',
    lengthIn: 21.5,
    widthIn: 13.8,
    depthIn: 9.0,
    weightLbs: 3.4,
    weightKg: 1.54,
    carryClass: 'FAA carry-on',
    summary: 'Overhead waxed-canvas weekender with a sealed 420D TPU liner.',
    closureNote: 'YKK #10 AquaGuard zip and solid brass D-rings',
    airlineNotes: [
      'Fits regional 21.5″ overhead bins length-first',
      'Meets mainline international cabin gauges',
      'Removable 11 oz English bridle shoulder sling',
    ],
    hardwareSpec: 'Sand-cast unlacquered solid brass buckles and D-rings',
    imagePrompt:
      'Daylight studio three-quarter photograph on pale limestone of the 38L Harbor Weekender',
  },
  {
    id: 'rolltop-24l',
    name: '24L Daily Rolltop',
    shortName: '24L Daily Rolltop',
    volumeL: 24,
    price: 295,
    dimensionsIn: '19.5 × 12.0 × 6.5 in',
    lengthIn: 19.5,
    widthIn: 12.0,
    depthIn: 6.5,
    weightLbs: 2.6,
    weightKg: 1.18,
    carryClass: 'Personal item',
    summary: 'Under-seat commuter pack with triple-fold collar and brass G-hook.',
    closureNote: 'Solid brass G-hook and 11 oz bridle haul loop',
    airlineNotes: [
      'Slides cleanly under regional commuter seats',
      'Suspended 16-inch laptop sleeve above welded floor',
      'Zero sewn-through seams on the back panel',
    ],
    hardwareSpec: 'Sand-cast solid brass G-hook and corner rivets',
    imagePrompt:
      'Daylight studio three-quarter photograph on pale travertine of the 24L Daily Rolltop',
  },
  {
    id: 'locker-45l',
    name: '45L Expedition Locker',
    shortName: '45L Expedition Locker',
    volumeL: 45,
    price: 420,
    dimensionsIn: '23.0 × 14.5 × 10.0 in',
    lengthIn: 23.0,
    widthIn: 14.5,
    depthIn: 10.0,
    weightLbs: 4.1,
    weightKg: 1.86,
    carryClass: 'Mainline or deck',
    summary: 'Extended cargo locker with double-felled cross-webbing and lash loops.',
    closureNote: 'Double-felled cross-webbing and stamped brass plate',
    airlineNotes: [
      'Fits wide-body overhead bins compressed to 9.5 in',
      'Sized for ferry deck lashing and rail racks',
      'Four solid brass corner tie-down loops',
    ],
    hardwareSpec: 'Sand-cast brass roller buckles and twin-rivet loops',
    imagePrompt:
      'Daylight studio three-quarter photograph on pale limestone of the 45L Expedition Locker',
  },
];

export const ADDON_POUCHES: AddonPouch[] = [
  {
    id: 'wax-tin',
    name: 'Martexin Wax Tin',
    price: 18,
    weightLbs: 0.3,
    weightKg: 0.14,
    summary: '4 oz reproofing balm for field touch-ups',
    detail: 'Beeswax and shelter duck paraffin blend',
  },
  {
    id: 'bridle-tag',
    name: 'Bridle Luggage Tag',
    price: 32,
    weightLbs: 0.15,
    weightKg: 0.07,
    summary: '11 oz English bridle leather with brass buckle',
    detail: 'Privacy flap and linen stitch',
  },
  {
    id: 'cube-trio',
    name: 'Compression Cube Trio',
    price: 54,
    weightLbs: 0.65,
    weightKg: 0.29,
    summary: 'Three ripstop organizers sized to Headland packs',
    detail: 'Water-repellent zips and flat-pack gussets',
  },
];

export const SHELL_ASSEMBLIES: ShellAssembly[] = [
  {
    id: 'poly-600d',
    label: '600D poly + PU',
    shortLabel: 'Single-ply 600D poly',
    hydrostaticMm: 1200,
    martindaleRubs: 32000,
    constructionNote: 'Single-ply polyester with spray PU that crazes at creases.',
  },
  {
    id: 'unlined-duck',
    label: 'Unlined 18 oz duck',
    shortLabel: 'Unlined 18 oz duck',
    hydrostaticMm: 4800,
    martindaleRubs: 118000,
    constructionNote: 'Waxed cotton beads spray well, then slowly wicks in sustained gales.',
  },
  {
    id: 'headland-dual',
    label: 'Headland dual-wall',
    shortLabel: 'Headland dual-wall',
    hydrostaticMm: 12000,
    martindaleRubs: 142400,
    constructionNote: '18 oz dry-waxed shelter duck over an RF-welded 420D TPU liner.',
  },
];

export const CRAFT_LAYERS: CraftLayer[] = [
  {
    id: 'craft-duck',
    indexLabel: '01',
    title: '18 oz Martexin shelter duck',
    summary:
      'Two-ply domestic cotton hot-waxed to shed Atlantic spray cleanly, double-felled with #69 bonded nylon.',
    specLeftLabel: 'Lockstitch',
    specLeftValue: '#69 nylon, 8 SPI',
    specRightLabel: 'Abrasion',
    specRightValue: '142,400 Martindale rubs',
    plateKey: 'duck',
    imagePrompt:
      'Macro studio photograph of 18 oz wax-impregnated shelter duck on a sunlit oak bench',
  },
  {
    id: 'craft-liner',
    indexLabel: '02',
    title: 'RF-welded 420D TPU liner',
    summary:
      'A suspended TPU tub fused without needle holes keeps wool dry to 12,000 mm hydrostatic head.',
    specLeftLabel: 'Joinery',
    specLeftValue: '0.5 mm RF seam weld',
    specRightLabel: 'Water column',
    specRightValue: '12,000 mm hydrostatic',
    plateKey: 'liner',
    imagePrompt:
      'Macro photograph of water beading over waxed canvas and RF-welded 420D TPU barrier',
  },
  {
    id: 'craft-brass',
    indexLabel: '03',
    title: 'Sand-cast solid brass',
    summary:
      'Unlacquered naval brass buckles, G-hooks, and corner rivets weather cleanly in salt air without flaking.',
    specLeftLabel: 'Hardware',
    specLeftValue: 'Unlacquered solid brass',
    specRightLabel: 'Closure',
    specRightValue: 'YKK #10 AquaGuard',
    plateKey: 'brass',
    imagePrompt:
      'Macro studio photograph of sand-cast unlacquered solid brass roller buckle',
  },
  {
    id: 'craft-leather',
    indexLabel: '04',
    title: '11 oz English bridle leather',
    summary:
      'Hand-skived and beeswax-burnished bridle handles break in to your grip and unbolt for bench replacement.',
    specLeftLabel: 'Edge finish',
    specLeftValue: 'Beeswax-burnished',
    specRightLabel: 'Bench service',
    specRightValue: 'Portland and Aberdeen',
    plateKey: 'leather',
    imagePrompt:
      'Macro studio photograph of hand-skived 11 oz English bridle leather handles',
  },
];

export const FIELD_DISPATCHES: FieldDispatch[] = [
  {
    id: 'dispatch-0142',
    serial: '#HL-0142',
    title: '410 days North Atlantic ferry service',
    packId: 'harbor-38l',
    packName: '38L Harbor Weekender',
    finishId: 'olive',
    workshop: 'Portland, Maine',
    benchSummary: 'Hot-kettle re-wax and brass roller check.',
    fieldRoute: 'Casco Bay and Nova Scotia ferry decks',
    inspectionNotes:
      'Returned after 410 crossing days with salt crust along the base gusset. Welded TPU liner passed pressure check at zero seepage; shell cleaned and re-waxed.',
    checklist: [
      'Liner verified at 12,000 mm hydrostatic head',
      'Full hot-kettle Martexin beeswax reproofing',
      'Brass roller pins oiled and torque-checked',
      'YKK #10 AquaGuard teeth flushed of salt',
    ],
    plateKey: 'ferry',
    imagePrompt:
      'Salt-weathered weekender resting on a coastal ferry bench in harbor mist',
  },
  {
    id: 'dispatch-0289',
    serial: '#HL-0289',
    title: '89 regional flights, zero gate-check',
    packId: 'rolltop-24l',
    packName: '24L Daily Rolltop',
    finishId: 'slate',
    workshop: 'Portland, Maine',
    benchSummary: 'Bridle handle burnish and corner restitch.',
    fieldRoute: 'New England regional turboprop cabins',
    inspectionNotes:
      'Logged 89 under-seat segments over 26 months. Lower corner binding scuffed on seat rails while the TPU liner held; restitched 4 inches at 8 SPI and re-burnished the handle.',
    checklist: [
      'Lower corner restitched with #69 nylon at 8 SPI',
      'Bridle haul loop burnished with beeswax',
      'Brass G-hook anchor inspected for wear',
      'Completed free under lifetime stitch guarantee',
    ],
    plateKey: 'overhead',
    imagePrompt:
      '24L Daily Rolltop commuter pack styled for regional cabin transit',
  },
  {
    id: 'dispatch-0317',
    serial: '#HL-0317',
    title: 'Year-6 brass rivet and re-wax reset',
    packId: 'locker-45l',
    packName: '45L Expedition Locker',
    finishId: 'ochre',
    workshop: 'Aberdeen, Scotland',
    benchSummary: 'Twin corner rivets replaced and full re-wax.',
    fieldRoute: 'Orkney and Shetland workboat crossings',
    inspectionNotes:
      'Six-year shell arrived with two worn lash rivets and sun-bleached webbing ridges. Hand-peened twin brass rivets with backing washers and completed a full Aberdeen re-wax.',
    checklist: [
      'Twin lash rivets replaced with solid brass burrs',
      'Cross-webbing anchor seams reinforced',
      'Full shell hot-kettle re-waxed in Aberdeen',
      'Bridle straps conditioned for winter salt',
    ],
    plateKey: 'rewax',
    imagePrompt:
      'Workshop repair bench with beeswax tin, brass hardware, and waxed canvas',
  },
];

export const TRIP_OPTIONS: { id: TripLengthId; label: string }[] = [
  { id: 'short', label: '2 to 3 days' },
  { id: 'week', label: '5 to 7 days' },
  { id: 'expedition', label: 'Expedition' },
];

export const CLIMATE_OPTIONS: { id: ClimateId; label: string }[] = [
  { id: 'coastal', label: 'Wet coastal' },
  { id: 'alpine', label: 'Alpine snow' },
  { id: 'commute', label: 'Urban commute' },
];

export const AIRLINE_OPTIONS: { id: AirlineTierId; label: string }[] = [
  { id: 'regional', label: 'Regional jet 21.5″' },
  { id: 'mainline', label: 'Mainline international' },
  { id: 'cargo', label: 'Checked cargo' },
];

export const REPAIR_SERVICES = [
  'Hot-kettle re-wax ($24)',
  'Free seam or rivet repair',
  'Bridle strap conditioning',
] as const;

export const WAX_TIN_THRESHOLD = 350;
export const KIT_DISCOUNT_RATE = 0.12;
