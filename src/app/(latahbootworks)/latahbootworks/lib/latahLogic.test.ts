import { test } from 'vitest';
import assert from 'node:assert/strict';
import {
  addConfiguredPairToBag,
  calculateBagSubtotal,
  calculateConfiguratorTotal,
  calculatePairUnitPrice,
  calculateRepairEstimate,
  countBagUnits,
  createInitialBagState,
  normalizeConfigForBuild,
  removeBagItem,
  updateBagQuantity,
  validateCheckoutForm,
  validateRepairForm,
  type PairConfig,
} from './latahLogic';

const baseConfig: PairConfig = {
  buildId: 'builderpro',
  schedule: 'quick-ship',
  lastId: '55',
  leatherId: 'seidel-brown',
  toeId: 'celastic',
  outsoleId: 'v100-black',
  size: '10.5',
  width: 'EE',
  includeFitSheet: true,
  includeCareKit: false,
};

test('pair pricing covers Quick Ship, Made-to-Order, Composite Toe, and Care Kit', () => {
  assert.equal(calculatePairUnitPrice('builderpro', 'quick-ship', 'soft'), 624);
  assert.equal(calculatePairUnitPrice('builderpro', 'made-to-order', 'celastic'), 704);
  assert.equal(calculatePairUnitPrice('builderpro', 'made-to-order', 'composite'), 739);
  assert.equal(calculatePairUnitPrice('hotshot', 'made-to-order', 'soft'), 684);
  assert.equal(calculatePairUnitPrice('falcon', 'made-to-order', 'soft'), 629);
  assert.equal(calculatePairUnitPrice('overlander', 'quick-ship', 'celastic'), 634);
  assert.equal(calculatePairUnitPrice('lineman', 'made-to-order', 'celastic'), 694);
  assert.equal(calculatePairUnitPrice('station', 'made-to-order', 'soft'), 724);
  assert.equal(calculatePairUnitPrice('ranger', 'quick-ship', 'celastic'), 649);
  assert.equal(calculatePairUnitPrice('packer', 'made-to-order', 'soft'), 664);
  assert.equal(calculatePairUnitPrice('mocwork', 'quick-ship', 'soft'), 619);
  assert.equal(calculatePairUnitPrice('urbanlogger', 'quick-ship', 'celastic'), 639);

  assert.equal(
    calculateConfiguratorTotal({
      ...baseConfig,
      schedule: 'made-to-order',
      toeId: 'composite',
      includeCareKit: true,
    }),
    777,
  );
});

test('Hotshot NFPA-1977 normalization locks required fireline specs', () => {
  const locked = normalizeConfigForBuild(
    {
      ...baseConfig,
      lastId: 'hnw',
      leatherId: 'cxl-8',
      outsoleId: '430-minilug',
    },
    'hotshot',
  );
  assert.equal(locked.buildId, 'hotshot');
  assert.equal(locked.lastId, '55');
  assert.equal(locked.leatherId, 'max-black-roughout');
  assert.equal(locked.outsoleId, 'v100-redx');
  assert.equal(locked.schedule, 'made-to-order');
});

test('bag state seeds with BuilderPro Quick Ship, supports quantity, removal, and add-ons', () => {
  const initial = createInitialBagState();
  assert.equal(countBagUnits(initial), 1);
  assert.equal(calculateBagSubtotal(initial), 624);
  assert.equal(initial.includeFitSheet, true);

  const incremented = addConfiguredPairToBag(initial, baseConfig);
  assert.equal(countBagUnits(incremented), 2);
  assert.equal(calculateBagSubtotal(incremented), 1248);

  const withHotshot = addConfiguredPairToBag(incremented, {
    ...baseConfig,
    buildId: 'hotshot',
    includeCareKit: true,
  });
  assert.equal(countBagUnits(withHotshot), 3);
  assert.equal(calculateBagSubtotal(withHotshot), 1248 + 684 + 38);

  const dec = updateBagQuantity(withHotshot, initial.items[0].key, -1);
  assert.equal(countBagUnits(dec), 2);

  const emptied = removeBagItem(removeBagItem(dec, dec.items[0].key), dec.items[1].key);
  assert.equal(countBagUnits(emptied), 0);
  assert.equal(calculateBagSubtotal(emptied), 38);
});

test('repair estimate combines base tier and optional +$40 Gusset without overwriting tier', () => {
  assert.equal(calculateRepairEstimate('resole', false), 239);
  assert.equal(calculateRepairEstimate('resole', true), 279);
  assert.equal(calculateRepairEstimate('standard-rebuild', false), 339);
  assert.equal(calculateRepairEstimate('standard-rebuild', true), 379);
  assert.equal(calculateRepairEstimate('competitor-rebuild', true), 419);
  assert.equal(calculateRepairEstimate('deep-clean', false), 110);
});

test('checkout and repair form validation enforce required inputs and email syntax', () => {
  const badCheckout = validateCheckoutForm({ email: 'not-an-email', notes: '' });
  assert.ok(badCheckout.email);
  const goodCheckout = validateCheckoutForm({ email: 'fitter@spokane.example', notes: 'Wide ball' });
  assert.deepEqual(goodCheckout, {});

  const emptyRepair = validateRepairForm({
    bootModel: '',
    serviceTier: 'resole',
    sizeWidth: '',
    includeGusset: false,
    email: '',
    returnNotes: '',
  });
  assert.ok(emptyRepair.bootModel);
  assert.ok(emptyRepair.sizeWidth);
  assert.ok(emptyRepair.email);

  const goodRepair = validateRepairForm({
    bootModel: 'BuilderPro 10"',
    serviceTier: 'standard-rebuild',
    sizeWidth: '10.5 EE',
    includeGusset: true,
    email: 'owner@example.com',
    returnNotes: 'Keep intact quarters',
  });
  assert.deepEqual(goodRepair, {});
});
