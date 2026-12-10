import { test } from 'vitest';
import assert from 'node:assert/strict';
import {
  addBagItem,
  calculateBagTotals,
  calculateStayEstimate,
  calculateStayNights,
  removeBagItem,
  updateBagQuantity,
  validateCheckOut,
  validateEmailField,
  validateFullName,
  validateGuestCount,
} from './estateLogic';

test('calculateStayNights computes nights and rejects invalid ranges', () => {
  assert.equal(calculateStayNights('2027-06-15', '2027-06-18'), 3);
  assert.equal(calculateStayNights('2027-06-15', '2027-06-15'), 0);
  assert.equal(calculateStayNights('2027-06-18', '2027-06-15'), 0);
});

test('validateCheckOut returns 3-part message when check-out is not after check-in', () => {
  const err = validateCheckOut('2027-06-18', '2027-06-18');
  assert.ok(err.includes('Check-out falls on or before check-in.'));
  assert.equal(validateCheckOut('2027-06-15', '2027-06-17'), '');
});

test('calculateStayEstimate combines nightly rate, nights, spa treatments, and honest offer note', () => {
  const estimate = calculateStayEstimate({
    roomId: 'field-suite',
    checkIn: '2027-06-15',
    checkOut: '2027-06-17',
    selectedSpaIds: ['lavender-massage-60', 'botanical-facial'],
    offerId: 'winter-respite',
  });

  assert.equal(estimate.nights, 2);
  assert.equal(estimate.roomRate, 580);
  assert.equal(estimate.roomSubtotal, 1160);
  assert.equal(estimate.spaSubtotal, 175 + 185);
  assert.equal(estimate.estimatedTotal, 1520);
  assert.ok(estimate.offerNote?.includes('20% off midweek'));
});

test('farm bag mutations and $75 complimentary ground shipping threshold work accurately', () => {
  let bag = addBagItem([], 'shop-salve'); // $25
  bag = addBagItem(bag, 'shop-salve'); // $50
  let totals = calculateBagTotals(bag);
  assert.equal(totals.itemCount, 2);
  assert.equal(totals.subtotal, 50);
  assert.equal(totals.remainingForFreeShipping, 25);
  assert.equal(totals.qualifiesForFreeShipping, false);

  bag = addBagItem(bag, 'shop-oil'); // +$28 = $78
  totals = calculateBagTotals(bag);
  assert.equal(totals.itemCount, 3);
  assert.equal(totals.subtotal, 78);
  assert.equal(totals.remainingForFreeShipping, 0);
  assert.equal(totals.shippingProgressPercent, 100);
  assert.equal(totals.qualifiesForFreeShipping, true);

  bag = updateBagQuantity(bag, 'shop-salve', -1); // $53
  assert.equal(calculateBagTotals(bag).subtotal, 53);

  bag = removeBagItem(bag, 'shop-oil');
  assert.equal(calculateBagTotals(bag).subtotal, 25);
});

test('form validators reject invalid input with calm messages and pass valid input', () => {
  assert.ok(validateEmailField('').length > 20);
  assert.ok(validateEmailField('bad-email').length > 20);
  assert.equal(validateEmailField('guest@example.com'), '');

  assert.ok(validateFullName('').length > 20);
  assert.equal(validateFullName('Elena Montoya'), '');

  assert.ok(validateGuestCount('300').length > 20);
  assert.equal(validateGuestCount('180'), '');
});
