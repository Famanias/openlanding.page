import { test } from 'vitest';
import assert from 'node:assert/strict';
import {
  calculatePricing,
  calculateSuppressedContacts,
  clampPointerMotion,
  estimateWarmupPlan,
  evaluateBranchRule,
  formatMetricValue,
  parseMetricDisplay,
  validateSendingDomain,
  validateWorkEmail,
} from './flyleaf-logic';

test('calculatePricing returns exact monthly and annual prices', () => {
  assert.equal(calculatePricing('studio', 'monthly').monthlyPrice, 49);
  assert.equal(calculatePricing('studio', 'annual').monthlyPrice, 39);
  assert.equal(calculatePricing('studio', 'annual').annualSavings, 120);

  assert.equal(calculatePricing('growth', 'monthly').monthlyPrice, 149);
  assert.equal(calculatePricing('growth', 'annual').monthlyPrice, 119);
  assert.equal(calculatePricing('growth', 'annual').annualSavings, 360);

  assert.equal(calculatePricing('scale', 'monthly').monthlyPrice, 390);
  assert.equal(calculatePricing('scale', 'annual').monthlyPrice, 312);
  assert.equal(calculatePricing('scale', 'annual').annualSavings, 936);
});

test('validateWorkEmail accepts valid work emails and rejects malformed input', () => {
  assert.equal(validateWorkEmail('claire@northwood.io').valid, true);
  assert.equal(validateWorkEmail('').valid, false);
  assert.equal(validateWorkEmail('not-an-email').valid, false);
  assert.equal(validateWorkEmail('hello@domain').valid, false);
});

test('validateSendingDomain accepts clean domains and normalizes protocol prefixes', () => {
  assert.equal(validateSendingDomain('mail.northwood.io').valid, true);
  assert.equal(validateSendingDomain('https://flyleaf.mail/docs').valid, true);
  assert.equal(validateSendingDomain('').valid, false);
  assert.equal(validateSendingDomain('localhost').valid, false);
});

test('evaluateBranchRule routes contacts accurately based on event flags', () => {
  const inviteNudge = evaluateBranchRule({
    workspaceCreated: true,
    invitedTeam: false,
    connectedData: false,
  });
  assert.equal(inviteNudge.outcome, 'send_invite_nudge');

  const activationGuide = evaluateBranchRule({
    workspaceCreated: true,
    invitedTeam: true,
    connectedData: false,
  });
  assert.equal(activationGuide.outcome, 'send_activation_guide');

  const suppressed = evaluateBranchRule({
    workspaceCreated: true,
    invitedTeam: true,
    connectedData: true,
  });
  assert.equal(suppressed.outcome, 'suppress_upgraded_ready');
});

test('estimateWarmupPlan scales daily caps and ramp windows by monthly volume', () => {
  assert.equal(estimateWarmupPlan('under-25k').rampDays, 10);
  assert.equal(estimateWarmupPlan('25k-150k').rampDays, 14);
  assert.equal(estimateWarmupPlan('over-500k').rampDays, 28);
});

test('calculateSuppressedContacts sums only enabled suppression gates', () => {
  const total = calculateSuppressedContacts([
    { enabled: true, protectedContacts: 142 },
    { enabled: false, protectedContacts: 89 },
    { enabled: true, protectedContacts: 64 },
  ]);
  assert.equal(total, 206);
});

test('parseMetricDisplay and formatMetricValue preserve prefixes, decimals, commas, and suffixes', () => {
  const pct = parseMetricDisplay('99.4%');
  assert.ok(pct);
  assert.equal(formatMetricValue(pct, 99.4), '99.4%');

  const signed = parseMetricDisplay('+24% Trial-to-Paid');
  assert.ok(signed);
  assert.equal(formatMetricValue(signed, 24), '+24% Trial-to-Paid');

  const vol = parseMetricDisplay('42,000');
  assert.ok(vol);
  assert.equal(formatMetricValue(vol, 14800), '14,800');

  const price = parseMetricDisplay('$119');
  assert.ok(price);
  assert.equal(formatMetricValue(price, 149), '$149');
});

test('clampPointerMotion bounds normalized coordinates safely within maxRange', () => {
  assert.equal(clampPointerMotion(0.5, 4), 2);
  assert.equal(clampPointerMotion(3, 2.5), 2.5);
  assert.equal(clampPointerMotion(-5, 2.5), -2.5);
});
