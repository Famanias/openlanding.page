import { describe, expect, it } from "vitest";
import {
  normalizeUsPhone,
  validateContactInquiry,
  validateRegistration,
  validateSponsorInquiry,
  validateVendorApplication,
} from "./validation";

describe("form validation", () => {
  it("normalizes 10-digit and 11-digit US phone numbers", () => {
    expect(normalizeUsPhone("(713) 555-0194")).toBe("7135550194");
    expect(normalizeUsPhone("1-713-555-0194")).toBe("7135550194");
    expect(normalizeUsPhone("555-123")).toBeNull();
  });

  it("rejects closed tournaments and invalid roster sizes", () => {
    const closed = validateRegistration(
      {
        teamName: "Third Ward Flight",
        coachName: "Marcus Bell",
        coachEmail: "coach@example.com",
        coachPhone: "7135550194",
        ageGroup: "17U Boys",
        divisionTier: "Gold Elite",
        rosterSize: 10,
        waiverAccepted: true,
      },
      "closed"
    );
    expect(closed.valid).toBe(false);
    expect(closed.errors.form).toContain("closed");

    const badRoster = validateRegistration(
      {
        teamName: "Third Ward Flight",
        coachName: "Marcus Bell",
        coachEmail: "coach@example.com",
        coachPhone: "7135550194",
        ageGroup: "17U Boys",
        divisionTier: "Gold Elite",
        rosterSize: 3,
        waiverAccepted: false,
      },
      "open"
    );
    expect(badRoster.valid).toBe(false);
    expect(badRoster.errors.rosterSize).toBeDefined();
    expect(badRoster.errors.waiverAccepted).toBeDefined();
  });

  it("validates sponsor, vendor, and contact forms", () => {
    expect(
      validateSponsorInquiry({
        companyName: "Bayou Co",
        contactName: "Alex",
        email: "alex@example.com",
        phone: "7135550194",
        tierId: "title-court",
      }).valid
    ).toBe(true);

    expect(
      validateVendorApplication({
        businessName: "H-Town Tacos",
        contactName: "Sam",
        email: "sam@example.com",
        phone: "7135550194",
        tierId: "food-beverage",
        category: "Tacos & Agua Fresca",
      }).valid
    ).toBe(true);

    expect(
      validateContactInquiry({
        name: "Coach Lee",
        email: "lee@example.com",
        topic: "Scheduling",
        message: "Can we request a late Saturday tip-off?",
      }).valid
    ).toBe(true);
  });
});
