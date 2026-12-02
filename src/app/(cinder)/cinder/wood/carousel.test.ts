import { describe, expect, it } from "vitest";
import { activeCardAtOffset, wrapIndex, wrapOffset } from "./carousel";

describe("wood carousel continuous loop math", () => {
  it("wraps indices circularly in both directions", () => {
    expect(wrapIndex(0, 3)).toBe(0);
    expect(wrapIndex(3, 3)).toBe(0);
    expect(wrapIndex(-1, 3)).toBe(2);
    expect(wrapIndex(-4, 3)).toBe(2);
  });

  it("wraps pixel offsets seamlessly within one loop span", () => {
    expect(wrapOffset(0, 1200)).toBe(0);
    expect(wrapOffset(450, 1200)).toBe(450);
    expect(wrapOffset(1250, 1200)).toBe(50);
    expect(wrapOffset(-50, 1200)).toBe(1150);
    expect(wrapOffset(-1250, 1200)).toBe(1150);
    expect(wrapOffset(100, 0)).toBe(0);
  });

  it("identifies which timber is centered at a given loop offset", () => {
    // 3 cards, each 400px step -> total setWidth = 1200px
    expect(activeCardAtOffset(0, 400, 3)).toBe(0);
    expect(activeCardAtOffset(390, 400, 3)).toBe(1);
    expect(activeCardAtOffset(810, 400, 3)).toBe(2);
    expect(activeCardAtOffset(1180, 400, 3)).toBe(0);
    expect(activeCardAtOffset(-20, 400, 3)).toBe(0);
  });
});
