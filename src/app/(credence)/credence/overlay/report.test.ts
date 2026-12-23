import { describe, expect, it } from "vitest";
import { REPORT_LINES, mismatchOf, mismatches, overlayPhase, sheetOffset } from "./report";

describe("mismatchOf", () => {
  it("returns null when all three bureaus agree", () => {
    expect(mismatchOf({ equifax: "$0", experian: "$0", transunion: "$0" })).toBeNull();
  });
  it("names the bureau that differs from the other two", () => {
    expect(mismatchOf({ equifax: "a", experian: "a", transunion: "b" })).toBe("transunion");
    expect(mismatchOf({ equifax: "b", experian: "a", transunion: "a" })).toBe("equifax");
    expect(mismatchOf({ equifax: "a", experian: "b", transunion: "a" })).toBe("experian");
  });
});

it("finds one mismatch for each of the six disputable categories", () => {
  const found = mismatches(REPORT_LINES);
  expect(found.map((l) => l.item).sort()).toEqual(["chargeoff", "collection", "identity", "inquiry", "late", "medical"]);
  expect(found.length).toBeLessThan(REPORT_LINES.length);
});

describe("overlay maths", () => {
  it("fans the sheets out at the start and registers them exactly at lock", () => {
    expect(sheetOffset(0, 0)).toBe(-1);
    expect(sheetOffset(1, 0)).toBe(0);
    expect(sheetOffset(2, 0)).toBe(1);
    for (const i of [0, 1, 2]) expect(Math.abs(sheetOffset(i, 0.55))).toBe(0);
    for (const i of [0, 1, 2]) expect(Math.abs(sheetOffset(i, 1))).toBe(0);
  });
  it("moves through apart, together and flagged", () => {
    expect(overlayPhase(0)).toBe(0);
    expect(overlayPhase(0.4)).toBe(1);
    expect(overlayPhase(0.8)).toBe(2);
  });
});
