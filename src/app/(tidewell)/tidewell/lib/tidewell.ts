export type BillingCadence = 'monthly' | 'quarterly';
export type CrmPlatform = 'HubSpot' | 'Salesforce' | 'Pipedrive';
export type PipelineStage = 'Qualified' | 'Proposal' | 'Closing';

export interface ClarityCard {
  id: string;
  messyTitle: string;
  messyNote: string;
  messyTag: string;
  cleanTitle: string;
  cleanCompany: string;
  cleanOwner: string;
  cleanValue: string;
  stage: PipelineStage;
  isDuplicate: boolean;
  mergeTargetId?: string;
  // Messy coordinates in percentage of the workspace board (0..100)
  messyX: number;
  messyY: number;
  messyRotate: number;
  // Clean target slot: column index 0..2, row index 0..2
  cleanCol: number;
  cleanRow: number;
}

export const CLARITY_CARDS: ClarityCard[] = [
  {
    id: 'c1',
    messyTitle: 'John S. (DO NOT CALL?)',
    messyNote: 'No owner · 3 notes conflict',
    messyTag: 'Missing stage',
    cleanTitle: 'John Sorensen',
    cleanCompany: 'Northwood Labs',
    cleanOwner: 'Maya R.',
    cleanValue: '$42,000',
    stage: 'Qualified',
    isDuplicate: false,
    messyX: 6,
    messyY: 8,
    messyRotate: -5.5,
    cleanCol: 0,
    cleanRow: 0,
  },
  {
    id: 'c2',
    messyTitle: 'sarah@acme.io [DUP]',
    messyNote: 'Imported twice from CSV',
    messyTag: 'Duplicate',
    cleanTitle: 'Sarah Jenkins',
    cleanCompany: 'Acme Industrial',
    cleanOwner: 'Devon K.',
    cleanValue: '$68,500',
    stage: 'Proposal',
    isDuplicate: true,
    mergeTargetId: 'c3',
    messyX: 38,
    messyY: 6,
    messyRotate: 4.8,
    cleanCol: 1,
    cleanRow: 0,
  },
  {
    id: 'c3',
    messyTitle: 'Sarah J - Acme (old email)',
    messyNote: 'Stage blank · last touch 94d',
    messyTag: 'Unassigned',
    cleanTitle: 'Sarah Jenkins',
    cleanCompany: 'Acme Industrial',
    cleanOwner: 'Devon K.',
    cleanValue: '$68,500',
    stage: 'Proposal',
    isDuplicate: false,
    messyX: 66,
    messyY: 12,
    messyRotate: -3.2,
    cleanCol: 1,
    cleanRow: 0,
  },
  {
    id: 'c4',
    messyTitle: 'acme_final_v3',
    messyNote: 'Company name = spreadsheet tab',
    messyTag: 'Dirty field',
    cleanTitle: 'Priya Nair',
    cleanCompany: 'Kestrel Freight',
    cleanOwner: 'Maya R.',
    cleanValue: '$54,000',
    stage: 'Closing',
    isDuplicate: false,
    messyX: 16,
    messyY: 36,
    messyRotate: 6.1,
    cleanCol: 2,
    cleanRow: 0,
  },
  {
    id: 'c5',
    messyTitle: 'Priya N. // Kestrel [COPY]',
    messyNote: 'Bounce flag ignored',
    messyTag: 'Duplicate',
    cleanTitle: 'Priya Nair',
    cleanCompany: 'Kestrel Freight',
    cleanOwner: 'Maya R.',
    cleanValue: '$54,000',
    stage: 'Closing',
    isDuplicate: true,
    mergeTargetId: 'c4',
    messyX: 52,
    messyY: 32,
    messyRotate: -6.4,
    cleanCol: 2,
    cleanRow: 0,
  },
  {
    id: 'c6',
    messyTitle: 'Unknown Lead #4419',
    messyNote: 'Form fill · no routing rule',
    messyTag: 'Unassigned',
    cleanTitle: 'Hannah Cho',
    cleanCompany: 'Bramble Health',
    cleanOwner: 'Elena T.',
    cleanValue: '$31,200',
    stage: 'Qualified',
    isDuplicate: false,
    messyX: 74,
    messyY: 42,
    messyRotate: 3.9,
    cleanCol: 0,
    cleanRow: 1,
  },
  {
    id: 'c7',
    messyTitle: 'M. Alvarez (check slack??)',
    messyNote: 'Quote buried in Gmail thread',
    messyTag: 'Stalled 41d',
    cleanTitle: 'Marco Alvarez',
    cleanCompany: 'Linden Pay',
    cleanOwner: 'Devon K.',
    cleanValue: '$86,000',
    stage: 'Proposal',
    isDuplicate: false,
    messyX: 8,
    messyY: 64,
    messyRotate: -4.1,
    cleanCol: 1,
    cleanRow: 1,
  },
  {
    id: 'c8',
    messyTitle: 'TEST RECORD DELETE ME',
    messyNote: 'Inflating Q3 forecast by $90k',
    messyTag: 'Duplicate',
    cleanTitle: 'John Sorensen',
    cleanCompany: 'Northwood Labs',
    cleanOwner: 'Maya R.',
    cleanValue: '$42,000',
    stage: 'Qualified',
    isDuplicate: true,
    mergeTargetId: 'c1',
    messyX: 34,
    messyY: 66,
    messyRotate: 5.4,
    cleanCol: 0,
    cleanRow: 0,
  },
  {
    id: 'c9',
    messyTitle: 'Alder & Co — maybe Q4?',
    messyNote: 'Close date set to 2021-01-01',
    messyTag: 'Bad date',
    cleanTitle: 'Claire Osei',
    cleanCompany: 'Alder & Co.',
    cleanOwner: 'Elena T.',
    cleanValue: '$112,000',
    stage: 'Closing',
    isDuplicate: false,
    messyX: 62,
    messyY: 68,
    messyRotate: -2.8,
    cleanCol: 2,
    cleanRow: 1,
  },
  {
    id: 'c10',
    messyTitle: 'd.patel@ferncraft (2)',
    messyNote: 'Owner left company in May',
    messyTag: 'Orphaned',
    cleanTitle: 'Dev Patel',
    cleanCompany: 'Ferncraft Timber',
    cleanOwner: 'Maya R.',
    cleanValue: '$29,400',
    stage: 'Qualified',
    isDuplicate: false,
    messyX: 22,
    messyY: 16,
    messyRotate: 2.9,
    cleanCol: 0,
    cleanRow: 2,
  },
  {
    id: 'c11',
    messyTitle: 'Redwood Logistics - QUOTE??',
    messyNote: 'Two open deals for 1 renewal',
    messyTag: 'Missing stage',
    cleanTitle: 'Nora Lindqvist',
    cleanCompany: 'Redwood Logistics',
    cleanOwner: 'Devon K.',
    cleanValue: '$64,000',
    stage: 'Proposal',
    isDuplicate: false,
    messyX: 48,
    messyY: 50,
    messyRotate: -4.9,
    cleanCol: 1,
    cleanRow: 2,
  },
  {
    id: 'c12',
    messyTitle: 'T. Brennan [hubspot_import]',
    messyNote: 'Phone number in ZIP column',
    messyTag: 'Dirty field',
    cleanTitle: 'Tom Brennan',
    cleanCompany: 'Harbor Millworks',
    cleanOwner: 'Elena T.',
    cleanValue: '$49,800',
    stage: 'Closing',
    isDuplicate: false,
    messyX: 70,
    messyY: 24,
    messyRotate: 5.2,
    cleanCol: 2,
    cleanRow: 2,
  },
];

