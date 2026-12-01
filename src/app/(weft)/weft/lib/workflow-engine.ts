export type WorkflowPresetId = 'invoice' | 'security' | 'support';

export type ExecutionPhase =
  | 'idle'
  | 'step1'
  | 'step2'
  | 'awaiting_approval'
  | 'completed';

export interface WorkflowPreset {
  id: WorkflowPresetId;
  label: string;
  shortLabel: string;
  traceId: string;
  auditId: string;
  trigger: {
    event: string;
    source: string;
    timestamp: string;
    payloadPreview: string;
    latencyMs: number;
  };
  reasoning: {
    model: string;
    toolCall: string;
    scope: string;
    schemaName: string;
    summary: string;
    latencyMs: number;
  };
  approval: {
    proposedAction: string;
    targetSystem: string;
    approverRole: string;
    idempotencyKey: string;
    diffPreview: string;
    dispatchLabel: string;
    completedSummary: string;
    latencyMs: number;
  };
}

export const WORKFLOW_PRESETS: WorkflowPreset[] = [
  {
    id: 'invoice',
    label: 'Invoices',
    shortLabel: 'Invoices',
    traceId: 'tr_94a8c1',
    auditId: 'WF-8841',
    trigger: {
      event: 'stripe.invoice.overdue',
      source: 'Stripe',
      timestamp: '09:14 UTC',
      payloadPreview: '{ id: "inv_4921", usd: 18400, days: 14 }',
      latencyMs: 24,
    },
    reasoning: {
      model: 'weft-router-small',
      toolCall: 'query_ledger({ customer: "acme_eu" })',
      scope: 'read:ledger',
      schemaName: 'SplitTerm.v2',
      summary: 'Proposed 2× net-15 split plan.',
      latencyMs: 142,
    },
    approval: {
      proposedAction: 'Send 2× split schedule',
      targetSystem: 'Stripe · Gmail',
      approverRole: 'Controller',
      idempotencyKey: 'idem_inv4921_v1',
      diffPreview: 'POST /inv_4921/schedule · 2 × $9,200',
      dispatchLabel: 'Approve & Dispatch',
      completedSummary: 'Dispatched · #WF-8841',
      latencyMs: 88,
    },
  },
  {
    id: 'security',
    label: 'PR Security',
    shortLabel: 'PR Security',
    traceId: 'tr_71d3e9',
    auditId: 'WF-8842',
    trigger: {
      event: 'github.pr.opened',
      source: 'GitHub',
      timestamp: '09:18 UTC',
      payloadPreview: '{ repo: "core-api", pr: 1408, files: 7 }',
      latencyMs: 19,
    },
    reasoning: {
      model: 'weft-router-small',
      toolCall: 'scan_diff({ pr: 1408, rules: "sql-strict" })',
      scope: 'read:pull_request',
      schemaName: 'ReviewPatch.v3',
      summary: 'Flagged raw WHERE clause; patch ready.',
      latencyMs: 168,
    },
    approval: {
      proposedAction: 'Post inline SQL patch',
      targetSystem: 'GitHub PR #1408',
      approverRole: 'Security Lead',
      idempotencyKey: 'idem_pr1408_patch',
      diffPreview: 'db/queries.ts:84 · bind $1 parameter',
      dispatchLabel: 'Approve & Dispatch',
      completedSummary: 'Dispatched · #WF-8842',
      latencyMs: 74,
    },
  },
  {
    id: 'support',
    label: 'Support',
    shortLabel: 'Support',
    traceId: 'tr_52f0b4',
    auditId: 'WF-8843',
    trigger: {
      event: 'zendesk.ticket.p1',
      source: 'Zendesk',
      timestamp: '09:22 UTC',
      payloadPreview: '{ ticket: "ZD-7712", tier: "Enterprise" }',
      latencyMs: 21,
    },
    reasoning: {
      model: 'weft-router-small',
      toolCall: 'account_health({ org: "northstar" })',
      scope: 'read:telemetry',
      schemaName: 'Escalation.v1',
      summary: 'Matched 429s to expired OAuth token.',
      latencyMs: 129,
    },
    approval: {
      proposedAction: 'Escalate & send fix',
      targetSystem: 'Zendesk · Linear',
      approverRole: 'On-Call Eng',
      idempotencyKey: 'idem_zd7712_esc',
      diffPreview: 'LINK LIN-4821 · send rotation link',
      dispatchLabel: 'Approve & Dispatch',
      completedSummary: 'Dispatched · #WF-8843',
      latencyMs: 81,
    },
  },
];

