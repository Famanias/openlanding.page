import { test } from 'vitest';
import assert from 'node:assert/strict';
import {
  bagReducer,
  buildConfiguredBagItems,
  calculateBagSummary,
  calculateConfigTotal,
  createOrderReceipt,
  UPSELL_PUCK_PACK,
  validateEmail,
} from './cart';

test('configurator pricing computes base, grinder bundle savings, and full kit', () => {
  assert.deepEqual(calculateConfigTotal([]), {
    total: 1690,
    savings: 0,
    monthlyApr: 141,
  });

  assert.deepEqual(calculateConfigTotal(['grinder']), {
    total: 2080,
    savings: 80,
    monthlyApr: 173,
  });

  assert.deepEqual(calculateConfigTotal(['grinder', 'walnut-kit']), {
    total: 2190,
    savings: 80,
    monthlyApr: 183,
  });
});

test('bag reducer merges duplicate SKUs, updates quantities, and unlocks free delivery', () => {
  const initialItems = buildConfiguredBagItems('inox', ['grinder']);
  let bag = bagReducer([], { type: 'ADD_ITEMS', items: initialItems });
  assert.equal(bag.length, 2);

  bag = bagReducer(bag, {
    type: 'ADD_ITEMS',
    items: [
      {
        id: UPSELL_PUCK_PACK.id,
        name: UPSELL_PUCK_PACK.name,
        sku: UPSELL_PUCK_PACK.sku,
        meta: UPSELL_PUCK_PACK.meta,
        unitPrice: UPSELL_PUCK_PACK.price,
        quantity: 1,
      },
    ],
  });

  bag = bagReducer(bag, { type: 'INCREMENT', id: UPSELL_PUCK_PACK.id });
  const summary = calculateBagSummary(bag);
  assert.equal(summary.itemCount, 4);
  assert.equal(summary.subtotal, 1690 + 390 + 48);
  assert.equal(summary.qualifiesForFreeDelivery, true);
  assert.equal(summary.freeDeliveryProgress, 1);
  assert.equal(summary.hasUpsell, true);

  bag = bagReducer(bag, { type: 'DECREMENT', id: UPSELL_PUCK_PACK.id });
  bag = bagReducer(bag, { type: 'DECREMENT', id: UPSELL_PUCK_PACK.id });
  assert.equal(calculateBagSummary(bag).hasUpsell, false);

  const receipt = createOrderReceipt(bag);
  assert.equal(receipt.orderNumber, '#BAR-2026-842');
  assert.equal(receipt.subtotal, 2080);
});

test('email validation rejects malformed input and accepts valid addresses', () => {
  assert.equal(validateEmail(''), false);
  assert.equal(validateEmail('barista@'), false);
  assert.equal(validateEmail('not-an-email'), false);
  assert.equal(validateEmail('elena@seattlecoffee.com'), true);
});
