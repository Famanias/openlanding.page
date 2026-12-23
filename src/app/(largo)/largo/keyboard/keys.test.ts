import { describe, expect, it } from "vitest";
import { KEYS, nextKey } from "./keys";

describe("keyboard", () => {
  it("is one real octave: seven white keys, five black", () => {
    expect(KEYS.map((k) => k.note).join("")).toBe("CDEFGAB");
    expect(KEYS.filter((k) => k.sharp).map((k) => k.note).join("")).toBe("CDFGA");
  });
  it("moves with the arrow keys and wraps", () => {
    expect(nextKey(6, "ArrowRight")).toBe(0);
    expect(nextKey(0, "ArrowLeft")).toBe(6);
    expect(nextKey(3, "End")).toBe(6);
    expect(nextKey(3, "x")).toBeNull();
  });
});
