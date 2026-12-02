import { test } from 'vitest';
import assert from 'node:assert/strict';
import {
  SANCTUARIES,
  filterSanctuaries,
  getNextResidentIndex,
  formatIndexNumber,
  validateAlmanacEmail,
  validateReservationInquiry,
  generateInquiryReference,
  mapHeroStayTypeToFormat,
} from './solway';

test('filterSanctuaries returns all 4 sanctuaries when unfiltered', () => {
  const result = filterSanctuaries(SANCTUARIES, 'All Landscapes', 'All Regions');
  assert.equal(result.length, 4);
});

test('filterSanctuaries filters by landscape archetype', () => {
  const coastal = filterSanctuaries(SANCTUARIES, 'Coastal Cliff', 'All Regions');
  assert.equal(coastal.length, 2);
  assert.deepEqual(
    coastal.map((s) => s.id),
    ['kalsoy-cliff-house', 'harris-machair-pavilion']
  );

  const timber = filterSanctuaries(SANCTUARIES, 'Fjord Timber', 'All Regions');
  assert.equal(timber.length, 1);
  assert.equal(timber[0]?.id, 'aurland-ridge-cabin');
});

test('filterSanctuaries combines landscape and region filters cleanly', () => {
  const scotlandHighland = filterSanctuaries(
    SANCTUARIES,
    'Highland Stone',
    'Scottish Highlands'
  );
  assert.equal(scotlandHighland.length, 1);
  assert.equal(scotlandHighland[0]?.id, 'torridon-bothy');

  const emptyCombination = filterSanctuaries(
    SANCTUARIES,
    'Fjord Timber',
    'Faroe Islands'
  );
  assert.equal(emptyCombination.length, 0);
});

test('getNextResidentIndex wraps forward and backward cyclically', () => {
  assert.equal(getNextResidentIndex(0, 1, 3), 1);
  assert.equal(getNextResidentIndex(2, 1, 3), 0);
  assert.equal(getNextResidentIndex(0, -1, 3), 2);
  assert.equal(formatIndexNumber(0), '01');
  assert.equal(formatIndexNumber(2), '03');
});

test('validateAlmanacEmail rejects blank and malformed addresses and accepts valid ones', () => {
  assert.ok(validateAlmanacEmail(''));
  assert.ok(validateAlmanacEmail('not-an-email'));
  assert.equal(validateAlmanacEmail('elena@solway.stays'), null);
});

test('validateReservationInquiry catches missing fields and accepts valid submissions', () => {
  const invalidErrors = validateReservationInquiry({
    stayFormat: 'Private Stay',
    sanctuaryId: '',
    season: 'Autumn Mist',
    guests: 0,
    fullName: '',
    email: 'bad',
    notes: '',
  });
  assert.ok(invalidErrors.fullName);
  assert.ok(invalidErrors.email);
  assert.ok(invalidErrors.guests);
  assert.ok(invalidErrors.sanctuaryId);

  const validErrors = validateReservationInquiry({
    stayFormat: 'Creative Residency',
    sanctuaryId: 'torridon-bothy',
    season: 'Winter Hearth',
    guests: 2,
    fullName: 'Elena Vance',
    email: 'elena@studio.co.uk',
    notes: 'Darkroom trays requested.',
  });
  assert.deepEqual(validErrors, {});
});

test('generateInquiryReference produces deterministic SLW-2026-XXX codes', () => {
  const refA = generateInquiryReference(
    'torridon-bothy',
    'Private Stay',
    'guest@example.com'
  );
  const refB = generateInquiryReference(
    'torridon-bothy',
    'Private Stay',
    'GUEST@EXAMPLE.COM'
  );
  assert.equal(refA, refB);
  assert.match(refA, /^SLW-2026-\d{3}$/);
});

test('mapHeroStayTypeToFormat maps stay selector options accurately', () => {
  assert.equal(
    mapHeroStayTypeToFormat('Private Stay · 3–10 Nights'),
    'Private Stay'
  );
  assert.equal(
    mapHeroStayTypeToFormat('Residency · 14–60 Days'),
    'Creative Residency'
  );
});
