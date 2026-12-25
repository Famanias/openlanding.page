import { describe, expect, it } from "vitest";
import { DISPUTES, countStatuses, filterDisputes, statusAt } from "./disputes";

describe("statusAt", () => {
  const deleted = DISPUTES.find((d) => d.outcome === "Deleted")!;
  const verified = DISPUTES.find((d) => d.outcome === "Verified")!;
  it("stays in dispute until the bureau answers", () => {
    expect(statusAt(deleted, 0)).toBe("In dispute");
    expect(statusAt(deleted, deleted.answeredDay - 1)).toBe("In dispute");
  });
  it("shows the outcome from the day of the answer", () => {
    expect(statusAt(deleted, deleted.answeredDay)).toBe("Deleted");
    expect(statusAt(verified, 45)).toBe("Verified");
  });
});

it("answers everything within the 45-day legal maximum, and not all are deleted", () => {
  for (const d of DISPUTES) expect(d.answeredDay).toBeLessThanOrEqual(45);
  expect(new Set(DISPUTES.map((d) => d.outcome))).toEqual(new Set(["Deleted", "Verified"]));
});

it("counts always add up to the number of disputes shown", () => {
  for (const day of [0, 12, 30, 45]) {
    const c = countStatuses(DISPUTES, day);
    expect(c["In dispute"] + c.Deleted + c.Verified).toBe(DISPUTES.length);
  }
});

it("filters by bureau", () => {
  expect(filterDisputes(DISPUTES, "all")).toHaveLength(DISPUTES.length);
  expect(filterDisputes(DISPUTES, "experian").every((d) => d.bureau === "experian")).toBe(true);
});
