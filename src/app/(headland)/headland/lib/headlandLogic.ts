import {
  ADDON_POUCHES,
  AirlineTierId,
  ClimateId,
  FinishId,
  KIT_DISCOUNT_RATE,
  PACKS,
  PackSpec,
  SHELL_ASSEMBLIES,
  ShellId,
  TripLengthId,
  WAX_TIN_THRESHOLD,
} from '../data/headlandData';

export interface StormBenchMetrics {
  shellId: ShellId;
  hydrostaticMm: number;
  interiorHumidityPct: number;
  seepageVerdict: 'Soak-through' | 'Damp backing' | '0.0% seepage';
  martindaleRubs: number;
  soakFraction: number;
  durationFormatted: string;
}

export function formatDurationMinutes(minutes: number): string {
  const clamped = Math.max(15, Math.min(360, Math.round(minutes / 15) * 15));
  const hrs = Math.floor(clamped / 60);
  const mins = clamped % 60;
  if (hrs === 0) return `${mins} min`;
  if (mins === 0) return `${hrs} hr`;
  return `${hrs} hr ${mins} min`;
}

export function computeStormBenchMetrics(
  shellId: ShellId,
  windMph: number,
  durationMin: number
): StormBenchMetrics {
  const shell =
    SHELL_ASSEMBLIES.find((s) => s.id === shellId) ?? SHELL_ASSEMBLIES[2];
  const w = Math.max(15, Math.min(65, windMph));
  const d = Math.max(15, Math.min(360, durationMin));
  const windFactor = (w - 15) / 50; // 0 to 1
  const timeFactor = (d - 15) / 345; // 0 to 1
  const stress = windFactor * 0.52 + timeFactor * 0.48;

  if (shellId === 'poly-600d') {
    const interiorHumidityPct = Math.round(54 + stress * 41);
    const soakFraction = Math.min(1, 0.48 + stress * 0.52);
    return {
      shellId,
      hydrostaticMm: shell.hydrostaticMm,
      interiorHumidityPct,
      seepageVerdict: 'Soak-through',
      martindaleRubs: shell.martindaleRubs,
      soakFraction,
      durationFormatted: formatDurationMinutes(d),
    };
  }

  if (shellId === 'unlined-duck') {
    const interiorHumidityPct = Math.round(44 + stress * 34);
    const soakFraction = Math.min(0.86, 0.2 + stress * 0.66);
    const seepageVerdict =
      stress > 0.72 ? 'Soak-through' : 'Damp backing';
    return {
      shellId,
      hydrostaticMm: shell.hydrostaticMm,
      interiorHumidityPct,
      seepageVerdict,
      martindaleRubs: shell.martindaleRubs,
      soakFraction,
      durationFormatted: formatDurationMinutes(d),
    };
  }

  // Headland dual-wall: outer canvas wets partially under heavy storm, RF-welded TPU holds 0.0% seepage
  const interiorHumidityPct = Math.round(38 + stress * 3);
  const soakFraction = Math.min(0.42, 0.08 + stress * 0.34);
  return {
    shellId,
    hydrostaticMm: shell.hydrostaticMm,
    interiorHumidityPct,
    seepageVerdict: '0.0% seepage',
    martindaleRubs: shell.martindaleRubs,
    soakFraction,
    durationFormatted: formatDurationMinutes(d),
  };
}

export interface CrossingKitInput {
  tripLength: TripLengthId;
  climate: ClimateId;
  airlineTier: AirlineTierId;
  finishId: FinishId;
  addonIds: string[];
}

export interface CrossingKitResult {
  recommendedPack: PackSpec;
  airlineFitStatus: 'Pass' | 'Compress or check';
  airlineFitDetail: string;
  climateNote: string;
  totalVolumeL: number;
  totalWeightLbs: number;
  totalWeightKg: number;
  subtotal: number;
  discountRate: number;
  discountAmount: number;
  finalTotal: number;
  qualifiesForBundle: boolean;
}

