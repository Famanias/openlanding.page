import { getFilmStock, type FilmStockId, type StopShift } from "../lab/exposures";

export type RollFormat = "35mm" | "120";
export type ScanTier = "web" | "tiff";
export type CutOption = "sleeved" | "uncut";

export type RollOrderInput = {
  format: RollFormat;
  stock: FilmStockId;
  stop: StopShift;
  scan: ScanTier;
  cut: CutOption;
  prints: boolean;
  qty: number;
};

export type SlipItem = {
  id: string;
  kind: "roll" | "print";
  label: string;
  detail: string;
  unitUsd: number;
  qty: number;
  turnaroundDays: number;
};

export const SCAN_FEES: Record<ScanTier, { label: string; addUsd: number }> = {
  web: { label: "Web JPEG (3000px)", addUsd: 0 },
  tiff: { label: "16-Bit TIFF (6000px)", addUsd: 8 },
};

export const FORMAT_FEES: Record<RollFormat, number> = {
  "35mm": 0,
  "120": 2,
};

export const PRINT_PACK_USD = 12;

export function priceRoll(input: RollOrderInput): { unitUsd: number; turnaroundDays: number } {
  const stock = getFilmStock(input.stock);
  const stopSpec = stock.stops[input.stop];
  const unitUsd =
    stock.devFeeUsd +
    FORMAT_FEES[input.format] +
    stopSpec.surchargeUsd +
    SCAN_FEES[input.scan].addUsd +
    (input.prints ? PRINT_PACK_USD : 0);

  const turnaroundDays = stock.turnaroundDays + (input.prints ? 1 : 0);
  return { unitUsd, turnaroundDays };
}

export function buildRollItem(input: RollOrderInput): SlipItem {
  const stock = getFilmStock(input.stock);
  const stopSpec = stock.stops[input.stop];
  const { unitUsd, turnaroundDays } = priceRoll(input);
  const id = `roll:${input.format}:${input.stock}:${input.stop}:${input.scan}:${input.cut}:${input.prints ? "p" : "n"}`;
  const parts = [
    stopSpec.label,
    input.scan === "tiff" ? "16-Bit TIFF" : "Web JPEG",
    input.cut === "sleeved" ? "Sleeved" : "Uncut",
    ...(input.prints ? ["4×6 Prints"] : []),
  ];
  return {
    id,
    kind: "roll",
    label: `${input.format} · ${stock.name}`,
    detail: parts.join(" · "),
    unitUsd,
    qty: Math.max(1, Math.min(20, Math.round(input.qty))),
    turnaroundDays,
  };
}

export function upsertSlipItem(items: readonly SlipItem[], incoming: SlipItem): SlipItem[] {
  const idx = items.findIndex((i) => i.id === incoming.id);
  if (idx === -1) return [...items, incoming];
  return items.map((item, i) =>
    i === idx ? { ...item, qty: Math.min(20, item.qty + incoming.qty) } : item,
  );
}

export function updateSlipQty(items: readonly SlipItem[], id: string, delta: number): SlipItem[] {
  return items
    .map((item) => (item.id === id ? { ...item, qty: Math.min(20, item.qty + delta) } : item))
    .filter((item) => item.qty > 0);
}

export function slipSummary(items: readonly SlipItem[]): {
  count: number;
  subtotalUsd: number;
  maxTurnaroundDays: number;
} {
  let count = 0;
  let subtotalUsd = 0;
  let maxTurnaroundDays = 0;
  for (const item of items) {
    count += item.qty;
    subtotalUsd += item.unitUsd * item.qty;
    if (item.turnaroundDays > maxTurnaroundDays) maxTurnaroundDays = item.turnaroundDays;
  }
  return { count, subtotalUsd, maxTurnaroundDays };
}

export function validateMailerEmail(raw: string): { ok: true; email: string } | { ok: false; error: string } {
  const email = raw.trim().toLowerCase();
  if (!email) return { ok: false, error: "Enter an email for your demo mailer slip." };
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
    return { ok: false, error: "Enter a valid email address." };
  }
  return { ok: true, email };
}

/** Deterministic local demo mailer code (no network requests). */
export function buildDemoMailerCode(email: string, rollCount: number): string {
  let hash = 2166136261;
  const seed = `${email.trim().toLowerCase()}|${rollCount}|panchro`;
  for (let i = 0; i < seed.length; i++) {
    hash ^= seed.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  const num = 1000 + (Math.abs(hash) % 9000);
  return `PN-${num}`;
}