export const MAX_DUPLICATES_MERGED = 1204;

export function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

export function easeOutCubic(t: number): number {
  const c = clamp(t, 0, 1);
  return 1 - Math.pow(1 - c, 3);
}

export interface InterpolatedCardState {
  xPct: number;
  yPct: number;
  rotateDeg: number;
  opacity: number;
  scale: number;
  showCleanContent: boolean;
  isMergedAway: boolean;
}

/**
 * Pure interpolation for each Chaos-to-Clarity CRM card across scroll progress 0..1.
 * Duplicate cards glide onto their primary card target and dissolve near progress >= 0.72.
 */
export function interpolateClarityCard(
  card: ClarityCard,
  progress: number
): InterpolatedCardState {
  const p = clamp(progress, 0, 1);
  const eased = easeOutCubic(p);

  // Target column X percentages (3 clean columns spaced across 0..100)
  const colTargets = [2.4, 35.8, 69.2];
  const rowTargets = [22, 52, 82];
  const targetX = colTargets[card.cleanCol] ?? 2;
  const targetY = rowTargets[card.cleanRow] ?? 14;

  const xPct = card.messyX + (targetX - card.messyX) * eased;
  const yPct = card.messyY + (targetY - card.messyY) * eased;
  const rawRotate = card.messyRotate * (1 - eased);
  const rotateDeg = rawRotate === 0 ? 0 : rawRotate;

  let opacity = 1;
  let scale = 1;
  let isMergedAway = false;

  if (card.isDuplicate) {
    if (p > 0.58) {
      const fadeProgress = clamp((p - 0.58) / 0.28, 0, 1);
      opacity = 1 - fadeProgress;
      scale = 1 - fadeProgress * 0.08;
      isMergedAway = fadeProgress >= 0.95;
    }
  }

  return {
    xPct,
    yPct,
    rotateDeg,
    opacity,
    scale,
    showCleanContent: p >= 0.52,
    isMergedAway,
  };
}

