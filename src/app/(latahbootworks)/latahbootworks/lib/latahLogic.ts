import {
  BOOT_BUILDS,
  CARE_KIT_PRICE,
  COMPOSITE_TOE_PRICE,
  GUSSET_ADDON_PRICE,
  REPAIR_LEDGER,
  type BuildId,
  type BuildSchedule,
  type LastId,
  type LeatherId,
  type OutsoleId,
  type RepairTierId,
  type ToeId,
} from '../data/latahData';

export interface PairConfig {
  buildId: BuildId;
  schedule: BuildSchedule;
  lastId: LastId;
  leatherId: LeatherId;
  toeId: ToeId;
  outsoleId: OutsoleId;
  size: string;
  width: string;
  includeFitSheet: boolean;
  includeCareKit: boolean;
}

export interface BagLineItem {
  key: string;
  buildId: BuildId;
  buildName: string;
  schedule: BuildSchedule;
  lastId: LastId;
  leatherId: LeatherId;
  toeId: ToeId;
  outsoleId: OutsoleId;
  size: string;
  width: string;
  unitPrice: number;
  quantity: number;
}

export interface BagState {
  items: BagLineItem[];
  includeFitSheet: boolean;
  includeCareKit: boolean;
}

export interface CheckoutFormInput {
  email: string;
  notes: string;
}

