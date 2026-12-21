import { describe, expect, it } from "vitest";
import { calculateRegistrationSummary, generateConfirmationCode } from "./pricing";

describe("pricing & confirmation code", () => {
  it("calculates single and multi-team pricing with clamping and add-ons", () => {
    const single = calculateRegistrationSummary({
      entryFee: 375,
      teamCount: 1,
      selectedAddOnIds: [],
    });
    expect(single.subtotal).toBe(375);
    expect(single.multiTeamDiscount).toBe(0);
    expect(single.totalDue).toBe(375);

    const twoTeamsWithMedia = calculateRegistrationSummary({
      entryFee: 375,
      teamCount: 2,
      selectedAddOnIds: ["media-pack"],
    });
    expect(twoTeamsWithMedia.subtotal).toBe(750);
    expect(twoTeamsWithMedia.multiTeamDiscount).toBe(25);
    expect(twoTeamsWithMedia.addOnsTotal).toBe(85);
    expect(twoTeamsWithMedia.totalDue).toBe(810);

    const clamped = calculateRegistrationSummary({
      entryFee: 375,
      teamCount: 99,
      selectedAddOnIds: [],
    });
    expect(clamped.teamCount).toBe(4);
    expect(clamped.multiTeamDiscount).toBe(75);
  });

  it("generates deterministic MCT-2026-XXXX confirmation codes", () => {
    const a = generateConfirmationCode("foundry-spring-classic", "Foundry Flight", "coach@example.com");
    const b = generateConfirmationCode("foundry-spring-classic", "Foundry Flight", "coach@example.com");
    expect(a).toMatch(/^MCT-2026-[A-Z0-9]{4}$/);
    expect(a).toBe(b);
  });
});