export function computeCrossingKit(input: CrossingKitInput): CrossingKitResult {
  let packId: PackSpec['id'] = 'harbor-38l';
  if (input.tripLength === 'short') {
    packId = input.climate === 'commute' ? 'rolltop-24l' : 'harbor-38l';
    if (input.airlineTier === 'regional' && input.climate === 'commute') {
      packId = 'rolltop-24l';
    }
  } else if (input.tripLength === 'week') {
    packId = 'harbor-38l';
  } else {
    packId = input.airlineTier === 'regional' ? 'harbor-38l' : 'locker-45l';
  }

  const pack = PACKS.find((p) => p.id === packId) ?? PACKS[0];
  const selectedAddons = ADDON_POUCHES.filter((a) =>
    input.addonIds.includes(a.id)
  );

  let airlineFitStatus: 'Pass' | 'Compress or check' = 'Pass';
  let airlineFitDetail = '';

  if (input.airlineTier === 'regional') {
    if (pack.lengthIn <= 21.5) {
      airlineFitStatus = 'Pass';
      airlineFitDetail = `${pack.name} (${pack.dimensionsIn}) clears 21.5″ regional jet overhead gauges without gate-checking.`;
    } else {
      airlineFitStatus = 'Compress or check';
      airlineFitDetail = `${pack.name} (${pack.dimensionsIn}) exceeds 21.5″ regional bins and should be gate-checked or under-packed.`;
    }
  } else if (input.airlineTier === 'mainline') {
    if (pack.lengthIn <= 22.0) {
      airlineFitStatus = 'Pass';
      airlineFitDetail = `${pack.name} (${pack.dimensionsIn}) fits mainline international cabin bins length-first.`;
    } else {
      airlineFitStatus = 'Compress or check';
      airlineFitDetail = `${pack.name} (${pack.dimensionsIn}) requires compression straps cinched for mainline overhead cabins.`;
    }
  } else {
    airlineFitStatus = 'Pass';
    airlineFitDetail = `${pack.name} (${pack.dimensionsIn}) is reinforced with double-felled webbing and brass rivets for deck or checked cargo.`;
  }

  const climateNote =
    input.climate === 'coastal'
      ? 'RF-welded 420D TPU liner and unlacquered brass resist salt spray and wet pier decks.'
      : input.climate === 'alpine'
      ? 'Dry-waxed 18 oz shelter duck stays supple in freezing wind and sheds wet snow.'
      : 'Structured carry profile moves cleanly between transit platforms and rain-soaked streets.';

  const addonsSubtotal = selectedAddons.reduce((sum, a) => sum + a.price, 0);
  const subtotal = pack.price + addonsSubtotal;
  const qualifiesForBundle = selectedAddons.length > 0;
  const discountRate = qualifiesForBundle ? KIT_DISCOUNT_RATE : 0;
  const discountAmount = qualifiesForBundle
    ? Math.round(subtotal * KIT_DISCOUNT_RATE)
    : 0;
  const finalTotal = subtotal - discountAmount;

  const totalWeightLbs = Number(
    (
      pack.weightLbs + selectedAddons.reduce((sum, a) => sum + a.weightLbs, 0)
    ).toFixed(2)
  );
  const totalWeightKg = Number(
    (
      pack.weightKg + selectedAddons.reduce((sum, a) => sum + a.weightKg, 0)
    ).toFixed(2)
  );

  return {
    recommendedPack: pack,
    airlineFitStatus,
    airlineFitDetail,
    climateNote,
    totalVolumeL: pack.volumeL,
    totalWeightLbs,
    totalWeightKg,
    subtotal,
    discountRate,
    discountAmount,
    finalTotal,
    qualifiesForBundle,
  };
}

export const PROMO_DISCOUNT_RATE = 0.15;

export function computePromoPrice(retailPrice: number): {
  retailPrice: number;
  savings: number;
  promoPrice: number;
} {
  const savings = Math.round(retailPrice * PROMO_DISCOUNT_RATE);
  return {
    retailPrice,
    savings,
    promoPrice: retailPrice - savings,
  };
}

