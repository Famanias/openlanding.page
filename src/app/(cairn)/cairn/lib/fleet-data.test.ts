import { test } from 'vitest';
import assert from 'node:assert/strict';
import {
  CASE_STUDIES,
  COMMISSIONING_STEPS,
  PATROL_CHECKPOINTS,
  filterCaseStudies,
  generateTrialReference,
  getCheckpointById,
  validateNewsletterEmail,
  validateTrialSubmission,
} from './fleet-data';

test('validateTrialSubmission rejects empty fields without bypassing validation', () => {
  const res = validateTrialSubmission({
    facilityType: 'Substation',
    siteAcreage: '   ',
    workEmail: '',
  });
  assert.equal(res.valid, false);
  assert.ok(res.errors.siteAcreage);
  assert.ok(res.errors.workEmail);
});

test('validateTrialSubmission rejects malformed email and accepts valid operational input', () => {
  const invalid = validateTrialSubmission({
    facilityType: 'Hydro/Dam',
    siteAcreage: '420 acres',
    workEmail: 'not-an-email',
  });
  assert.equal(invalid.valid, false);
  assert.ok(invalid.errors.workEmail);
  assert.equal(invalid.errors.siteAcreage, undefined);

  const valid = validateTrialSubmission({
    facilityType: 'Hydro/Dam',
    siteAcreage: '420 acres',
    workEmail: 'ops@cascadiahydro.com',
  });
  assert.equal(valid.valid, true);
  assert.deepEqual(valid.errors, {});
});

test('validateNewsletterEmail validates syntax properly', () => {
  assert.equal(validateNewsletterEmail('').valid, false);
  assert.equal(validateNewsletterEmail('bad@').valid, false);
  assert.equal(validateNewsletterEmail('director@nordgrid.no').valid, true);
});

test('filterCaseStudies returns all or matching terrain deployments', () => {
  assert.equal(filterCaseStudies(CASE_STUDIES, 'all').length, 2);
  const hydro = filterCaseStudies(CASE_STUDIES, 'hydro');
  assert.equal(hydro.length, 1);
  assert.equal(hydro[0].id, 'cascadia-hydro');

  const sub = filterCaseStudies(CASE_STUDIES, 'substation');
  assert.equal(sub.length, 1);
  assert.equal(sub[0].id, 'nordgrid-400kv');
});

test('patrol checkpoints each have 48 acoustic and thermal ticks within [0, 1]', () => {
  assert.equal(PATROL_CHECKPOINTS.length, 4);
  for (const cp of PATROL_CHECKPOINTS) {
    assert.equal(cp.acousticBars.length, 48);
    assert.equal(cp.thermalBars.length, 48);
    for (const val of [...cp.acousticBars, ...cp.thermalBars]) {
      assert.ok(val >= 0 && val <= 1);
    }
  }
  assert.equal(getCheckpointById('cp-03').code, 'CP-03');
  assert.equal(getCheckpointById('unknown').code, 'CP-01');
});

test('commissioning steps and trial reference formatting are deterministic', () => {
  assert.equal(COMMISSIONING_STEPS.length, 4);
  assert.equal(generateTrialReference('Hydro/Dam'), 'CRN-HYD-14D');
  assert.equal(generateTrialReference('Coastal Corridor'), 'CRN-CST-14D');
});
