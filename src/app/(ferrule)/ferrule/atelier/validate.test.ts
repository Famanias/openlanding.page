import { describe, expect, it } from "vitest";
import { makeTicketCode, validateCommission } from "./validate";

describe("ferrule atelier validation", () => {
  it("rejects empty or invalid email addresses", () => {
    expect(validateCommission({ email: "", stamp: "plain", monogram: "", note: "" }).ok).toBe(false);
    expect(validateCommission({ email: "not-an-email", stamp: "plain", monogram: "", note: "" }).ok).toBe(false);
  });

  it("enforces initials when initials engraving is selected", () => {
    expect(validateCommission({ email: "a@b.co", stamp: "initials", monogram: "", note: "" }).ok).toBe(false);
    expect(validateCommission({ email: "a@b.co", stamp: "initials", monogram: "TOOLONG", note: "" }).ok).toBe(false);
    const valid = validateCommission({ email: "a@b.co", stamp: "initials", monogram: "H.K.", note: "" });
    expect(valid.ok).toBe(true);
    expect(valid.ticketCode).toMatch(/^FR-IN-\d{4}$/);
  });

  it("returns deterministic ticket codes for identical email and stamp choice", () => {
    expect(makeTicketCode("Writer@Ferrule.com", "date")).toBe(makeTicketCode("writer@ferrule.com", "date"));
    expect(makeTicketCode("writer@ferrule.com", "plain")).toMatch(/^FR-PL-\d{4}$/);
  });
});