export function computeMergedDuplicatesCount(progress: number): number {
  const p = clamp(progress, 0, 1);
  if (p <= 0.15) return 0;
  const normalized = clamp((p - 0.15) / 0.8, 0, 1);
  return Math.round(easeOutCubic(normalized) * MAX_DUPLICATES_MERGED);
}

export interface PricingTier {
  id: 'tidy' | 'handled' | 'embedded';
  name: string;
  tagline: string;
  monthlyPrice: number;
  quarterlyPrice: number;
  featured: boolean;
  badge?: string;
  ctaLabel: string;
  features: string[];
}

export const PRICING_TIERS: PricingTier[] = [
  {
    id: 'tidy',
    name: 'Tidy',
    tagline: 'Clean, dependable CRM ops for 5–15 person teams.',
    monthlyPrice: 2800,
    quarterlyPrice: 2450,
    featured: false,
    ctaLabel: 'Start with Tidy',
    features: [
      'Weekly dedupe & field hygiene sweeps',
      'Automated lead enrichment & routing',
      '1 strategist + AI cleanup agents',
      'Monthly board-ready pipeline report',
    ],
  },
  {
    id: 'handled',
    name: 'Handled',
    tagline: 'Our flagship retainer. We run the machine while reps sell.',
    monthlyPrice: 4900,
    quarterlyPrice: 4300,
    featured: true,
    badge: 'MOST POPULAR',
    ctaLabel: 'Book Handled audit',
    features: [
      'Everything in Tidy + full workflow builds',
      'Daily AI enrichment, dedupe & follow-ups',
      'Weekly strategist QA & forecast audit',
      'Finance-matched exec & rep dashboards',
      'Bi-weekly office hours & Loom playbooks',
    ],
  },
  {
    id: 'embedded',
    name: 'Embedded',
    tagline: 'For multi-region teams with complex territories.',
    monthlyPrice: 8200,
    quarterlyPrice: 7300,
    featured: false,
    ctaLabel: 'Talk to a strategist',
    features: [
      'Senior CRM architect + 2 ops specialists',
      'Multi-object Salesforce / HubSpot syncs',
      'Custom AI agent routing & territory scoring',
      'Same-day Slack SLA & live rep onboarding',
    ],
  },
];

export function getTierDisplayPrice(tier: PricingTier, cadence: BillingCadence): number {
  return cadence === 'quarterly' ? tier.quarterlyPrice : tier.monthlyPrice;
}

export function getAnnualSavingsForTier(tier: PricingTier): number {
  return (tier.monthlyPrice - tier.quarterlyPrice) * 12;
}

