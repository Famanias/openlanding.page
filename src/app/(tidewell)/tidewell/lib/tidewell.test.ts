import { test } from 'vitest';
import assert from 'node:assert/strict';
import {
  CLARITY_CARDS,
  MAX_DUPLICATES_MERGED,
  PRICING_TIERS,
  calculateRoiMetrics,
  computeMergedDuplicatesCount,
  computeParallaxLayerOffset,
  getAnnualSavingsForTier,
  getTierDisplayPrice,
  interpolateClarityCard,
  normalizePointerPosition,
  validateBookingForm,
} from './tidewell';

test('Chaos-to-Clarity interpolation places messy cards at start and aligns cleanly at end', () => {
  const primary = CLARITY_CARDS[0];
  const atStart = interpolateClarityCard(primary, 0);
  assert.equal(atStart.xPct, primary.messyX);
  assert.equal(atStart.yPct, primary.messyY);
  assert.equal(atStart.rotateDeg, primary.messyRotate);
  assert.equal(atStart.showCleanContent, false);

  const atEnd = interpolateClarityCard(primary, 1);
  assert.equal(atEnd.rotateDeg, 0);
  assert.equal(atEnd.opacity, 1);
  assert.equal(atEnd.showCleanContent, true);
  assert.equal(atEnd.isMergedAway, false);

  const dup = CLARITY_CARDS.find((c) => c.isDuplicate);
  assert.ok(dup, 'Expected at least one duplicate card');
  const dupAtEnd = interpolateClarityCard(dup, 1);
  assert.equal(dupAtEnd.opacity, 0);
  assert.equal(dupAtEnd.isMergedAway, true);
});

test('Merged duplicates counter climbs monotonically from 0 to 1204', () => {
  assert.equal(computeMergedDuplicatesCount(0), 0);
  assert.equal(computeMergedDuplicatesCount(0.1), 0);
  const mid = computeMergedDuplicatesCount(0.55);
  assert.ok(mid > 0 && mid < MAX_DUPLICATES_MERGED);
  assert.equal(computeMergedDuplicatesCount(1), MAX_DUPLICATES_MERGED);
});

test('Pricing tiers switch accurately between monthly and quarterly cadence', () => {
  const handled = PRICING_TIERS.find((t) => t.id === 'handled');
  assert.ok(handled);
  assert.equal(getTierDisplayPrice(handled, 'monthly'), 4900);
  assert.equal(getTierDisplayPrice(handled, 'quarterly'), 4300);
  assert.equal(getAnnualSavingsForTier(handled), 7200);
});

test('ROI calculator outputs scale positively with leads and deal size', () => {
  const low = calculateRoiMetrics({ leadsPerMonth: 150, closeRatePct: 12, avgDealSize: 8000 });
  const high = calculateRoiMetrics({ leadsPerMonth: 450, closeRatePct: 12, avgDealSize: 18000 });

  assert.ok(high.monthlyPipelineRecovered > low.monthlyPipelineRecovered);
  assert.ok(high.repHoursReturnedPerMonth > low.repHoursReturnedPerMonth);
  assert.ok(high.projectedAnnualRoiPct >= 110);
  assert.equal(high.comparisonBars.length, 5);
});

test('Booking form validation rejects empty/malformed emails and accepts valid work emails', () => {
  const emptyResult = validateBookingForm({
    day: 'Tue 10',
    time: '10:00 AM',
    email: '   ',
    crm: 'HubSpot',
  });
  assert.equal(emptyResult.valid, false);
  assert.ok(emptyResult.error);

  const badEmail = validateBookingForm({
    day: 'Tue 10',
    time: '10:00 AM',
    email: 'not-an-email',
    crm: 'Salesforce',
  });
  assert.equal(badEmail.valid, false);

  const valid = validateBookingForm({
    day: 'Wed 11',
    time: '1:30 PM',
    email: 'maya@northwoodlabs.co',
    crm: 'Pipedrive',
  });
  assert.equal(valid.valid, true);
  assert.equal(valid.error, undefined);
});

test('2.5D footer parallax normalizes pointer coordinates and scales layer depths safely', () => {
  const bounds = { left: 100, top: 200, width: 1000, height: 500 };

  const center = normalizePointerPosition(600, 450, bounds);
  assert.deepEqual(center, { x: 0, y: 0 });

  const clamped = normalizePointerPosition(2400, -100, bounds);
  assert.deepEqual(clamped, { x: 1, y: -1 });

  const zeroBounds = normalizePointerPosition(50, 50, { left: 0, top: 0, width: 0, height: 0 });
  assert.deepEqual(zeroBounds, { x: 0, y: 0 });

  const bgLayer = computeParallaxLayerOffset({ x: 1, y: 1 }, 0);
  assert.deepEqual(bgLayer, { tx: 0, ty: 0 });

  const shadowLayer = computeParallaxLayerOffset({ x: 1, y: -0.5 }, 0.3, { x: 10, y: 4 });
  assert.deepEqual(shadowLayer, { tx: 3, ty: -0.6 });

  const fgLayer = computeParallaxLayerOffset({ x: -1, y: 1 }, 1, { x: 10, y: 4 });
  assert.deepEqual(fgLayer, { tx: -10, ty: 4 });
});

test('Kinetic motion helpers bound stagger delays and parallax overscan safely', async () => {
  const { TIDEWELL_SPRINGS, computeStaggerDelay, computeBoundedParallaxRange } = await import(
    './tidewell'
  );

  assert.equal(TIDEWELL_SPRINGS.expressive.type, 'spring');
  assert.ok(TIDEWELL_SPRINGS.snappy.stiffness > TIDEWELL_SPRINGS.expressive.stiffness);

  assert.equal(computeStaggerDelay(0, 0.06, 0.04, 0.4), 0.04);
  assert.equal(computeStaggerDelay(3, 0.06, 0.04, 0.4), 0.22);
  assert.equal(computeStaggerDelay(20, 0.06, 0.04, 0.4), 0.4);
  assert.equal(computeStaggerDelay(-5, 0.06, 0.04, 0.4), 0.04);

  const plate = computeBoundedParallaxRange(16);
  assert.equal(plate.minY, -16);
  assert.equal(plate.maxY, 16);
  assert.ok(plate.safeScale >= 1.06 && plate.safeScale <= 1.2);

  const clamped = computeBoundedParallaxRange(999, 28);
  assert.equal(clamped.minY, -28);
  assert.equal(clamped.maxY, 28);

  const zero = computeBoundedParallaxRange(0);
  assert.equal(zero.minY, 0);
  assert.equal(zero.maxY, 0);
});
