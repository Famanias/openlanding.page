import {
  CATERING_PACKAGES,
  type DaySchedule,
  type DietaryTag,
  type MenuCategory,
  type MenuItem,
} from './bakery-data';

export type MenuFilterCategory = 'all' | MenuCategory;
export type MenuFilterDietary = 'all' | DietaryTag;
export type BakeSlotStatus = 'out_of_oven' | 'baking_now' | 'upcoming';

export interface CateringFormInput {
  name: string;
  email: string;
  phone?: string;
  eventDate: string;
  guestCount: number | string;
  eventType: string;
  selections: Array<'pastries' | 'sourdough' | 'coffee'>;
  message?: string;
}

export interface CateringValidationResult {
  valid: boolean;
  errors: Partial<Record<keyof CateringFormInput | 'selections', string>>;
}

export function filterMenuItems(
  items: MenuItem[],
  category: MenuFilterCategory,
  dietary: MenuFilterDietary = 'all',
  query = ''
): MenuItem[] {
  const normalizedQuery = query.trim().toLowerCase();

  return items.filter((item) => {
    const matchesCategory = category === 'all' || item.category === category;
    const matchesDietary =
      dietary === 'all' || item.dietary.includes(dietary);
    const matchesQuery =
      normalizedQuery.length === 0 ||
      item.name.toLowerCase().includes(normalizedQuery) ||
      item.description.toLowerCase().includes(normalizedQuery) ||
      item.seasonNote.toLowerCase().includes(normalizedQuery);

    return matchesCategory && matchesDietary && matchesQuery;
  });
}

export function parseTimeToMinutes(timeStr: string): number {
  const [hoursStr, minutesStr] = timeStr.split(':');
  const hours = Number(hoursStr);
  const minutes = Number(minutesStr);
  if (Number.isNaN(hours) || Number.isNaN(minutes)) {
    return 0;
  }
  return hours * 60 + minutes;
}

export function formatTime12Hour(timeStr: string): string {
  const total = parseTimeToMinutes(timeStr);
  const hours24 = Math.floor(total / 60);
  const mins = total % 60;
  const period = hours24 >= 12 ? 'PM' : 'AM';
  const hours12 = hours24 % 12 === 0 ? 12 : hours24 % 12;
  const paddedMins = mins.toString().padStart(2, '0');
  return `${hours12}:${paddedMins} ${period}`;
}

export function getBakeSlotStatus(
  slotTime: string,
  currentMinutes: number
): BakeSlotStatus {
  const slotMinutes = parseTimeToMinutes(slotTime);
  if (currentMinutes >= slotMinutes) {
    return 'out_of_oven';
  }
  if (slotMinutes - currentMinutes <= 45) {
    return 'baking_now';
  }
  return 'upcoming';
}

export function getStoreOpenStatus(
  now: Date,
  schedule: DaySchedule[]
): { isOpen: boolean; summary: string; todayHours: string } {
  const day = now.getDay();
  const currentMinutes = now.getHours() * 60 + now.getMinutes();
  const todayRule = schedule.find((entry) => entry.dayIndices.includes(day));

  if (!todayRule) {
    return {
      isOpen: false,
      summary: 'Closed today',
      todayHours: 'Closed',
    };
  }

  const openMinutes = parseTimeToMinutes(todayRule.openTime);
  const closeMinutes = parseTimeToMinutes(todayRule.closeTime);

  if (currentMinutes >= openMinutes && currentMinutes < closeMinutes) {
    return {
      isOpen: true,
      summary: `Open now · Closes at ${formatTime12Hour(todayRule.closeTime)}`,
      todayHours: todayRule.label,
    };
  }

  if (currentMinutes < openMinutes) {
    return {
      isOpen: false,
      summary: `Closed · Opens today at ${formatTime12Hour(todayRule.openTime)}`,
      todayHours: todayRule.label,
    };
  }

  const nextDay = (day + 1) % 7;
  const tomorrowRule = schedule.find((entry) =>
    entry.dayIndices.includes(nextDay)
  );
  return {
    isOpen: false,
    summary: tomorrowRule
      ? `Closed · Opens tomorrow at ${formatTime12Hour(tomorrowRule.openTime)}`
      : 'Closed for the evening',
    todayHours: todayRule.label,
  };
}

export function estimateCateringRange(
  selections: Array<'pastries' | 'sourdough' | 'coffee'>,
  guestCount: number
): { min: number; max: number } {
  if (!Number.isFinite(guestCount) || guestCount <= 0 || selections.length === 0) {
    return { min: 0, max: 0 };
  }

  const safeGuests = Math.max(8, Math.min(300, Math.round(guestCount)));
  return selections.reduce(
    (acc, key) => {
      const pkg = CATERING_PACKAGES.find((p) => p.id === key);
      if (!pkg) return acc;
      return {
        min: acc.min + pkg.perGuestMin * safeGuests,
        max: acc.max + pkg.perGuestMax * safeGuests,
      };
    },
    { min: 0, max: 0 }
  );
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateCateringInquiry(
  input: CateringFormInput,
  todayIso: string
): CateringValidationResult {
  const errors: CateringValidationResult['errors'] = {};

  if (!input.name || input.name.trim().length < 2) {
    errors.name = 'Please enter your name.';
  }

  if (!input.email || !EMAIL_PATTERN.test(input.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!input.eventDate) {
    errors.eventDate = 'Please select an event date.';
  } else if (input.eventDate < todayIso) {
    errors.eventDate = 'Please choose today or a future date.';
  }

  const parsedGuests =
    typeof input.guestCount === 'string'
      ? Number(input.guestCount)
      : input.guestCount;

  if (
    !Number.isFinite(parsedGuests) ||
    parsedGuests < 8 ||
    parsedGuests > 300
  ) {
    errors.guestCount = 'Guest count must be between 8 and 300.';
  }

  if (!input.eventType || input.eventType.trim().length === 0) {
    errors.eventType = 'Please choose an event type.';
  }

  if (!input.selections || input.selections.length === 0) {
    errors.selections = 'Select at least one menu package.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}
