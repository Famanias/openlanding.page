export interface EngineeringStage {
  id: number;
  indexLabel: string;
  title: string;
  metric: string;
  summary: string;
  detail: string;
  circuitKey: 'warmup' | 'pump' | 'grouphead' | 'steam';
}

export const ENGINEERING_STAGES: EngineeringStage[] = [
  {
    id: 0,
    indexLabel: '01 · 180s Flash Warmup',
    title: 'Dual 1,400W Cartridge Boilers',
    metric: '180 s to 93.0 °C',
    summary:
      'Independent 0.8 L brew and 1.5 L steam boilers in surgical 316L stainless steel reach full thermal equilibrium in three minutes flat.',
    detail:
      'Active cartridge heaters paired with insulated brass manifolds eliminate the 25-minute wait common to legacy E61 thermosiphons.',
    circuitKey: 'warmup',
  },
  {
    id: 1,
    indexLabel: '02 · Whisper Rotary Pump',
    title: '41 dBA Commercial Brass Vane',
    metric: '9.0 BAR · 41 dBA',
    summary:
      'Machined brass rotary pump holds a dead-flat 9.0-bar pressure ceiling without the rattle and chatter of vibratory solenoid pumps.',
    detail:
      'Run straight from the 2.4 L top-fill reservoir or switch the rear manifold valve for direct braided-line plumbing with 2.2-bar line pre-infusion.',
    circuitKey: 'pump',
  },
  {
    id: 2,
    indexLabel: '03 · Saturated Brass Group',
    title: 'Direct-Coupled PID Thermal Block',
    metric: '±0.1 °C Variance',
    summary:
      'Water travels zero exposed cold inches between the coffee boiler and the 58mm dispersion screen, locking extraction temperature within a tenth of a degree.',
    detail:
      'Pull six back-to-back single-origin ristrettos with zero temperature surfing or cooling flushes.',
    circuitKey: 'grouphead',
  },
  {
    id: 3,
    indexLabel: '04 · 2.2-Bar Dry Steam',
    title: 'Simultaneous Microfoam Architecture',
    metric: '14 s Cortado Steam',
    summary:
      'Dedicated 1.5 L service boiler holds 2.2 bars of dry, condensation-free steam so you can texture velvety oat or whole milk while your shot pours.',
    detail:
      'Cool-touch double-walled wand with a four-hole tip and solid American walnut rotary valve.',
    circuitKey: 'steam',
  },
];

export interface ComparisonRow {
  feature: string;
  baro: string;
  appliance: string;
  legacyE61: string;
}

export const COMPARISON_ROWS: ComparisonRow[] = [
  {
    feature: 'Warmup to 93.0 °C Stability',
    baro: '180 seconds (3 min)',
    appliance: '45 s (thermoblock drift)',
    legacyE61: '24–30 minutes',
  },
  {
    feature: 'Pump Architecture & Sound',
    baro: 'Commercial Rotary · 41 dBA',
    appliance: 'Vibratory · 68 dBA',
    legacyE61: 'Rotary or Vibratory · 54 dBA',
  },
  {
    feature: 'Simultaneous Brew + Dry Steam',
    baro: 'Dual PID Boilers (2.2 bar)',
    appliance: 'Single Circuit (Wait to switch)',
    legacyE61: 'Dual Boiler / HX (Flush req.)',
  },
  {
    feature: 'Boiler & Group Metallurgy',
    baro: '316L Stainless + Lead-Free Brass',
    appliance: 'Aluminum & Plastic Fittings',
    legacyE61: 'Copper / Chrome-Plated Brass',
  },
  {
    feature: 'Home Warranty & Trial',
    baro: '5-Year Parts & Labor · 60-Day Trial',
    appliance: '1-Year Limited',
    legacyE61: '2-Year Dealer Only',
  },
];

export type ReviewCategory = 'all' | 'lattes' | 'light-roast' | 'e61-upgrade';

export interface OwnerReview {
  id: string;
  owner: string;
  city: string;
  finishTag: string;
  duration: string;
  category: Exclude<ReviewCategory, 'all'>[];
  quote: string;
  recipeNote: string;
  imageSrc: string;
  imageAlt: string;
}

