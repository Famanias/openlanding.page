export type LandscapeFilter =
  | 'All Landscapes'
  | 'Highland Stone'
  | 'Fjord Timber'
  | 'Coastal Cliff';

export type RegionOption =
  | 'All Regions'
  | 'Scottish Highlands'
  | 'Faroe Islands'
  | 'Western Norway'
  | 'Outer Hebrides';

export type HeroSeasonOption =
  | 'Winter Hearth'
  | 'Vernal Light'
  | 'Midnight Sun'
  | 'Autumn Mist';

export type HeroStayType =
  | 'Private Stay · 3–10 Nights'
  | 'Residency · 14–60 Days';

export type StayFormat =
  | 'Private Stay'
  | 'Creative Residency'
  | 'Keyholder Fellowship';

export type SeasonId = 'vernal' | 'solstice' | 'moorland' | 'polar';

export interface SanctuarySpec {
  label: string;
  value: string;
}

export interface SeasonalRate {
  season: string;
  rate: string;
  minimum: string;
}

export interface Sanctuary {
  id: string;
  dossierCode: string;
  name: string;
  landscape: Exclude<LandscapeFilter, 'All Landscapes'>;
  region: Exclude<RegionOption, 'All Regions'>;
  locationLabel: string;
  coordinates: string;
  elevation: string;
  sleeps: number;
  nightlyRate: number;
  nightlyRateLabel: string;
  summary: string;
  architecturalNotes: string;
  image: string;
  imageAlt: string;
  specs: SanctuarySpec[];
  seasonalRates: SeasonalRate[];
}

export interface SeasonProvision {
  category: string;
  title: string;
  detail: string;
}

export interface SeasonProfile {
  id: SeasonId;
  tabLabel: string;
  shortLabel: string;
  heroOption: HeroSeasonOption;
  headline: string;
  atmosphere: string;
  image: string;
  imageAlt: string;
  imageOverlayClass: string;
  telemetry: {
    daylight: string;
    meanTemp: string;
    tideWind: string;
    hearthReady: string;
  };
  provisions: SeasonProvision[];
}

export interface ResidentVoice {
  id: string;
  quote: string;
  name: string;
  discipline: string;
  sanctuary: string;
  season: string;
}

export interface ReservationFormValues {
  stayFormat: StayFormat;
  sanctuaryId: string;
  season: HeroSeasonOption;
  guests: number;
  fullName: string;
  email: string;
  notes: string;
}

export interface ReservationValidationErrors {
  fullName?: string;
  email?: string;
  guests?: string;
  sanctuaryId?: string;
}

export interface ReservationReceipt {
  reference: string;
  stayFormat: StayFormat;
  sanctuaryName: string;
  season: HeroSeasonOption;
  guests: number;
  fullName: string;
  email: string;
  notes: string;
  submittedAt: string;
}

export const LANDSCAPE_FILTERS: LandscapeFilter[] = [
  'All Landscapes',
  'Highland Stone',
  'Fjord Timber',
  'Coastal Cliff',
];

export const REGION_OPTIONS: RegionOption[] = [
  'All Regions',
  'Scottish Highlands',
  'Faroe Islands',
  'Western Norway',
  'Outer Hebrides',
];

export const HERO_SEASON_OPTIONS: HeroSeasonOption[] = [
  'Winter Hearth',
  'Vernal Light',
  'Midnight Sun',
  'Autumn Mist',
];

export const HERO_STAY_TYPES: HeroStayType[] = [
  'Private Stay · 3–10 Nights',
  'Residency · 14–60 Days',
];

export const STAY_FORMATS: StayFormat[] = [
  'Private Stay',
  'Creative Residency',
  'Keyholder Fellowship',
];

