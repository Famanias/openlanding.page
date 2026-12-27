import { describe, expect, it } from "vitest";
import { brushAt, dirtyWidth, isClean, keypadCode, LEVELS } from "./menu";

describe("the wash bay", () => {
  it("costs more the worse it gets", () => {
    const prices = LEVELS.map((l) => l.price);
    expect(prices).toEqual([...prices].sort((a, b) => a - b));
  });

  it("starts fully dirty with the brush off to the right, and ends fully clean with it off to the left", () => {
    expect(dirtyWidth(0)).toBe(100);
    expect(brushAt(0)).toBeGreaterThan(100);
    expect(isClean(0)).toBe(false);
    expect(isClean(100)).toBe(true);
    expect(brushAt(100)).toBeLessThan(0);
  });

  it("always cleans up to the middle of the brush", () => {
    expect(dirtyWidth(50)).toBeCloseTo(brushAt(50));
  });

  it("makes a four digit code", () => {
    for (const random of [0, 0.5, 0.99999, 1, -1]) expect(keypadCode(random)).toMatch(/^[1-9]\d{3}$/);
  });
});
