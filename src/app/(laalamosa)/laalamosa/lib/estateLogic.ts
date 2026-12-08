import {
  ESTATE_FACTS,
  PRODUCTS,
  ROOMS,
  SEASONAL_OFFERS,
  SPA_TREATMENTS,
  type OfferId,
  type RoomId,
} from '../data/laAlamosaData';

export interface BagLineItem {
  productId: string;
  quantity: number;
}

export interface StayEstimate {
  nights: number;
  roomRate: number;
  roomSubtotal: number;
  spaSubtotal: number;
  estimatedTotal: number;
  offerNote: string | null;
}

export interface BagTotals {
  itemCount: number;
  subtotal: number;
  freeShippingThreshold: number;
  remainingForFreeShipping: number;
  shippingProgressPercent: number;
  qualifiesForFreeShipping: boolean;
}

export function formatIsoDate(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function addDaysToIso(isoDate: string, days: number): string {
  const parts = isoDate.split('-').map(Number);
  if (parts.length !== 3 || parts.some(Number.isNaN)) {
    return isoDate;
  }
  const d = new Date(parts[0], parts[1] - 1, parts[2]);
  d.setDate(d.getDate() + days);
  return formatIsoDate(d);
}

export function getDefaultStayDates(): { checkIn: string; checkOut: string } {
  const checkIn = '2027-06-15';
  const checkOut = '2027-06-18';
  return { checkIn, checkOut };
}

export function calculateStayNights(checkIn: string, checkOut: string): number {
  if (!checkIn || !checkOut) return 0;
  const startParts = checkIn.split('-').map(Number);
  const endParts = checkOut.split('-').map(Number);
  if (
    startParts.length !== 3 ||
    endParts.length !== 3 ||
    startParts.some(Number.isNaN) ||
    endParts.some(Number.isNaN)
  ) {
    return 0;
  }
  const startUtc = Date.UTC(startParts[0], startParts[1] - 1, startParts[2]);
  const endUtc = Date.UTC(endParts[0], endParts[1] - 1, endParts[2]);
  const diffDays = Math.round((endUtc - startUtc) / (1000 * 60 * 60 * 24));
  return diffDays > 0 ? diffDays : 0;
}

export function validateCheckIn(checkIn: string): string {
  if (!checkIn.trim()) {
    return 'Check-in date is missing. A start date is needed to outline your stay request. Choose an arrival date on the calendar.';
  }
  return '';
}

export function validateCheckOut(checkIn: string, checkOut: string): string {
  if (!checkOut.trim()) {
    return 'Check-out date is missing. A departure date is needed to calculate nights. Choose a departure date after your arrival.';
  }
  const nights = calculateStayNights(checkIn, checkOut);
  if (nights <= 0) {
    return 'Check-out falls on or before check-in. Stay requests require at least one night on the grounds. Choose a check-out date later than your check-in date.';
  }
  return '';
}

export function calculateStayEstimate(params: {
  roomId: RoomId;
  checkIn: string;
  checkOut: string;
  selectedSpaIds: string[];
  offerId: OfferId | '';
}): StayEstimate {
  const room = ROOMS.find((r) => r.id === params.roomId) ?? ROOMS[0];
  const nights = calculateStayNights(params.checkIn, params.checkOut);
  const roomSubtotal = room.rate * nights;
  const spaSubtotal = params.selectedSpaIds.reduce((sum, id) => {
    const treatment = SPA_TREATMENTS.find((t) => t.id === id);
    return sum + (treatment ? treatment.price : 0);
  }, 0);
  const offer = params.offerId
    ? SEASONAL_OFFERS.find((o) => o.id === params.offerId) ?? null
    : null;

  return {
    nights,
    roomRate: room.rate,
    roomSubtotal,
    spaSubtotal,
    estimatedTotal: roomSubtotal + spaSubtotal,
    offerNote: offer ? offer.summaryNote : null,
  };
}

export function addBagItem(items: BagLineItem[], productId: string): BagLineItem[] {
  const existing = items.find((item) => item.productId === productId);
  if (existing) {
    return items.map((item) =>
      item.productId === productId ? { ...item, quantity: item.quantity + 1 } : item,
    );
  }
  return [...items, { productId, quantity: 1 }];
}

export function updateBagQuantity(
  items: BagLineItem[],
  productId: string,
  delta: number,
): BagLineItem[] {
  return items
    .map((item) =>
      item.productId === productId ? { ...item, quantity: item.quantity + delta } : item,
    )
    .filter((item) => item.quantity > 0);
}

export function removeBagItem(items: BagLineItem[], productId: string): BagLineItem[] {
  return items.filter((item) => item.productId !== productId);
}

export function calculateBagTotals(items: BagLineItem[]): BagTotals {
  const threshold = ESTATE_FACTS.freeShippingThreshold;
  let itemCount = 0;
  let subtotal = 0;

  for (const item of items) {
    const product = PRODUCTS.find((p) => p.id === item.productId);
    if (!product || item.quantity <= 0) continue;
    itemCount += item.quantity;
    subtotal += product.price * item.quantity;
  }

  const remaining = Math.max(0, threshold - subtotal);
  const progress = Math.min(100, Math.round((subtotal / threshold) * 100));

  return {
    itemCount,
    subtotal,
    freeShippingThreshold: threshold,
    remainingForFreeShipping: remaining,
    shippingProgressPercent: progress,
    qualifiesForFreeShipping: subtotal >= threshold,
  };
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateEmailField(value: string): string {
  const trimmed = value.trim();
  if (!trimmed) {
    return 'Email address is empty. We need an address to prepare your preview record. Enter an email such as guest@example.com.';
  }
  if (!EMAIL_PATTERN.test(trimmed)) {
    return 'Email address looks incomplete. An address requires a name, an @ sign, and a domain. Check the spelling and enter a complete email.';
  }
  return '';
}

export function validateFullName(value: string): string {
  const trimmed = value.trim();
  if (!trimmed) {
    return 'Full name is missing. The inquiry summary needs a primary contact name. Enter your first and last name.';
  }
  if (trimmed.length < 2) {
    return 'Name is too short. Please include at least two characters so we can address your inquiry clearly. Type your full name.';
  }
  return '';
}

export function validateGuestCount(value: string): string {
  const trimmed = value.trim();
  if (!trimmed) {
    return 'Estimated guest count is empty. Space guidance depends on the size of your gathering. Enter a number between 2 and 220.';
  }
  const num = Number(trimmed);
  if (!Number.isInteger(num) || num < 2 || num > 220) {
    return 'Guest count is outside estate capacity. La Quinta hosts between 2 and 220 guests across the ballroom and Formal Gardens. Enter a whole number from 2 to 220.';
  }
  return '';
}
