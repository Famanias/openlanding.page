import { describe, expect, it } from "vitest";
import { DEFAULT_POLICY, evaluatePolicy } from "./policy";

describe("Breaker hardware DIP-switch guardrails", () => {
  it("computes autonomous default metrics cleanly", () => {
    const res = evaluatePolicy(DEFAULT_POLICY);
    expect(res.modeLabel).toBe("AUTONOMOUS");
    expect(res.meanTimeToGreen).toBe("68 sec");
    expect(res.blastRadius).toBe("5% · <15s revert");
    expect(res.pagerRequired).toBe("Zero pages");
    expect(res.postureCode).toBe("DIP-0111");
  });

  it("reflects draft-PR-only and direct rollout changes deterministically", () => {
    const draft = evaluatePolicy({ ...DEFAULT_POLICY, draftPrOnly: true });
    expect(draft.modeLabel).toBe("ASSISTED PR");
    expect(draft.meanTimeToGreen).toBe("Await sign-off");
    expect(draft.postureCode).toBe("DIP-1111");

    const fast = evaluatePolicy({ ...DEFAULT_POLICY, canaryGate: false, autoRollback: false });
    expect(fast.meanTimeToGreen).toBe("24 sec");
    expect(fast.blastRadius).toBe("100% direct");
    expect(fast.postureCode).toBe("DIP-0001");
  });
});
