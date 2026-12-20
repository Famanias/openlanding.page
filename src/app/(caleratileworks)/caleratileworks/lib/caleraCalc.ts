import {
  BENTO_TILES,
  GLAZE_OPTIONS,
  GROUT_OPTIONS,
  SEARCH_ENTRIES,
  SHAPE_OPTIONS,
  type CollectionFilter,
  type ColorLevel,
  type GlazeId,
  type GroutId,
  type SampleSwatch,
  type SearchEntry,
  type ShapeId,
  type ShippingRegion,
  type TileScopeLot,
  type TileSpecimen,
} from '../data/caleraData';

export const SMALL_BATCH_THRESHOLD_SQ_FT = 25;
export const SMALL_BATCH_FEE = 95;
export const OVERAGE_MULTIPLIER = 1.15;
export const SAMPLE_SWATCH_PRICE = 3;
export const FREE_SAMPLE_ALLOWANCE = 5;
export const GROUT_RELEASE_PRICE = 42;
export const SHIPPING_RATES: Record<ShippingRegion, number> = {
  'continental-us': 15,
  'ak-hi-ca': 20,
};

export interface ScopeCalculation {
  netSqFt: number;
  overageSqFt: number;
  orderableSqFt: number;
  unitPrice: number;
  tileSubtotal: number;
  smallBatchFee: number;
  estimatedTotal: number;
  leadTimeLabel: string;
  isQuickShip: boolean;
}

export function getUnitPrice(shapeId: ShapeId, colorLevel: ColorLevel): number {
  const shape = SHAPE_OPTIONS.find((item) => item.id === shapeId) ?? SHAPE_OPTIONS[0];
  return shape.basePriceL1 + (colorLevel - 1) * 5;
}

export function calculateTileScope(
  shapeId: ShapeId,
  glazeId: GlazeId,
  widthFt: number,
  heightFt: number
): ScopeCalculation {
  const shape = SHAPE_OPTIONS.find((item) => item.id === shapeId) ?? SHAPE_OPTIONS[0];
  const glaze = GLAZE_OPTIONS.find((item) => item.id === glazeId) ?? GLAZE_OPTIONS[0];

  const safeWidth = Number.isFinite(widthFt) && widthFt > 0 ? widthFt : 0;
  const safeHeight = Number.isFinite(heightFt) && heightFt > 0 ? heightFt : 0;
  const netSqFt = Math.round(safeWidth * safeHeight * 10) / 10;
  const rawWithOverage = netSqFt * OVERAGE_MULTIPLIER;
  const orderableSqFt = netSqFt > 0 ? Math.ceil(rawWithOverage) : 0;
  const overageSqFt = netSqFt > 0 ? Math.round((rawWithOverage - netSqFt) * 10) / 10 : 0;

  const unitPrice = getUnitPrice(shape.id, glaze.colorLevel);
  const tileSubtotal = orderableSqFt * unitPrice;
  const smallBatchFee =
    orderableSqFt > 0 && orderableSqFt < SMALL_BATCH_THRESHOLD_SQ_FT
      ? SMALL_BATCH_FEE
      : 0;
  const isQuickShip = shape.isQuickShipEligible && glaze.isQuickShip;
  const leadTimeLabel = isQuickShip
    ? 'Quick Ship 3 to 5 business days'
    : 'Made-to-Order 4 to 6 weeks';

  return {
    netSqFt,
    overageSqFt,
    orderableSqFt,
    unitPrice,
    tileSubtotal,
    smallBatchFee,
    estimatedTotal: tileSubtotal + smallBatchFee,
    leadTimeLabel,
    isQuickShip,
  };
}

export function isGroutReleaseWarningActive(
  glazeId: GlazeId,
  groutId: GroutId,
  explicitCrazingToggle = false
): boolean {
  const glaze = GLAZE_OPTIONS.find((item) => item.id === glazeId);
  const grout = GROUT_OPTIONS.find((item) => item.id === groutId);
  const isCrazing = Boolean(glaze?.isCrazing) || explicitCrazingToggle;
  return isCrazing && Boolean(grout?.isDarkContrasting);
}

export interface BagTotals {
  swatchCount: number;
  freeSwatchesApplied: number;
  swatchGross: number;
  swatchCredit: number;
  swatchNet: number;
  totalScopeSqFt: number;
  scopeSubtotal: number;
  smallBatchFee: number;
  groutReleaseQty: number;
  groutReleaseSubtotal: number;
  shippingFee: number;
  grandTotal: number;
}

