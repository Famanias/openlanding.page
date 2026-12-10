export type BillingCycle = 'monthly' | 'annual';
export type PricingTierId = 'studio' | 'growth' | 'scale';

export interface PricingCalculation {
  tierId: PricingTierId;
  monthlyPrice: number;
  billedAmount: number;
  annualSavings: number;
}

const BASE_MONTHLY_PRICES: Record<PricingTierId, number> = {
  studio: 49,
  growth: 149,
  scale: 390,
};

const ANNUAL_MONTHLY_PRICES: Record<PricingTierId, number> = {
  studio: 39,
  growth: 119,
  scale: 312,
};

export function calculatePricing(
  tierId: PricingTierId,
  cycle: BillingCycle,
): PricingCalculation {
  const base = BASE_MONTHLY_PRICES[tierId];
  const annualRate = ANNUAL_MONTHLY_PRICES[tierId];
  const monthlyPrice = cycle === 'annual' ? annualRate : base;
  const billedAmount = cycle === 'annual' ? annualRate * 12 : base;
  const annualSavings = (base - annualRate) * 12;

  return {
    tierId,
    monthlyPrice,
    billedAmount,
    annualSavings,
  };
}

export function validateWorkEmail(email: string): { valid: boolean; error?: string } {
  const trimmed = email.trim();
  if (!trimmed) {
    return { valid: false, error: 'Please enter your work email address.' };
  }
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  if (!emailRegex.test(trimmed)) {
    return { valid: false, error: 'Enter a valid email address (e.g. claire@northwood.io).' };
  }
  return { valid: true };
}

export function validateSendingDomain(domain: string): { valid: boolean; error?: string } {
  const trimmed = domain
    .trim()
    .toLowerCase()
    .replace(/^https?:\/\//, '')
    .replace(/\/.*$/, '');

  if (!trimmed) {
    return { valid: false, error: 'Please enter your sending domain.' };
  }
  const domainRegex = /^(?!-)[a-z0-9-]+(\.[a-z0-9-]+)+$/;
  if (!domainRegex.test(trimmed)) {
    return { valid: false, error: 'Enter a valid domain (e.g. mail.northwood.io).' };
  }
  return { valid: true };
}

export interface BranchSignals {
  workspaceCreated: boolean;
  invitedTeam: boolean;
  connectedData: boolean;
}

export interface BranchEvaluation {
  outcome: 'send_invite_nudge' | 'send_activation_guide' | 'suppress_upgraded_ready';
  label: string;
  action: string;
  expression: string;
}

export function evaluateBranchRule(signals: BranchSignals): BranchEvaluation {
  if (signals.workspaceCreated && !signals.invitedTeam) {
    return {
      outcome: 'send_invite_nudge',
      label: 'Send quiet teammate nudge',
      action: 'Queue "Invite your first collaborator" at 09:15 local',
      expression: 'workspace_created && !invited_team',
    };
  }
  if (signals.workspaceCreated && signals.invitedTeam && !signals.connectedData) {
    return {
      outcome: 'send_activation_guide',
      label: 'Send 2-minute sync walkthrough',
      action: 'Queue "Connect Postgres or Segment" plain-text note',
      expression: 'workspace_created && invited_team && !connected_data',
    };
  }
  return {
    outcome: 'suppress_upgraded_ready',
    label: 'Suppress onboarding follow-up',
    action: 'Route to Expansion Digest · 0 unnecessary nudges sent',
    expression: 'workspace_created && invited_team && connected_data',
  };
}

export interface WarmupEstimate {
  initialDailyCap: string;
  rampDays: number;
  projectedInboxRate: string;
}

export function estimateWarmupPlan(volumeBucket: string): WarmupEstimate {
  switch (volumeBucket) {
    case 'under-25k':
      return {
        initialDailyCap: '1,200 / day',
        rampDays: 10,
        projectedInboxRate: '99.4%',
      };
    case '25k-150k':
      return {
        initialDailyCap: '4,500 / day',
        rampDays: 14,
        projectedInboxRate: '99.5%',
      };
    case '150k-500k':
      return {
        initialDailyCap: '12,000 / day',
        rampDays: 21,
        projectedInboxRate: '99.6%',
      };
    case 'over-500k':
      return {
        initialDailyCap: '28,000 / day (Dedicated IP)',
        rampDays: 28,
        projectedInboxRate: '99.7%',
      };
    default:
      return {
        initialDailyCap: '4,500 / day',
        rampDays: 14,
        projectedInboxRate: '99.5%',
      };
  }
}

export function calculateSuppressedContacts(
  gates: Array<{ enabled: boolean; protectedContacts: number }>,
): number {
  return gates.reduce((sum, gate) => (gate.enabled ? sum + gate.protectedContacts : sum), 0);
}

export interface ParsedMetric {
  prefix: string;
  value: number;
  decimals: number;
  useCommas: boolean;
  suffix: string;
}

export function parseMetricDisplay(raw: string): ParsedMetric | null {
  const match = raw.match(/^([^0-9-]*)(-?\d[\d,]*(?:\.\d+)?)(.*)$/);
  if (!match) return null;

  const [, prefix, numPart, suffix] = match;
  const useCommas = numPart.includes(',');
  const cleaned = numPart.replace(/,/g, '');
  const dotIndex = cleaned.indexOf('.');
  const decimals = dotIndex >= 0 ? cleaned.length - dotIndex - 1 : 0;
  const value = Number.parseFloat(cleaned);

  if (Number.isNaN(value)) return null;

  return {
    prefix,
    value,
    decimals,
    useCommas,
    suffix,
  };
}

export function formatMetricValue(parsed: ParsedMetric, current: number): string {
  const safeVal = parsed.decimals === 0 ? Math.round(current) : current;
  const fixed = safeVal.toFixed(parsed.decimals);
  const [intPart, decPart] = fixed.split('.');
  const formattedInt = parsed.useCommas
    ? intPart.replace(/\B(?=(\d{3})+(?!\d))/g, ',')
    : intPart;

  return `${parsed.prefix}${formattedInt}${decPart !== undefined ? `.${decPart}` : ''}${parsed.suffix}`;
}

export function clampPointerMotion(normalized: number, maxRange: number): number {
  const clampedNorm = Math.max(-1, Math.min(1, normalized));
  return Number((clampedNorm * maxRange).toFixed(3));
}

