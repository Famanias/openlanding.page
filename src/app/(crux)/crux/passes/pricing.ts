export type PassTier = "day" | "punch" | "member";

export interface PassSpec {
  id: PassTier;
  label: string;
  basePrice: number;
  unit: string;
  summary: string;
  shoeAddon: number;
  chalkAddon: number;
  perks: readonly string[];
}

export const PASSES: readonly PassSpec[] = [
  {
    id: "day",
    label: "Day Pass",
    basePrice: 24,
    unit: "single visit",
    summary: "All-day wall access. Re-enter freely until 22:00.",
    shoeAddon: 6,
    chalkAddon: 4,
    perks: ["52 boulder problems", "Warm-up campus board", "Locker & shower"],
  },
  {
    id: "punch",
    label: "10-Climb Card",
    basePrice: 190,
    unit: "10 visits · never expires",
    summary: "$19 per session. Shareable with one guest.",
    shoeAddon: 40,
    chalkAddon: 0,
    perks: ["No expiry date", "1 free guest pass", "Refillable chalk pouch"],
  },
  {
    id: "member",
    label: "Monthly",
    basePrice: 92,
    unit: "per month",
    summary: "Unlimited climbs, early 06:30 entry, pause any month.",
    shoeAddon: 12,
    chalkAddon: 0,
    perks: ["24/7 key-fob hours", "2 guest passes / mo", "Weekly setter clinics"],
  },
] as const;

export function calculatePassTotal(tier: PassTier, includeShoes: boolean, includeChalk: boolean): number {
  const spec = PASSES.find((p) => p.id === tier);
  if (!spec) throw new Error(`Unknown pass tier: ${tier}`);
  return spec.basePrice + (includeShoes ? spec.shoeAddon : 0) + (includeChalk ? spec.chalkAddon : 0);
}
