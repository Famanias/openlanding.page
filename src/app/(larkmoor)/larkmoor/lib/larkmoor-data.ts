export type BookingFormatId = 'tournament' | 'private' | 'casual';
export type HoldMonthId = 'may' | 'jun';
export type HoldStatus = 'Open' | 'Limited' | 'Held';

export interface FormatItem {
  id: BookingFormatId;
  title: string;
  shortLabel: string;
  summary: string;
  rateLabel: string;
  rateDetail: string;
  minGuests: number;
  maxGuests: number;
  asset: string;
  alt: string;
}

export interface HoleItem {
  id: string;
  tabLabel: string;
  number: string;
  name: string;
  telemetry: string;
  caption: string;
  asset: string;
  alt: string;
  hasFlyoverVideo?: boolean;
}

export interface AmenityItem {
  id: string;
  title: string;
  subline: string;
  asset: string;
  aspectRatio: '3/2' | '4/3';
  alt: string;
}

export interface HoldDateItem {
  iso: string;
  label: string;
  dayOfWeek: string;
  status: HoldStatus;
}

export interface GalleryPlateItem {
  id: string;
  caption: string;
  indexLabel: string;
  asset: string;
  aspectRatio: '16/9' | '4/5' | '3/2';
  column: 'left' | 'right';
  alt: string;
}

export interface RailTick {
  hole: string;
  sectionId: string;
  label: string;
  t: number; // 0..1 normalized position along rail
}

export interface InquiryFormValues {
  format: BookingFormatId;
  date: string;
  guests: string;
  name: string;
  email: string;
  note: string;
}

export interface InquiryValidationErrors {
  date?: string;
  guests?: string;
  name?: string;
  email?: string;
}

export const BRAND = {
  name: 'LARKMOOR',
  tagline: 'The whole course. Yours for the day.',
  address: '1800 Gorse Bluff Road, Northmere Coast',
  email: 'book@larkmoor.example',
  phone: '+1 (555) 014-7290',
} as const;

export const NAV_LINKS = [
  { label: 'Formats', href: '#formats' },
  { label: 'Course', href: '#course' },
  { label: 'Amenities', href: '#amenities' },
  { label: 'Rates', href: '#rates' },
  { label: 'Gallery', href: '#gallery' },
] as const;

export const BOOKING_FORMATS: FormatItem[] = [
  {
    id: 'tournament',
    title: 'Tournament Buyout',
    shortLabel: 'Tournament',
    summary: 'Full 18-hole closure · Up to 144 players · Shotgun & clubhouse.',
    rateLabel: 'From $18,500',
    rateDetail: 'Full day · Up to 144',
    minGuests: 4,
    maxGuests: 144,
    asset: 'format-tournament.png',
    alt: 'Tournament Buyout at Larkmoor — private 18-hole championship setup along the coastal links',
  },
  {
    id: 'private',
    title: 'Private Round',
    shortLabel: 'Private Round',
    summary: 'Unrushed tee block · 4–24 guests · Caddies & open pace.',
    rateLabel: 'From $2,400',
    rateDetail: 'Tee block · 4–24',
    minGuests: 4,
    maxGuests: 24,
    asset: 'format-private.png',
    alt: 'Private Round at Larkmoor — quiet morning foursome walking an open links fairway with caddies',
  },
  {
    id: 'casual',
    title: 'Casual Outing',
    shortLabel: 'Casual Outing',
    summary: '9-hole twilight loop · Up to 48 guests · Lawn terrace & firepits.',
    rateLabel: 'From $4,800',
    rateDetail: 'Twilight · Up to 48',
    minGuests: 4,
    maxGuests: 48,
    asset: 'format-casual.png',
    alt: 'Casual Outing at Larkmoor — golden twilight nine-hole loop overlooking the lawn terrace and firepits',
  },
];

export const COURSE_HOLES: HoleItem[] = [
  {
    id: 'hole-04',
    tabLabel: '04 · Cliff',
    number: '04',
    name: 'Cliff',
    telemetry: 'PAR 3 · 188 YDS',
    caption: 'Ocean carry to a limestone green.',
    asset: 'hole-04-cliff.png',
    alt: 'Hole 04 Cliff — Par 3, 188 yards across coastal surf to a limestone green',
  },
  {
    id: 'hole-11',
    tabLabel: '11 · Dune',
    number: '11',
    name: 'Dune',
    telemetry: 'PAR 4 · 436 YDS',
    caption: 'Fescue ridge guarded by three pot bunkers.',
    asset: 'hole-11-dune.png',
    alt: 'Hole 11 Dune — Par 4, 436 yards winding over a fescue ridge with three sod-wall pot bunkers',
  },
  {
    id: 'hole-18',
    tabLabel: '18 · Home',
    number: '18',
    name: 'Home',
    telemetry: 'PAR 5 · 562 YDS',
    caption: 'Amphitheater finish beneath the pavilion.',
    asset: 'hole-18-green.png',
    alt: 'Hole 18 Home — Par 5, 562 yards rising into an amphitheater green below the stone pavilion',
    hasFlyoverVideo: true,
  },
];