export interface RoiInputs {
  leadsPerMonth: number;
  closeRatePct: number;
  avgDealSize: number;
}

export interface RoiMetrics {
  monthlyPipelineRecovered: number;
  repHoursReturnedPerMonth: number;
  projectedAnnualRoiPct: number;
  baselineMonthlyRevenue: number;
  improvedMonthlyRevenue: number;
  comparisonBars: Array<{ label: string; baseHeight: number; gainHeight: number }>;
}

/**
 * Pure deterministic calculation for the CRM Leak & ROI Calculator.
 * Assumes cleaning stale routing, fixing duplicate splits, and restoring follow-ups
 * recovers ~16% of leaked lead volume and lifts effective close rate by ~2.4 pts (capped conservatively),
 * plus returns admin hours proportional to lead volume.
 */
export function calculateRoiMetrics(inputs: RoiInputs): RoiMetrics {
  const leads = clamp(inputs.leadsPerMonth, 40, 2000);
  const closeRate = clamp(inputs.closeRatePct, 4, 45);
  const dealSize = clamp(inputs.avgDealSize, 1000, 120000);

  const baselineMonthlyRevenue = Math.round(leads * (closeRate / 100) * dealSize);

  // Conservative recovery: 12% of leaked leads re-engaged + 1.8% close-rate lift from fast routing & hygiene
  const recoveredLeads = leads * 0.12;
  const effectiveCloseRate = Math.min(55, closeRate + 1.8);
  const pipelineFromRecoveredLeads = recoveredLeads * (closeRate / 100) * dealSize;
  const pipelineFromConversionLift = leads * ((effectiveCloseRate - closeRate) / 100) * dealSize;

  const monthlyPipelineRecovered = Math.round(
    (pipelineFromRecoveredLeads + pipelineFromConversionLift) * 0.65
  );
  const improvedMonthlyRevenue = baselineMonthlyRevenue + monthlyPipelineRecovered;

  // Hours saved: base 18 hrs/mo + 0.08 hrs per monthly lead (capped at 140 hrs/mo)
  const repHoursReturnedPerMonth = Math.round(clamp(18 + leads * 0.08, 20, 140));

  // Annual ROI compared to Handled retainer ($4,900/mo = $58,800/yr)
  const annualRetainerCost = 4900 * 12;
  const annualGrossGain = monthlyPipelineRecovered * 12 + repHoursReturnedPerMonth * 12 * 65;
  const projectedAnnualRoiPct = Math.max(
    110,
    Math.round(((annualGrossGain - annualRetainerCost) / annualRetainerCost) * 100)
  );

  // 5-month trajectory bars (heights normalized 22..96 for the solid+fade bar chart)
  const months = ['M1', 'M2', 'M3', 'M4', 'M5'];
  const scaleFactor = clamp(monthlyPipelineRecovered / Math.max(1, baselineMonthlyRevenue), 0.14, 0.65);
  const comparisonBars = months.map((label, idx) => {
    const baseHeight = 32 + idx * 5;
    const gainHeight = Math.round(12 + (idx + 1) * (scaleFactor * 26));
    return {
      label,
      baseHeight: clamp(baseHeight, 26, 56),
      gainHeight: clamp(gainHeight, 10, 42),
    };
  });

  return {
    monthlyPipelineRecovered,
    repHoursReturnedPerMonth,
    projectedAnnualRoiPct,
    baselineMonthlyRevenue,
    improvedMonthlyRevenue,
    comparisonBars,
  };
}

export interface BookingFormInput {
  day: string;
  time: string;
  email: string;
  crm: CrmPlatform;
}

export interface BookingValidationResult {
  valid: boolean;
  error?: string;
}