export interface RunState {
  presetId: WorkflowPresetId;
  phase: ExecutionPhase;
  elapsedMs: number;
  runCount: number;
}

export function createInitialRunState(
  presetId: WorkflowPresetId = 'invoice'
): RunState {
  return {
    presetId,
    phase: 'awaiting_approval',
    elapsedMs:
      getPresetById(presetId).trigger.latencyMs +
      getPresetById(presetId).reasoning.latencyMs,
    runCount: 1,
  };
}

export function getPresetById(id: WorkflowPresetId): WorkflowPreset {
  const found = WORKFLOW_PRESETS.find((p) => p.id === id);
  return found ?? WORKFLOW_PRESETS[0];
}

export function getNextPresetId(current: WorkflowPresetId): WorkflowPresetId {
  const idx = WORKFLOW_PRESETS.findIndex((p) => p.id === current);
  if (idx === -1) return WORKFLOW_PRESETS[0].id;
  return WORKFLOW_PRESETS[(idx + 1) % WORKFLOW_PRESETS.length].id;
}

export function startWorkflowRun(state: RunState): RunState {
  return {
    ...state,
    phase: 'step1',
    elapsedMs: 0,
    runCount: state.runCount + 1,
  };
}

export function advanceRunPhase(state: RunState): RunState {
  const preset = getPresetById(state.presetId);
  switch (state.phase) {
    case 'idle':
      return { ...state, phase: 'step1', elapsedMs: preset.trigger.latencyMs };
    case 'step1':
      return {
        ...state,
        phase: 'step2',
        elapsedMs: preset.trigger.latencyMs,
      };
    case 'step2':
      return {
        ...state,
        phase: 'awaiting_approval',
        elapsedMs: preset.trigger.latencyMs + preset.reasoning.latencyMs,
      };
    case 'awaiting_approval':
    case 'completed':
      return state;
  }
}

export function approveWorkflowGate(state: RunState): RunState {
  if (state.phase !== 'awaiting_approval') {
    return state;
  }
  const preset = getPresetById(state.presetId);
  return {
    ...state,
    phase: 'completed',
    elapsedMs:
      preset.trigger.latencyMs +
      preset.reasoning.latencyMs +
      preset.approval.latencyMs,
  };
}

export function switchWorkflowPreset(
  state: RunState,
  presetId: WorkflowPresetId
): RunState {
  const preset = getPresetById(presetId);
  return {
    presetId,
    phase: 'awaiting_approval',
    elapsedMs: preset.trigger.latencyMs + preset.reasoning.latencyMs,
    runCount: state.runCount,
  };
}

export function getStepStatus(
  phase: ExecutionPhase,
  stepIndex: 1 | 2 | 3
): 'pending' | 'active' | 'done' | 'paused' {
  if (phase === 'idle') return 'pending';
  if (stepIndex === 1) {
    return phase === 'step1' ? 'active' : 'done';
  }
  if (stepIndex === 2) {
    if (phase === 'step1') return 'pending';
    if (phase === 'step2') return 'active';
    return 'done';
  }
  if (phase === 'step1' || phase === 'step2') return 'pending';
  if (phase === 'awaiting_approval') return 'paused';
  return 'done';
}

export type PlaybookCategory = 'All' | 'Engineering' | 'Finance' | 'Operations';

export interface PlaybookItem {
  id: string;
  title: string;
  category: Exclude<PlaybookCategory, 'All'>;
  metric: string;
  description: string;
  tools: [string, string, string];
  trigger: string;
  steps: {
    title: string;
    tool: string;
    detail: string;
  }[];
  guardrails: string[];
  slaTarget: string;
}

