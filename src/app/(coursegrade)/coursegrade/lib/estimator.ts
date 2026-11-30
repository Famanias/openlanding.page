export type RegionId = 'asheville-nc' | 'charlottesville-va';
export type AccessWidthId = 'open-yard' | 'narrow-36-gate';
export type ScopeTypeId = 'retaining-wall' | 'bluestone-terrace' | 'french-drain';
export type SlopeAccessId = 'flat-yard' | 'terraced-slope' | 'narrow-gate';

export interface WatershedZipRecord {
  zip: string;
  city: string;
  state: 'NC' | 'VA';
  region: RegionId;
  soilProfile: string;
  clayPercolationInHr: number;
  stormwaterRule: string;
  nextLaserSlot: string;
}

export const WATERSHED_ZIPS: Record<string, WatershedZipRecord> = {
  '28801': {
    zip: '28801',
    city: 'Asheville (Kenilworth / Montford)',
    state: 'NC',
    region: 'asheville-nc',
    soilProfile: 'Evard-Cowee Red Clay Loam · 12–18% Slope Risk',
    clayPercolationInHr: 0.32,
    stormwaterRule: 'City of Asheville Steep-Slope & Impervious Offset Required > 600 sq ft',
    nextLaserSlot: 'Thu, Dec 3 · 08:30 EST',
  },
  '28804': {
    zip: '28804',
    city: 'North Asheville (Grove Park / Beaverdam)',
    state: 'NC',
    region: 'asheville-nc',
    soilProfile: 'Cecil Silty Clay · High Groundwater Seepage',
    clayPercolationInHr: 0.28,
    stormwaterRule: 'Buncombe County Stormwater Permit Exempt for #57 Open-Graded Permeable Stone',
    nextLaserSlot: 'Fri, Dec 4 · 10:00 EST',
  },
  '22901': {
    zip: '22901',
    city: 'Charlottesville (Ivy / Barracks)',
    state: 'VA',
    region: 'charlottesville-va',
    soilProfile: 'Davidson Piedmont Red Clay · High Shrink-Swell',
    clayPercolationInHr: 0.36,
    stormwaterRule: 'Albemarle WPO 100-ft Stream Buffer Verification & Daylight Outfall Required',
    nextLaserSlot: 'Mon, Dec 7 · 09:00 EST',
  },
  '22903': {
    zip: '22903',
    city: 'Charlottesville (Rugby / Monticello)',
    state: 'VA',
    region: 'charlottesville-va',
    soilProfile: 'Myersville Silt-Clay · Historic Brick Footings',
    clayPercolationInHr: 0.31,
    stormwaterRule: 'Charlottesville Water Protection Ordinance — Permeable Base Qualifies for 35% Fee Credit',
    nextLaserSlot: 'Tue, Dec 8 · 08:00 EST',
  },
  '28711': {
    zip: '28711',
    city: 'Black Mountain, NC',
    state: 'NC',
    region: 'asheville-nc',
    soilProfile: 'Fannin Micaceous Clay · Mountain Runoff Corridor',
    clayPercolationInHr: 0.38,
    stormwaterRule: 'Town of Black Mountain Hillside Stabilization & Geogrid Engineering > 4 ft Wall',
    nextLaserSlot: 'Wed, Dec 9 · 11:00 EST',
  },
};

export interface ZipLookupResult {
  found: boolean;
  validFormat: boolean;
  record: WatershedZipRecord | null;
  message: string;
}

export function lookupWatershedZip(rawZip: string): ZipLookupResult {
  const cleaned = rawZip.replace(/\D/g, '').slice(0, 5);
  if (cleaned.length !== 5) {
    return {
      found: false,
      validFormat: false,
      record: null,
      message: 'Enter a 5-digit NC or VA zip code (e.g., 28801 or 22901).',
    };
  }
  const exact = WATERSHED_ZIPS[cleaned];
  if (exact) {
    return {
      found: true,
      validFormat: true,
      record: exact,
      message: `Verified watershed coverage for ${exact.city}.`,
    };
  }
  // Regional corridor match for nearby Western NC (287/288) or Central VA (229)
  if (cleaned.startsWith('287') || cleaned.startsWith('288')) {
    return {
      found: true,
      validFormat: true,
      record: {
        zip: cleaned,
        city: `Western NC Corridor (${cleaned})`,
        state: 'NC',
        region: 'asheville-nc',
        soilProfile: 'Blue Ridge Residual Clay Loam · Subsurface Seepage Check Recommended',
        clayPercolationInHr: 0.34,
        stormwaterRule: 'NC Regional Steep-Slope & Open-Graded Base Verification Included in Site Walk',
        nextLaserSlot: 'Thu, Dec 10 · 09:30 EST',
      },
      message: `Within our Asheville crew dispatch radius (${cleaned}).`,
    };
  }
  if (cleaned.startsWith('229') || cleaned.startsWith('228')) {
    return {
      found: true,
      validFormat: true,
      record: {
        zip: cleaned,
        city: `Central VA Piedmont (${cleaned})`,
        state: 'VA',
        region: 'charlottesville-va',
        soilProfile: 'Piedmont Expansive Red Clay · 8" #57 Base Required',
        clayPercolationInHr: 0.33,
        stormwaterRule: 'VA Class A Stormwater Grading & Daylight Outfall Check Included',
        nextLaserSlot: 'Fri, Dec 11 · 08:30 EST',
      },
      message: `Within our Charlottesville crew dispatch radius (${cleaned}).`,
    };
  }
  return {
    found: false,
    validFormat: true,
    record: null,
    message: `Zip ${cleaned} is outside our core Asheville, NC & Charlottesville, VA dispatch zones. We still ship the $65 Stone Sample Box nationwide.`,
  };
}

