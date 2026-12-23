import type { LoanType } from "../calculator/loan";

export type Goal = "home" | "refinance" | "auto" | "rebuild";
export type ScoreRange = "under-580" | "580-669" | "670-719" | "720-plus" | "unknown";
export type ItemId = "collection" | "late" | "chargeoff" | "medical" | "inquiry" | "identity";
export type ItemChoice = ItemId | "unsure";

export const GOALS: { id: Goal; label: string; loan?: LoanType }[] = [
  { id: "home", label: "Buy a home", loan: "mortgage" },
  { id: "refinance", label: "Refinance my mortgage", loan: "mortgage" },
  { id: "auto", label: "Finance a car", loan: "autoNew" },
  { id: "rebuild", label: "Fix my report, no loan yet" },
];

/** `score` seeds the calculator slider with a point inside the chosen range. */
export const RANGES: { id: ScoreRange; label: string; hint: string; score?: number }[] = [
  { id: "under-580", label: "Under 580", hint: "Poor", score: 560 },
  { id: "580-669", label: "580 to 669", hint: "Fair", score: 630 },
  { id: "670-719", label: "670 to 719", hint: "Good", score: 690 },
  { id: "720-plus", label: "720 or higher", hint: "Very good", score: 740 },
  { id: "unknown", label: "I don't know", hint: "That's fine" },
];

export const ITEMS: { id: ItemChoice; label: string }[] = [
  { id: "collection", label: "Collections" },
  { id: "late", label: "Late payments" },
  { id: "chargeoff", label: "Charge-offs" },
  { id: "medical", label: "Medical bills" },
  { id: "inquiry", label: "Inquiries I didn't make" },
  { id: "identity", label: "Wrong name or address" },
  { id: "unsure", label: "I'm not sure" },
];