export const SANCTUARIES: Sanctuary[] = [
  {
    id: 'torridon-bothy',
    dossierCode: 'SLW · 01',
    name: 'Torridon Bothy',
    landscape: 'Highland Stone',
    region: 'Scottish Highlands',
    locationLabel: 'Wester Ross, Scotland',
    coordinates: '57.54° N, 5.51° W',
    elevation: '118m ASL',
    sleeps: 4,
    nightlyRate: 680,
    nightlyRateLabel: '£680/night',
    summary:
      '18th-century granite ruin reimagined with charred Scottish larch, deep window seats, and a lochside wood-fired cedar sauna.',
    architecturalNotes:
      'Built directly inside dry-laid gneiss footings dating from 1784, the extension sits lightly on helical piles to preserve surrounding peat moss and heather. Hand-woven Hebridean wool lines the sleeping alcove while a private hydro run feeds floor heating year-round.',
    image: '/templates/solway/sanctuary-torridon-bothy.jpg',
    imageAlt:
      'Torridon Bothy in Wester Ross, Scotland — weathered granite stone ruin paired with blackened larch timber beside a still Highland loch at twilight',
    specs: [
      { label: 'Floor Area', value: '142 m² across stone nave & timber wing' },
      { label: 'Heating', value: 'Micro-hydro radiant floors & soapstone hearth' },
      { label: 'Water Source', value: 'UV-filtered granite hill spring' },
      {
        label: 'Studio Equipment',
        value: 'North-lit oak drafting desk, 4×5 darkroom bay, Garrard turntable',
      },
      {
        label: 'Nearest Ferry / Airstrip',
        value: 'Inverness Airport (1h 25m) · Shieldaig pier (14m)',
      },
    ],
    seasonalRates: [
      { season: 'Vernal · Spring', rate: '£680 / night', minimum: '3-night min' },
      { season: 'Solstice · Summer', rate: '£760 / night', minimum: '4-night min' },
      { season: 'Moorland · Autumn', rate: '£720 / night', minimum: '3-night min' },
      { season: 'Polar · Winter', rate: '£680 / night', minimum: '3-night min' },
    ],
  },
  {
    id: 'kalsoy-cliff-house',
    dossierCode: 'SLW · 02',
    name: 'Kalsoy Cliff House',
    landscape: 'Coastal Cliff',
    region: 'Faroe Islands',
    locationLabel: 'Faroe Islands',
    coordinates: '62.22° N, 6.76° W',
    elevation: '204m ASL',
    sleeps: 2,
    nightlyRate: 740,
    nightlyRateLabel: '£740/night',
    summary:
      'Cantilevered basalt and turf-roof monolith suspended above Atlantic swells with an acoustically treated listening room.',
    architecturalNotes:
      'Anchored into volcanic basalt above the northern sound, the house disappears beneath native fescue turf from the ridge approach. Inside, Douglas fir slats and wool baffles tune the listening room so gale winds register only as a low, distant cadence.',
    image: '/templates/solway/sanctuary-kalsoy-cliff.jpg',
    imageAlt:
      'Kalsoy Cliff House in the Faroe Islands — cantilevered dark basalt stone and mossy turf-roof house overlooking foggy North Atlantic cliffs',
    specs: [
      { label: 'Floor Area', value: '96 m² single-level cliff cantilever' },
      { label: 'Heating', value: 'Geothermal borehole & cast-iron wood stove' },
      { label: 'Water Source', value: 'Collected basalt fissure rainwater cistern' },
      {
        label: 'Studio Equipment',
        value: 'Acoustically damped listening room, Nagra tape deck, upright felt piano',
      },
      {
        label: 'Nearest Ferry / Airstrip',
        value: 'Syðradalur ferry (18m) · Vágar Airport (1h 40m)',
      },
    ],
    seasonalRates: [
      { season: 'Vernal · Spring', rate: '£740 / night', minimum: '3-night min' },
      { season: 'Solstice · Summer', rate: '£820 / night', minimum: '4-night min' },
      { season: 'Moorland · Autumn', rate: '£780 / night', minimum: '3-night min' },
      { season: 'Polar · Winter', rate: '£740 / night', minimum: '3-night min' },
    ],
  },
  {
    id: 'aurland-ridge-cabin',
    dossierCode: 'SLW · 03',
    name: 'Aurland Ridge Cabin',
    landscape: 'Fjord Timber',
    region: 'Western Norway',
    locationLabel: 'Vestland, Norway',
    coordinates: '60.90° N, 7.19° E',
    elevation: '640m ASL',
    sleeps: 6,
    nightlyRate: 890,
    nightlyRateLabel: '£890/night',
    summary:
      'Cross-laminated pine pavilion perched above the mist line with floor-to-ceiling triple glazing and spring-fed plunge trough.',
    architecturalNotes:
      'Framed in heartwood pine finished with linseed pine tar, the gabled glass front opens directly onto low cloud inversions sweeping through the fjord below. A carved granite plunge trough outside stays fed by snowmelt throughout the year.',
    image: '/templates/solway/sanctuary-aurland-ridge.jpg',
    imageAlt:
      'Aurland Ridge Cabin in Western Norway — blackened cross-laminated timber pavilion perched above drifting fjord mist at dusk',
    specs: [
      { label: 'Floor Area', value: '188 m² gabled pavilion & loft library' },
      { label: 'Heating', value: 'Solar thermal bank & Norwegian masonry stove' },
      { label: 'Water Source', value: 'High-altitude glacial meltwater conduit' },
      {
        label: 'Studio Equipment',
        value: 'Large-format worktable, pottery wheel, kiln shed & northern skylights',
      },
      {
        label: 'Nearest Ferry / Airstrip',
        value: 'Flåm quay (25m) · Sogndal Airport (1h 10m)',
      },
    ],
    seasonalRates: [
      { season: 'Vernal · Spring', rate: '£890 / night', minimum: '3-night min' },
      { season: 'Solstice · Summer', rate: '£960 / night', minimum: '4-night min' },
      { season: 'Moorland · Autumn', rate: '£910 / night', minimum: '3-night min' },
      { season: 'Polar · Winter', rate: '£890 / night', minimum: '3-night min' },
    ],
  },
  {
    id: 'harris-machair-pavilion',
    dossierCode: 'SLW · 04',
    name: 'Harris Machair Pavilion',
    landscape: 'Coastal Cliff',
    region: 'Outer Hebrides',
    locationLabel: 'Outer Hebrides, Scotland',
    coordinates: '57.89° N, 6.95° W',
    elevation: '19m ASL',
    sleeps: 2,
    nightlyRate: 620,
    nightlyRateLabel: '£620/night',
    summary:
      'Low-slung drystone writing retreat overlooking tidal white sands, complete with drafting table and kiln-fired stove.',
    architecturalNotes:
      'Tucked behind wind-sheared marram dunes along the western machair, the pavilion keeps a low slate roof profile against Atlantic squalls. A corner glass study desk tracks the full sweep of the tide across shell-white sands.',
    image: '/templates/solway/sanctuary-harris-machair.jpg',
    imageAlt:
      'Harris Machair Pavilion in the Outer Hebrides — low-slung drystone and slate writing shelter overlooking tidal white sands at twilight',
    specs: [
      { label: 'Floor Area', value: '84 m² single-volume stone studio' },
      { label: 'Heating', value: 'Small-scale wind turbine battery & kiln stove' },
      { label: 'Water Source', value: 'Peat-filtered island borehole & rainwater' },
      {
        label: 'Studio Equipment',
        value: 'Ash drafting desk, archival map drawers, 600-volume coastal library',
      },
      {
        label: 'Nearest Ferry / Airstrip',
        value: 'Tarbert ferry terminal (22m) · Stornoway Airport (1h 05m)',
      },
    ],
    seasonalRates: [
      { season: 'Vernal · Spring', rate: '£620 / night', minimum: '3-night min' },
      { season: 'Solstice · Summer', rate: '£690 / night', minimum: '4-night min' },
      { season: 'Moorland · Autumn', rate: '£650 / night', minimum: '3-night min' },
      { season: 'Polar · Winter', rate: '£620 / night', minimum: '3-night min' },
    ],
  },
];

