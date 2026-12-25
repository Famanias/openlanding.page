export type LoanType = "mortgage" | "autoNew" | "autoUsed";

export type Tier = { min: number; max: number; apr: number };

export type Loan = {
  label: string;
  noun: string;
  months: number;
  minAmount: number;
  maxAmount: number;
  step: number;
  defaultAmount: number;
  tiers: Tier[];
};

/** The score every comparison is made against. */
export const BASE_SCORE = 720;
export const MIN_SCORE = 500;
export const MAX_SCORE = 800;

/**
 * Sample APRs, not offers. Update these when you update the date in RATE_SOURCE.
 * Mortgage: myFICO sample 30-year fixed APRs, May 2026, as published by The Mortgage Reports.
 * Auto: Experian average APRs by VantageScore 4.0 tier, Q2 2026.
 */
export const LOANS: Record<LoanType, Loan> = {
  mortgage: {
    label: "Mortgage",
    noun: "30-year mortgage",
    months: 360,
    minAmount: 100_000,
    maxAmount: 800_000,
    step: 10_000,
    defaultAmount: 350_000,
    tiers: [
      { min: 620, max: 639, apr: 7.36 },
      { min: 640, max: 659, apr: 7.21 },
      { min: 660, max: 679, apr: 7.11 },
      { min: 680, max: 699, apr: 7.07 },
      { min: 700, max: 759, apr: 6.95 },
      { min: 760, max: 850, apr: 6.7 },
    ],
  },
  autoNew: {
    label: "New car",
    noun: "5-year new-car loan",
    months: 60,
    minAmount: 10_000,
    maxAmount: 90_000,
    step: 1_000,
    defaultAmount: 38_000,
    tiers: [
      { min: 300, max: 500, apr: 16.11 },
      { min: 501, max: 600, apr: 13.52 },
      { min: 601, max: 660, apr: 9.71 },
      { min: 661, max: 780, apr: 6.15 },
      { min: 781, max: 850, apr: 4.41 },
    ],
  },
  autoUsed: {
    label: "Used car",
    noun: "5-year used-car loan",
    months: 60,
    minAmount: 5_000,
    maxAmount: 60_000,
    step: 1_000,
    defaultAmount: 24_000,
    tiers: [
      { min: 300, max: 500, apr: 21.62 },
      { min: 501, max: 600, apr: 19.1 },
      { min: 601, max: 660, apr: 13.93 },
      { min: 661, max: 780, apr: 8.81 },
      { min: 781, max: 850, apr: 6.29 },
    ],
  },
};

export const RATE_SOURCE: Record<LoanType, string> = {
  mortgage:
    "Sample 30-year fixed APRs by FICO band from myFICO, May 2026, as published by The Mortgage Reports.",
  autoNew: "Average new-car APRs by VantageScore 4.0 tier from Experian, Q2 2026.",
  autoUsed: "Average used-car APRs by VantageScore 4.0 tier from Experian, Q2 2026.",
};

export function monthlyPayment(principal: number, apr: number, months: number): number {
  const r = apr / 100 / 12;
  if (r === 0) return principal / months;
  return (principal * r) / (1 - (1 + r) ** -months);
}

/** The band containing the score, or the lowest published band when the score sits below the table. */
export function tierFor(loan: LoanType, score: number): Tier {
  const { tiers } = LOANS[loan];
  return tiers.find((t) => score >= t.min && score <= t.max) ?? tiers[0];
}

export function compareLoan(loan: LoanType, score: number, amount: number) {
  const { months, tiers } = LOANS[loan];
  const base = tierFor(loan, BASE_SCORE);
  const yours = tierFor(loan, score);
  const yourMonthly = monthlyPayment(amount, yours.apr, months);
  const baseMonthly = monthlyPayment(amount, base.apr, months);
  const extra = Math.max(0, yourMonthly - baseMonthly);
  return {
    yourApr: yours.apr,
    baseApr: base.apr,
    yourMonthly,
    baseMonthly,
    yourInterest: Math.round(yourMonthly * months - amount),
    baseInterest: Math.round(baseMonthly * months - amount),
    extraMonthly: Math.round(extra),
    extraTotal: Math.round(extra * months),
    belowTable: score < tiers[0].min,
  };
}

export function scorePercent(score: number): number {
  const p = ((score - MIN_SCORE) / (MAX_SCORE - MIN_SCORE)) * 100;
  return Math.min(100, Math.max(0, p));
}

export function usd(value: number): string {
  return `$${Math.round(value).toLocaleString("en-US")}`;
}
