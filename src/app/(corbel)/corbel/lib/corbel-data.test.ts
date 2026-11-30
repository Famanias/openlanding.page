import { test } from 'vitest';
import assert from 'node:assert/strict';
import {
  CLUSTER_DEPLOYMENTS,
  SHOWCASE_SLIDES,
  METHODOLOGY_ITEMS,
  HERO_TELEMETRY_ITEMS,
  LEDGER_METRICS,
  filterDeployments,
  partitionDeployments,
  formatLedgerValue,
  stepCarouselIndex,
  formatSlideCounter,
  validateAllocationForm,
  createAllocationReceipt,
  validateDispatchEmail,
} from './corbel-data';

test('filterDeployments returns all clusters or exact category matches', () => {
  assert.equal(filterDeployments(CLUSTER_DEPLOYMENTS, 'All').length, 4);

  const hydro = filterDeployments(CLUSTER_DEPLOYMENTS, 'Hydro-Cooled Clusters');
  assert.equal(hydro.length, 2);
  assert.deepEqual(
    hydro.map((c) => c.id),
    ['fjord-01', 'kansai-thermal']
  );

  const airGapped = filterDeployments(CLUSTER_DEPLOYMENTS, 'Air-Gapped On-Prem');
  assert.equal(airGapped.length, 2);
  assert.deepEqual(
    airGapped.map((c) => c.id),
    ['helvetia-core', 'nordic-node-04']
  );
});

test('partitionDeployments separates flagship Fjord-01 and 3 regional clusters', () => {
  const { flagship, secondary } = partitionDeployments(CLUSTER_DEPLOYMENTS);
  assert.equal(flagship?.id, 'fjord-01');
  assert.equal(secondary.length, 3);
  assert.deepEqual(
    secondary.map((c) => c.id),
    ['helvetia-core', 'kansai-thermal', 'nordic-node-04']
  );
  assert.equal(HERO_TELEMETRY_ITEMS.length, 4);
  assert.equal(LEDGER_METRICS.length, 4);
});

test('formatLedgerValue formats integer, decimal, and zero metrics accurately', () => {
  assert.equal(formatLedgerValue(120, 0, ' kW'), '120 kW');
  assert.equal(formatLedgerValue(60.4, 0, ' kW'), '60 kW');
  assert.equal(formatLedgerValue(1.09, 2, ''), '1.09');
  assert.equal(formatLedgerValue(0, 2, ''), '0.00');
  assert.equal(formatLedgerValue(480, 0, ' MW'), '480 MW');
  assert.equal(formatLedgerValue(0, 0, ' Bytes'), '0 Bytes');
});

test('stepCarouselIndex wraps cleanly in both directions', () => {
  assert.equal(stepCarouselIndex(0, 1, 4), 1);
  assert.equal(stepCarouselIndex(3, 1, 4), 0);
  assert.equal(stepCarouselIndex(0, -1, 4), 3);
  assert.equal(stepCarouselIndex(2, -1, 4), 1);
  assert.equal(stepCarouselIndex(0, 1, 0), 0);
});

test('formatSlideCounter pads single digits with leading zero', () => {
  assert.equal(formatSlideCounter(0, SHOWCASE_SLIDES.length), '01 / 04');
  assert.equal(formatSlideCounter(3, SHOWCASE_SLIDES.length), '04 / 04');
  assert.equal(METHODOLOGY_ITEMS.length, 4);
});

test('validateAllocationForm rejects missing or malformed email and accepts valid input', () => {
  const emptyResult = validateAllocationForm({
    deploymentModel: 'Hydro-Cooled Cluster',
    rackAllocation: '32–64 Racks',
    jurisdiction: 'Norway',
    email: '   ',
    organization: '',
  });
  assert.equal(emptyResult.valid, false);
  assert.ok(emptyResult.errors.email);

  const malformedResult = validateAllocationForm({
    deploymentModel: 'Air-Gapped On-Prem',
    rackAllocation: '8–16 Racks',
    jurisdiction: 'Switzerland',
    email: 'not-an-email',
    organization: 'Helvetia Quant',
  });
  assert.equal(malformedResult.valid, false);
  assert.ok(malformedResult.errors.email);

  const validResult = validateAllocationForm({
    deploymentModel: 'Air-Gapped On-Prem',
    rackAllocation: '32–64 Racks',
    jurisdiction: 'Switzerland',
    email: 'cto@helvetialab.ch',
    organization: 'Helvetia Lab',
  });
  assert.equal(validResult.valid, true);
  assert.deepEqual(validResult.errors, {});
});

test('createAllocationReceipt produces deterministic jurisdiction-prefixed reference', () => {
  const receipt = createAllocationReceipt({
    deploymentModel: 'Hydro-Cooled Cluster',
    rackAllocation: '100+ Racks',
    jurisdiction: 'Norway',
    email: 'infra@nordiclab.no',
    organization: 'Nordic National Lab',
  });
  assert.match(receipt.referenceId, /^CRB-NO-\d{4}$/);
  assert.equal(receipt.email, 'infra@nordiclab.no');
  assert.equal(receipt.organization, 'Nordic National Lab');
});

test('validateDispatchEmail enforces valid email syntax', () => {
  assert.equal(validateDispatchEmail('').valid, false);
  assert.equal(validateDispatchEmail('ops@invalid').valid, false);
  assert.equal(validateDispatchEmail('ops@nordfjord.no').valid, true);
});