export const SEASONS: SeasonProfile[] = [
  {
    id: 'vernal',
    tabLabel: 'Vernal · Spring',
    shortLabel: 'Vernal',
    heroOption: 'Vernal Light',
    headline: 'Tidal clarity and the return of pale blue mornings.',
    atmosphere:
      'Between April and May, winter gales give way to crisp salt air, migrating seabirds along the machair, and lingering silver dusk that stretches well past nine in the evening.',
    image: '/templates/solway/sanctuary-harris-machair.jpg',
    imageAlt:
      'Outer Hebrides coastal pavilion in crisp vernal spring twilight overlooking tidal sands',
    imageOverlayClass:
      'bg-gradient-to-t from-[#0A0B0A]/85 via-[#18201E]/20 to-transparent',
    telemetry: {
      daylight: '15h 18m',
      meanTemp: '8°C',
      tideWind: 'Brisk NW',
      hearthReady: 'Evening Only',
    },
    provisions: [
      {
        category: 'Larder Box',
        title: 'Early Seaweed Butter & Smoked Haddock',
        detail:
          'Cold-smoked Stornoway fish, wild garlic oil, stone-milled oatcakes, and raw island blossom honey.',
      },
      {
        category: 'Field Craft',
        title: 'Low-Water Kelp & Tidal Walk',
        detail:
          'Guided dawn foraging along spring neap tides with local marine botanists and insulated dry-bags.',
      },
      {
        category: 'Studio Kit',
        title: 'Botanical Press & Cyanotype Paper',
        detail:
          'Archival cotton rag sheets, cedar specimen press, and calibrated north-light drafting lamps.',
      },
    ],
  },
  {
    id: 'solstice',
    tabLabel: 'Solstice · Summer',
    shortLabel: 'Solstice',
    heroOption: 'Midnight Sun',
    headline: 'Suspended northern twilight that never fully darkens.',
    atmosphere:
      'High summer above 57°N dissolves ordinary schedules. Mist pools inside deep Norwegian fjords at midnight while the horizon holds a soft pewter glow until dawn.',
    image: '/templates/solway/sanctuary-aurland-ridge.jpg',
    imageAlt:
      'Western Norway timber cabin overlooking fjord mist during long northern solstice light',
    imageOverlayClass:
      'bg-gradient-to-t from-[#0A0B0A]/85 via-[#222820]/15 to-transparent',
    telemetry: {
      daylight: '18h 42m',
      meanTemp: '11°C',
      tideWind: 'Gentle WSW',
      hearthReady: 'Yes',
    },
    provisions: [
      {
        category: 'Larder Box',
        title: 'Smoked Sea Trout & Cloudberry Preserve',
        detail:
          'Line-caught fjord trout, naturally leavened rye sourdough, cultured goat butter, and heather honey.',
      },
      {
        category: 'Field Craft',
        title: 'Dusk Sea-Kayak Launch',
        detail:
          'Private wooden sea-kayaks staged at the loch slipway for quiet midnight paddles across still water.',
      },
      {
        category: 'Studio Kit',
        title: 'Medium-Format Film Fridge & Vinyl Archive',
        detail:
          'Chilled 120mm monochrome film stock, hand-indexed ambient vinyl records, and portable field recorder.',
      },
    ],
  },
  {
    id: 'moorland',
    tabLabel: 'Moorland · Autumn',
    shortLabel: 'Moorland',
    heroOption: 'Autumn Mist',
    headline: 'Copper bracken, woodsmoke, and low cloud over stone.',
    atmosphere:
      'As days contract through October, red deer descend into the glens and the stone walls hold radiant warmth from morning stoves. Built for deep reading, drafting, and long walks in oilskin.',
    image: '/templates/solway/sanctuary-torridon-bothy.jpg',
    imageAlt:
      'Torridon Bothy granite house in autumn Highland mist beside a dark loch',
    imageOverlayClass:
      'bg-gradient-to-t from-[#0A0B0A]/88 via-[#26241B]/25 to-transparent',
    telemetry: {
      daylight: '10h 04m',
      meanTemp: '6°C',
      tideWind: 'Steady SW',
      hearthReady: 'All Day',
    },
    provisions: [
      {
        category: 'Larder Box',
        title: 'Highland Venison & Chanterelle Pantry',
        detail:
          'Dry-aged estate venison, foraged birch chanterelles, smoked sea salt, and single-estate Assam tea.',
      },
      {
        category: 'Field Craft',
        title: 'Guided Peat-Bog & Lichen Walk',
        detail:
          'Natural-dye lichen study across the Torridon watershed followed by a wood-fired cedar sauna session.',
      },
      {
        category: 'Studio Kit',
        title: 'Drafting Table & Archival Ink Set',
        detail:
          'Weighted brass rules, walnut gall inks, heavy cold-press portfolios, and physical network kill-switch.',
      },
    ],
  },
  {
    id: 'polar',
    tabLabel: 'Polar · Winter',
    shortLabel: 'Polar',
    heroOption: 'Winter Hearth',
    headline: 'Short silver days framed by Atlantic storms and firelight.',
    atmosphere:
      'Six hours of low horizontal daylight turn every sanctuary into a self-contained vessel. Seasoned birch sits stacked dry under slate eaves while storm swell echoes beneath the cliff.',
    image: '/templates/solway/sanctuary-kalsoy-cliff.jpg',
    imageAlt:
      'Kalsoy Cliff House weathered basalt sanctuary braced against winter North Atlantic swell',
    imageOverlayClass:
      'bg-gradient-to-t from-[#0A0B0A]/90 via-[#121618]/30 to-transparent',
    telemetry: {
      daylight: '05h 52m',
      meanTemp: '2°C',
      tideWind: 'Gale WNW',
      hearthReady: 'Stoked Pre-Arrival',
    },
    provisions: [
      {
        category: 'Larder Box',
        title: 'Slow-Braised Broth & Rye Loaf Provisions',
        detail:
          'Root-cellar stew kit, smoked mutton sausage, beeswax taper candles, and aged Islay single malt.',
      },
      {
        category: 'Field Craft',
        title: 'Storm-Watch Listening & Sauna Ritual',
        detail:
          'Hydrophone cliff listening session paired with cedar sauna intervals and cold spring-trough plunges.',
      },
      {
        category: 'Studio Kit',
        title: 'Acoustic Room & Magnetic Tape Archive',
        detail:
          'Calibrated warm studio lamps, blank reel-to-reel spools, wool throws, and curated winter monograph stack.',
      },
    ],
  },
];

