import { test } from 'vitest';
import assert from 'node:assert/strict';
import {
  BOOKING_FORMATS,
  COURSE_HOLES,
  AMENITIES,
  HOLD_CALENDAR,
  GALLERY_PLATES,
  RAIL_TICKS,
  getFormatConfig,
  validateInquiryForm,
  getFairwayPoint,
  getPassedTickIndex,
  clampProgress,
} from './larkmoor-data';

test('format capacities match specification (Tournament 144, Private 24, Casual 48)', () => {
  assert.equal(getFormatConfig('tournament').maxGuests, 144);
  assert.equal(getFormatConfig('private').maxGuests, 24);
  assert.equal(getFormatConfig('casual').maxGuests, 48);
  assert.equal(BOOKING_FORMATS.length, 3);
});

test('hold calendar contains 8 ISO dates per month for May and Jun with explicit status', () => {
  assert.equal(HOLD_CALENDAR.may.length, 8);
  assert.equal(HOLD_CALENDAR.jun.length, 8);
  for (const item of [...HOLD_CALENDAR.may, ...HOLD_CALENDAR.jun]) {
    assert.match(item.iso, /^\d{4}-\d{2}-\d{2}$/);
    assert.ok(['Open', 'Limited', 'Held'].includes(item.status));
  }
});

test('course holes, amenities, gallery plates, and rail ticks match exact counts', () => {
  assert.equal(COURSE_HOLES.length, 3);
  assert.equal(AMENITIES.length, 4);
  assert.equal(GALLERY_PLATES.length, 4);
  assert.deepEqual(
    RAIL_TICKS.map((t) => t.hole),
    ['01', '03', '06', '09', '12', '15', '17', '18']
  );
});

test('validateInquiryForm flags empty required fields', () => {
  const errors = validateInquiryForm({
    format: 'tournament',
    date: '',
    guests: '',
    name: '',
    email: '',
    note: '',
  });
  assert.ok(errors.date);
  assert.ok(errors.guests);
  assert.ok(errors.name);
  assert.ok(errors.email);
});

test('validateInquiryForm enforces per-format guest capacity limits and minimum', () => {
  const tooFew = validateInquiryForm({
    format: 'private',
    date: '2027-05-08',
    guests: '2',
    name: 'Eleanor Vance',
    email: 'eleanor@example.com',
    note: '',
  });
  assert.match(tooFew.guests ?? '', /Minimum 4/);

  const tooManyPrivate = validateInquiryForm({
    format: 'private',
    date: '2027-05-08',
    guests: '30',
    name: 'Eleanor Vance',
    email: 'eleanor@example.com',
    note: '',
  });
  assert.match(tooManyPrivate.guests ?? '', /24/);

  const validTournament = validateInquiryForm({
    format: 'tournament',
    date: '2027-05-08',
    guests: '120',
    name: 'Eleanor Vance',
    email: 'eleanor@example.com',
    note: 'Morning shotgun start',
  });
  assert.deepEqual(validTournament, {});
});

test('validateInquiryForm rejects malformed email addresses', () => {
  const badEmail = validateInquiryForm({
    format: 'casual',
    date: '2027-06-05',
    guests: '20',
    name: 'Graham Bell',
    email: 'not-an-email',
    note: '',
  });
  assert.ok(badEmail.email);
  assert.equal(badEmail.guests, undefined);
});

test('fairway flight curve math clamps progress, bows gracefully, and drops into cup at >= 0.97', () => {
  assert.equal(clampProgress(-0.5), 0);
  assert.equal(clampProgress(1.4), 1);

  const start = getFairwayPoint(0);
  const mid = getFairwayPoint(0.5);
  const end = getFairwayPoint(0.98);

  assert.equal(start.x, 22);
  assert.equal(start.inCup, false);
  assert.ok(mid.x < start.x, 'ball should bow along parabolic arc mid-flight');
  assert.equal(end.inCup, true);
  assert.equal(getPassedTickIndex(0), 0);
  assert.equal(getPassedTickIndex(0.99), 7);
});
