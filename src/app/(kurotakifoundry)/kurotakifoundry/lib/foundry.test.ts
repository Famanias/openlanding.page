import { test } from 'vitest';
import assert from 'node:assert/strict';
import {
  COMMISSIONS,
  computeApertureState,
  computeDaylightStudy,
  filterCommissions,
  generateDossierRef,
  validateDossierForm,
} from './foundry';

test('computeApertureState clamps out-of-range progress and tracks chapters', () => {
  const low = computeApertureState(-0.5);
  assert.equal(low.progress, 0);
  assert.equal(low.activeChapterIndex, 0);
  assert.equal(low.temperatureC, 1180);

  const mid = computeApertureState(0.5);
  assert.equal(mid.activeChapterIndex, 1);
  assert.ok(mid.temperatureC < 890 && mid.temperatureC > 140);

  const high = computeApertureState(1.4);
  assert.equal(high.progress, 1);
  assert.equal(high.activeChapterIndex, 2);
  assert.equal(high.temperatureC, 22);
  assert.equal(high.openingPercent, 100);
});

test('computeApertureState produces monotonic cooling across the timeline', () => {
  const a = computeApertureState(0.1).temperatureC;
  const b = computeApertureState(0.45).temperatureC;
  const c = computeApertureState(0.95).temperatureC;
  assert.ok(a > b && b > c, `Expected cooling sequence ${a} > ${b} > ${c}`);
});

test('computeDaylightStudy shifts shadow offset and color temperature across the day', () => {
  const morning = computeDaylightStudy(7, 'raw-cast');
  const noon = computeDaylightStudy(12, 'raw-cast');
  const dusk = computeDaylightStudy(17, 'verdigris-sea');

  assert.equal(morning.formattedTime, '07:00');
  assert.equal(noon.formattedTime, '12:00');
  assert.ok(noon.solarElevationDeg > morning.solarElevationDeg);
  assert.ok(noon.colorTempK > dusk.colorTempK);
  assert.ok(morning.shadowOffsetPx > 0);
  assert.ok(dusk.shadowOffsetPx < 0);
  assert.ok(noon.lightTransmissionPct > morning.lightTransmissionPct);
});

test('filterCommissions returns matching category subsets', () => {
  assert.equal(filterCommissions(COMMISSIONS, 'all').length, COMMISSIONS.length);
  const facades = filterCommissions(COMMISSIONS, 'facade');
  assert.equal(facades.length, 2);
  assert.ok(facades.every((item) => item.category === 'facade'));

  const bells = filterCommissions(COMMISSIONS, 'acoustic');
  assert.equal(bells.length, 1);
  assert.equal(bells[0].id, 'enryaku-bell');
});

test('validateDossierForm enforces required fields and email format', () => {
  const invalid = validateDossierForm({
    fullName: '',
    email: 'not-an-email',
    practice: '',
    projectType: '',
    patinaId: 'raw-cast',
    timeline: '6–12 months',
    notes: '',
  });
  assert.equal(invalid.valid, false);
  assert.ok(invalid.errors.fullName);
  assert.ok(invalid.errors.email);
  assert.ok(invalid.errors.projectType);

  const valid = validateDossierForm({
    fullName: 'Kenji Morimoto',
    email: 'kenji@morimoto-arch.jp',
    practice: 'Morimoto & Partners',
    projectType: 'Cultural / Museum Facade',
    patinaId: 'verdigris-sea',
    timeline: '6–12 months',
    notes: 'Coastal pavilion sample plates.',
  });
  assert.equal(valid.valid, true);
  assert.deepEqual(valid.errors, {});
});

test('generateDossierRef formats deterministic patina reference codes', () => {
  assert.equal(generateDossierRef(4, 'verdigris-sea'), 'KTF-2026-VS04');
  assert.equal(generateDossierRef(12, 'obsidian-wax'), 'KTF-2026-OW12');
});