export const AMENITIES: AmenityItem[] = [
  {
    id: 'clubhouse',
    title: 'Clubhouse Pavilion',
    subline: 'Private dining & ocean glass.',
    asset: 'amenity-clubhouse.png',
    aspectRatio: '3/2',
    alt: 'Larkmoor Clubhouse Pavilion with floor-to-ceiling ocean glass and private limestone dining room',
  },
  {
    id: 'caddie',
    title: 'Caddie Barn',
    subline: 'Tour bags & forecaddies.',
    asset: 'amenity-caddie.png',
    aspectRatio: '4/3',
    alt: 'Larkmoor Caddie Barn lined with canvas tour bags and weathered timber benches',
  },
  {
    id: 'range',
    title: 'Practice Range',
    subline: 'Grass tees & short game.',
    asset: 'amenity-range.png',
    aspectRatio: '4/3',
    alt: 'Larkmoor coastal Practice Range featuring fescue grass tees and short-game pitching greens',
  },
  {
    id: 'terrace',
    title: 'Evening Lawn',
    subline: 'Firepits, cocktails & supper.',
    asset: 'amenity-terrace.png',
    aspectRatio: '3/2',
    alt: 'Larkmoor Evening Lawn at dusk with sunken stone firepits and outdoor supper tables',
  },
];

export const HOLD_CALENDAR: Record<HoldMonthId, HoldDateItem[]> = {
  may: [
    { iso: '2027-05-04', label: 'May 04', dayOfWeek: 'Tue', status: 'Open' },
    { iso: '2027-05-08', label: 'May 08', dayOfWeek: 'Sat', status: 'Limited' },
    { iso: '2027-05-12', label: 'May 12', dayOfWeek: 'Wed', status: 'Open' },
    { iso: '2027-05-15', label: 'May 15', dayOfWeek: 'Sat', status: 'Held' },
    { iso: '2027-05-19', label: 'May 19', dayOfWeek: 'Wed', status: 'Open' },
    { iso: '2027-05-22', label: 'May 22', dayOfWeek: 'Sat', status: 'Held' },
    { iso: '2027-05-26', label: 'May 26', dayOfWeek: 'Wed', status: 'Limited' },
    { iso: '2027-05-29', label: 'May 29', dayOfWeek: 'Sat', status: 'Open' },
  ],
  jun: [
    { iso: '2027-06-02', label: 'Jun 02', dayOfWeek: 'Wed', status: 'Open' },
    { iso: '2027-06-05', label: 'Jun 05', dayOfWeek: 'Sat', status: 'Limited' },
    { iso: '2027-06-09', label: 'Jun 09', dayOfWeek: 'Wed', status: 'Open' },
    { iso: '2027-06-12', label: 'Jun 12', dayOfWeek: 'Sat', status: 'Held' },
    { iso: '2027-06-16', label: 'Jun 16', dayOfWeek: 'Wed', status: 'Open' },
    { iso: '2027-06-19', label: 'Jun 19', dayOfWeek: 'Sat', status: 'Limited' },
    { iso: '2027-06-23', label: 'Jun 23', dayOfWeek: 'Wed', status: 'Held' },
    { iso: '2027-06-26', label: 'Jun 26', dayOfWeek: 'Sat', status: 'Open' },
  ],
};

