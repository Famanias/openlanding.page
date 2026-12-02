import { test } from 'vitest';
import assert from 'node:assert/strict';
import {
  WORKFLOW_PRESETS,
  PLAYBOOKS,
  PRICING_TIERS,
  createInitialRunState,
  startWorkflowRun,
  advanceRunPhase,
  approveWorkflowGate,
  switchWorkflowPreset,
  getNextPresetId,
  getStepStatus,
  filterPlaybooks,
  formatTierPrice,
  validateEmail,
  validateWorkspaceSubmission,
} from './workflow-engine';

test('workflow execution state machine transitions sequentially and gates approval', () => {
  const initial = createInitialRunState('invoice');
  assert.equal(initial.phase, 'awaiting_approval');
  assert.equal(getStepStatus(initial.phase, 1), 'done');
  assert.equal(getStepStatus(initial.phase, 2), 'done');
  assert.equal(getStepStatus(initial.phase, 3), 'paused');

  const started = startWorkflowRun(initial);
  assert.equal(started.phase, 'step1');
  assert.equal(started.elapsedMs, 0);
  assert.equal(getStepStatus(started.phase, 1), 'active');
  assert.equal(getStepStatus(started.phase, 2), 'pending');

  const step2 = advanceRunPhase(started);
  assert.equal(step2.phase, 'step2');
  assert.equal(getStepStatus(step2.phase, 1), 'done');
  assert.equal(getStepStatus(step2.phase, 2), 'active');

  const gated = advanceRunPhase(step2);
  assert.equal(gated.phase, 'awaiting_approval');
  assert.equal(gated.elapsedMs, WORKFLOW_PRESETS[0].trigger.latencyMs + WORKFLOW_PRESETS[0].reasoning.latencyMs);

  // Approving completes the run and adds approval latency
  const completed = approveWorkflowGate(gated);
  assert.equal(completed.phase, 'completed');
  assert.equal(getStepStatus(completed.phase, 3), 'done');
  assert.equal(
    completed.elapsedMs,
    WORKFLOW_PRESETS[0].trigger.latencyMs +
      WORKFLOW_PRESETS[0].reasoning.latencyMs +
      WORKFLOW_PRESETS[0].approval.latencyMs
  );
});

test('switching workflow preset updates active trace and resets to awaiting_approval preview', () => {
  const initial = createInitialRunState('invoice');
  const switched = switchWorkflowPreset(initial, 'security');
  assert.equal(switched.presetId, 'security');
  assert.equal(switched.phase, 'awaiting_approval');
  assert.equal(
    switched.elapsedMs,
    WORKFLOW_PRESETS[1].trigger.latencyMs + WORKFLOW_PRESETS[1].reasoning.latencyMs
  );
});

test('getNextPresetId deterministically cycles and wraps across presets', () => {
  assert.equal(getNextPresetId('invoice'), 'security');
  assert.equal(getNextPresetId('security'), 'support');
  assert.equal(getNextPresetId('support'), 'invoice');
});

test('filterPlaybooks filters accurately across all categories', () => {
  assert.equal(filterPlaybooks(PLAYBOOKS, 'All').length, 6);
  assert.equal(filterPlaybooks(PLAYBOOKS, 'Finance').length, 2);
  assert.equal(filterPlaybooks(PLAYBOOKS, 'Engineering').length, 2);
  assert.equal(filterPlaybooks(PLAYBOOKS, 'Operations').length, 2);
  assert.ok(
    filterPlaybooks(PLAYBOOKS, 'Engineering').every((p) => p.category === 'Engineering')
  );
});

test('formatTierPrice computes monthly, annual 20% discount, free, and custom tiers', () => {
  const builder = PRICING_TIERS.find((t) => t.id === 'builder')!;
  const team = PRICING_TIERS.find((t) => t.id === 'team')!;
  const enterprise = PRICING_TIERS.find((t) => t.id === 'enterprise')!;

  assert.equal(formatTierPrice(builder, 'monthly').display, '$0');
  assert.equal(formatTierPrice(team, 'monthly').display, '$149');
  assert.equal(formatTierPrice(team, 'annual').display, '$119');
  assert.match(formatTierPrice(team, 'annual').savingsNote ?? '', /Save \$360\/yr/);
  assert.equal(formatTierPrice(enterprise, 'annual').display, 'Custom');
});

test('email and workspace submission validation rejects empty or malformed input', () => {
  assert.equal(validateEmail('').valid, false);
  assert.equal(validateEmail('not-an-email').valid, false);
  assert.equal(validateEmail('ops@acme.io').valid, true);

  assert.equal(
    validateWorkspaceSubmission({ email: '', useCase: 'Finance Ops' }).valid,
    false
  );
  assert.equal(
    validateWorkspaceSubmission({
      email: 'eng@northstar.dev',
      useCase: 'Engineering Automation',
    }).valid,
    true
  );
});
