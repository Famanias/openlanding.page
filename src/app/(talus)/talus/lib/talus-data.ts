export type BillingMode = 'lease' | 'buy';

export type TierId = 's1-desk' | 'r2-rack' | 'foundry-cluster';

export type DeploymentMode = 'Air-Gapped On-Prem' | 'Private VPC';

export type WorkloadBenchmarkId = 'clinical-rag' | 'codebase-index' | 'legal-discovery';

export interface LocalModelOption {
  id: string;
  label: string;
  quantization: string;
  vectorEngine: string;
  baseTtftMs: number;
  baseTokPerSec: number;
}

export interface PresetQuery {
  id: string;
  label: string;
  domain: string;
  prompt: string;
}

export interface LocalInferenceResult {
  query: string;
  modelId: string;
  answer: string;
  citations: string[];
  ttftMs: number;
  tokPerSec: number;
  egressBytes: number;
  indexedChunks: number;
}

export interface WorkloadBenchmark {
  id: WorkloadBenchmarkId;
  label: string;
  corpusSummary: string;
  talusLatencyMs: number;
  talusCostPerMillion: number;
  cloudLatencyMs: number;
  cloudCostPerMillion: number;
  talusBarPercent: number;
  cloudBarPercent: number;
  speedupLabel: string;
  annualSavingsLabel: string;
  samplePrompt: string;
}

export interface PricingTier {
  id: TierId;
  name: string;
  tagline: string;
  leaseMonthlyPrice: number | null;
  outrightPrice: number | null;
  featured?: boolean;
  badge?: string;
  ctaLabel: string;
  specs: string[];
}

export interface NodeRequestInput {
  tier: TierId;
  deploymentMode: DeploymentMode;
  email: string;
  workloadNote: string;
}

export interface ValidationResult {
  valid: boolean;
  errors: {
    email?: string;
  };
}

export const LOCAL_MODELS: LocalModelOption[] = [
  {
    id: 'talus-14b-q4',
    label: 'talus-14b-q4 · Local Qdrant',
    quantization: '4-bit AWQ',
    vectorEngine: 'Local Qdrant',
    baseTtftMs: 34,
    baseTokPerSec: 118,
  },
  {
    id: 'talus-8b-fp8',
    label: 'talus-8b-fp8 · Local Qdrant',
    quantization: 'FP8 Native',
    vectorEngine: 'Local Qdrant',
    baseTtftMs: 24,
    baseTokPerSec: 164,
  },
  {
    id: 'talus-32b-q4',
    label: 'talus-32b-q4 · Local Qdrant',
    quantization: '4-bit K-Quant',
    vectorEngine: 'Local Qdrant',
    baseTtftMs: 39,
    baseTokPerSec: 86,
  },
];

export const HERO_PRESETS: PresetQuery[] = [
  {
    id: 'clinical-rag',
    label: 'Clinical RAG',
    domain: 'Clinical',
    prompt:
      'Cross-check oncology protocol v4.2 against prior adverse renal events in Ward 7 cohorts',
  },
  {
    id: 'legal-discovery',
    label: 'Legal Discovery',
    domain: 'Legal',
    prompt:
      'Audit Q4 vendor contracts for uncapped indemnity and silent auto-renewal clauses',
  },
  {
    id: 'finops-audit',
    label: 'FinOps Audit',
    domain: 'FinOps',
    prompt:
      'Reconcile Q3 ledger anomalies across EMEA subsidiaries exceeding $45k variance',
  },
];

export const WORKLOAD_BENCHMARKS: WorkloadBenchmark[] = [
  {
    id: 'clinical-rag',
    label: 'Clinical RAG',
    corpusSummary: '400k de-identified EHR notes + oncology protocols · Qdrant HNSW',
    talusLatencyMs: 38,
    talusCostPerMillion: 0,
    cloudLatencyMs: 620,
    cloudCostPerMillion: 15,
    talusBarPercent: 8,
    cloudBarPercent: 100,
    speedupLabel: '16.3x faster',
    annualSavingsLabel: '$142k / yr saved',
    samplePrompt:
      'Cross-check oncology protocol v4.2 against prior adverse renal events in Ward 7 cohorts',
  },
  {
    id: 'codebase-index',
    label: 'Codebase Index',
    corpusSummary: '2.8M LOC internal Rust/Go monorepo · AST chunking + BM25',
    talusLatencyMs: 29,
    talusCostPerMillion: 0,
    cloudLatencyMs: 540,
    cloudCostPerMillion: 15,
    talusBarPercent: 6,
    cloudBarPercent: 92,
    speedupLabel: '18.6x faster',
    annualSavingsLabel: '$188k / yr saved',
    samplePrompt:
      'Trace authentication token validation across internal Rust gateway crates and flag bypass paths',
  },
  {
    id: 'legal-discovery',
    label: 'Legal Discovery',
    corpusSummary: '1,248 executed vendor MSAs & M&A disclosures · Strict citation lock',
    talusLatencyMs: 34,
    talusCostPerMillion: 0,
    cloudLatencyMs: 690,
    cloudCostPerMillion: 15,
    talusBarPercent: 7,
    cloudBarPercent: 100,
    speedupLabel: '20.3x faster',
    annualSavingsLabel: '$116k / yr saved',
    samplePrompt:
      'Audit Q4 vendor contracts for uncapped indemnity and silent auto-renewal clauses',
  },
];

