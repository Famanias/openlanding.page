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
    label: 'Invoice Reconciliation',
    shortLabel: 'Invoice Reconciliation',
    traceId: 'tr_94a8c1',
    auditId: 'WF-8841',
    trigger: {
      event: 'stripe.invoice.overdue',
      source: 'Stripe Billing Webhook',
      timestamp: '09:14:02 UTC',
      payloadPreview: '{ invoice: "inv_4921", amount: 18400, days_past: 14 }',
      latencyMs: 24,
    },
    reasoning: {
      model: 'weft-router-small',
      toolCall: 'query_ledger({ customer: "acme_eu", window: "90d" })',
      scope: 'read:ledger',
      schemaName: 'SplitTermProposal.v2',
      summary: 'Verified 18-month on-time history; proposed 2x net-15 split plan.',
      latencyMs: 142,
    },
    approval: {
      proposedAction: 'Send reminder + split terms',
      targetSystem: 'Stripe + Gmail',
      approverRole: 'AR Controller',
      idempotencyKey: 'idem_inv4921_v1',
      diffPreview: 'POST /v1/invoices/inv_4921/schedule · 2 installments ($9,200)',
      dispatchLabel: 'Approve & Dispatch',
      completedSummary: 'Dispatched · Audit #WF-8841',
      latencyMs: 88,
    },
  },
  {
    id: 'security',
    label: 'PR Security Triage',
    shortLabel: 'PR Security Triage',
    traceId: 'tr_71d3e9',
    auditId: 'WF-8842',
    trigger: {
      event: 'github.pr.opened',
      source: 'GitHub App Event',
      timestamp: '09:18:45 UTC',
      payloadPreview: '{ repo: "core-api", pr: 1408, files_changed: 7 }',
      latencyMs: 19,
    },
    reasoning: {
      model: 'weft-router-small',
      toolCall: 'scan_diff({ pr: 1408, ruleset: "sql-authz-strict" })',
      scope: 'read:pull_request',
      schemaName: 'SecurityReviewPatch.v3',
      summary: 'Detected unparameterized WHERE clause in migration helper; drafted patch.',
      latencyMs: 168,
    },
    approval: {
      proposedAction: 'Post inline patch',
      targetSystem: 'GitHub Pull Request #1408',
      approverRole: 'Security Lead',
      idempotencyKey: 'idem_pr1408_patch',
      diffPreview: 'REVIEW COMMENT · db/queries.ts:84 · bind $1 parameter',
      dispatchLabel: 'Approve & Dispatch',
      completedSummary: 'Dispatched · Audit #WF-8842',
      latencyMs: 74,
    },
  },
  {
    id: 'support',
    label: 'Support Escalation',
    shortLabel: 'Support Escalation',
    traceId: 'tr_52f0b4',
    auditId: 'WF-8843',
    trigger: {
      event: 'zendesk.ticket.p1',
      source: 'Zendesk Priority Queue',
      timestamp: '09:22:11 UTC',
      payloadPreview: '{ ticket: "ZD-7712", tier: "Enterprise", region: "eu-west" }',
      latencyMs: 21,
    },
    reasoning: {
      model: 'weft-router-small',
      toolCall: 'inspect_account_health({ org: "northstar", logs: "15m" })',
      scope: 'read:telemetry',
      schemaName: 'EscalationBrief.v1',
      summary: 'Correlated 429 webhook spikes to expired OAuth token; drafted recovery reply.',
      latencyMs: 129,
    },
    approval: {
      proposedAction: 'Escalate & send recovery steps',
      targetSystem: 'Zendesk + Linear',
      approverRole: 'On-Call Support Eng',
      idempotencyKey: 'idem_zd7712_esc',
      diffPreview: 'CREATE LIN-4821 · SEND customer reply with token rotation link',
      dispatchLabel: 'Approve & Dispatch',
      completedSummary: 'Dispatched · Audit #WF-8843',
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
    elapsedMs: getPresetById(presetId).trigger.latencyMs + getPresetById(presetId).reasoning.latencyMs,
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
  // stepIndex === 3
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
    title: 'AR Follow-Up & Split-Term Collector',
    category: 'Finance',
    metric: 'Avg recovery: -11 days DSO',
    description:
      'Monitors overdue Stripe invoices, checks historical ledger reliability, and drafts tailored split-payment schedules for controller sign-off.',
    tools: ['Stripe', 'PostgreSQL', 'Slack'],
    trigger: 'stripe.invoice.overdue (days_past_due >= 7)',
    steps: [
      {
        title: 'Fetch customer payment history',
        tool: 'postgres.query_ledger',
        detail: 'Read-only lookup of 12-month payment reliability and active contracts.',
      },
      {
        title: 'Generate split-term proposal',
        tool: 'weft.structured_output',
        detail: 'Produces typed JSON schedule validated against AR policy thresholds.',
      },
      {
        title: 'Controller approval & dispatch',
        tool: 'slack.approval_gate → stripe.update',
        detail: 'Blocks external email and Stripe schedule write until signed off.',
      },
    ],
    guardrails: [
      'Max discount cap strictly enforced at 0%',
      'Idempotency key scoped per invoice ID + billing cycle',
      'Human sign-off required for invoices above $2,500',
    ],
    slaTarget: 'Median dispatch in 4.2 min',
  },
  {
    id: 'vendor-invoice-matching',
    title: 'Automated Vendor Invoice Matching',
    category: 'Finance',
    metric: '99.2% PO reconciliation',
    description:
      'Extracts line items from incoming vendor PDFs, reconciles against approved purchase orders, and flags variances over 2% before ERP sync.',
    tools: ['Webhook', 'PostgreSQL', 'Notion'],
    trigger: 'ap.invoice.received (PDF attachment parsed)',
    steps: [
      {
        title: 'Normalize line items to schema',
        tool: 'weft.parse_invoice_schema',
        detail: 'Extracts SKU, unit price, tax rate, and currency with strict decimal types.',
      },
      {
        title: 'Three-way PO & receipt match',
        tool: 'postgres.match_purchase_order',
        detail: 'Cross-checks quantities and approved vendor rate cards deterministically.',
      },
      {
        title: 'Variance gate & ERP journal write',
        tool: 'erp.stage_payment_batch',
        detail: 'Auto-stages exact matches; routes >2% variance to Finance Ops.',
      },
    ],
    guardrails: [
      'Zero silent rounding—currency precision locked to 4 decimals',
      'Duplicate invoice hash check blocks double-payment',
      'Scoped ephemeral ERP write token expires in 60s',
    ],
    slaTarget: '99.2% touchless match rate',
  },
  {
    id: 'pr-security-auditor',
    title: 'PR Security & Migration Auditor',
    category: 'Engineering',
    metric: 'Flags breaking SQL in 18s',
    description:
      'Inspects database migrations and auth middleware diffs on every pull request, posting verified remediation patches when policies are breached.',
    tools: ['GitHub', 'PostgreSQL', 'Slack'],
    trigger: 'github.pull_request.synchronize',
    steps: [
      {
        title: 'Extract AST & SQL migration diff',
        tool: 'github.fetch_pr_diff',
        detail: 'Isolates schema DDL statements and authorization route handlers.',
      },
      {
        title: 'Evaluate locking & injection rules',
        tool: 'weft.policy_eval',
        detail: 'Checks for table-locking ALTERs, missing indexes, and raw string interpolation.',
      },
      {
        title: 'Approve & post inline patch',
        tool: 'github.create_review_comment',
        detail: 'Queues suggested code diff for Security Lead approval on high-severity findings.',
      },
    ],
    guardrails: [
      'Read-only repository token; zero direct branch pushes',
      'Deterministic AST check runs before LLM reasoning',
      'Full diff snapshot archived in append-only audit log',
    ],
    slaTarget: 'p95 review latency 18s',
  },
  {
    id: 'incident-triage-rollback',
    title: 'Incident Triage & Rollback Assistant',
    category: 'Engineering',
    metric: 'Cuts MTTR by 46%',
    description:
      'Correlates error spikes with recent commits, builds a concise root-cause brief, and stages a verified rollback PR awaiting on-call confirmation.',
    tools: ['Webhook', 'GitHub', 'Linear'],
    trigger: 'monitoring.alert.sev1_fired',
    steps: [
      {
        title: 'Correlate deploys & error traces',
        tool: 'telemetry.query_recent_deploys',
        detail: 'Joins 5xx spike timestamps against the last 5 production releases.',
      },
      {
        title: 'Assemble incident brief & revert diff',
        tool: 'github.prepare_revert_branch',
        detail: 'Drafts clean revert commit and links suspect stack traces in Linear.',
      },
      {
        title: 'On-call rollback approval',
        tool: 'slack.interactive_gate',
        detail: 'Single-click approval triggers CI rollback workflow with audit signature.',
      },
    ],
    guardrails: [
      'Never auto-deploys to production without explicit on-call sign-off',
      'Hard step limit of 6 tool calls per incident run',
      'Dead-letter replay preserves full alert context on timeout',
    ],
    slaTarget: 'Brief ready in 22s',
  },
  {
    id: 'vip-ticket-escalation',
    title: 'VIP Ticket Routing & Draft Escalation',
    category: 'Operations',
    metric: 'Sub-30s first response',
    description:
      'Identifies enterprise SLA tickets, gathers account telemetry and open bugs, and drafts a contextual response ready for support engineer approval.',
    tools: ['Slack', 'Linear', 'Supabase'],
    trigger: 'support.ticket.created (tier == "Enterprise")',
    steps: [
      {
        title: 'Hydrate account & SLA context',
        tool: 'supabase.get_org_entitlements',
        detail: 'Pulls active workspace plan, region, and recent error signatures.',
      },
      {
        title: 'Link matching engineering issues',
        tool: 'linear.search_open_bugs',
        detail: 'Matches stack trace or feature area against active Linear cycles.',
      },
      {
        title: 'Engineer review & customer send',
        tool: 'slack.draft_approval',
        detail: 'Routes verified draft to dedicated account channel before dispatching.',
      },
    ],
    guardrails: [
      'PII fields automatically redacted before model context',
      'Strict tone & SLA citation schema enforced on every draft',
      'Idempotent ticket link prevents duplicate Linear issues',
    ],
    slaTarget: 'Sub-30s draft readiness',
  },
  {
    id: 'crm-enrichment',
    title: 'CRM Enrichment & Lead Qualification',
    category: 'Operations',
    metric: 'Zero duplicate records',
    description:
      'Enriches inbound signups with firmographic signals, deduplicates against existing parent accounts, and assigns territory owners deterministically.',
    tools: ['Supabase', 'Notion', 'Slack'],
    trigger: 'signup.workspace.created',
    steps: [
      {
        title: 'Canonical domain deduplication',
        tool: 'supabase.lookup_account_domain',
        detail: 'Normalizes corporate domains and matches subsidiaries before writes.',
      },
      {
        title: 'Score ICP fit & routing rules',
        tool: 'weft.classify_territory',
        detail: 'Uses small fast router model for deterministic territory assignment.',
      },
      {
        title: 'Upsert CRM & notify account owner',
        tool: 'crm.idempotent_upsert',
        detail: 'Writes validated payload using domain-scoped idempotency key.',
      },
    ],
    guardrails: [
      'Upsert-only write permission—delete operations disabled',
      'Rejects personal free-mail domains from enterprise routing',
      'Automatic retry with exponential backoff on rate limits',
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
  monthlyPrice: number | null; // null = Custom
  annualPrice: number | null; // 20% off monthly
  popular?: boolean;
  ctaLabel: string;
  features: string[];
}

export const PRICING_TIERS: PricingTier[] = [
  {
    id: 'builder',
    name: 'Builder',
    tagline: 'For solo engineers prototyping deterministic workflows.',
    monthlyPrice: 0,
    annualPrice: 0,
    ctaLabel: 'Start Building Free',
    features: [
      '2,500 workflow runs / month',
      '3 active production agents',
      'Community stack connectors',
      'Typed JSON schema validation',
      '7-day trace & replay retention',
    ],
  },
  {
    id: 'team',
    name: 'Team',
    tagline: 'For engineering & ops teams running governed production agents.',
    monthlyPrice: 149,
    annualPrice: 119,
    popular: true,
    ctaLabel: 'Start Team Workspace',
    features: [
      '50,000 workflow runs / month',
      'Unlimited active agents & branches',
      'Human-in-the-loop Slack & Email gates',
      'Dead-letter queues & time-travel replay',
      '90-day append-only audit logs',
    ],
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    tagline: 'Dedicated execution infrastructure for regulated workloads.',
    monthlyPrice: null,
    annualPrice: null,
    ctaLabel: 'Book Architecture Review',
    features: [
      'Dedicated VPC or self-hosted workers',
      'Custom RBAC, SAML SSO & SCIM',
      'Unlimited SIEM-exportable retention',
      'Scoped ephemeral vault credentials',
      'Contractual 99.95% workflow SLA',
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
      : 'Switch to annual to save 20%';
  return { display: `$${active}`, period: '/mo', savingsNote };
}

export function validateEmail(email: string): { valid: boolean; error?: string } {
  const trimmed = email.trim();
  if (!trimmed) {
    return { valid: false, error: 'Please enter your work email address.' };
  }
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  if (!emailRegex.test(trimmed)) {
    return { valid: false, error: 'Enter a valid email address (e.g. alex@company.com).' };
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
