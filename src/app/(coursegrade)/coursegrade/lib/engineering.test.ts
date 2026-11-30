import { test } from 'vitest';
import assert from 'node:assert/strict';
import { calculateRunoffMetrics, getScrollTelemetryPhase } from './hydrology';
import {
  lookupWatershedZip,
  calculateBagSummary,
  calculateEstimateRange,
  validateBookingForm,
  validateWashoutContact,
} from './estimator';

test('hydrology: clay ponds heavily during 4.5 in/hr cloudburst while French drain maintains 0.0 in standing water', () => {
  const clay = calculateRunoffMetrics('clay-sod', 4.5, 0.8);
  const open57 = calculateRunoffMetrics('open-57-bluestone', 4.5, 2.4);
  const drain = calculateRunoffMetrics('permeable-french-drain', 4.5, 2.4);

  assert.equal(clay.status, 'ponding');
  assert.ok(clay.standingWaterIn > 1.5, `expected clay standing water > 1.5 in, got ${clay.standingWaterIn}`);
  assert.ok(clay.hydrostaticPsi > 6, `expected high clay hydrostatic PSI, got ${clay.hydrostaticPsi}`);

  assert.equal(open57.standingWaterIn, 0);
  assert.ok(open57.hydrostaticPsi < 2, `expected low open-57 PSI, got ${open57.hydrostaticPsi}`);

  assert.equal(drain.standingWaterIn, 0);
  assert.equal(drain.status, 'verified');
  assert.ok(drain.hydrostaticPsi < open57.hydrostaticPsi);
  assert.ok(drain.waterTablePct < clay.waterTablePct);
});

test('hydrology: steeper grade pitch reduces standing water on clay', () => {
  const flatClay = calculateRunoffMetrics('clay-sod', 3.0, 0.5);
  const crownedClay = calculateRunoffMetrics('clay-sod', 3.0, 3.5);
  assert.ok(crownedClay.standingWaterIn < flatClay.standingWaterIn);
  assert.ok(crownedClay.hydrostaticPsi < flatClay.hydrostaticPsi);
});

test('scroll telemetry transitions through elevation, open base, and zero standing water phases', () => {
  assert.equal(getScrollTelemetryPhase(0.05).index, 0);
  assert.match(getScrollTelemetryPhase(0.05).primaryText, /2\.4% GRADE/);
  assert.equal(getScrollTelemetryPhase(0.5).index, 1);
  assert.match(getScrollTelemetryPhase(0.5).primaryText, /#57 OPEN BASE/);
  assert.equal(getScrollTelemetryPhase(0.9).index, 2);
  assert.match(getScrollTelemetryPhase(0.9).primaryText, /0\.0 IN STANDING WATER/);
});

test('watershed zip lookup returns exact records, regional fallback, and format errors', () => {
  const avl = lookupWatershedZip('28801');
  assert.equal(avl.found, true);
  assert.equal(avl.record?.state, 'NC');

  const cho = lookupWatershedZip('22903');
  assert.equal(cho.found, true);
  assert.equal(cho.record?.state, 'VA');

  const regional = lookupWatershedZip('28792');
  assert.equal(regional.found, true);
  assert.equal(regional.record?.region, 'asheville-nc');

  const outOfZone = lookupWatershedZip('90210');
  assert.equal(outOfZone.found, false);
  assert.equal(outOfZone.validFormat, true);

  const malformed = lookupWatershedZip('288');
  assert.equal(malformed.validFormat, false);
});

test('bag summary applies 100% sample box credit against build scopes and narrow-gate adjustment', () => {
  const sampleOnly = calculateBagSummary(
    [
      {
        id: 'stone-sample-box',
        kind: 'sample-box',
        title: 'Sample Box',
        unitLabel: 'box',
        unitPrice: 65,
        quantity: 1,
        creditable: true,
      },
    ],
    'open-yard',
    'asheville-nc'
  );
  assert.equal(sampleOnly.totalDueToday, 65);
  assert.equal(sampleOnly.sampleCreditApplied, 0);

  const combined = calculateBagSummary(
    [
      {
        id: 'stone-sample-box',
        kind: 'sample-box',
        title: 'Sample Box',
        unitLabel: 'box',
        unitPrice: 65,
        quantity: 1,
        creditable: true,
      },
      {
        id: 'bluestone-terrace',
        kind: 'scope',
        title: 'Thermal Bluestone Terrace',
        unitLabel: '300 sq ft',
        unitPrice: 14400,
        quantity: 1,
      },
    ],
    'narrow-36-gate',
    'asheville-nc'
  );
  assert.equal(combined.sampleCreditApplied, 65);
  assert.ok(combined.accessAdjustment > 0);
  assert.equal(
    combined.projectedBuildTotal,
    combined.scopeEstimateSubtotal + combined.accessAdjustment - 65
  );
});

test('estimator range scales cleanly with scope, access, and add-ons', () => {
  const base = calculateEstimateRange({
    scope: 'bluestone-terrace',
    quantity: 500,
    slopeAccess: 'flat-yard',
    addStepLights: false,
    addDownspoutTieIn: false,
  });
  const upgraded = calculateEstimateRange({
    scope: 'bluestone-terrace',
    quantity: 500,
    slopeAccess: 'terraced-slope',
    addStepLights: true,
    addDownspoutTieIn: true,
  });

  assert.ok(base.lowEstimate > 20000 && base.highEstimate > base.lowEstimate);
  assert.ok(upgraded.lowEstimate > base.lowEstimate + 5000);
  assert.equal(base.mobilizationDays, 11);
  assert.equal(upgraded.mobilizationDays, 14);
});

test('booking and washout validators reject blank/invalid inputs and accept valid submissions', () => {
  const empty = validateBookingForm({
    fullName: '',
    contact: 'invalid',
    propertyAddress: '12',
    zip: '123',
  });
  assert.equal(empty.valid, false);
  assert.ok(empty.errors.fullName);
  assert.ok(empty.errors.contact);
  assert.ok(empty.errors.propertyAddress);
  assert.ok(empty.errors.zip);

  const ok = validateBookingForm({
    fullName: 'Clara Henderson',
    contact: 'clara@ridgehouse.org',
    propertyAddress: '412 Kenilworth Rd',
    zip: '28801',
  });
  assert.equal(ok.valid, true);
  assert.deepEqual(ok.errors, {});

  assert.equal(validateWashoutContact('bad').valid, false);
  assert.equal(validateWashoutContact('828-555-0194').valid, true);
  assert.equal(validateWashoutContact('owner@piedmont.io').valid, true);
});
