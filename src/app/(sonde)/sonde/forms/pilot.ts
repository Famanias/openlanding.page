import type { ChannelId } from "../brand/ChannelIcons";

export type PilotFormValues = {
  name: string;
  email: string;
  teamSize: string;
  note: string;
};

export type PilotFormErrors = Partial<Record<keyof PilotFormValues, string>>;

export const TEAM_SIZES = [
  "Under 25 engineers",
  "25–100 engineers",
  "100–400 engineers",
  "400+ engineers",
] as const;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validatePilotInput(values: PilotFormValues): PilotFormErrors {
  const errors: PilotFormErrors = {};
  if (!values.name.trim()) {
    errors.name = "Enter your name.";
  }
  if (!EMAIL_RE.test(values.email.trim())) {
    errors.email = "Enter a valid work email.";
  }
  if (!values.teamSize.trim()) {
    errors.teamSize = "Select a team size.";
  }
  return errors;
}

/**
 * Deterministic 32-bit FNV-1a hash formatted as SD-XXXXXX (uppercase base-36).
 */
export function generatePilotReference(email: string, channels: readonly ChannelId[]): string {
  const seed = `${email.trim().toLowerCase()}|${[...channels].sort().join(",")}`;
  let hash = 0x811c9dc5;
  for (let i = 0; i < seed.length; i++) {
    hash ^= seed.charCodeAt(i);
    hash = Math.imul(hash, 0x01000193) >>> 0;
  }
  const code = hash.toString(36).toUpperCase().padStart(6, "0").slice(0, 6);
  return `SD-${code}`;
}

export function buildPilotBriefText(params: {
  reference: string;
  name: string;
  email: string;
  teamSize: string;
  note: string;
  channels: readonly ChannelId[];
  watchClock: string;
}): string {
  return [
    `SONDE PILOT BRIEF // ${params.reference}`,
    "==========================================",
    `Contact:        ${params.name.trim()} <${params.email.trim()}>`,
    `Team footprint: ${params.teamSize}`,
    `Channels:       ${params.channels.join(", ")}`,
    `Watch focus:    ${params.watchClock}`,
    `Priority note:  ${params.note.trim() || "Standard 04:00 UTC morning brief evaluation"}`,
    "",
    "Note: This pilot dossier was prepared locally in your browser and was not transmitted to a server.",
  ].join("\n");
}
