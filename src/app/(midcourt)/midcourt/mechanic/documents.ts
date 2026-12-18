import type { TournamentEvent } from "../data/tournaments";
import type { RegistrationPricingSummary } from "./pricing";

export function safeDownloadFilename(base: string, ext = "txt"): string {
  const cleanBase = base
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "") || "midcourt-document";
  const cleanExt = ext.replace(/[^a-z0-9]/gi, "").toLowerCase() || "txt";
  return `${cleanBase}.${cleanExt}`;
}

export function buildTournamentFlyerText(event: TournamentEvent): string {
  return [
    "============================================================",
    `MIDCOURT CIRCUIT — ${event.name.toUpperCase()}`,
    "============================================================",
    `Dates:      ${event.dates}`,
    `Venue:      ${event.venue} (${event.venueAddress})`,
    `Divisions:  ${event.ageGroupsLabel}`,
    `Entry Fee:  $${event.entryFee} per team (${event.guaranteedGames}-game guarantee)`,
    `Deadline:   ${event.deadlineLabel}`,
    `Status:     ${event.status.toUpperCase()} (${event.spotsFilled}/${event.spotsTotal} spots)`,
    "",
    "TOURNAMENT HIGHLIGHTS:",
    ...event.highlights.map((h) => `- ${h}`),
    "",
    "Register online at Midcourt Circuit (#register) · Alderport Metro",
    "============================================================",
  ].join("\n");
}

export function buildRegistrationReceiptText(params: {
  code: string;
  event: TournamentEvent;
  teamName: string;
  coachName: string;
  coachEmail: string;
  ageGroup: string;
  divisionTier: string;
  summary: RegistrationPricingSummary;
}): string {
  const { code, event, teamName, coachName, coachEmail, ageGroup, divisionTier, summary } = params;
  return [
    "============================================================",
    "MIDCOURT CIRCUIT — INTERACTIVE DEMO REGISTRATION RECEIPT",
    "============================================================",
    `Confirmation Code: ${code}`,
    `Tournament:        ${event.name} (${event.dates})`,
    `Venue:             ${event.venue}`,
    `Team Name:         ${teamName}`,
    `Division:          ${ageGroup} · ${divisionTier}`,
    `Head Coach:        ${coachName} (${coachEmail})`,
    "",
    "ESTIMATED FEE SUMMARY:",
    `  Teams (${summary.teamCount} x $${summary.unitFee}):  $${summary.subtotal}`,
    `  Multi-Team Discount: -$${summary.multiTeamDiscount}`,
    `  Add-Ons Total:       $${summary.addOnsTotal}`,
    `  Estimated Total Due: $${summary.totalDue}`,
    "",
    "Note: Interactive demo preview — no payment was charged and no external request was sent.",
    "============================================================",
  ].join("\n");
}
