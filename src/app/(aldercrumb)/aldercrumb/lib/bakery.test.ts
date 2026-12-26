import { test } from 'vitest';
import assert from 'node:assert/strict';
import { MENU_ITEMS, STORE_HOURS } from './bakery-data';
import {
  estimateCateringRange,
  filterMenuItems,
  formatTime12Hour,
  getBakeSlotStatus,
  getStoreOpenStatus,
  validateCateringInquiry,
} from './bakery';

test('filterMenuItems filters by category accurately', () => {
  const pastries = filterMenuItems(MENU_ITEMS, 'pastries');
  assert.ok(pastries.length > 0);
  assert.ok(pastries.every((item) => item.category === 'pastries'));

  const sourdough = filterMenuItems(MENU_ITEMS, 'sourdough');
  assert.ok(sourdough.length > 0);
  assert.ok(sourdough.every((item) => item.category === 'sourdough'));

  const espresso = filterMenuItems(MENU_ITEMS, 'espresso');
  assert.ok(espresso.length > 0);
  assert.ok(espresso.every((item) => item.category === 'espresso'));
});

test('filterMenuItems combines category and dietary filters', () => {
  const veganSourdough = filterMenuItems(MENU_ITEMS, 'sourdough', 'vegan');
  assert.ok(veganSourdough.length >= 3);
  assert.ok(
    veganSourdough.every(
      (item) => item.category === 'sourdough' && item.dietary.includes('vegan')
    )
  );
});

test('getBakeSlotStatus classifies out_of_oven, baking_now, and upcoming', () => {
  assert.equal(getBakeSlotStatus('07:30', 8 * 60), 'out_of_oven');
  assert.equal(getBakeSlotStatus('09:00', 8 * 60 + 30), 'baking_now');
  assert.equal(getBakeSlotStatus('12:00', 8 * 60), 'upcoming');
});

test('formatTime12Hour converts 24-hour times cleanly', () => {
  assert.equal(formatTime12Hour('06:30'), '6:30 AM');
  assert.equal(formatTime12Hour('12:00'), '12:00 PM');
  assert.equal(formatTime12Hour('16:30'), '4:30 PM');
});

test('getStoreOpenStatus computes open and closed windows accurately', () => {
  // Wednesday at 9:00 AM (open 6:30 AM - 4:30 PM)
  const wedMorning = new Date(2026, 11, 23, 9, 0);
  const openStatus = getStoreOpenStatus(wedMorning, STORE_HOURS);
  assert.equal(openStatus.isOpen, true);
  assert.match(openStatus.summary, /4:30 PM/);

  // Monday at 6:00 AM (opens at 7:00 AM)
  const monEarly = new Date(2026, 11, 21, 6, 0);
  const closedStatus = getStoreOpenStatus(monEarly, STORE_HOURS);
  assert.equal(closedStatus.isOpen, false);
  assert.match(closedStatus.summary, /7:00 AM/);
});

test('estimateCateringRange computes accurate per-guest ranges', () => {
  const empty = estimateCateringRange([], 20);
  assert.deepEqual(empty, { min: 0, max: 0 });

  const combo = estimateCateringRange(['pastries', 'coffee'], 20);
  assert.equal(combo.min, (7 + 4) * 20);
  assert.equal(combo.max, (10 + 6) * 20);
});

test('validateCateringInquiry rejects invalid fields and accepts valid input', () => {
  const invalid = validateCateringInquiry(
    {
      name: 'A',
      email: 'not-an-email',
      eventDate: '2026-12-01',
      guestCount: 3,
      eventType: '',
      selections: [],
    },
    '2026-12-24'
  );
  assert.equal(invalid.valid, false);
  assert.ok(invalid.errors.name);
  assert.ok(invalid.errors.email);
  assert.ok(invalid.errors.eventDate);
  assert.ok(invalid.errors.guestCount);
  assert.ok(invalid.errors.eventType);
  assert.ok(invalid.errors.selections);

  const valid = validateCateringInquiry(
    {
      name: 'Hannah Lindholm',
      email: 'hannah@studio.com',
      eventDate: '2027-01-14',
      guestCount: 30,
      eventType: 'Office Breakfast',
      selections: ['pastries', 'coffee'],
      message: 'Please include two vegan options.',
    },
    '2026-12-24'
  );
  assert.equal(valid.valid, true);
  assert.equal(Object.keys(valid.errors).length, 0);
});
