export type HeatSource = 'gas' | 'induction' | 'campfire';

export type BasePanOption = 'original-11' | 'complete-set';

export type AccessoryId =
  | 'leather-sleeve'
  | 'waxed-bag'
  | 'chainmail'
  | 'seasoning-tin';

export interface CartItem {
  key: string;
  sku: string;
  name: string;
  subtitle: string;
  unitPrice: number;
  quantity: number;
  image: string;
  engraving?: string;
  serialPreview?: string;
}

export interface CustomizerState {
  base: BasePanOption;
  engravingText: string;
  selectedAccessories: AccessoryId[];
  serviceDiscount: boolean;
}

export interface CustomizerPricing {
  basePrice: number;
  engravingPrice: number;
  accessoriesPrice: number;
  subtotal: number;
  discountAmount: number;
  total: number;
  normalizedEngraving: string;
  effectiveAccessoryIds: AccessoryId[];
}

export interface PatinaTelemetry {
  cycle: number;
  stageIndex: 0 | 1 | 2;
  stageCode: string;
  stageLabel: string;
  panTempF: number;
  slicknessMu: number;
  massLabel: string;
  amberWeight: number;
  mahoganyWeight: number;
  blackWeight: number;
  heatFluxIntensity: number;
}

export interface ScrollPhase {
  label: string;
  shortLabel: string;
  tempF: number;
  stageIndex: 0 | 1 | 2;
}

export interface RegistryValidationResult {
  valid: boolean;
  errors: Partial<Record<'name' | 'email' | 'serial' | 'branch', string>>;
  normalizedSerial?: string;
  issuedCode?: string;
}

export const FREE_SHIPPING_THRESHOLD = 150;
export const SERVICE_DISCOUNT_RATE = 0.2;
export const ENGRAVING_PRICE = 25;
export const MAX_ENGRAVING_LENGTH = 18;

export const BASE_PRICES: Record<BasePanOption, number> = {
  'original-11': 225,
  'complete-set': 320,
};

export const ACCESSORY_PRICES: Record<AccessoryId, number> = {
  'leather-sleeve': 34,
  'waxed-bag': 48,
  chainmail: 22,
  'seasoning-tin': 18,
};