export const RESIDENT_VOICES: ResidentVoice[] = [
  {
    id: 'elena-vance',
    quote:
      'Three weeks at Torridon Bothy with the network switch flipped off gave me an entire monograph. You measure time by kettle steam and tide lines instead of notifications.',
    name: 'Elena Vance',
    discipline: 'Architectural Historian',
    sanctuary: 'Torridon Bothy',
    season: 'November',
  },
  {
    id: 'henrik-lind',
    quote:
      'At Kalsoy, the basalt walls hold the Atlantic gale as a low C-sharp drone. Every evening I recorded forty minutes of rain and felt piano—the quietest, clearest album I have ever made.',
    name: 'Henrik Lind',
    discipline: 'Composer',
    sanctuary: 'Kalsoy Cliff House',
    season: 'January',
  },
  {
    id: 'maren-solberg',
    quote:
      'Waking above a solid floor of fjord cloud changes how your hands work with clay. Aurland stripped away every urgency except morning light, spring water, and the kiln.',
    name: 'Maren Solberg',
    discipline: 'Ceramicist',
    sanctuary: 'Aurland Ridge Cabin',
    season: 'June',
  },
];

export function filterSanctuaries(
  sanctuaries: Sanctuary[],
  landscape: LandscapeFilter,
  region: RegionOption
): Sanctuary[] {
  return sanctuaries.filter((item) => {
    const matchesLandscape =
      landscape === 'All Landscapes' || item.landscape === landscape;
    const matchesRegion = region === 'All Regions' || item.region === region;
    return matchesLandscape && matchesRegion;
  });
}

