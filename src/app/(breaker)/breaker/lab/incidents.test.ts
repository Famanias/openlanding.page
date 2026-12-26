import { describe, expect, it } from "vitest";
import { completedStepCount, getIncident, INCIDENTS, nextStepState } from "./incidents";

describe("Breaker interactive incident lab", () => {
  it("defines four distinct production circuits with single-line surgical diffs", () => {
    expect(INCIDENTS).toHaveLength(4);
    for (const item of INCIDENTS) {
      expect(item.removedLine.startsWith("- ")).toBe(true);
      expect(item.addedLine.startsWith("+ ")).toBe(true);
      expect(item.traceSteps).toHaveLength(3);
    }
    expect(getIncident("conn-pool").bay).toBe("CKT-B");
  });

  it("advances cleanly through reproduce, patch, verify, ready", () => {
    expect(nextStepState("tripped")).toBe("reproducing");
    expect(nextStepState("reproducing")).toBe("patching");
    expect(nextStepState("patching")).toBe("verifying");
    expect(nextStepState("verifying")).toBe("ready");
    expect(nextStepState("ready")).toBe("ready");
    expect(completedStepCount("healthy")).toBe(0);
    expect(completedStepCount("reproducing")).toBe(1);
    expect(completedStepCount("patching")).toBe(2);
    expect(completedStepCount("ready")).toBe(3);
  });
});
