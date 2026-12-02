import { describe, expect, it } from "vitest";
import {
  buildPilotBriefText,
  generatePilotReference,
  validatePilotInput,
} from "./pilot";

describe("sonde pilot form validation and deterministic brief generation", () => {
  it("flags empty required fields and invalid email", () => {
    const errors = validatePilotInput({
      name: "  ",
      email: "not-an-email",
      teamSize: "25–100 engineers",
      note: "",
    });
    expect(errors.name).toBe("Enter your name.");
    expect(errors.email).toBe("Enter a valid work email.");
    expect(errors.note).toBeUndefined();
  });

  it("passes cleanly for valid work details", () => {
    const errors = validatePilotInput({
      name: "Maya Lin",
      email: "maya@kestrel.systems",
      teamSize: "25–100 engineers",
      note: "Correlate staging deploys with Postgres migrations.",
    });
    expect(Object.keys(errors)).toHaveLength(0);
  });

  it("computes deterministic SD-XXXXXX references", () => {
    const refA = generatePilotReference("maya@kestrel.systems", ["cloud", "code"]);
    const refB = generatePilotReference("maya@kestrel.systems", ["cloud", "code"]);
    const refC = generatePilotReference("maya@kestrel.systems", ["cloud", "schema"]);
    expect(refA).toMatch(/^SD-[A-Z0-9]{6}$/);
    expect(refA).toBe(refB);
    expect(refA).not.toBe(refC);
  });

  it("formats a transparent local-only pilot brief document", () => {
    const text = buildPilotBriefText({
      reference: "SD-4F9K2A",
      name: "Maya Lin",
      email: "maya@kestrel.systems",
      teamSize: "25–100 engineers",
      note: "Overnight release watch",
      channels: ["cloud", "code"],
      watchClock: "04:00 UTC",
    });
    expect(text).toContain("SONDE PILOT BRIEF // SD-4F9K2A");
    expect(text).toContain("Maya Lin");
    expect(text).toContain("cloud, code");
    expect(text).toContain("prepared locally in your browser and was not transmitted");
  });
});