export const GALLERY_PLATES: GalleryPlateItem[] = [
  {
    id: 'dawn-mist',
    caption: 'First Light',
    indexLabel: '01 / 04',
    asset: 'gallery-dawn-mist.png',
    aspectRatio: '16/9',
    column: 'left',
    alt: 'Dawn mist drifting across coastal links turf at Larkmoor',
  },
  {
    id: 'bunker-detail',
    caption: 'Sod-Wall Bunker',
    indexLabel: '02 / 04',
    asset: 'gallery-bunker-detail.png',
    aspectRatio: '4/5',
    column: 'right',
    alt: 'Hand-stacked sod-wall pot bunker carved into golden fescue grass',
  },
  {
    id: 'tee-shot',
    caption: 'Iron Approach',
    indexLabel: '03 / 04',
    asset: 'gallery-tee-shot.png',
    aspectRatio: '3/2',
    column: 'left',
    alt: 'Low-flighted iron approach cutting across sea breeze toward the cliffside green',
  },
  {
    id: 'clubhouse-dusk',
    caption: 'Dusk Pavilion',
    indexLabel: '04 / 04',
    asset: 'gallery-clubhouse-dusk.png',
    aspectRatio: '4/5',
    column: 'right',
    alt: 'Warm timber and glass glow of the Clubhouse Pavilion at last light',
  },
];

export const RAIL_TICKS: RailTick[] = [
  { hole: '01', sectionId: 'hero', label: 'Tee Off', t: 0.0 },
  { hole: '03', sectionId: 'formats', label: 'Formats', t: 0.145 },
  { hole: '06', sectionId: 'course', label: 'Course', t: 0.29 },
  { hole: '09', sectionId: 'amenities', label: 'Amenities', t: 0.435 },
  { hole: '12', sectionId: 'rates', label: 'Rates', t: 0.58 },
  { hole: '15', sectionId: 'gallery', label: 'Gallery', t: 0.725 },
  { hole: '17', sectionId: 'inquire', label: 'Inquire', t: 0.87 },
  { hole: '18', sectionId: 'footer', label: 'Home Green', t: 1.0 },
];

export const SECTION_THEMES: Record<string, 'dark' | 'light'> = {
  hero: 'dark',
  formats: 'light',
  course: 'dark',
  amenities: 'light',
  rates: 'light',
  gallery: 'dark',
  inquire: 'light',
  footer: 'dark',
};

export function getFormatConfig(formatId: BookingFormatId): FormatItem {
  const found = BOOKING_FORMATS.find((f) => f.id === formatId);
  return found ?? BOOKING_FORMATS[0];
}

export function validateInquiryForm(values: InquiryFormValues): InquiryValidationErrors {
  const errors: InquiryValidationErrors = {};
  const format = getFormatConfig(values.format);

  if (!values.date.trim()) {
    errors.date = 'Select a preferred date.';
  } else if (!/^\d{4}-\d{2}-\d{2}$/.test(values.date.trim())) {
    errors.date = 'Enter a valid date.';
  }

  const parsedGuests = Number(values.guests);
  if (!values.guests.trim() || !Number.isFinite(parsedGuests) || !Number.isInteger(parsedGuests)) {
    errors.guests = 'Enter a whole number of guests.';
  } else if (parsedGuests < format.minGuests) {
    errors.guests = `Minimum ${format.minGuests} guests required.`;
  } else if (parsedGuests > format.maxGuests) {
    errors.guests = `${format.title} accommodates up to ${format.maxGuests} guests.`;
  }

  if (!values.name.trim()) {
    errors.name = 'Enter your name.';
  }

  const trimmedEmail = values.email.trim();
  if (!trimmedEmail) {
    errors.email = 'Enter your email address.';
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
    errors.email = 'Enter a valid email address.';
  }

  return errors;
}

export function clampProgress(value: number): number {
  if (!Number.isFinite(value)) return 0;
  return Math.max(0, Math.min(1, value));
}

/**
 * Computes coordinates along the vertical parabolic fairway curve inside a 44×420 SVG viewBox.
 * Curve starts at (22, 24), arcs gently leftward to x≈10 near mid-flight, and finishes at cup (22, 392).
 */
export function getFairwayPoint(progress: number): {
  x: number;
  y: number;
  rotationDeg: number;
  inCup: boolean;
} {
  const t = clampProgress(progress);
  const startY = 24;
  const endY = 392;
  const y = startY + (endY - startY) * t;
  // Gentle quadratic parabolic bow (t=0 -> 22, t=0.5 -> 11, t=1 -> 22)
  const bow = 4 * t * (1 - t);
  const x = 22 - bow * 11;
  const rotationDeg = t * 540;
  const inCup = t >= 0.97;
  return { x, y, rotationDeg, inCup };
}

export function getPassedTickIndex(progress: number): number {
  const t = clampProgress(progress);
  let active = 0;
  for (let i = 0; i < RAIL_TICKS.length; i += 1) {
    if (t >= RAIL_TICKS[i].t - 0.015) {
      active = i;
    }
  }
  return active;
}