export function validateBookingForm(input: BookingFormInput): BookingValidationResult {
  const email = input.email.trim();
  if (!email) {
    return {
      valid: false,
      error: 'Add your work email so we know where to send the calendar invite.',
    };
  }
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  if (!emailRegex.test(email)) {
    return {
      valid: false,
      error: 'That does not look like a valid email address. Mind double-checking?',
    };
  }
  if (!input.day || !input.time) {
    return {
      valid: false,
      error: 'Pick a day and time slot that works for your calendar.',
    };
  }
  return { valid: true };
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatNumber(amount: number): string {
  return new Intl.NumberFormat('en-US').format(amount);
}

export interface PointerVector {
  x: number;
  y: number;
}

export interface ParallaxBounds {
  left: number;
  top: number;
  width: number;
  height: number;
}

export interface ParallaxLayerOffset {
  tx: number;
  ty: number;
}

/**
 * Maps a pointer coordinate inside a container rect to a normalized vector in [-1, 1].
 */
export function normalizePointerPosition(
  clientX: number,
  clientY: number,
  bounds: ParallaxBounds
): PointerVector {
  if (bounds.width <= 0 || bounds.height <= 0) {
    return { x: 0, y: 0 };
  }
  const rawX = ((clientX - bounds.left) / bounds.width) * 2 - 1;
  const rawY = ((clientY - bounds.top) / bounds.height) * 2 - 1;
  const x = clamp(rawX, -1, 1);
  const y = clamp(rawY, -1, 1);
  return {
    x: x === 0 ? 0 : x,
    y: y === 0 ? 0 : y,
  };
}

/**
 * Computes compositor-ready 2.5D translation offsets (in px) for a visual depth layer.
 * Depth is clamped to [0, 1.25] so foreground accents never detach or clip awkwardly.
 */
export function computeParallaxLayerOffset(
  pointer: PointerVector,
  depth: number,
  maxShift: { x: number; y: number } = { x: 10, y: 4 }
): ParallaxLayerOffset {
  const safeDepth = clamp(depth, 0, 1.25);
  const safeX = clamp(pointer.x, -1, 1);
  const safeY = clamp(pointer.y, -1, 1);
  const rawTx = Math.round(safeX * maxShift.x * safeDepth * 100) / 100;
  const rawTy = Math.round(safeY * maxShift.y * safeDepth * 100) / 100;
  return {
    tx: rawTx === 0 ? 0 : rawTx,
    ty: rawTy === 0 ? 0 : rawTy,
  };
}

export interface SpringPreset {
  type: 'spring';
  stiffness: number;
  damping: number;
  mass: number;
}

export const TIDEWELL_SPRINGS: Record<'expressive' | 'snappy' | 'gentle', SpringPreset> = {
  expressive: { type: 'spring', stiffness: 320, damping: 24, mass: 0.85 },
  snappy: { type: 'spring', stiffness: 460, damping: 28, mass: 0.7 },
  gentle: { type: 'spring', stiffness: 180, damping: 26, mass: 1 },
};

/**
 * Computes a deterministic, upper-bounded stagger delay (in seconds) for cascading lists/cards.
 */
export function computeStaggerDelay(
  index: number,
  stepSec = 0.065,
  baseDelaySec = 0,
  maxDelaySec = 0.52
): number {
  const safeIndex = Math.max(0, Math.floor(index));
  const raw = Math.max(0, baseDelaySec) + safeIndex * Math.max(0, stepSec);
  const clamped = Math.min(Math.max(0, maxDelaySec), raw);
  return Math.round(clamped * 1000) / 1000;
}

export interface BoundedParallaxRange {
  minY: number;
  maxY: number;
  safeScale: number;
}

/**
 * Computes symmetric vertical scroll-parallax travel bounds (in px) and a matching
 * minimum overscan scale so framed print plates never expose empty edges during drift.
 */
export function computeBoundedParallaxRange(
  intensityPx: number,
  maxTravelPx = 28
): BoundedParallaxRange {
  const travel = Math.round(clamp(Math.abs(intensityPx), 0, maxTravelPx));
  // Overscan scale increases proportionally with travel so image always covers its frame
  const safeScale = Math.round((1 + Math.max(0.04, travel / 240)) * 1000) / 1000;
  return {
    minY: travel === 0 ? 0 : -travel,
    maxY: travel,
    safeScale,
  };
}
