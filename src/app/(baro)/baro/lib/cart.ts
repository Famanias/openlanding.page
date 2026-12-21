export type FinishId = 'oxblood' | 'inox' | 'onyx' | 'limestone';

export interface MachineFinish {
  id: FinishId;
  name: string;
  shortName: string;
  sku: string;
  swatchHex: string;
  bodyFill: string;
  bodyHighlight: string;
  bodyShadow: string;
  trimTone: string;
  description: string;
  shippingNote: string;
}

export const MACHINE_BASE_PRICE = 1690;
export const FREE_DELIVERY_THRESHOLD = 1500;

export const FINISHES: MachineFinish[] = [
  {
    id: 'oxblood',
    name: 'Venetian Oxblood',
    shortName: 'Oxblood',
    sku: 'BAR-M01-OXB',
    swatchHex: '#2C0E16',
    bodyFill: '#3B141E',
    bodyHighlight: '#5A2130',
    bodyShadow: '#200910',
    trimTone: '#B98332',
    description: 'Deep satin Venetian oxblood powder coat over 304 stainless steel with American walnut accents.',
    shippingNote: 'In Stock · Ships Friday',
  },
  {
    id: 'inox',
    name: 'Brushed 304 Inox',
    shortName: 'Brushed Inox',
    sku: 'BAR-M01-INX',
    swatchHex: '#C8C4BC',
    bodyFill: '#CFCBC3',
    bodyHighlight: '#E6E2DA',
    bodyShadow: '#9D9990',
    trimTone: '#B98332',
    description: 'Hand-grained architectural 304 stainless steel chassis with warm brass bezel and walnut touchpoints.',
    shippingNote: 'In Stock · Ships Friday',
  },
  {
    id: 'onyx',
    name: 'Matte Onyx',
    shortName: 'Matte Onyx',
    sku: 'BAR-M01-ONX',
    swatchHex: '#171110',
    bodyFill: '#241E1C',
    bodyHighlight: '#3A322F',
    bodyShadow: '#120D0C',
    trimTone: '#B98332',
    description: 'Micro-textured obsidian matte enamel paired with burnished brass dial and oil-rubbed walnut.',
    shippingNote: 'In Stock · Ships Friday',
  },
  {
    id: 'limestone',
    name: 'Honed Limestone',
    shortName: 'Limestone',
    sku: 'BAR-M01-LMS',
    swatchHex: '#E6DFD1',
    bodyFill: '#E8E1D3',
    bodyHighlight: '#F6F1E6',
    bodyShadow: '#C7BEA9',
    trimTone: '#B98332',
    description: 'Sunlit travertine ceramic matte finish crafted to disappear effortlessly into pale stone countertops.',
    shippingNote: 'Batch 04 · Ships in 3 Days',
  },
];

export type AddonId = 'grinder' | 'walnut-kit';

export interface ProductAddon {
  id: AddonId;
  name: string;
  sku: string;
  price: number;
  compareAtPrice?: number;
  savingsBadge?: string;
  spec: string;
  description: string;
}

export const ADDONS: ProductAddon[] = [
  {
    id: 'grinder',
    name: 'Baro 64mm Flat-Burr Grinder',
    sku: 'BAR-G64-BND',
    price: 390,
    compareAtPrice: 470,
    savingsBadge: 'Bundle Save $80',
    spec: '64mm SSP-aligned steel burrs · 0.1g retention',
    description: 'Stepless micrometer dial color-matched to your Model 01 chassis.',
  },
  {
    id: 'walnut-kit',
    name: 'Walnut Bottomless Portafilter & Spring Tamper',
    sku: 'BAR-WLN-KIT',
    price: 110,
    spec: '58mm competition basket · 30 lb calibrated spring',
    description: 'CNC stainless bottomless portafilter and self-leveling tamper in matching American walnut.',
  },
];

export const UPSELL_PUCK_PACK = {
  id: 'puck-pack',
  name: 'Baro Descale & Cleaning Puck Pack (6-Month)',
  sku: 'BAR-CLN-06M',
  price: 24,
  meta: '12 organic Cafiza tablets + 2 ion-exchange filters',
};

export interface BagItem {
  id: string;
  name: string;
  sku: string;
  meta: string;
  swatchHex?: string;
  unitPrice: number;
  quantity: number;
}

export type BagAction =
  | { type: 'ADD_ITEMS'; items: BagItem[] }
  | { type: 'INCREMENT'; id: string }
  | { type: 'DECREMENT'; id: string }
  | { type: 'REMOVE'; id: string }
  | { type: 'CLEAR' };

