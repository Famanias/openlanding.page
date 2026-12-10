import { test } from 'vitest';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {
  clampSplitPct,
  cycleIndex,
  getActiveProcessStageIndex,
  getComparisonRangeState,
  getStructuralCriteria,
  hasInquiryErrors,
  mapServiceToScope,
  resolveStudioImageSrc,
  validateInquiryForm,
  validateOptionalUrl,
} from './elevateLogic';
import { getLocalStudioImageOverrides } from './studioImageServer';
import {
  NAV_LINKS,
  PROCESS_STAGES,
  SERVICE_SCOPES,
  SHOWCASE_PROJECTS,
  STUDIO_EMAIL,
} from '../data/elevateData';
import {
  STUDIO_IMAGES,
  STUDIO_IMAGE_LIST,
  STUDIO_STYLE_PREAMBLE,
  USE_LOCAL_STUDIO_ASSETS,
  buildStudioImagePrompt,
} from '../data/studioImages';

test('clampSplitPct clamps out-of-range and non-finite inputs cleanly', () => {
  assert.equal(clampSplitPct(-10), 0);
  assert.equal(clampSplitPct(145), 100);
  assert.equal(clampSplitPct(49.6), 50);
  assert.equal(clampSplitPct(Number.NaN), 50);
});

test('getComparisonRangeState enforces 3 deterministic bands', () => {
  assert.equal(getComparisonRangeState(0), 'before');
  assert.equal(getComparisonRangeState(39), 'before');
  assert.equal(getComparisonRangeState(40), 'split');
  assert.equal(getComparisonRangeState(50), 'split');
  assert.equal(getComparisonRangeState(60), 'split');
  assert.equal(getComparisonRangeState(61), 'after');
  assert.equal(getComparisonRangeState(100), 'after');
});

test('getStructuralCriteria returns 4 non-numeric status labels per band', () => {
  const before = getStructuralCriteria(16);
  assert.equal(before.length, 4);
  assert.equal(before[0].status, 'Buried');

  const split = getStructuralCriteria(50);
  assert.equal(split[0].status, 'Comparing');

  const after = getStructuralCriteria(84);
  assert.equal(after[0].status, 'Focused');
  assert.equal(after[3].status, 'Direct');
});

test('getActiveProcessStageIndex maps scroll progress across 4 chapters', () => {
  assert.equal(getActiveProcessStageIndex(0, 4), 0);
  assert.equal(getActiveProcessStageIndex(0.24, 4), 0);
  assert.equal(getActiveProcessStageIndex(0.35, 4), 1);
  assert.equal(getActiveProcessStageIndex(0.62, 4), 2);
  assert.equal(getActiveProcessStageIndex(0.95, 4), 3);
  assert.equal(getActiveProcessStageIndex(1, 4), 3);
  assert.equal(getActiveProcessStageIndex(-0.5, 4), 0);
});

test('cycleIndex wraps cleanly in both directions', () => {
  assert.equal(cycleIndex(0, 1, 3), 1);
  assert.equal(cycleIndex(2, 1, 3), 0);
  assert.equal(cycleIndex(0, -1, 3), 2);
  assert.equal(cycleIndex(1, -1, 3), 0);
});

test('service scopes map deterministically to inquiry radio values', () => {
  assert.equal(mapServiceToScope(SERVICE_SCOPES[0]), 'New website');
  assert.equal(mapServiceToScope(SERVICE_SCOPES[1]), 'Website redesign');
  assert.equal(mapServiceToScope(SERVICE_SCOPES[2]), 'Landing page');
});

test('validateOptionalUrl accepts empty, bare domains, and full URLs while rejecting invalid strings', () => {
  assert.equal(validateOptionalUrl(''), undefined);
  assert.equal(validateOptionalUrl('   '), undefined);
  assert.equal(validateOptionalUrl('elevatewebstudio.design'), undefined);
  assert.equal(validateOptionalUrl('https://clinic.example.com/about'), undefined);
  assert.ok(validateOptionalUrl('not-a-domain'));
});

test('validateInquiryForm catches missing required fields and accepts valid entries', () => {
  const invalid = validateInquiryForm({
    name: '',
    email: 'invalid-email',
    currentUrl: 'badurl',
    scope: 'New website',
    note: 'short',
  });
  assert.equal(hasInquiryErrors(invalid), true);
  assert.ok(invalid.name);
  assert.ok(invalid.email);
  assert.ok(invalid.currentUrl);
  assert.ok(invalid.note);

  const valid = validateInquiryForm({
    name: 'Hannah Reyes',
    email: 'hannah@northharbor.co',
    currentUrl: 'northharbor.co',
    scope: 'Website redesign',
    note: 'Looking to restructure our service website so local inquiries are clear.',
  });
  assert.equal(hasInquiryErrors(valid), false);
});

