import { test } from 'vitest';
import assert from 'node:assert/strict';
import {
  calculateCustomizerPricing,
  normalizeEngraving,
  addItemToCart,
  updateCartQuantity,
  removeCartItem,
  calculateCartTotals,
  computePatinaTelemetry,
  getScrollPhase,
  validateRegistryForm,
} from './sabine-logic';

test('normalizeEngraving uppercases, strips disallowed chars, and clamps to 18 chars', () => {
  assert.equal(normalizeEngraving('sabine 1974!'), 'SABINE 1974');
  assert.equal(
    normalizeEngraving('GILMER EAST TEXAS FOUNDRY HEIRLOOM'),
    'GILMER EAST TEXAS '
  );
});

test('calculateCustomizerPricing calculates Original 11" with engraving, accessories, and 20% discount', () => {
  const result = calculateCustomizerPricing({
    base: 'original-11',
    engravingText: 'SABINE 1974',
    selectedAccessories: ['leather-sleeve', 'seasoning-tin'],
    serviceDiscount: true,
  });

  // 225 + 25 + 34 + 18 = 302; 20% discount = 60.40 -> 241.60
  assert.equal(result.basePrice, 225);
  assert.equal(result.engravingPrice, 25);
  assert.equal(result.accessoriesPrice, 52);
  assert.equal(result.subtotal, 302);
  assert.equal(result.discountAmount, 60.4);
  assert.equal(result.total, 241.6);
});

test('calculateCustomizerPricing avoids double-charging included accessories on Complete Set', () => {
  const result = calculateCustomizerPricing({
    base: 'complete-set',
    engravingText: '   ',
    selectedAccessories: ['leather-sleeve', 'waxed-bag'],
    serviceDiscount: false,
  });

  assert.equal(result.basePrice, 320);
  assert.equal(result.engravingPrice, 0);
  assert.equal(result.accessoriesPrice, 0);
  assert.equal(result.total, 320);
  assert.deepEqual(result.effectiveAccessoryIds, []);
});

test('cart operations merge matching keys, update quantities, and compute free shipping threshold', () => {
  let cart = addItemToCart([], {
    key: 'acc-leather',
    sku: 'SB-LTH-01',
    name: 'Springville Leather Handle Cover',
    subtitle: 'Full-grain saddle leather',
    unitPrice: 34,
    image: '/templates/sabinepanco/acc-leather-sleeve.jpg',
  });

  assert.equal(cart.length, 1);
  assert.equal(cart[0].quantity, 1);

  cart = addItemToCart(cart, {
    key: 'acc-leather',
    sku: 'SB-LTH-01',
    name: 'Springville Leather Handle Cover',
    subtitle: 'Full-grain saddle leather',
    unitPrice: 34,
    image: '/templates/sabinepanco/acc-leather-sleeve.jpg',
  });
  assert.equal(cart[0].quantity, 2);

  const subTotals = calculateCartTotals(cart, false);
  assert.equal(subTotals.subtotal, 68);
  assert.equal(subTotals.freeShippingUnlocked, false);
  assert.equal(subTotals.amountToFreeShipping, 82);

  cart = addItemToCart(cart, {
    key: 'sku-original-11',
    sku: 'SB-11-ORIG',
    name: 'The Original 11" Skillet',
    subtitle: '12-Gauge American Carbon Steel',
    unitPrice: 225,
    image: '/templates/sabinepanco/sku-original-11.jpg',
  });

  const unlocked = calculateCartTotals(cart, true);
  // subtotal = 68 + 225 = 293; 20% off = 58.60 -> 234.40
  assert.equal(unlocked.subtotal, 293);
  assert.equal(unlocked.discountAmount, 58.6);
  assert.equal(unlocked.total, 234.4);
  assert.equal(unlocked.freeShippingUnlocked, true);

  cart = updateCartQuantity(cart, 'acc-leather', -2);
  assert.equal(cart.length, 1);

  cart = removeCartItem(cart, 'sku-original-11');
  assert.equal(cart.length, 0);
});

test('computePatinaTelemetry blends photographs cleanly and adjusts temp/slickness across cycles', () => {
  const c1 = computePatinaTelemetry(1, 'gas');
  assert.equal(c1.stageIndex, 0);
  assert.equal(c1.amberWeight, 1);
  assert.equal(c1.blackWeight, 0);
  assert.equal(c1.slicknessMu, 0.19);

  const c25 = computePatinaTelemetry(25, 'induction');
  assert.equal(c25.stageIndex, 1);
  assert.equal(c25.mahoganyWeight, 1);

  const c100 = computePatinaTelemetry(100, 'campfire');
  assert.equal(c100.stageIndex, 2);
  assert.equal(c100.blackWeight, 1);
  assert.equal(c100.slicknessMu, 0.08);
  assert.ok(c100.panTempF > c1.panTempF);
});

test('getScrollPhase transitions across 3 foundry tempering phases', () => {
  assert.equal(getScrollPhase(0.05).stageIndex, 0);
  assert.equal(getScrollPhase(0.45).stageIndex, 1);
  assert.equal(getScrollPhase(0.85).stageIndex, 2);
});

test('validateRegistryForm enforces required fields and serial pattern', () => {
  const bad = validateRegistryForm({
    mode: 'serial',
    name: '',
    email: 'invalid',
    serial: '123',
    branch: '',
  });
  assert.equal(bad.valid, false);
  assert.ok(bad.errors.name);
  assert.ok(bad.errors.email);
  assert.ok(bad.errors.serial);

  const goodSerial = validateRegistryForm({
    mode: 'serial',
    name: 'Clara Vance',
    email: 'clara@easttexas.co',
    serial: 'sb-04819',
    branch: '',
  });
  assert.equal(goodSerial.valid, true);
  assert.equal(goodSerial.normalizedSerial, '#SB-04819');

  const goodService = validateRegistryForm({
    mode: 'service',
    name: 'Travis Boone',
    email: 'travis@firedept.org',
    serial: '',
    branch: 'Fire & Rescue',
  });
  assert.equal(goodService.valid, true);
  assert.equal(goodService.issuedCode, 'SABINE-SVC20');
});