export const PLAYBOOKS: PlaybookItem[] = [
  {
    id: 'ar-followup',
    title: 'AR Split-Term Collector',
    category: 'Finance',
    metric: '-11d DSO',
    description: 'Drafts split plans on overdue Stripe invoices.',
    tools: ['Stripe', 'PostgreSQL', 'Slack'],
    trigger: 'stripe.invoice.overdue (days_past_due >= 7)',
    steps: [
      {
        title: 'Fetch payment history',
        tool: 'postgres.query_ledger',
        detail: 'Read-only lookup of 12-month payment history.',
      },
      {
        title: 'Generate split proposal',
        tool: 'weft.structured_output',
        detail: 'Validated JSON schedule matching AR policy.',
      },
      {
        title: 'Approve & dispatch',
        tool: 'slack.gate → stripe.update',
        detail: 'Blocks external writes until controller signs off.',
      },
    ],
    guardrails: [
      '0% max discount cap',
      'Idempotency key per invoice + billing cycle',
      'Human sign-off required above $2,500',
    ],
    slaTarget: '4.2 min median dispatch',
  },
  {
    id: 'vendor-invoice-matching',
    title: 'Vendor Invoice Matching',
    category: 'Finance',
    metric: '99.2% match',
    description: 'Reconciles vendor PDFs against POs before ERP sync.',
    tools: ['Webhook', 'PostgreSQL', 'Notion'],
    trigger: 'ap.invoice.received',
    steps: [
      {
        title: 'Parse line items',
        tool: 'weft.parse_invoice_schema',
        detail: 'Extracts SKU, unit price, and tax with strict decimals.',
      },
      {
        title: '3-way PO match',
        tool: 'postgres.match_purchase_order',
        detail: 'Verifies quantities and approved vendor rate cards.',
      },
      {
        title: 'Variance gate',
        tool: 'erp.stage_payment_batch',
        detail: 'Auto-stages exact matches; routes >2% variance to Finance.',
      },
    ],
    guardrails: [
      '4-decimal currency precision lock',
      'Duplicate hash check blocks double-pay',
      '60s ephemeral ERP write token',
    ],
    slaTarget: '99.2% touchless match',
  },
  {
    id: 'pr-security-auditor',
    title: 'PR Security Auditor',
    category: 'Engineering',
    metric: '18s review',
    description: 'Scans migrations and auth diffs for policy violations.',
    tools: ['GitHub', 'PostgreSQL', 'Slack'],
    trigger: 'github.pull_request.synchronize',
    steps: [
      {
        title: 'Extract SQL & auth diff',
        tool: 'github.fetch_pr_diff',
        detail: 'Isolates DDL migrations and auth middleware changes.',
      },
      {
        title: 'Run policy checks',
        tool: 'weft.policy_eval',
        detail: 'Detects table locks, missing indexes, and raw SQL.',
      },
      {
        title: 'Post inline patch',
        tool: 'github.create_review_comment',
        detail: 'Queues verified patch for Security Lead approval.',
      },
    ],
    guardrails: [
      'Read-only repo token; no direct pushes',
      'Deterministic AST check before LLM step',
      'Diff snapshot archived to audit log',
    ],
    slaTarget: '18s p95 latency',
  },
  {
    id: 'incident-triage-rollback',
    title: 'Incident Rollback',
    category: 'Engineering',
    metric: '-46% MTTR',
    description: 'Correlates 5xx spikes and stages a revert PR.',
    tools: ['Webhook', 'GitHub', 'Linear'],
    trigger: 'monitoring.alert.sev1_fired',
    steps: [
      {
        title: 'Correlate deploys',
        tool: 'telemetry.query_recent_deploys',
        detail: 'Joins error spikes against the last 5 releases.',
      },
      {
        title: 'Stage revert branch',
        tool: 'github.prepare_revert_branch',
        detail: 'Drafts clean revert PR and links Linear traces.',
      },
      {
        title: 'On-call approval',
        tool: 'slack.interactive_gate',
        detail: 'One-click approval triggers CI rollback with signature.',
      },
    ],
    guardrails: [
      'Never deploys without explicit on-call sign-off',
      'Hard cap of 6 tool calls per incident',
      'Dead-letter replay preserves full alert context',
    ],
    slaTarget: '22s brief ready',
  },
  {
    id: 'vip-ticket-escalation',
    title: 'VIP Ticket Escalation',
    category: 'Operations',
    metric: '<30s draft',
    description: 'Hydrates enterprise tickets and drafts replies.',
    tools: ['Slack', 'Linear', 'Supabase'],
    trigger: 'support.ticket.created (tier == "Enterprise")',
    steps: [
      {
        title: 'Hydrate SLA context',
        tool: 'supabase.get_org_entitlements',
        detail: 'Fetches workspace plan, region, and recent errors.',
      },
      {
        title: 'Link matching bugs',
        tool: 'linear.search_open_bugs',
        detail: 'Matches stack traces against active Linear cycles.',
      },
      {
        title: 'Review & send',
        tool: 'slack.draft_approval',
        detail: 'Routes draft to account channel before sending.',
      },
    ],
    guardrails: [
      'PII redacted before model context',
      'SLA citation schema enforced per draft',
      'Idempotent link prevents duplicate Linear issues',
    ],
    slaTarget: '<30s draft ready',
  },
  {
    id: 'crm-enrichment',
    title: 'CRM Account Dedup',
    category: 'Operations',
    metric: '0 dupes',
    description: 'Deduplicates signups and assigns territory owners.',
    tools: ['Supabase', 'Notion', 'Slack'],
    trigger: 'signup.workspace.created',
    steps: [
      {
        title: 'Domain dedup',
        tool: 'supabase.lookup_account_domain',
        detail: 'Normalizes domains and matches parent accounts.',
      },
      {
        title: 'Score ICP fit',
        tool: 'weft.classify_territory',
        detail: 'Fast router model assigns regional owner.',
      },
      {
        title: 'Upsert & notify',
        tool: 'crm.idempotent_upsert',
        detail: 'Writes validated record using domain idempotency key.',
      },
    ],
    guardrails: [
      'Upsert-only permission; deletes disabled',
      'Filters free-mail domains from enterprise routing',
      'Exponential backoff on rate limits',
    ],
    slaTarget: '100% deduped writes',
  },
];