export function bagReducer(state: BagItem[], action: BagAction): BagItem[] {
  switch (action.type) {
    case 'ADD_ITEMS': {
      const next = [...state];
      for (const incoming of action.items) {
        const idx = next.findIndex((item) => item.id === incoming.id);
        if (idx >= 0) {
          next[idx] = {
            ...next[idx],
            quantity: next[idx].quantity + incoming.quantity,
          };
        } else {
          next.push({ ...incoming });
        }
      }
      return next;
    }
    case 'INCREMENT':
      return state.map((item) =>
        item.id === action.id ? { ...item, quantity: item.quantity + 1 } : item
      );
    case 'DECREMENT':
      return state
        .map((item) =>
          item.id === action.id ? { ...item, quantity: item.quantity - 1 } : item
        )
        .filter((item) => item.quantity > 0);
    case 'REMOVE':
      return state.filter((item) => item.id !== action.id);
    case 'CLEAR':
      return [];
    default:
      return state;
  }
}

export function calculateConfigTotal(selectedAddons: AddonId[]): {
  total: number;
  savings: number;
  monthlyApr: number;
} {
  let total = MACHINE_BASE_PRICE;
  let savings = 0;

  for (const addonId of selectedAddons) {
    const addon = ADDONS.find((a) => a.id === addonId);
    if (addon) {
      total += addon.price;
      if (addon.compareAtPrice) {
        savings += addon.compareAtPrice - addon.price;
      }
    }
  }

  return {
    total,
    savings,
    monthlyApr: Math.round(total / 12),
  };
}

export interface BagSummary {
  itemCount: number;
  subtotal: number;
  qualifiesForFreeDelivery: boolean;
  amountToFreeDelivery: number;
  freeDeliveryProgress: number; // 0..1
  hasUpsell: boolean;
}

export function calculateBagSummary(items: BagItem[]): BagSummary {
  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
  const qualifiesForFreeDelivery = subtotal >= FREE_DELIVERY_THRESHOLD;
  const amountToFreeDelivery = Math.max(0, FREE_DELIVERY_THRESHOLD - subtotal);
  const freeDeliveryProgress = Math.min(1, subtotal / FREE_DELIVERY_THRESHOLD);
  const hasUpsell = items.some((item) => item.id === UPSELL_PUCK_PACK.id);

  return {
    itemCount,
    subtotal,
    qualifiesForFreeDelivery,
    amountToFreeDelivery,
    freeDeliveryProgress,
    hasUpsell,
  };
}

export function buildConfiguredBagItems(
  finishId: FinishId,
  selectedAddons: AddonId[],
  shotProfileSummary?: string
): BagItem[] {
  const finish = FINISHES.find((f) => f.id === finishId) ?? FINISHES[0];
  const items: BagItem[] = [
    {
      id: `model01-${finish.id}`,
      name: `Baro Model 01 — ${finish.name}`,
      sku: finish.sku,
      meta: shotProfileSummary
        ? `Calibrated 9.0 bar · ${shotProfileSummary}`
        : 'Calibrated 9.0 bar · 5-Year Warranty',
      swatchHex: finish.swatchHex,
      unitPrice: MACHINE_BASE_PRICE,
      quantity: 1,
    },
  ];

  for (const addonId of selectedAddons) {
    const addon = ADDONS.find((a) => a.id === addonId);
    if (addon) {
      items.push({
        id: `addon-${addon.id}`,
        name: addon.name,
        sku: addon.sku,
        meta: addon.spec,
        unitPrice: addon.price,
        quantity: 1,
      });
    }
  }

  return items;
}

export function validateEmail(email: string): boolean {
  const trimmed = email.trim();
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(trimmed);
}

export interface OrderReceipt {
  orderNumber: string;
  dateLabel: string;
  items: BagItem[];
  subtotal: number;
  shippingLabel: string;
  estimatedDispatch: string;
}

export function createOrderReceipt(items: BagItem[]): OrderReceipt {
  const summary = calculateBagSummary(items);
  return {
    orderNumber: '#BAR-2026-842',
    dateLabel: 'Batch 04 Allocation Confirmed',
    items: items.map((item) => ({ ...item })),
    subtotal: summary.subtotal,
    shippingLabel: summary.qualifiesForFreeDelivery
      ? 'Complimentary White-Glove Delivery'
      : '$45 Insured Parcel',
    estimatedDispatch: 'Friday · Calibrated & Bench-Tested in Seattle',
  };
}