export function getWorkloadBenchmark(id: WorkloadBenchmarkId): WorkloadBenchmark {
  return (
    WORKLOAD_BENCHMARKS.find((item) => item.id === id) ?? WORKLOAD_BENCHMARKS[0]
  );
}

export const PRICING_TIERS: PricingTier[] = [
  {
    id: 's1-desk',
    name: 'Talus S1 Desk Node',
    tagline: 'Silent desktop inference node for security-critical teams.',
    leaseMonthlyPrice: 1450,
    outrightPrice: 24000,
    ctaLabel: 'Configure S1 Node',
    specs: [
      '128GB unified high-bandwidth memory',
      'Up to 25 concurrent local seats',
      'Native embedded Qdrant vector RAG',
      'Whisper-quiet anodized studio chassis',
      'Physical egress kill-switch & WireGuard VPN',
    ],
  },
  {
    id: 'r2-rack',
    name: 'Talus R2 Rack Appliance',
    tagline: 'Production 2U rack node for department-wide RAG and LoRA tuning.',
    leaseMonthlyPrice: 3800,
    outrightPrice: 62000,
    featured: true,
    badge: 'Most Deployed',
    ctaLabel: 'Reserve R2 Appliance',
    specs: [
      '512GB unified memory, 2U rackmount chassis',
      'Up to 200 concurrent seats at sub-40ms TTFT',
      'Automated LoRA distillation & weight registry',
      'Hardware attestation & append-only audit trail',
      'Dual redundant PSU + 25GbE private fabric',
    ],
  },
  {
    id: 'foundry-cluster',
    name: 'Talus Foundry Cluster',
    tagline: 'Multi-node sovereign optical fabric for enterprise networks.',
    leaseMonthlyPrice: null,
    outrightPrice: null,
    ctaLabel: 'Scope Foundry Cluster',
    specs: [
      'Multi-node NVLink & optical fabric interconnect',
      '1,000+ seats with active-active failover',
      'Air-gapped on-site commissioning included',
      'Custom domain weight training & eval harness',
      'Dedicated hardware engineering SLA (4-hr)',
    ],
  },
];