export interface BagItem {
  id: string;
  kind: 'sample-box' | 'scope';
  title: string;
  unitLabel: string;
  unitPrice: number;
  quantity: number;
  creditable?: boolean;
}

export interface BagSummary {
  itemCount: number;
  sampleSubtotal: number;
  scopeEstimateSubtotal: number;
  accessAdjustment: number;
  sampleCreditApplied: number;
  totalDueToday: number;
  projectedBuildTotal: number;
}

export function calculateBagSummary(
  items: BagItem[],
  accessWidth: AccessWidthId,
  region: RegionId
): BagSummary {
  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);
  const sampleSubtotal = items
    .filter((i) => i.kind === 'sample-box')
    .reduce((sum, i) => sum + i.unitPrice * i.quantity, 0);

  const scopeEstimateSubtotal = items
    .filter((i) => i.kind === 'scope')
    .reduce((sum, i) => sum + i.unitPrice * i.quantity, 0);

  // Narrow 36" gate adds hand-buggy mobilization factor on scopes; Charlottesville quarry haul adds 3% on stone scopes
  const regionMultiplier = region === 'charlottesville-va' ? 1.03 : 1.0;
  const adjustedScopes = Math.round(scopeEstimateSubtotal * regionMultiplier);
  const accessAdjustment =
    scopeEstimateSubtotal > 0 && accessWidth === 'narrow-36-gate'
      ? Math.round(adjustedScopes * 0.12)
      : 0;

  // $65 Stone Sample Box is 100% credited toward any build scope
  const sampleCreditApplied = scopeEstimateSubtotal > 0 ? sampleSubtotal : 0;
  const totalDueToday = sampleSubtotal;
  const projectedBuildTotal = Math.max(
    0,
    adjustedScopes + accessAdjustment - sampleCreditApplied
  );

  return {
    itemCount,
    sampleSubtotal,
    scopeEstimateSubtotal: adjustedScopes,
    accessAdjustment,
    sampleCreditApplied,
    totalDueToday,
    projectedBuildTotal,
  };
}

export interface EstimatorInput {
  scope: ScopeTypeId;
  quantity: number; // sq ft for wall/terrace, linear ft for french drain
  slopeAccess: SlopeAccessId;
  addStepLights: boolean;
  addDownspoutTieIn: boolean;
}

export interface EstimateOutput {
  lowEstimate: number;
  highEstimate: number;
  unitLabel: string;
  baseRate: number;
  mobilizationDays: number;
  subgradeSpecNote: string;
}

export function calculateEstimateRange(input: EstimatorInput): EstimateOutput {
  const baseRates: Record<ScopeTypeId, { rate: number; unit: string; spec: string }> = {
    'retaining-wall': {
      rate: 86,
      unit: 'face sq ft',
      spec: '1-in-6 gravity batter · uniaxial geogrid · 12" washed #57 backfill',
    },
    'bluestone-terrace': {
      rate: 48,
      unit: 'sq ft',
      spec: '1.5" PA thermal bluestone · 8" #57 open-graded base · #89 chip joints',
    },
    'french-drain': {
      rate: 42,
      unit: 'linear ft',
      spec: '4" perforated SDR-35 pipe · 8oz geotextile wrap · cast-iron catch basins',
    },
  };

  const accessMultiplier: Record<SlopeAccessId, number> = {
    'flat-yard': 1.0,
    'terraced-slope': 1.18,
    'narrow-gate': 1.14,
  };

  const cfg = baseRates[input.scope];
  const addons = (input.addStepLights ? 1450 : 0) + (input.addDownspoutTieIn ? 680 : 0);
  const rawBase = input.quantity * cfg.rate * accessMultiplier[input.slopeAccess] + addons;

  const lowEstimate = Math.round((rawBase * 0.94) / 50) * 50;
  const highEstimate = Math.round((rawBase * 1.09) / 50) * 50;

  return {
    lowEstimate,
    highEstimate,
    unitLabel: cfg.unit,
    baseRate: cfg.rate,
    mobilizationDays: input.slopeAccess === 'terraced-slope' ? 14 : 11,
    subgradeSpecNote: cfg.spec,
  };
}

export interface BookingFormValues {
  fullName: string;
  contact: string;
  propertyAddress: string;
  zip: string;
  notes?: string;
}

export interface ValidationResult {
  valid: boolean;
  errors: Partial<Record<keyof BookingFormValues, string>>;
}

export function validateBookingForm(values: BookingFormValues): ValidationResult {
  const errors: Partial<Record<keyof BookingFormValues, string>> = {};
  if (!values.fullName.trim() || values.fullName.trim().length < 2) {
    errors.fullName = 'Enter your full name for the site walk docket.';
  }
  const contact = values.contact.trim();
  const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact);
  const digitsOnly = contact.replace(/\D/g, '');
  const isPhone = digitsOnly.length >= 10 && digitsOnly.length <= 11;
  if (!isEmail && !isPhone) {
    errors.contact = 'Provide a valid email address or 10-digit phone number.';
  }
  if (!values.propertyAddress.trim() || values.propertyAddress.trim().length < 5) {
    errors.propertyAddress = 'Enter the street address for transit laser survey.';
  }
  const zipClean = values.zip.replace(/\D/g, '');
  if (zipClean.length !== 5) {
    errors.zip = 'Enter a 5-digit zip code.';
  }
  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function validateWashoutContact(contact: string): { valid: boolean; error?: string } {
  const trimmed = contact.trim();
  const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed);
  const digits = trimmed.replace(/\D/g, '');
  const isPhone = digits.length >= 10 && digits.length <= 11;
  if (!isEmail && !isPhone) {
    return {
      valid: false,
      error: 'Enter a valid 10-digit phone or email for urgent storm dispatch.',
    };
  }
  return { valid: true };
}