export interface BagItem {
  key: string;
  id: string;
  kind: 'pack' | 'addon';
  name: string;
  finishLabel?: string;
  unitPrice: number;
  quantity: number;
}

export interface BagTotals {
  itemCount: number;
  subtotal: number;
  hasPack: boolean;
  hasAddon: boolean;
  qualifiesForKitDiscount: boolean;
  promoApplied: boolean;
  discountLabel: string | null;
  discountAmount: number;
  finalTotal: number;
  waxTinUnlocked: boolean;
  waxTinRemaining: number;
  waxTinProgressPct: number;
}

export function computeBagTotals(
  items: BagItem[],
  promoApplied = false
): BagTotals {
  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = items.reduce(
    (sum, item) => sum + item.unitPrice * item.quantity,
    0
  );
  const hasPack = items.some((i) => i.kind === 'pack' && i.quantity > 0);
  const hasAddon = items.some((i) => i.kind === 'addon' && i.quantity > 0);
  const qualifiesForKitDiscount = hasPack && hasAddon;

  const isPromoActive = promoApplied && hasPack;
  let discountAmount = 0;
  let discountLabel: string | null = null;

  if (isPromoActive) {
    discountAmount = Math.round(subtotal * PROMO_DISCOUNT_RATE);
    discountLabel = 'First crossing offer (15% off)';
  } else if (qualifiesForKitDiscount) {
    discountAmount = Math.round(subtotal * KIT_DISCOUNT_RATE);
    discountLabel = 'Crossing kit bundle (12%)';
  }

  const finalTotal = subtotal - discountAmount;
  const waxTinUnlocked = isPromoActive || subtotal >= WAX_TIN_THRESHOLD;
  const waxTinRemaining = waxTinUnlocked
    ? 0
    : Math.max(0, WAX_TIN_THRESHOLD - subtotal);
  const waxTinProgressPct = waxTinUnlocked
    ? 100
    : Math.min(100, Math.round((subtotal / WAX_TIN_THRESHOLD) * 100));

  return {
    itemCount,
    subtotal,
    hasPack,
    hasAddon,
    qualifiesForKitDiscount,
    promoApplied: isPromoActive,
    discountLabel,
    discountAmount,
    finalTotal,
    waxTinUnlocked,
    waxTinRemaining,
    waxTinProgressPct,
  };
}

export interface RepairFormValues {
  ownerName: string;
  email: string;
  packModel: string;
  service: string;
}

export interface RepairFormErrors {
  ownerName?: string;
  email?: string;
  packModel?: string;
  service?: string;
}

export function validateRepairField(
  field: keyof RepairFormValues,
  value: string
): string | undefined {
  const trimmed = value.trim();
  if (field === 'ownerName') {
    if (!trimmed) {
      return 'Owner name is required so the repair bench can label your tag. Enter your full name.';
    }
    if (trimmed.length < 2) {
      return 'Owner name is too short to match a workshop ticket. Enter at least two characters.';
    }
    return undefined;
  }

  if (field === 'email') {
    if (!trimmed) {
      return 'Email address is required for return bench instructions. Enter an address such as name@domain.com.';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(trimmed)) {
      return 'Email address format is incomplete and cannot receive shipping details. Include an @ symbol and domain.';
    }
    return undefined;
  }

  if (field === 'packModel') {
    if (!trimmed) {
      return 'Pack model or serial is required so we pull the matching brass and thread stock. Enter a model or serial like HL-0142.';
    }
    if (trimmed.length < 3) {
      return 'Pack model or serial is too brief to identify hardware size. Enter the pack name or serial number.';
    }
    return undefined;
  }

  if (field === 'service') {
    if (!trimmed) {
      return 'Service selection is required to route your pack to the right bench. Choose a repair or re-wax service.';
    }
    return undefined;
  }

  return undefined;
}

export function validateRepairForm(values: RepairFormValues): RepairFormErrors {
  const errors: RepairFormErrors = {};
  (Object.keys(values) as (keyof RepairFormValues)[]).forEach((field) => {
    const err = validateRepairField(field, values[field]);
    if (err) {
      errors[field] = err;
    }
  });
  return errors;
}
