import type { ItemId } from "../audit/options";
import { clamp, easeInOutCubic } from "../motion/math";

export const BUREAUS = [
  { id: "equifax", name: "Equifax" },
  { id: "experian", name: "Experian" },
  { id: "transunion", name: "TransUnion" },
] as const;

export type BureauId = (typeof BUREAUS)[number]["id"];
export type BureauValues = Record<BureauId, string>;

export type ReportLine = {
  account: string;
  field: string;
  values: BureauValues;
  /** Which disputable category this line belongs to, when it doesn't match. */
  item?: ItemId;
};

/** One invented consumer file, as three bureaus might hold it. Every name here is fictional. */
export const REPORT_LINES: ReportLine[] = [
  { account: "Oakline Card", field: "Status", values: { equifax: "On time", experian: "On time", transunion: "On time" } },
  { account: "Harbor Pt Recovery", field: "Collection", item: "collection", values: { equifax: "$1,284", experian: "$1,284", transunion: "$2,568" } },
  { account: "Tidemark Visa", field: "March 2025", item: "late", values: { equifax: "30 days late", experian: "On time", transunion: "On time" } },
  { account: "Ninefold Auto", field: "Charged off", item: "chargeoff", values: { equifax: "June 2018", experian: "June 2018", transunion: "June 2022" } },
  { account: "Civic Mortgage", field: "Status", values: { equifax: "On time", experian: "On time", transunion: "On time" } },
  { account: "Eastgate Imaging", field: "Medical", item: "medical", values: { equifax: "Not listed", experian: "$312 owed", transunion: "Not listed" } },
  { account: "Brightlane Motors", field: "Inquiry", item: "inquiry", values: { equifax: "None", experian: "Aug 2026", transunion: "None" } },
  { account: "Home address", field: "Identity", item: "identity", values: { equifax: "2207 Kessler", experian: "418 Alder St", transunion: "418 Alder St" } },
];

/** The bureau that disagrees with the other two, or null when all three match. */
export function mismatchOf(v: BureauValues): BureauId | null {
  if (v.equifax === v.experian) return v.experian === v.transunion ? null : "transunion";
  return v.equifax === v.transunion ? "experian" : "equifax";
}

export type MismatchLine = ReportLine & { item: ItemId; odd: BureauId };

export function mismatches(lines: ReportLine[]): MismatchLine[] {
  return lines.flatMap((line) => {
    const odd = mismatchOf(line.values);
    return odd && line.item ? [{ ...line, item: line.item, odd }] : [];
  });
}

/** Scroll progress at which the three sheets are exactly in register. */
export const LOCK_AT = 0.55;

/** Where sheet `index` sits: -1 (left), 0 (in register) or 1 (right), scaled by the CSS fan distance. */
export function sheetOffset(index: number, progress: number): number {
  const apart = 1 - easeInOutCubic(clamp(progress / LOCK_AT, 0, 1));
  return (index - 1) * apart;
}

/** 0: apart, 1: sliding together, 2: in register with mismatches flagged. */
export function overlayPhase(progress: number): 0 | 1 | 2 {
  if (progress < 0.14) return 0;
  return progress < LOCK_AT + 0.02 ? 1 : 2;
}
