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
    expect(normalizeUsPhone("(555) 014-8290")).toBe("5550148290");
    expect(normalizeUsPhone("1-555-014-8290")).toBe("5550148290");
    expect(normalizeUsPhone("555-123")).toBeNull();
  });

  it("rejects closed tournaments and invalid roster sizes", () => {
    const closed = validateRegistration(
      {
        teamName: "Foundry Flight",
        coachName: "Jordan Ellis",
        coachEmail: "coach@example.com",
        coachPhone: "5550148290",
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
        teamName: "Foundry Flight",
        coachName: "Jordan Ellis",
        coachEmail: "coach@example.com",
        coachPhone: "5550148290",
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
        companyName: "Clearpeak Co",
        contactName: "Alex",
        email: "alex@example.com",
        phone: "5550148290",
        tierId: "title-court",
      }).valid
    ).toBe(true);

    expect(
      validateVendorApplication({
        businessName: "Dockside Grill",
        contactName: "Sam",
        email: "sam@example.com",
        phone: "5550148290",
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
