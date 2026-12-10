import { test } from 'vitest';
import assert from 'node:assert/strict';
import {
  getActiveSectionId,
  normalizeProgress,
  type SectionBound,
} from './scrollLogic';

const SAMPLE_BOUNDS: SectionBound[] = [
  { id: 'craft', top: 900, bottom: 1850 },
  { id: 'services', top: 1850, bottom: 2900 },
  { id: 'process', top: 2900, bottom: 4100 },
  { id: 'faq', top: 5200, bottom: 5900 },
];

test('normalizeProgress clamps values cleanly between 0 and 1', () => {
  assert.equal(normalizeProgress(50, 0, 100), 0.5);
  assert.equal(normalizeProgress(-20, 0, 100), 0);
  assert.equal(normalizeProgress(180, 0, 100), 1);
  assert.equal(normalizeProgress(250, 200, 300), 0.5);
  assert.equal(normalizeProgress(100, 100, 100), 1);
  assert.equal(normalizeProgress(90, 100, 100), 0);
  assert.equal(normalizeProgress(Number.NaN, 0, 100), 0);
});

test('getActiveSectionId returns null while above the first tracked section', () => {
  assert.equal(getActiveSectionId(0, SAMPLE_BOUNDS, 96), null);
  assert.equal(getActiveSectionId(803, SAMPLE_BOUNDS, 96), null);
});

test('getActiveSectionId switches accurately at each section boundary with header offset', () => {
  // 804 + 96 = 900 -> crosses into craft
  assert.equal(getActiveSectionId(804, SAMPLE_BOUNDS, 96), 'craft');
  assert.equal(getActiveSectionId(1400, SAMPLE_BOUNDS, 96), 'craft');

  // 1754 + 96 = 1850 -> crosses into services
  assert.equal(getActiveSectionId(1754, SAMPLE_BOUNDS, 96), 'services');
  assert.equal(getActiveSectionId(2500, SAMPLE_BOUNDS, 96), 'services');

  // 2804 + 96 = 2900 -> crosses into process
  assert.equal(getActiveSectionId(2804, SAMPLE_BOUNDS, 96), 'process');

  // 5104 + 96 = 5200 -> crosses into faq and stays on faq below
  assert.equal(getActiveSectionId(5104, SAMPLE_BOUNDS, 96), 'faq');
  assert.equal(getActiveSectionId(6400, SAMPLE_BOUNDS, 96), 'faq');
});

test('getActiveSectionId handles empty bounds, unsorted input, and non-finite scrollY', () => {
  assert.equal(getActiveSectionId(500, [], 96), null);
  assert.equal(getActiveSectionId(Number.NaN, SAMPLE_BOUNDS, 96), null);

  const reversed = [...SAMPLE_BOUNDS].reverse();
  assert.equal(getActiveSectionId(2000, reversed, 96), 'services');
});