export function calculateBagTotals(
  swatches: SampleSwatch[],
  scopeLots: TileScopeLot[],
  groutReleaseQty: number,
  region: ShippingRegion
): BagTotals {
  const swatchCount = swatches.length;
  const freeSwatchesApplied = Math.min(swatchCount, FREE_SAMPLE_ALLOWANCE);
  const swatchGross = swatchCount * SAMPLE_SWATCH_PRICE;
  const swatchCredit = freeSwatchesApplied * SAMPLE_SWATCH_PRICE;
  const swatchNet = swatchGross - swatchCredit;

  const totalScopeSqFt = scopeLots.reduce((sum, lot) => sum + lot.orderableSqFt, 0);
  const scopeSubtotal = scopeLots.reduce((sum, lot) => sum + lot.tileSubtotal, 0);
  const smallBatchFee =
    totalScopeSqFt > 0 && totalScopeSqFt < SMALL_BATCH_THRESHOLD_SQ_FT
      ? SMALL_BATCH_FEE
      : 0;

  const safeGroutQty = Math.max(0, Math.floor(groutReleaseQty));
  const groutReleaseSubtotal = safeGroutQty * GROUT_RELEASE_PRICE;
  const hasAnyItems = swatchCount > 0 || scopeLots.length > 0 || safeGroutQty > 0;
  const shippingFee = hasAnyItems ? SHIPPING_RATES[region] : 0;

  return {
    swatchCount,
    freeSwatchesApplied,
    swatchGross,
    swatchCredit,
    swatchNet,
    totalScopeSqFt,
    scopeSubtotal,
    smallBatchFee,
    groutReleaseQty: safeGroutQty,
    groutReleaseSubtotal,
    shippingFee,
    grandTotal: swatchNet + scopeSubtotal + smallBatchFee + groutReleaseSubtotal + shippingFee,
  };
}

export function filterTilesByCollection(
  filter: CollectionFilter,
  tiles: TileSpecimen[] = BENTO_TILES
): TileSpecimen[] {
  if (filter === 'all') {
    return tiles;
  }
  return tiles.filter((tile) => tile.categories.includes(filter));
}

export function searchCatalog(
  query: string,
  entries: SearchEntry[] = SEARCH_ENTRIES
): SearchEntry[] {
  const trimmed = query.trim().toLowerCase();
  if (!trimmed) {
    return entries;
  }
  const tokens = trimmed.split(/\s+/);
  return entries.filter((entry) => {
    const haystack = `${entry.title} ${entry.detail} ${entry.group} ${entry.keywords}`.toLowerCase();
    return tokens.every((token) => haystack.includes(token));
  });
}

export function formatCurrency(amount: number): string {
  return `$${amount.toLocaleString('en-US')}`;
}

export function validateEmail(email: string): string {
  const trimmed = email.trim();
  if (!trimmed) {
    return 'Enter an email address.';
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
    return 'Enter a valid email address such as name@studio.com.';
  }
  return '';
}

export interface TradeFormValues {
  fullName: string;
  studioRole: string;
  cityAndSqFt: string;
  email: string;
  notes: string;
}

export function validateTradeForm(values: TradeFormValues): Partial<Record<keyof TradeFormValues, string>> {
  const errors: Partial<Record<keyof TradeFormValues, string>> = {};
  if (values.fullName.trim().length < 2) {
    errors.fullName = 'Enter your full name.';
  }
  if (values.studioRole.trim().length < 2) {
    errors.studioRole = 'Enter your studio name or role.';
  }
  if (values.cityAndSqFt.trim().length < 3) {
    errors.cityAndSqFt = 'Include a project city and approximate square footage.';
  }
  const emailError = validateEmail(values.email);
  if (emailError) {
    errors.email = emailError;
  }
  if (values.notes.trim().length < 8) {
    errors.notes = 'Share a brief timeline or glaze note.';
  }
  return errors;
}

export interface BagCheckoutValues {
  recipientName: string;
  recipientEmail: string;
}

export function validateBagCheckout(
  values: BagCheckoutValues
): Partial<Record<keyof BagCheckoutValues, string>> {
  const errors: Partial<Record<keyof BagCheckoutValues, string>> = {};
  if (values.recipientName.trim().length < 2) {
    errors.recipientName = 'Enter a recipient name for this sample summary.';
  }
  const emailError = validateEmail(values.recipientEmail);
  if (emailError) {
    errors.recipientEmail = emailError;
  }
  return errors;
}
