import { describe, expect, it } from "vitest";
import { activeMenuIndex, toggleAccordionIndex } from "./selection";

describe("menu selection", () => {
  it("prefers hovered row over selected row and clamps to valid bounds", () => {
    expect(activeMenuIndex(null, 0, 7)).toBe(0);
    expect(activeMenuIndex(3, 0, 7)).toBe(3);
    expect(activeMenuIndex(null, 5, 7)).toBe(5);
    expect(activeMenuIndex(99, 2, 7)).toBe(6);
    expect(activeMenuIndex(-2, 2, 7)).toBe(0);
    expect(activeMenuIndex(null, -1, 7)).toBe(0);
    expect(activeMenuIndex(null, 2, 0)).toBe(0);
  });

  it("toggles mobile accordion rows cleanly", () => {
    expect(toggleAccordionIndex(0, 2)).toBe(2);
    expect(toggleAccordionIndex(2, 2)).toBeNull();
    expect(toggleAccordionIndex(null, 4)).toBe(4);
  });
});