export function getNextResidentIndex(
  currentIndex: number,
  delta: number,
  total: number
): number {
  if (total <= 0) return 0;
  return (currentIndex + delta + total) % total;
}

export function formatIndexNumber(index: number): string {
  return String(index + 1).padStart(2, '0');
}

export function validateAlmanacEmail(email: string): string | null {
  const trimmed = email.trim();
  if (!trimmed) {
    return 'Enter an email address to receive the Seasonal Almanac.';
  }
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  if (!emailPattern.test(trimmed)) {
    return 'Please enter a valid email address (for example, name@studio.com).';
  }
  return null;
}

export function validateReservationInquiry(
  values: ReservationFormValues
): ReservationValidationErrors {
  const errors: ReservationValidationErrors = {};

  if (!values.fullName.trim() || values.fullName.trim().length < 2) {
    errors.fullName = 'Please enter your full name.';
  }

  const emailError = validateAlmanacEmail(values.email);
  if (emailError) {
    errors.email = 'Please enter a valid email address for your dossier.';
  }

  const maxGuests = values.stayFormat === 'Keyholder Fellowship' ? 6 : 6;
  if (!Number.isInteger(values.guests) || values.guests < 1 || values.guests > maxGuests) {
    errors.guests = `Guest count must be between 1 and ${maxGuests}.`;
  }

  if (
    values.stayFormat !== 'Keyholder Fellowship' &&
    !values.sanctuaryId.trim()
  ) {
    errors.sanctuaryId = 'Please select a preferred sanctuary.';
  }

  return errors;
}

export function generateInquiryReference(
  sanctuaryId: string,
  stayFormat: StayFormat,
  email: string
): string {
  const seed = `${sanctuaryId}|${stayFormat}|${email.trim().toLowerCase()}`;
  let hash = 0;
  for (let i = 0; i < seed.length; i += 1) {
    hash = (hash * 31 + seed.charCodeAt(i)) % 900;
  }
  const code = String(84 + (hash % 880)).padStart(3, '0');
  return `SLW-2026-${code}`;
}

export function mapHeroStayTypeToFormat(stayType: HeroStayType): StayFormat {
  return stayType === 'Residency · 14–60 Days'
    ? 'Creative Residency'
    : 'Private Stay';
}
