import { ADD_ONS, type AddOnOption } from "../data/tournaments";

export interface RegistrationPricingInput {
  entryFee: number;
  teamCount: number;
  selectedAddOnIds: readonly AddOnOption["id"][];
}

export interface RegistrationPricingSummary {
  unitFee: number;
  teamCount: number;
  subtotal: number;
  multiTeamDiscount: number;
  addOnsTotal: number;
  totalDue: number;
}

export function calculateRegistrationSummary(
  input: RegistrationPricingInput
): RegistrationPricingSummary {
  const unitFee = Math.max(0, Math.round(input.entryFee));
  const teamCount = Math.min(4, Math.max(1, Math.round(input.teamCount || 1)));
  const subtotal = unitFee * teamCount;
  const multiTeamDiscount = (teamCount - 1) * 25;

  const uniqueAddOns = new Set(input.selectedAddOnIds);
  const addOnsTotal = ADD_ONS.reduce(
    (sum, opt) => (uniqueAddOns.has(opt.id) ? sum + opt.price : sum),
    0
  );

  return {
    unitFee,
    teamCount,
    subtotal,
    multiTeamDiscount,
    addOnsTotal,
    totalDue: subtotal - multiTeamDiscount + addOnsTotal,
  };
}

export function generateConfirmationCode(
  tournamentId: string,
  teamName: string,
  coachEmail: string
): string {
  const seed = `${tournamentId}|${teamName.trim().toLowerCase()}|${coachEmail.trim().toLowerCase()}`;
  let hash = 0x811c9dc5;
  for (let i = 0; i < seed.length; i++) {
    hash ^= seed.charCodeAt(i);
    hash = Math.imul(hash, 0x01000193);
  }
  const suffix = (hash >>> 0).toString(36).toUpperCase().padStart(4, "0").slice(0, 4);
  return `HTJ-2026-${suffix}`;
}
