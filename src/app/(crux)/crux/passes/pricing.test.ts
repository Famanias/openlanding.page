import { describe, expect, it } from "vitest";
import { calculatePassTotal, PASSES } from "./pricing";

describe("CRUX pass pricing", () => {
  it("computes totals accurately across all three pass tiers and rentals", () => {
    expect(PASSES).toHaveLength(3);
    expect(calculatePassTotal("day", false, false)).toBe(24);
    expect(calculatePassTotal("day", true, true)).toBe(34);
    expect(calculatePassTotal("punch", true, false)).toBe(230);
    expect(calculatePassTotal("member", true, true)).toBe(104);
  });
});
