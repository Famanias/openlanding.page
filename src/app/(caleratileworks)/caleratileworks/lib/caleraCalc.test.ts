import { test } from 'vitest';
import assert from 'node:assert/strict';
import {
  calculateBagTotals,
  calculateTileScope,
  filterTilesByCollection,
  getUnitPrice,
  isGroutReleaseWarningActive,
  searchCatalog,
  validateBagCheckout,
  validateEmail,
  validateTradeForm,
} from './caleraCalc';
import type { SampleSwatch, TileScopeLot } from '../data/caleraData';

test('Color Level pricing scales cleanly across 3×6, 2×8, and motifs', () => {
  assert.equal(getUnitPrice('field-3x6', 1), 43);
  assert.equal(getUnitPrice('field-3x6', 2), 48);
  assert.equal(getUnitPrice('field-3x6', 3), 53);
  assert.equal(getUnitPrice('field-2x8', 1), 44);
  assert.equal(getUnitPrice('hex-3', 1), 48);
  assert.equal(getUnitPrice('ogee-drop', 1), 58);
  assert.equal(getUnitPrice('star-cross', 1), 64);
  assert.equal(getUnitPrice('chaine-homme', 1), 73);
});

test('calculateTileScope applies +15% overage and $95 small-batch fee under 25 sq ft', () => {
  const small = calculateTileScope('field-3x6', 'monterey-celadon', 4, 4);
  assert.equal(small.netSqFt, 16);
  assert.equal(small.orderableSqFt, 19);
  assert.equal(small.unitPrice, 43);
  assert.equal(small.tileSubtotal, 19 * 43);
  assert.equal(small.smallBatchFee, 95);
  assert.equal(small.isQuickShip, true);

  const large = calculateTileScope('ogee-drop', 'salinas-cobalt', 6, 5);
  assert.equal(large.netSqFt, 30);
  assert.equal(large.orderableSqFt, 35);
  assert.equal(large.smallBatchFee, 0);
  assert.equal(large.unitPrice, 63);
  assert.equal(large.isQuickShip, false);
});

test('isGroutReleaseWarningActive flags crazing glaze with dark grout only', () => {
  assert.equal(isGroutReleaseWarningActive('dry-bisque-crackle', 'kiln-charcoal'), true);
  assert.equal(isGroutReleaseWarningActive('dry-bisque-crackle', 'warm-alabaster'), false);
  assert.equal(isGroutReleaseWarningActive('monterey-celadon', 'kiln-charcoal'), false);
  assert.equal(isGroutReleaseWarningActive('monterey-celadon', 'kiln-charcoal', true), true);
});

test('calculateBagTotals credits first 5 free swatches and applies regional flat shipping', () => {
  const sixSwatches: SampleSwatch[] = Array.from({ length: 6 }, (_, i) => ({
    id: `s-${i}`,
    glazeId: 'monterey-celadon',
    glazeName: 'Monterey Celadon',
    shapeLabel: '3×6 Field',
    colorLevelCode: 'L1',
  }));
  const totalsUs = calculateBagTotals(sixSwatches, [], 1, 'continental-us');
  assert.equal(totalsUs.freeSwatchesApplied, 5);
  assert.equal(totalsUs.swatchGross, 18);
  assert.equal(totalsUs.swatchCredit, 15);
  assert.equal(totalsUs.swatchNet, 3);
  assert.equal(totalsUs.groutReleaseSubtotal, 42);
  assert.equal(totalsUs.shippingFee, 15);
  assert.equal(totalsUs.grandTotal, 60);

  const lot: TileScopeLot = {
    id: 'lot-1',
    shapeId: 'field-3x6',
    shapeLabel: '3×6 Field',
    glazeId: 'monterey-celadon',
    glazeName: 'Monterey Celadon',
    colorLevelCode: 'L1',
    variation: 3,
    groutLabel: 'Warm Alabaster',
    widthFt: 4,
    heightFt: 4,
    netSqFt: 16,
    orderableSqFt: 19,
    unitPrice: 43,
    tileSubtotal: 817,
    leadTimeLabel: 'Quick Ship 3 to 5 business days',
    isCrazing: false,
  };
  const totalsAk = calculateBagTotals([], [lot], 0, 'ak-hi-ca');
  assert.equal(totalsAk.smallBatchFee, 95);
  assert.equal(totalsAk.shippingFee, 20);
  assert.equal(totalsAk.grandTotal, 817 + 95 + 20);

  const emptyTotals = calculateBagTotals([], [], 0, 'continental-us');
  assert.equal(emptyTotals.shippingFee, 0);
  assert.equal(emptyTotals.grandTotal, 0);
});

test('filterTilesByCollection returns exact matching SKU sets', () => {
  assert.equal(filterTilesByCollection('all').length, 7);
  assert.equal(filterTilesByCollection('quick-ship').length, 2);
  assert.equal(filterTilesByCollection('original').length, 1);
  assert.equal(filterTilesByCollection('motifs').length, 4);
  assert.equal(filterTilesByCollection('brick-murals').length, 2);
});

test('searchCatalog finds Warm Alabaster and Recycled Glass entries', () => {
  const alabaster = searchCatalog('warm alabaster');
  assert.ok(alabaster.some((entry) => entry.title.includes('Warm Alabaster')));
  const glass = searchCatalog('recycled glass');
  assert.ok(glass.some((entry) => entry.title.includes('Recycled Glass')));
});

test('form validators catch empty and malformed inputs cleanly', () => {
  assert.ok(validateEmail(''));
  assert.ok(validateEmail('not-an-email'));
  assert.equal(validateEmail('architect@studio.com'), '');

  const tradeErrors = validateTradeForm({
    fullName: '',
    studioRole: 'A',
    cityAndSqFt: '',
    email: 'bad',
    notes: 'hi',
  });
  assert.equal(Object.keys(tradeErrors).length, 5);

  const bagErrors = validateBagCheckout({ recipientName: 'M', recipientEmail: 'nope' });
  assert.equal(Object.keys(bagErrors).length, 2);
});
