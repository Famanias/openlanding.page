import { describe, expect, it } from "vitest";
import { CIRCUIT_LABELS, clamp01, frameAt, trackProgress } from "./stage";

describe("Breaker panel scroll stage", () => {
  it("clamps invalid and out-of-range progress cleanly", () => {
    expect(clamp01(-0.5)).toBe(0);
    expect(clamp01(1.8)).toBe(1);
    expect(clamp01(Number.NaN)).toBe(0);
  });

  it("starts closed at 03:14:08 UTC with BILLING tripped", () => {
    const start = frameAt(0);
    expect(start.phase).toBe("closed");
    expect(start.doorAngle).toBe(0);
    expect(start.billingTripped).toBe(true);
    expect(start.testsPassed).toBe(0);
    expect(start.clock).toBe("03:14:08 UTC");
  });

  it("opens the steel door, traces the fault, seats the patch, and snaps BILLING back live", () => {
    const opening = frameAt(0.16);
    expect(opening.phase).toBe("opening");
    expect(opening.doorAngle).toBeGreaterThan(30);
    expect(opening.billingTripped).toBe(true);

    const tracing = frameAt(0.45);
    expect(tracing.phase).toBe("tracing");
    expect(tracing.doorAngle).toBe(108);
    expect(tracing.faultTrace).toBeGreaterThan(0.5);

    const patching = frameAt(0.72);
    expect(patching.phase).toBe("patching");
    expect(patching.patchSeat).toBeGreaterThan(0.7);
    expect(patching.testsPassed).toBeGreaterThan(20);
    expect(patching.billingTripped).toBe(true);

    const restored = frameAt(0.95);
    expect(restored.phase).toBe("restored");
    expect(restored.testsPassed).toBe(42);
    expect(restored.billingTripped).toBe(false);
    expect(restored.breakerRestored).toBe(1);
    expect(restored.resolvedBanner).toBeGreaterThan(0.9);
  });

  it("tracks five circuits and maps scroll offsets monotonically", () => {
    expect(CIRCUIT_LABELS).toHaveLength(5);
    expect(CIRCUIT_LABELS[2].name).toBe("BILLING");
    expect(trackProgress(0, 0, 4000, 900)).toBe(0);
    expect(trackProgress(1550, 0, 4000, 900)).toBeCloseTo(0.5, 4);
    expect(trackProgress(3500, 0, 4000, 900)).toBe(1);
  });
});