export interface RepairFormInput {
  bootModel: string;
  serviceTier: RepairTierId;
  sizeWidth: string;
  includeGusset: boolean;
  email: string;
  returnNotes: string;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function getBuildById(buildId: BuildId) {
  return BOOT_BUILDS.find((b) => b.id === buildId) ?? BOOT_BUILDS[0];
}

export function normalizeConfigForBuild(prev: PairConfig, nextBuildId: BuildId): PairConfig {
  const build = getBuildById(nextBuildId);
  if (build.nfpaLocked) {
    return {
      ...prev,
      buildId: 'hotshot',
      schedule: 'made-to-order',
      lastId: '55',
      leatherId: 'max-black-roughout',
      outsoleId: 'v100-redx',
      toeId: prev.toeId,
    };
  }

  return {
    ...prev,
    buildId: build.id,
    schedule: build.hasScheduleChoice ? build.defaultSchedule : build.defaultSchedule,
    lastId: build.defaultLast,
    leatherId: build.defaultLeather,
    outsoleId: build.defaultOutsole,
    toeId: build.defaultToe,
  };
}

export function calculatePairUnitPrice(
  buildId: BuildId,
  schedule: BuildSchedule,
  toeId: ToeId,
): number {
  const build = getBuildById(buildId);
  const base =
    build.hasScheduleChoice && schedule === 'made-to-order' && typeof build.mtoPrice === 'number'
      ? build.mtoPrice
      : build.basePrice;
  const toeUpcharge = toeId === 'composite' ? COMPOSITE_TOE_PRICE : 0;
  return base + toeUpcharge;
}

export function calculateConfiguratorTotal(config: PairConfig): number {
  const pairPrice = calculatePairUnitPrice(config.buildId, config.schedule, config.toeId);
  const careAddon = config.includeCareKit ? CARE_KIT_PRICE : 0;
  return pairPrice + careAddon;
}

export function makeLineItemKey(config: Omit<PairConfig, 'includeFitSheet' | 'includeCareKit'>): string {
  return [
    config.buildId,
    config.schedule,
    config.lastId,
    config.leatherId,
    config.toeId,
    config.outsoleId,
    config.size,
    config.width,
  ].join('__');
}

export function createInitialBagState(): BagState {
  const defaultBuild = getBuildById('builderpro');
  const unitPrice = calculatePairUnitPrice('builderpro', 'quick-ship', 'celastic');
  return {
    items: [
      {
        key: makeLineItemKey({
          buildId: 'builderpro',
          schedule: 'quick-ship',
          lastId: '55',
          leatherId: 'seidel-brown',
          toeId: 'celastic',
          outsoleId: 'v100-black',
          size: '10.5',
          width: 'EE',
        }),
        buildId: 'builderpro',
        buildName: `${defaultBuild.name} Quick Ship`,
        schedule: 'quick-ship',
        lastId: '55',
        leatherId: 'seidel-brown',
        toeId: 'celastic',
        outsoleId: 'v100-black',
        size: '10.5',
        width: 'EE',
        unitPrice,
        quantity: 1,
      },
    ],
    includeFitSheet: true,
    includeCareKit: false,
  };
}

export function addConfiguredPairToBag(bag: BagState, config: PairConfig): BagState {
  const build = getBuildById(config.buildId);
  const normalized = build.nfpaLocked
    ? {
        ...config,
        schedule: 'made-to-order' as BuildSchedule,
        lastId: '55' as LastId,
        leatherId: 'max-black-roughout' as LeatherId,
        outsoleId: 'v100-redx' as OutsoleId,
      }
    : config;

  const key = makeLineItemKey(normalized);
  const unitPrice = calculatePairUnitPrice(normalized.buildId, normalized.schedule, normalized.toeId);
  const scheduleSuffix =
    build.hasScheduleChoice
      ? normalized.schedule === 'quick-ship'
        ? ' Quick Ship'
        : ' Made-to-Order'
      : '';
  const buildName = `${build.name}${scheduleSuffix}`;

  const existing = bag.items.find((item) => item.key === key);
  const nextItems = existing
    ? bag.items.map((item) =>
        item.key === key ? { ...item, quantity: item.quantity + 1 } : item,
      )
    : [
        ...bag.items,
        {
          key,
          buildId: normalized.buildId,
          buildName,
          schedule: normalized.schedule,
          lastId: normalized.lastId,
          leatherId: normalized.leatherId,
          toeId: normalized.toeId,
          outsoleId: normalized.outsoleId,
          size: normalized.size,
          width: normalized.width,
          unitPrice,
          quantity: 1,
        },
      ];

  return {
    items: nextItems,
    includeFitSheet: bag.includeFitSheet || normalized.includeFitSheet,
    includeCareKit: bag.includeCareKit || normalized.includeCareKit,
  };
}

export function updateBagQuantity(bag: BagState, key: string, delta: number): BagState {
  const nextItems = bag.items
    .map((item) =>
      item.key === key ? { ...item, quantity: item.quantity + delta } : item,
    )
    .filter((item) => item.quantity > 0);
  return { ...bag, items: nextItems };
}

export function removeBagItem(bag: BagState, key: string): BagState {
  return {
    ...bag,
    items: bag.items.filter((item) => item.key !== key),
  };
}

export function countBagUnits(bag: BagState): number {
  return bag.items.reduce((sum, item) => sum + item.quantity, 0);
}

export function calculateBagSubtotal(bag: BagState): number {
  const itemsTotal = bag.items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
  const careTotal = bag.includeCareKit ? CARE_KIT_PRICE : 0;
  return itemsTotal + careTotal;
}

export function calculateRepairEstimate(
  tierId: RepairTierId,
  includeGusset: boolean,
): number {
  const row = REPAIR_LEDGER.find((r) => r.id === tierId && !r.isAddon);
  const base = row ? row.price : 239;
  return base + (includeGusset ? GUSSET_ADDON_PRICE : 0);
}

export function validateCheckoutForm(input: CheckoutFormInput): Record<string, string> {
  const errors: Record<string, string> = {};
  const email = input.email.trim();
  if (!email) {
    errors.email = 'Enter an email address for your Spokane order summary.';
  } else if (!EMAIL_PATTERN.test(email)) {
    errors.email = 'Enter a valid email address such as name@example.com.';
  }
  return errors;
}

export function validateRepairForm(input: RepairFormInput): Record<string, string> {
  const errors: Record<string, string> = {};
  if (!input.bootModel.trim()) {
    errors.bootModel = 'Enter your boot model or Pacific Northwest make.';
  }
  if (!input.sizeWidth.trim()) {
    errors.sizeWidth = 'Enter your stamped size and width such as 10.5 EE.';
  }
  const email = input.email.trim();
  if (!email) {
    errors.email = 'Enter an email address for your Spokane bench estimate.';
  } else if (!EMAIL_PATTERN.test(email)) {
    errors.email = 'Enter a valid email address such as name@example.com.';
  }
  return errors;
}

export function formatWholeDollars(amount: number): string {
  return `$${Math.round(amount).toLocaleString('en-US')}`;
}
