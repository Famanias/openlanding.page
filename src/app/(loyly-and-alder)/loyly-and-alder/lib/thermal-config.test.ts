import { test } from 'vitest';
import assert from 'node:assert/strict';
import {
  computeThermalTelemetry,
  computeBenchState,
  presetToSliderValue,
  calculateConfiguration,
  calculateBagSubtotal,
  validateReservationForm,
  generateBuildTicketCode,
  PLUNGE_DECK_PRICE,
  CEDAR_CLADDING_DELTA,
  WOOD_STOVE_DELTA,
} from './thermal-config';

test('computeThermalTelemetry transitions smoothly from 92C hearth to 3.8C plunge', () => {
  const top = computeThermalTelemetry(0, false);
  assert.equal(top.phase, 'hearth');
  assert.equal(top.tempC, 92.0);
  assert.equal(top.humidityPct, 18);

  const mid = computeThermalTelemetry(0.42, false);
  assert.equal(mid.phase, 'loyly');
  assert.equal(mid.tempC, 78.0);
  assert.equal(mid.humidityPct, 44);

  const bottom = computeThermalTelemetry(1, false);
  assert.equal(bottom.phase, 'plunge');
  assert.equal(bottom.tempC, 3.8);
  assert.match(bottom.shortReadout, /3\.8 °C PLUNGE/);
});

test('computeThermalTelemetry shifts humidity and label when Löyly mode is toggled', () => {
  const dry = computeThermalTelemetry(0.05, false);
  const steamed = computeThermalTelemetry(0.05, true);
  assert.ok(steamed.humidityPct > dry.humidityPct);
  assert.equal(steamed.phaseLabel, 'LÖYLY STEAM');
});

test('computeBenchState reflects Dry, Wet Löyly, and Cold Plunge physics accurately', () => {
  const dry = computeBenchState(presetToSliderValue('dry'));
  assert.equal(dry.preset, 'dry');
  assert.ok(dry.chamberTempC >= 89);
  assert.equal(dry.frostIntensity, 0);

  const wet = computeBenchState(presetToSliderValue('loyly'));
  assert.equal(wet.preset, 'loyly');
  assert.equal(wet.chamberTempC, 78.0);
  assert.equal(wet.humidityPct, 44);
  assert.ok(wet.vaporDensity > 0.85);

  const plunge = computeBenchState(presetToSliderValue('plunge'));
  assert.equal(plunge.preset, 'plunge');
  assert.equal(plunge.chamberTempC, 3.8);
  assert.equal(plunge.frostIntensity, 1);
  assert.ok(plunge.hrvRecoveryMs > dry.hrvRecoveryMs);
});

test('calculateConfiguration accurately sums model, cladding, stove, plunge deck, and amp draw', () => {
  const baseKuru = calculateConfiguration({
    cabinId: 'kuru',
    cladding: 'charred-spruce',
    stove: 'electric-9kw',
    includePlungeDeck: false,
  });
  assert.equal(baseKuru.totalPrice, 18400);
  assert.equal(baseKuru.ampDrawLabel, '30A');

  const upgradedSavu = calculateConfiguration({
    cabinId: 'savu',
    cladding: 'western-red-cedar',
    stove: 'harvia-wood',
    includePlungeDeck: true,
  });
  assert.equal(
    upgradedSavu.totalPrice,
    26900 + CEDAR_CLADDING_DELTA + WOOD_STOVE_DELTA + PLUNGE_DECK_PRICE
  );
  assert.equal(upgradedSavu.ampDrawLabel, 'Off-Grid + 15A');

  // Sisu includes plunge by default so toggling plunge does not double-charge
  const sisu = calculateConfiguration({
    cabinId: 'sisu',
    cladding: 'charred-spruce',
    stove: 'electric-9kw',
    includePlungeDeck: true,
  });
  assert.equal(sisu.plungeDelta, 0);
  assert.equal(sisu.totalPrice, 38500);
  assert.equal(sisu.ampDrawLabel, '50A');
});

test('calculateBagSubtotal aggregates multiple line items and quantities', () => {
  const subtotal = calculateBagSubtotal([
    {
      key: 'kuru-1',
      cabinId: 'kuru',
      cladding: 'charred-spruce',
      stove: 'electric-9kw',
      includePlungeDeck: false,
      quantity: 2,
    },
    {
      key: 'savu-1',
      cabinId: 'savu',
      cladding: 'charred-spruce',
      stove: 'electric-9kw',
      includePlungeDeck: true,
      quantity: 1,
    },
  ]);
  assert.equal(subtotal, 18400 * 2 + (26900 + PLUNGE_DECK_PRICE));
});

test('validateReservationForm rejects empty/invalid fields and accepts valid entries', () => {
  const invalid = validateReservationForm({
    fullName: 'A',
    email: 'not-an-email',
    postalCode: '',
    siteAccess: '',
  });
  assert.equal(invalid.valid, false);
  assert.ok(invalid.errors.fullName);
  assert.ok(invalid.errors.email);
  assert.ok(invalid.errors.postalCode);
  assert.ok(invalid.errors.siteAccess);

  const valid = validateReservationForm({
    fullName: 'Linnea Korhonen',
    email: 'linnea@northshore.org',
    postalCode: '55804',
    siteAccess: 'Driveway crane access (≤ 25 m reach)',
  });
  assert.equal(valid.valid, true);
  assert.deepEqual(valid.errors, {});
});

test('generateBuildTicketCode returns deterministic LA-2026-XXX format', () => {
  const ticket = generateBuildTicketCode('savu', '55419');
  assert.match(ticket, /^LA-2026-\d{3}$/);
});
