import { test } from 'vitest';
import assert from 'node:assert/strict';
import {
  computeBagTotals,
  computeCrossingKit,
  computePromoPrice,
  computeStormBenchMetrics,
  formatDurationMinutes,
  validateRepairForm,
} from './headlandLogic';

test('formatDurationMinutes formats minutes and hours cleanly without dashes', () => {
  assert.equal(formatDurationMinutes(15), '15 min');
  assert.equal(formatDurationMinutes(60), '1 hr');
  assert.equal(formatDurationMinutes(90), '1 hr 30 min');
  assert.equal(formatDurationMinutes(360), '6 hr');
});

test('computeStormBenchMetrics differentiates three shell assemblies deterministically', () => {
  const poly = computeStormBenchMetrics('poly-600d', 55, 180);
  const duck = computeStormBenchMetrics('unlined-duck', 55, 180);
  const headland = computeStormBenchMetrics('headland-dual', 55, 180);

  assert.equal(poly.hydrostaticMm, 1200);
  assert.equal(poly.seepageVerdict, 'Soak-through');
  assert.equal(poly.martindaleRubs, 32000);

  assert.equal(duck.hydrostaticMm, 4800);
  assert.equal(duck.martindaleRubs, 118000);
  assert.ok(duck.interiorHumidityPct < poly.interiorHumidityPct);

  assert.equal(headland.hydrostaticMm, 12000);
  assert.equal(headland.seepageVerdict, '0.0% seepage');
  assert.equal(headland.martindaleRubs, 142400);
  assert.ok(headland.interiorHumidityPct <= 42);
});

test('computeCrossingKit applies 12% bundle savings when pairing pack with add-ons', () => {
  const baseKit = computeCrossingKit({
    tripLength: 'week',
    climate: 'coastal',
    airlineTier: 'regional',
    finishId: 'olive',
    addonIds: [],
  });
  assert.equal(baseKit.recommendedPack.id, 'harbor-38l');
  assert.equal(baseKit.airlineFitStatus, 'Pass');
  assert.equal(baseKit.qualifiesForBundle, false);
  assert.equal(baseKit.discountAmount, 0);
  assert.equal(baseKit.finalTotal, 385);

  const bundledKit = computeCrossingKit({
    tripLength: 'week',
    climate: 'coastal',
    airlineTier: 'regional',
    finishId: 'slate',
    addonIds: ['wax-tin', 'cube-trio'],
  });
  assert.equal(bundledKit.subtotal, 385 + 18 + 54);
  assert.equal(bundledKit.qualifiesForBundle, true);
  assert.equal(bundledKit.discountAmount, Math.round(457 * 0.12));
  assert.equal(bundledKit.finalTotal, 457 - Math.round(457 * 0.12));
});

test('computeCrossingKit recommends 45L Expedition Locker for checked cargo expeditions', () => {
  const exp = computeCrossingKit({
    tripLength: 'expedition',
    climate: 'alpine',
    airlineTier: 'cargo',
    finishId: 'ochre',
    addonIds: ['bridle-tag'],
  });
  assert.equal(exp.recommendedPack.id, 'locker-45l');
  assert.equal(exp.airlineFitStatus, 'Pass');
  assert.equal(exp.totalVolumeL, 45);
});

test('computeBagTotals calculates $350 wax tin threshold and 12% kit discount', () => {
  const underThreshold = computeBagTotals([
    {
      key: 'rolltop-24l:olive',
      id: 'rolltop-24l',
      kind: 'pack',
      name: '24L Daily Rolltop',
      finishLabel: 'Waxed Olive',
      unitPrice: 295,
      quantity: 1,
    },
  ]);
  assert.equal(underThreshold.subtotal, 295);
  assert.equal(underThreshold.waxTinUnlocked, false);
  assert.equal(underThreshold.waxTinRemaining, 55);
  assert.equal(underThreshold.qualifiesForKitDiscount, false);

  const unlockedWithBundle = computeBagTotals([
    {
      key: 'harbor-38l:slate',
      id: 'harbor-38l',
      kind: 'pack',
      name: '38L Harbor Weekender',
      finishLabel: 'Storm Slate',
      unitPrice: 385,
      quantity: 1,
    },
    {
      key: 'wax-tin',
      id: 'wax-tin',
      kind: 'addon',
      name: 'Martexin Wax Tin',
      unitPrice: 18,
      quantity: 1,
    },
  ]);
  assert.equal(unlockedWithBundle.itemCount, 2);
  assert.equal(unlockedWithBundle.subtotal, 403);
  assert.equal(unlockedWithBundle.waxTinUnlocked, true);
  assert.equal(unlockedWithBundle.waxTinRemaining, 0);
  assert.equal(unlockedWithBundle.qualifiesForKitDiscount, true);
  assert.equal(unlockedWithBundle.discountAmount, Math.round(403 * 0.12));
  assert.equal(
    unlockedWithBundle.finalTotal,
    403 - Math.round(403 * 0.12)
  );
});

test('validateRepairForm catches missing/invalid fields and accepts valid dispatch', () => {
  const invalid = validateRepairForm({
    ownerName: '',
    email: 'not-an-email',
    packModel: 'A',
    service: 'Hot-kettle re-wax ($24)',
  });
  assert.ok(invalid.ownerName);
  assert.ok(invalid.email);
  assert.ok(invalid.packModel);
  assert.equal(invalid.service, undefined);

  const valid = validateRepairForm({
    ownerName: 'Callum Reid',
    email: 'callum@northsea.example',
    packModel: '38L Harbor Weekender HL-0142',
    service: 'Hot-kettle re-wax ($24)',
  });
  assert.deepEqual(valid, {});
});

test('computePromoPrice and promoApplied bag totals grant 15% off and free wax tin', () => {
  const rolltopPromo = computePromoPrice(295);
  assert.equal(rolltopPromo.savings, 44);
  assert.equal(rolltopPromo.promoPrice, 251);

  const promoBag = computeBagTotals(
    [
      {
        key: 'rolltop-24l:slate',
        id: 'rolltop-24l',
        kind: 'pack',
        name: '24L Daily Rolltop',
        finishLabel: 'Storm Slate',
        unitPrice: 295,
        quantity: 1,
      },
    ],
    true
  );
  assert.equal(promoBag.promoApplied, true);
  assert.equal(promoBag.discountAmount, 44);
  assert.equal(promoBag.finalTotal, 251);
  assert.equal(promoBag.waxTinUnlocked, true);
  assert.equal(promoBag.waxTinRemaining, 0);
});