test('resolveStudioImageSrc switches cleanly between stock, manual local mode, and auto-detected drop-ins', () => {
  assert.equal(STUDIO_IMAGE_LIST.length, 10);
  assert.equal(USE_LOCAL_STUDIO_ASSETS, true);
  const hero = STUDIO_IMAGES['hero-daylight-meadow'];
  assert.equal(hero.filename, '01-hero-daylight-meadow.jpg');
  assert.equal(resolveStudioImageSrc(hero, false), hero.stockUrl);
  assert.equal(
    resolveStudioImageSrc(hero, true),
    '/templates/elevate/01-hero-daylight-meadow_2e2cd4cd.jpg',
  );
  assert.equal(
    resolveStudioImageSrc(hero, false, {
      'hero-daylight-meadow': '/templates/elevate/studio/01-hero-daylight-meadow.webp',
    }),
    '/templates/elevate/studio/01-hero-daylight-meadow.webp',
  );

  for (const asset of STUDIO_IMAGE_LIST) {
    assert.ok(
      asset.localPath.startsWith('/templates/elevate/'),
      `Expected ${asset.id} localPath to use /templates/elevate/`,
    );
    const fullDiskPath = path.join(process.cwd(), 'public', asset.localPath);
    assert.equal(
      fs.existsSync(fullDiskPath),
      true,
      `Expected local studio asset to exist at ${fullDiskPath}`,
    );
  }
});

test('buildStudioImagePrompt prepends unified style preamble and proper numbered filenames exist for all 10 slots', () => {
  STUDIO_IMAGE_LIST.forEach((asset, index) => {
    const expectedPrefix = String(index + 1).padStart(2, '0');
    assert.ok(
      asset.filename.startsWith(`${expectedPrefix}-`),
      `Expected ${asset.filename} to start with ${expectedPrefix}-`,
    );
    const fullPrompt = buildStudioImagePrompt(asset);
    assert.ok(fullPrompt.startsWith(STUDIO_STYLE_PREAMBLE));
    assert.ok(fullPrompt.includes(asset.scenePrompt));
  });
});

test('getLocalStudioImageOverrides automatically detects dropped-in jpg/png/webp assets by fileStem', () => {
  const tempDir = fs.mkdtempSync(path.join(os.tmpdir(), 'elevate-studio-assets-'));
  try {
    fs.writeFileSync(path.join(tempDir, '01-hero-daylight-meadow.webp'), 'stub');
    fs.writeFileSync(path.join(tempDir, '06-audience-service-owner.png'), 'stub');
    fs.writeFileSync(path.join(tempDir, 'README.md'), 'ignore me');

    const overrides = getLocalStudioImageOverrides(tempDir);
    assert.deepEqual(overrides, {
      'hero-daylight-meadow': '/templates/elevate/studio/01-hero-daylight-meadow.webp',
      'audience-service-owner': '/templates/elevate/studio/06-audience-service-owner.png',
    });
  } finally {
    fs.rmSync(tempDir, { recursive: true, force: true });
  }
});

test('PROCESS_STAGES defines 4 ordered slide deck chapters with pacing tags and deliverables', () => {
  assert.equal(PROCESS_STAGES.length, 4);
  assert.deepEqual(
    PROCESS_STAGES.map((s) => s.index),
    ['01', '02', '03', '04'],
  );
  assert.deepEqual(
    PROCESS_STAGES.map((s) => s.pacing),
    ['Day 1', 'Week 1', 'Week 2', 'Launch Day'],
  );
  for (const stage of PROCESS_STAGES) {
    assert.ok(stage.title.length > 0);
    assert.ok(stage.description.length > 0);
    assert.ok(stage.deliverable.length > 0);
  }
});

test('STUDIO_EMAIL uses team@elevatewebstudio.design and NAV_LINKS includes Work after Craft', () => {
  assert.equal(STUDIO_EMAIL, 'team@elevatewebstudio.design');
  assert.deepEqual(
    NAV_LINKS.map((item) => item.href),
    ['#craft', '#work', '#services', '#process', '#faq'],
  );
});

test('SHOWCASE_PROJECTS defines all four live Webflow websites with captured hero and full screenshots on disk', () => {
  assert.equal(SHOWCASE_PROJECTS.length, 4);
  assert.deepEqual(
    SHOWCASE_PROJECTS.map((project) => project.liveUrl),
    [
      'https://rooted-landing-e6a9be.webflow.io/',
      'https://tolvar-landing.webflow.io/',
      'https://radius-landing.webflow.io/',
      'https://understudy-landing.webflow.io/',
    ],
  );

  for (const project of SHOWCASE_PROJECTS) {
    const heroDiskPath = path.join(process.cwd(), 'public', project.heroPreviewSrc);
    const fullDiskPath = path.join(process.cwd(), 'public', project.fullPreviewSrc);
    assert.equal(
      fs.existsSync(heroDiskPath),
      true,
      `Expected hero screenshot to exist at ${heroDiskPath}`,
    );
    assert.equal(
      fs.existsSync(fullDiskPath),
      true,
      `Expected full screenshot to exist at ${fullDiskPath}`,
    );
  }
});
