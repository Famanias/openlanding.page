import { describe, expect, it } from "vitest";
import { LOANS, compareLoan, monthlyPayment, scorePercent, tierFor } from "./loan";

describe("monthlyPayment", () => {
  it("matches the published payment for the 620-639 mortgage band", () => {
    // Source table: $378,384 at 7.36% for 30 years is $2,610 a month.
    expect(Math.round(monthlyPayment(378_384, 7.36, 360))).toBe(2610);
  });
  it("divides evenly when the rate is zero", () => {
    expect(monthlyPayment(1200, 0, 12)).toBe(100);
  });
});

describe("tierFor", () => {
  it("picks the band containing the score", () => {
    expect(tierFor("mortgage", 639).apr).toBe(7.36);
    expect(tierFor("mortgage", 640).apr).toBe(7.21);
    expect(tierFor("autoNew", 600).apr).toBe(13.52);
    expect(tierFor("autoNew", 601).apr).toBe(9.71);
  });
  it("uses the lowest published band below the table and flags it", () => {
    expect(tierFor("mortgage", 540).apr).toBe(7.36);
    expect(compareLoan("mortgage", 540, 300_000).belowTable).toBe(true);
    expect(compareLoan("autoNew", 540, 30_000).belowTable).toBe(false);
  });
});

describe("compareLoan", () => {
  it("reports the monthly and lifetime difference against a 720 score", () => {
    const r = compareLoan("mortgage", 630, 350_000);
    expect(r.yourApr).toBe(7.36);
    expect(r.baseApr).toBe(6.95);
    expect(r.extraMonthly).toBeGreaterThan(90);
    expect(r.extraMonthly).toBeLessThan(105);
    expect(r.extraTotal).toBe(Math.round((r.yourMonthly - r.baseMonthly) * 360));
  });
  it("shows no difference inside the 720 band and never goes negative above it", () => {
    expect(compareLoan("mortgage", 720, 350_000).extraTotal).toBe(0);
    expect(compareLoan("mortgage", 800, 350_000).extraTotal).toBe(0);
  });
  it("never costs more at a higher score", () => {
    for (const loan of Object.keys(LOANS) as (keyof typeof LOANS)[]) {
      let previous = Infinity;
      for (let score = 500; score <= 800; score += 5) {
        const { extraTotal } = compareLoan(loan, score, LOANS[loan].defaultAmount);
        expect(extraTotal).toBeLessThanOrEqual(previous);
        previous = extraTotal;
      }
    }
  });
});

it("maps a score to its slider position", () => {
  expect(scorePercent(500)).toBe(0);
  expect(scorePercent(800)).toBe(100);
  expect(scorePercent(900)).toBe(100);
});