export function normalizeEngraving(raw: string): string {
  return raw
    .replace(/[^a-zA-Z0-9 .\-&'#]/g, '')
    .toUpperCase()
    .slice(0, MAX_ENGRAVING_LENGTH);
}

export function calculateCustomizerPricing(
  state: CustomizerState
): CustomizerPricing {
  const basePrice = BASE_PRICES[state.base];
  const normalizedEngraving = normalizeEngraving(state.engravingText).trim();
  const engravingPrice = normalizedEngraving.length > 0 ? ENGRAVING_PRICE : 0;

  // Complete Set already includes all 4 companion accessories, so avoid double charging.
  const effectiveAccessoryIds: AccessoryId[] =
    state.base === 'complete-set' ? [] : state.selectedAccessories;

  const accessoriesPrice = effectiveAccessoryIds.reduce(
    (sum, id) => sum + (ACCESSORY_PRICES[id] ?? 0),
    0
  );

  const subtotal = basePrice + engravingPrice + accessoriesPrice;
  const discountAmount = state.serviceDiscount
    ? Math.round(subtotal * SERVICE_DISCOUNT_RATE * 100) / 100
    : 0;
  const total = Math.round((subtotal - discountAmount) * 100) / 100;

  return {
    basePrice,
    engravingPrice,
    accessoriesPrice,
    subtotal,
    discountAmount,
    total,
    normalizedEngraving,
    effectiveAccessoryIds,
  };
}

export function addItemToCart(cart: CartItem[], incoming: Omit<CartItem, 'quantity'> & { quantity?: number }): CartItem[] {
  const qty = Math.max(1, incoming.quantity ?? 1);
  const existingIndex = cart.findIndex((item) => item.key === incoming.key);
  if (existingIndex >= 0) {
    return cart.map((item, idx) =>
      idx === existingIndex
        ? { ...item, quantity: item.quantity + qty }
        : item
    );
  }
  return [...cart, { ...incoming, quantity: qty }];
}

export function updateCartQuantity(
  cart: CartItem[],
  key: string,
  delta: number
): CartItem[] {
  return cart
    .map((item) =>
      item.key === key ? { ...item, quantity: item.quantity + delta } : item
    )
    .filter((item) => item.quantity > 0);
}

export function removeCartItem(cart: CartItem[], key: string): CartItem[] {
  return cart.filter((item) => item.key !== key);
}

export function calculateCartTotals(
  cart: CartItem[],
  serviceDiscount: boolean
): {
  itemCount: number;
  subtotal: number;
  discountAmount: number;
  total: number;
  freeShippingUnlocked: boolean;
  amountToFreeShipping: number;
  shippingProgress: number;
} {
  const itemCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = cart.reduce(
    (sum, item) => sum + item.unitPrice * item.quantity,
    0
  );
  const discountAmount = serviceDiscount
    ? Math.round(subtotal * SERVICE_DISCOUNT_RATE * 100) / 100
    : 0;
  const total = Math.round((subtotal - discountAmount) * 100) / 100;
  const freeShippingUnlocked = total >= FREE_SHIPPING_THRESHOLD;
  const amountToFreeShipping = Math.max(
    0,
    Math.round((FREE_SHIPPING_THRESHOLD - total) * 100) / 100
  );
  const shippingProgress = Math.min(1, total / FREE_SHIPPING_THRESHOLD);

  return {
    itemCount,
    subtotal,
    discountAmount,
    total,
    freeShippingUnlocked,
    amountToFreeShipping,
    shippingProgress,
  };
}

export function computePatinaTelemetry(
  rawCycle: number,
  heatSource: HeatSource
): PatinaTelemetry {
  const cycle = Math.max(1, Math.min(100, Math.round(rawCycle)));
  const t = (cycle - 1) / 99; // 0 -> 1

  // Blend weights across 3 photography plates: Cycle 01 (amber), Cycle 25 (mahogany), Cycle 100+ (black)
  let amberWeight = 0;
  let mahoganyWeight = 0;
  let blackWeight = 0;

  if (cycle <= 25) {
    const localT = (cycle - 1) / 24;
    amberWeight = 1 - localT;
    mahoganyWeight = localT;
    blackWeight = 0;
  } else {
    const localT = (cycle - 25) / 75;
    amberWeight = 0;
    mahoganyWeight = 1 - localT;
    blackWeight = localT;
  }

  const stageIndex: 0 | 1 | 2 = cycle < 18 ? 0 : cycle < 68 ? 1 : 2;
  const stageCode =
    stageIndex === 0
      ? 'CYCLE 01'
      : stageIndex === 1
      ? 'CYCLE 25'
      : 'CYCLE 100+';
  const stageLabel =
    stageIndex === 0
      ? 'Factory 500 °F Grapeseed Amber'
      : stageIndex === 1
      ? 'Deep Mahogany Bronze Sear'
      : 'Heirloom Mirror-Black Patina';

  // Heat source operating characteristics on 12-gauge (0.105") domestic carbon steel
  const baseTempBySource: Record<HeatSource, number> = {
    gas: 485,
    induction: 510,
    campfire: 640,
  };

  // Mature darker patina slightly increases radiant heat absorption
  const panTempF = Math.round(baseTempBySource[heatSource] + t * 22);

  // Coefficient of friction decreases as polymerized oil layers accumulate (0.19 µ -> 0.08 µ)
  const slicknessMu = Number((0.19 - t * 0.11).toFixed(2));

  const heatFluxIntensity =
    heatSource === 'campfire' ? 1.0 : heatSource === 'induction' ? 0.88 : 0.78;

  return {
    cycle,
    stageIndex,
    stageCode,
    stageLabel,
    panTempF,
    slicknessMu,
    massLabel: '3 LB 14 OZ',
    amberWeight: Number(amberWeight.toFixed(3)),
    mahoganyWeight: Number(mahoganyWeight.toFixed(3)),
    blackWeight: Number(blackWeight.toFixed(3)),
    heatFluxIntensity,
  };
}

export function getScrollPhase(scrollProgress: number): ScrollPhase {
  const p = Math.max(0, Math.min(1, scrollProgress));
  if (p < 0.28) {
    return {
      label: '12-GA STEEL · RAW',
      shortLabel: '12-GA RAW',
      tempF: Math.round(70 + (p / 0.28) * 430),
      stageIndex: 0,
    };
  }
  if (p < 0.68) {
    return {
      label: '500 °F · GRAPESEED SEAL',
      shortLabel: '500 °F SEAL',
      tempF: 500,
      stageIndex: 1,
    };
  }
  return {
    label: '8.5" SEAR · LIFETIME',
    shortLabel: 'LIFETIME',
    tempF: 560,
    stageIndex: 2,
  };
}

export function validateRegistryForm(params: {
  mode: 'serial' | 'service';
  name: string;
  email: string;
  serial: string;
  branch: string;
}): RegistryValidationResult {
  const errors: Partial<Record<'name' | 'email' | 'serial' | 'branch', string>> =
    {};

  const name = params.name.trim();
  const email = params.email.trim();
  const serialRaw = params.serial.trim().toUpperCase();
  const branch = params.branch.trim();

  if (name.length < 2) {
    errors.name = 'Enter your full name for the foundry ledger.';
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = 'Enter a valid email address for confirmation.';
  }

  if (params.mode === 'serial') {
    const cleanSerial = serialRaw.startsWith('#') ? serialRaw : `#${serialRaw}`;
    if (!/^#SB-\d{4,6}$/.test(cleanSerial)) {
      errors.serial = 'Format must match underside stamp (e.g., #SB-04819).';
    }
    if (Object.keys(errors).length > 0) {
      return { valid: false, errors };
    }
    return {
      valid: true,
      errors: {},
      normalizedSerial: cleanSerial,
    };
  }

  if (branch.length < 2) {
    errors.branch = 'Select your service branch or responder role.';
  }
  if (Object.keys(errors).length > 0) {
    return { valid: false, errors };
  }

  return {
    valid: true,
    errors: {},
    issuedCode: 'SABINE-SVC20',
  };
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: amount % 1 === 0 ? 0 : 2,
    maximumFractionDigits: 2,
  }).format(amount);
}
