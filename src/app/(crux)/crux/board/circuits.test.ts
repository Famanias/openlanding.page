import { describe, expect, it } from "vitest";
import { CIRCUITS, getCircuit } from "./circuits";

describe("CRUX problem board circuits", () => {
  it("defines four distinct color-coded circuits with START and TOP tags", () => {
    expect(CIRCUITS).toHaveLength(4);
    const colors = new Set(CIRCUITS.map((c) => c.color));
    expect(colors.size).toBe(4);
    for (const c of CIRCUITS) {
      expect(c.holds[0].label).toBe("START");
      expect(c.holds[c.holds.length - 1].label).toBe("TOP");
    }
    expect(getCircuit("roof").grade).toBe("V6–V7");
  });
});
