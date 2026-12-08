import type {
  InquiryScopeValue,
  ServiceScope,
} from '../data/elevateData';
import type { StudioImageAsset } from '../data/studioImages';

export type ComparisonRangeState = 'before' | 'split' | 'after';

export interface StructuralCriterion {
  label: string;
  status: string;
}

export interface InquiryFormValues {
  name: string;
  email: string;
  currentUrl: string;
  scope: InquiryScopeValue;
  note: string;
}

export type InquiryFieldName = keyof InquiryFormValues;

export type InquiryFormErrors = Partial<Record<InquiryFieldName, string>>;

/**
 * Clamp split percentage strictly between 0 and 100 as an integer.
 */
export function clampSplitPct(value: number): number {
  if (!Number.isFinite(value)) return 50;
  return Math.max(0, Math.min(100, Math.round(value)));
}

/**
 * Determine comparison summary range across 3 deterministic bands:
 * < 40% -> Before state
 * 40% to 60% -> Split comparing both
 * > 60% -> After state
 */
export function getComparisonRangeState(splitPct: number): ComparisonRangeState {
  const clamped = clampSplitPct(splitPct);
  if (clamped < 40) return 'before';
  if (clamped > 60) return 'after';
  return 'split';
}

/**
 * Return 4 honest non-numeric structural criteria for the Live Structure Previewer.
 */
export function getStructuralCriteria(splitPct: number): StructuralCriterion[] {
  const state = getComparisonRangeState(splitPct);
  if (state === 'before') {
    return [
      { label: 'Offer clarity', status: 'Buried' },
      { label: 'Visual hierarchy', status: 'Crowded' },
      { label: 'Mobile scan', status: 'Dense' },
      { label: 'Contact path', status: 'Hidden' },
    ];
  }
  if (state === 'after') {
    return [
      { label: 'Offer clarity', status: 'Focused' },
      { label: 'Visual hierarchy', status: 'Structured' },
      { label: 'Mobile scan', status: 'Scannable' },
      { label: 'Contact path', status: 'Direct' },
    ];
  }
  return [
    { label: 'Offer clarity', status: 'Comparing' },
    { label: 'Visual hierarchy', status: 'Comparing' },
    { label: 'Mobile scan', status: 'Comparing' },
    { label: 'Contact path', status: 'Comparing' },
  ];
}

/**
 * Map normalized scroll progress [0, 1] across N process stages to an active zero-based index.
 */
export function getActiveProcessStageIndex(
  scrollProgress: number,
  stageCount: number,
): number {
  if (stageCount <= 1 || !Number.isFinite(scrollProgress)) return 0;
  const clamped = Math.max(0, Math.min(1, scrollProgress));
  return Math.min(stageCount - 1, Math.floor(clamped * stageCount));
}

/**
 * Safely cycle an index forward or backward across a non-empty circular collection.
 */
export function cycleIndex(
  current: number,
  delta: number,
  length: number,
): number {
  if (length <= 0) return 0;
  return ((current + delta) % length + length) % length;
}

/**
 * Map a service offering directly to its inquiry scope value.
 */
export function mapServiceToScope(service: ServiceScope): InquiryScopeValue {
  return service.scopeMap;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Validate an optional website URL. Empty value is valid.
 * Accepts http/https URLs or bare domains with a dot (e.g. example.com).
 */
export function validateOptionalUrl(raw: string): string | undefined {
  const trimmed = raw.trim();
  if (trimmed.length === 0) return undefined;

  const candidate = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
  try {
    const parsed = new URL(candidate);
    if (
      !parsed.hostname.includes('.') ||
      parsed.hostname.startsWith('.') ||
      parsed.hostname.endsWith('.')
    ) {
      return 'Enter a valid website address or leave this field blank.';
    }
    return undefined;
  } catch {
    return 'Enter a valid website address or leave this field blank.';
  }
}

/**
 * Validate a single inquiry field.
 */
export function validateInquiryField(
  field: InquiryFieldName,
  value: string,
): string | undefined {
  const trimmed = value.trim();
  switch (field) {
    case 'name':
      if (trimmed.length === 0) {
        return 'Enter your name so we know who to address.';
      }
      return undefined;
    case 'email':
      if (trimmed.length === 0) {
        return 'Enter your email address so we can reply directly.';
      }
      if (!EMAIL_PATTERN.test(trimmed)) {
        return 'Enter a valid email address such as name@company.com.';
      }
      return undefined;
    case 'currentUrl':
      return validateOptionalUrl(value);
    case 'scope':
      if (
        value !== 'New website' &&
        value !== 'Website redesign' &&
        value !== 'Landing page'
      ) {
        return 'Select the type of project you are looking for.';
      }
      return undefined;
    case 'note':
      if (trimmed.length === 0) {
        return 'Share a brief note about your project or goals.';
      }
      if (trimmed.length < 10) {
        return 'Add a few more details so we have context for your project.';
      }
      return undefined;
    default:
      return undefined;
  }
}

/**
 * Validate all 5 inquiry form fields at once.
 */
export function validateInquiryForm(values: InquiryFormValues): InquiryFormErrors {
  const errors: InquiryFormErrors = {};
  const fields: InquiryFieldName[] = ['name', 'email', 'currentUrl', 'scope', 'note'];
  for (const field of fields) {
    const err = validateInquiryField(field, values[field]);
    if (err) {
      errors[field] = err;
    }
  }
  return errors;
}

export function hasInquiryErrors(errors: InquiryFormErrors): boolean {
  return Object.values(errors).some((val) => Boolean(val));
}

/**
 * Resolve the active image URL for a studio slot:
 * 1. If a matching local image was detected in `public/templates/elevate/studio/`, serve it automatically.
 * 2. Otherwise, if `useLocalAssets` is explicitly enabled, use the canonical `asset.localPath`.
 * 3. Otherwise, fall back to the seeded stock placeholder URL.
 */
export function resolveStudioImageSrc(
  asset: StudioImageAsset,
  useLocalAssets: boolean,
  localOverrides?: Partial<Record<StudioImageAsset['id'], string>>,
): string {
  const detectedLocal = localOverrides?.[asset.id];
  if (detectedLocal) return detectedLocal;
  return useLocalAssets ? asset.localPath : asset.stockUrl;
}
