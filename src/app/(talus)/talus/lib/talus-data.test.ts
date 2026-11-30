import { test } from 'vitest';
import assert from 'node:assert/strict';
import {
  PRICING_TIERS,
  HERO_PRESETS,
  WORKLOAD_BENCHMARKS,
  getWorkloadBenchmark,
  resolveLocalInferenceResponse,
  getTierPriceDisplay,
  validateNodeRequest,
  validateEmail,
  generateAllocationId,
  formatKpiMetric,
} from './talus-data';

test('formatKpiMetric formats integer, decimal, and zero-byte KPI readouts cleanly', () => {
  assert.equal(formatKpiMetric(99.4, 1, '%'), '99.4%');
  assert.equal(formatKpiMetric(38, 0, 'ms'), '38ms');
  assert.equal(formatKpiMetric(0, 0, ' Bytes'), '0 Bytes');
  assert.equal(formatKpiMetric(12, 0, 'x'), '12x');
  assert.equal(formatKpiMetric(-2, 0, 'ms'), '0ms');
});

test('resolveLocalInferenceResponse guarantees zero egress and sub-40ms latency for presets', () => {
  for (const preset of HERO_PRESETS) {
    const res = resolveLocalInferenceResponse(preset.prompt, 'talus-14b-q4');
    assert.equal(res.egressBytes, 0);
    assert.ok(res.ttftMs > 0 && res.ttftMs < 40, `Expected sub-40ms TTFT, got ${res.ttftMs}`);
    assert.ok(res.citations.length >= 2);
    assert.ok(res.answer.includes('['));
  }
});

test('resolveLocalInferenceResponse handles custom and codebase queries deterministically', () => {
  const a = resolveLocalInferenceResponse('Inspect firewall egress rules for rack 4', 'talus-8b-fp8');
  const b = resolveLocalInferenceResponse('Inspect firewall egress rules for rack 4', 'talus-8b-fp8');
  assert.deepEqual(a, b);
  assert.equal(a.egressBytes, 0);
  assert.ok(a.ttftMs < 40);

  const code = resolveLocalInferenceResponse(
    'Trace authentication token validation across internal Rust gateway crates',
    'talus-14b-q4'
  );
  assert.equal(code.egressBytes, 0);
  assert.ok(code.citations[0].includes('crates/edge-auth'));
});

test('getWorkloadBenchmark returns valid sub-40ms local vs cloud comparisons', () => {
  assert.equal(WORKLOAD_BENCHMARKS.length, 3);
  const clinical = getWorkloadBenchmark('clinical-rag');
  assert.equal(clinical.talusLatencyMs, 38);
  assert.equal(clinical.talusCostPerMillion, 0);
  assert.equal(clinical.cloudLatencyMs, 620);
  assert.equal(clinical.cloudCostPerMillion, 15);

  for (const item of WORKLOAD_BENCHMARKS) {
    const resolved = getWorkloadBenchmark(item.id);
    assert.equal(resolved.id, item.id);
    assert.ok(resolved.talusLatencyMs < 40);
    assert.ok(resolved.cloudLatencyMs > resolved.talusLatencyMs * 10);
    assert.ok(resolved.talusBarPercent > 0 && resolved.talusBarPercent < resolved.cloudBarPercent);
  }
});

test('getTierPriceDisplay reflects lease vs outright pricing toggle', () => {
  const s1 = PRICING_TIERS.find((t) => t.id === 's1-desk')!;
  const r2 = PRICING_TIERS.find((t) => t.id === 'r2-rack')!;
  const fc = PRICING_TIERS.find((t) => t.id === 'foundry-cluster')!;

  assert.equal(getTierPriceDisplay(s1, 'lease').primary, '$1,450');
  assert.equal(getTierPriceDisplay(s1, 'buy').primary, '$24,000');
  assert.equal(getTierPriceDisplay(r2, 'lease').primary, '$3,800');
  assert.equal(getTierPriceDisplay(r2, 'buy').primary, '$62,000');
  assert.equal(getTierPriceDisplay(fc, 'lease').primary, 'Custom');
  assert.equal(getTierPriceDisplay(fc, 'buy').primary, 'Custom');
});

test('validateNodeRequest rejects empty or invalid email and accepts valid work email', () => {
  const empty = validateNodeRequest({
    tier: 'r2-rack',
    deploymentMode: 'Air-Gapped On-Prem',
    email: '',
    workloadNote: '',
  });
  assert.equal(empty.valid, false);
  assert.ok(empty.errors.email);

  const invalid = validateNodeRequest({
    tier: 'r2-rack',
    deploymentMode: 'Air-Gapped On-Prem',
    email: 'not-an-email',
    workloadNote: '',
  });
  assert.equal(invalid.valid, false);

  const valid = validateNodeRequest({
    tier: 'r2-rack',
    deploymentMode: 'Air-Gapped On-Prem',
    email: 'infra@meridianbio.org',
    workloadNote: 'Clinical RAG',
  });
  assert.equal(valid.valid, true);
  assert.equal(validateEmail('ops@talus.local'), true);
});

test('generateAllocationId returns deterministic formatted ID', () => {
  const id1 = generateAllocationId('r2-rack', 'infra@meridianbio.org');
  const id2 = generateAllocationId('r2-rack', 'INFRA@meridianbio.org ');
  assert.equal(id1, id2);
  assert.match(id1, /^TLS-2026-R2-\d{4}$/);
});
