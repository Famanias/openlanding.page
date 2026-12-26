import { describe, expect, it } from "vitest";
import {
  buildDemoMailerCode,
  buildRollItem,
  priceRoll,
  slipSummary,
  updateSlipQty,
  upsertSlipItem,
  validateMailerEmail,
} from "./state";

describe("mail-in slip state", () => {
  it("calculates roll price and turnaround across options", () => {
    const base = priceRoll({
      format: "35mm",
      stock: "c41",
      stop: 0,
      scan: "web",
      cut: "sleeved",
      prints: false,
      qty: 1,
    });
    expect(base).toEqual({ unitUsd: 14, turnaroundDays: 2 });

    const heavy = priceRoll({
      format: "120",
      stock: "ecn2",
      stop: 2,
      scan: "tiff",
      cut: "uncut",
      prints: true,
      qty: 1,
    });
    // 18 + 2 (120) + 3 (+2) + 8 (tiff) + 12 (prints) = 43, turnaround 4 + 1 = 5
    expect(heavy).toEqual({ unitUsd: 43, turnaroundDays: 5 });
  });

  it("merges duplicate line items, updates quantities, and removes zeroed items", () => {
    const roll = buildRollItem({
      format: "35mm",
      stock: "bw",
      stop: 1,
      scan: "web",
      cut: "sleeved",
      prints: false,
      qty: 1,
    });
    let items = upsertSlipItem([], roll);
    items = upsertSlipItem(items, roll);
    expect(items).toHaveLength(1);
    expect(items[0].qty).toBe(2);
    expect(slipSummary(items)).toEqual({ count: 2, subtotalUsd: 36, maxTurnaroundDays: 3 });

    items = updateSlipQty(items, roll.id, -2);
    expect(items).toEqual([]);
  });

  it("validates email and produces deterministic demo mailer codes", () => {
    expect(validateMailerEmail("").ok).toBe(false);
    expect(validateMailerEmail("bad-address").ok).toBe(false);
    expect(validateMailerEmail(" shooter@panchro.example ")).toEqual({
      ok: true,
      email: "shooter@panchro.example",
    });

    const a = buildDemoMailerCode("shooter@panchro.example", 2);
    const b = buildDemoMailerCode("shooter@panchro.example", 2);
    expect(a).toMatch(/^PN-\d{4}$/);
    expect(a).toBe(b);
  });
});
