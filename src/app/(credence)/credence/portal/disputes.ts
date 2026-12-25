import type { BureauId } from "../overlay/report";

export type Status = "In dispute" | "Deleted" | "Verified";

export type Dispute = {
  id: string;
  account: string;
  reason: string;
  bureau: BureauId;
  /** Day of the investigation on which the bureau replies. */
  answeredDay: number;
  outcome: Exclude<Status, "In dispute">;
  next: string;
};

/** The same mismatched lines the overlay finds, followed through one round of disputes. */
export const DISPUTES: Dispute[] = [
  { id: "inquiry", account: "Brightlane Motors", reason: "Inquiry you didn't authorize", bureau: "experian", answeredDay: 9, outcome: "Deleted", next: "Removed. Nothing left to do." },
  { id: "identity", account: "2207 Kessler Ave", reason: "Not your address", bureau: "equifax", answeredDay: 14, outcome: "Deleted", next: "Removed. Nothing left to do." },
  { id: "late", account: "Tidemark Visa", reason: "Payment was on time", bureau: "equifax", answeredDay: 21, outcome: "Verified", next: "The bank stands by it. We ask how it was checked." },
  { id: "collection", account: "Harbor Pt Recovery", reason: "Balance counted twice", bureau: "transunion", answeredDay: 24, outcome: "Deleted", next: "Removed. Nothing left to do." },
  { id: "medical", account: "Eastgate Imaging", reason: "Under $500", bureau: "experian", answeredDay: 27, outcome: "Deleted", next: "Removed. Nothing left to do." },
  { id: "chargeoff", account: "Ninefold Auto", reason: "Date moved four years later", bureau: "transunion", answeredDay: 30, outcome: "Deleted", next: "Removed. Nothing left to do." },
];

export const LAST_DAY = 30;

export function statusAt(dispute: Dispute, day: number): Status {
  return day >= dispute.answeredDay ? dispute.outcome : "In dispute";
}

export function countStatuses(disputes: Dispute[], day: number): Record<Status, number> {
  const counts: Record<Status, number> = { "In dispute": 0, Deleted: 0, Verified: 0 };
  for (const d of disputes) counts[statusAt(d, day)] += 1;
  return counts;
}

export type BureauFilter = BureauId | "all";

export function filterDisputes(disputes: Dispute[], bureau: BureauFilter): Dispute[] {
  return bureau === "all" ? disputes : disputes.filter((d) => d.bureau === bureau);
}