export function filterPlaybooks(
  items: PlaybookItem[],
  category: PlaybookCategory
): PlaybookItem[] {
  if (category === 'All') return items;
  return items.filter((item) => item.category === category);
}

export type BillingCycle = 'monthly' | 'annual';

export interface PricingTier {
  id: 'builder' | 'team' | 'enterprise';
  name: string;
  tagline: string;
  monthlyPrice: number | null;
  annualPrice: number | null;
  popular?: boolean;
  ctaLabel: string;
  features: string[];
}

export const PRICING_TIERS: PricingTier[] = [
  {
    id: 'builder',
    name: 'Builder',
    tagline: 'For solo engineers prototyping agents.',
    monthlyPrice: 0,
    annualPrice: 0,
    ctaLabel: 'Start Building Free',
    features: [
      '2,500 runs / month',
      '3 active agents',
      'Typed JSON validation',
      '7-day trace replay',
    ],
  },
  {
    id: 'team',
    name: 'Team',
    tagline: 'For teams running production agents.',
    monthlyPrice: 149,
    annualPrice: 119,
    popular: true,
    ctaLabel: 'Start Team Workspace',
    features: [
      '50,000 runs / month',
      'Unlimited agents & branches',
      'Slack & email approval gates',
      '90-day audit ledger',
    ],
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    tagline: 'Dedicated infrastructure for regulated teams.',
    monthlyPrice: null,
    annualPrice: null,
    ctaLabel: 'Book Review',
    features: [
      'Dedicated VPC or self-hosted',
      'SAML SSO, SCIM & RBAC',
      'SIEM log export',
      '99.95% workflow SLA',
    ],
  },
];

export function formatTierPrice(
  tier: PricingTier,
  cycle: BillingCycle
): { display: string; period: string; savingsNote: string | null } {
  if (tier.monthlyPrice === null || tier.annualPrice === null) {
    return { display: 'Custom', period: 'volume & VPC', savingsNote: null };
  }
  if (tier.monthlyPrice === 0) {
    return { display: '$0', period: '/mo', savingsNote: null };
  }
  const active = cycle === 'annual' ? tier.annualPrice : tier.monthlyPrice;
  const savingsNote =
    cycle === 'annual'
      ? `Billed annually · Save $${(tier.monthlyPrice - tier.annualPrice) * 12}/yr`
      : 'Save 20% annually';
  return { display: `$${active}`, period: '/mo', savingsNote };
}

export function validateEmail(email: string): { valid: boolean; error?: string } {
  const trimmed = email.trim();
  if (!trimmed) {
    return { valid: false, error: 'Enter your work email.' };
  }
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  if (!emailRegex.test(trimmed)) {
    return { valid: false, error: 'Enter a valid email (e.g. alex@company.com).' };
  }
  return { valid: true };
}

export type UseCaseOption =
  | 'Finance Ops'
  | 'Engineering Automation'
  | 'Customer Operations'
  | 'Custom Stack';

export const USE_CASE_OPTIONS: UseCaseOption[] = [
  'Finance Ops',
  'Engineering Automation',
  'Customer Operations',
  'Custom Stack',
];

export function validateWorkspaceSubmission(input: {
  email: string;
  useCase: UseCaseOption;
}): { valid: boolean; error?: string } {
  const emailCheck = validateEmail(input.email);
  if (!emailCheck.valid) return emailCheck;
  if (!USE_CASE_OPTIONS.includes(input.useCase)) {
    return { valid: false, error: 'Select a primary use case.' };
  }
  return { valid: true };
}