export const OWNER_REVIEWS: OwnerReview[] = [
  {
    id: 'elena-vance',
    owner: 'Elena Vance',
    city: 'Seattle, WA',
    finishTag: 'Venetian Oxblood · 14 Months Owned',
    duration: '14 Months Owned',
    category: ['e61-upgrade', 'lattes'],
    quote:
      'Replaced a 45-pound E61 beast that took 28 minutes to warm up. Model 01 is hot before my oat milk comes out of the fridge, and the oxblood enamel looks custom-built for our limestone island.',
    recipeNote: 'Daily pull: 18g in / 36g out in 28s at 93.0 °C',
    imageSrc: '/templates/baro/owner_seattle_oxblood.jpg',
    imageAlt: 'Venetian Oxblood Baro Model 01 on a sunlit Seattle honed limestone countertop beside a ceramic cortado cup',
  },
  {
    id: 'marcus-okafor',
    owner: 'Marcus Okafor',
    city: 'Chicago, IL',
    finishTag: 'Brushed 304 Inox + 64mm Grinder',
    duration: '11 Months Owned',
    category: ['light-roast', 'e61-upgrade'],
    quote:
      'The 4-second soft pre-infusion unlocked bright bergamot clarity in washed Ethiopian beans I could never dial on my old vibratory pump. Zero channeling, shot after shot.',
    recipeNote: 'Daily pull: 18g in / 40g out in 30s at 94.5 °C',
    imageSrc: '/templates/baro/owner_chicago_inox.jpg',
    imageAlt: 'Brushed 304 Inox Baro Model 01 paired with flat-burr grinder in a sunlit Chicago loft kitchen',
  },
  {
    id: 'claire-joon-park',
    owner: 'Claire & Joon Park',
    city: 'Austin, TX',
    finishTag: 'Matte Onyx · 9 Months Owned',
    duration: '9 Months Owned',
    category: ['lattes', 'light-roast'],
    quote:
      'Zero plastic group parts, whisper quiet at 6:30 AM while the kids are still asleep, and steaming two silky flat whites back-to-back feels completely effortless.',
    recipeNote: 'Daily pull: 2 back-to-back flat whites in under 3 minutes',
    imageSrc: '/templates/baro/owner_austin_onyx.jpg',
    imageAlt: 'Matte Onyx Baro Model 01 with walnut accents pulling espresso beside two flat whites in an Austin kitchen',
  },
];

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'water',
    question: 'What water should I use for optimal flavor and boiler longevity?',
    answer:
      'Model 01 ships with an in-tank ion-exchange resin cartridge designed for municipal tap water between 35–85 ppm total hardness. Filtered soft water prevents scale buildup on the 316L stainless heaters while preserving enough magnesium and bicarbonate for sweet, balanced extraction.',
  },
  {
    id: 'plumbing',
    question: 'Can Model 01 plumb directly into a kitchen water line?',
    answer:
      'Yes. Because Model 01 uses a true commercial brass rotary vane pump, you can operate from the top-fill 2.4 L reservoir on day one and switch to direct 3/8" braided line plumbing at any time via the rear manifold selector—enabling silent line-pressure pre-infusion.',
  },
  {
    id: 'electrical',
    question: 'What are the electrical requirements—110V or 220V?',
    answer:
      'North American units run on a standard 110–120V / 15A household outlet (NEMA 5-15P) using intelligent staggered PID power management across the dual 1,400W heaters—no special kitchen rewiring needed. EU/UK 220–240V models are also available on request.',
  },
  {
    id: 'trial',
    question: 'How does the 60-day home countertop trial work?',
    answer:
      'Brew daily on your own counter for 60 days. If Model 01 does not permanently replace your morning café run, email concierge@barothermal.example for a prepaid freight return label and a full 100% refund with zero restocking fees.',
  },
  {
    id: 'in-the-box',
    question: 'What is included inside the shipping crate?',
    answer:
      'Every Baro Model 01 arrives hand-calibrated to 9.0 bar with a 58mm double-spout walnut portafilter, 18g and 20g precision IMS baskets, blind backflush disc, machined steel tamper, braided plumb-in hose, water filter cartridge, microfiber towel, and your machine’s signed Seattle bench-test card.',
  },
];