function stableHash(input: string): number {
  let hash = 2166136261;
  for (let i = 0; i < input.length; i += 1) {
    hash ^= input.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return Math.abs(hash);
}

export function resolveLocalInferenceResponse(
  rawQuery: string,
  modelId: string = 'talus-14b-q4'
): LocalInferenceResult {
  const query = rawQuery.trim();
  const model = LOCAL_MODELS.find((m) => m.id === modelId) ?? LOCAL_MODELS[0];
  const lower = query.toLowerCase();

  if (
    lower.includes('clinical') ||
    lower.includes('oncology') ||
    lower.includes('renal') ||
    lower.includes('hipaa') ||
    lower.includes('ward')
  ) {
    return {
      query,
      modelId: model.id,
      answer:
        'Cross-referencing 14,820 local records flagged 3 dosage variance cohorts in Protocol v4.2 where eGFR dropped below 45 mL/min within 72 hours [onc_protocol_v42.pdf §6.1]. Recommended step-down threshold is already codified in the Ward 7 nephrology addendum [ward7_cohort_2025.parquet #1184]; zero patient identifiers left the subnet.',
      citations: ['onc_protocol_v42.pdf §6.1', 'ward7_cohort_2025.parquet #1184'],
      ttftMs: model.baseTtftMs,
      tokPerSec: model.baseTokPerSec,
      egressBytes: 0,
      indexedChunks: 14820,
    };
  }

  if (
    lower.includes('vendor') ||
    lower.includes('contract') ||
    lower.includes('renewal') ||
    lower.includes('indemnity') ||
    lower.includes('msa') ||
    lower.includes('legal')
  ) {
    return {
      query,
      modelId: model.id,
      answer:
        'Scanned 1,248 executed agreements in local Qdrant vault. Identified 4 Q4 vendor MSAs containing silent 12-month auto-renewal clauses requiring 90-day written opt-out [doc_412.pdf §4.2] and 2 agreements carrying uncapped third-party IP indemnity exposure [msa_northstar_2025.pdf §11.4]. Draft redline summary staged locally.',
      citations: ['doc_412.pdf §4.2', 'msa_northstar_2025.pdf §11.4'],
      ttftMs: model.baseTtftMs,
      tokPerSec: model.baseTokPerSec,
      egressBytes: 0,
      indexedChunks: 9410,
    };
  }

  if (
    lower.includes('rust') ||
    lower.includes('codebase') ||
    lower.includes('gateway') ||
    lower.includes('monorepo') ||
    lower.includes('token')
  ) {
    return {
      query,
      modelId: model.id,
      answer:
        'Traversed 18,440 AST spans across internal gateway crates. Found 1 unguarded fallback branch in mTLS session renewal where expired service tokens skip audience verification [crates/edge-auth/src/verify.rs §142] and verified strict enforcement in primary middleware [crates/edge-auth/src/guard.rs §88].',
      citations: [
        'crates/edge-auth/src/verify.rs §142',
        'crates/edge-auth/src/guard.rs §88',
      ],
      ttftMs: Math.max(22, model.baseTtftMs - 5),
      tokPerSec: model.baseTokPerSec + 12,
      egressBytes: 0,
      indexedChunks: 18440,
    };
  }

  if (
    lower.includes('ledger') ||
    lower.includes('finops') ||
    lower.includes('variance') ||
    lower.includes('emea') ||
    lower.includes('audit')
  ) {
    return {
      query,
      modelId: model.id,
      answer:
        'Reconciled 88,412 Q3 journal entries across 6 EMEA entities inside air-gapped Postgres. Flagged 3 unapproved intercompany reclassifications totaling $194,200 above the $45k policy ceiling [emea_gl_q3.csv §row-4419], primarily traced to duplicate cloud-egress accruals [finops_policy_2026.pdf §2.3].',
      citations: ['emea_gl_q3.csv §row-4419', 'finops_policy_2026.pdf §2.3'],
      ttftMs: Math.min(39, model.baseTtftMs + 2),
      tokPerSec: model.baseTokPerSec - 4,
      egressBytes: 0,
      indexedChunks: 22190,
    };
  }

  const hash = stableHash(query || 'default');
  const docNum = 104 + (hash % 780);
  const section = `${1 + (hash % 8)}.${1 + (hash % 5)}`;
  const ttftMs = Math.max(22, Math.min(39, model.baseTtftMs + ((hash % 5) - 2)));
  const tokPerSec = model.baseTokPerSec + ((hash % 9) - 4);

  return {
    query,
    modelId: model.id,
    answer: `Executed deterministic hybrid dense+BM25 retrieval over local corpus for "${query}". Synthesized 6 high-confidence passages locked to internal revision control [doc_${docNum}.pdf §${section}] with cryptographic citation hashes verified against read-only storage [audit_manifest.json §${section}].`,
    citations: [`doc_${docNum}.pdf §${section}`, `audit_manifest.json §${section}`],
    ttftMs,
    tokPerSec,
    egressBytes: 0,
    indexedChunks: 12400 + (hash % 4000),
  };
}

export function getTierPriceDisplay(
  tier: PricingTier,
  billingMode: BillingMode
): { primary: string; cadence: string; subnote: string } {
  if (tier.leaseMonthlyPrice === null || tier.outrightPrice === null) {
    return {
      primary: 'Custom',
      cadence: '',
      subnote: 'Scoped per rack footprint & seat volume',
    };
  }

  if (billingMode === 'lease') {
    return {
      primary: `$${tier.leaseMonthlyPrice.toLocaleString('en-US')}`,
      cadence: '/mo',
      subnote: '24-month hardware lease · zero per-token fees',
    };
  }

  return {
    primary: `$${tier.outrightPrice.toLocaleString('en-US')}`,
    cadence: ' outright',
    subnote: 'Save 20% vs 24-month lease · perpetual ownership',
  };
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateEmail(email: string): boolean {
  return EMAIL_PATTERN.test(email.trim());
}

export function validateNodeRequest(input: NodeRequestInput): ValidationResult {
  const errors: ValidationResult['errors'] = {};
  if (!input.email.trim()) {
    errors.email = 'Work email is required to reserve a hardware evaluation slot.';
  } else if (!validateEmail(input.email)) {
    errors.email = 'Enter a valid work email address (e.g., name@company.com).';
  }
  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function generateAllocationId(tier: TierId, email: string): string {
  const prefixMap: Record<TierId, string> = {
    's1-desk': 'S1',
    'r2-rack': 'R2',
    'foundry-cluster': 'FC',
  };
  const suffix = String(1000 + (stableHash(`${tier}:${email.trim().toLowerCase()}`) % 9000));
  return `TLS-2026-${prefixMap[tier]}-${suffix}`;
}

export function formatKpiMetric(
  current: number,
  decimals: number,
  suffix: string
): string {
  const clamped = Math.max(0, current);
  const formatted =
    decimals > 0 ? clamped.toFixed(decimals) : Math.round(clamped).toString();
  return `${formatted}${suffix}`;
}
