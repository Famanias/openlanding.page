export type StampOption = "initials" | "plain" | "date";

export interface CommissionInput {
  email: string;
  stamp: StampOption;
  monogram: string;
  note: string;
}

export interface CommissionResult {
  ok: boolean;
  error?: string;
  ticketCode?: string;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const MONOGRAM_RE = /^[A-Za-z0-9.&\s]{1,5}$/;

export function makeTicketCode(email: string, stamp: StampOption): string {
  let hash = 5381;
  const seed = `${email.trim().toLowerCase()}|${stamp}`;
  for (let i = 0; i < seed.length; i += 1) {
    hash = ((hash << 5) + hash + seed.charCodeAt(i)) >>> 0;
  }
  const suffix = (hash % 9000) + 1000;
  const prefix = stamp === "initials" ? "IN" : stamp === "date" ? "DT" : "PL";
  return `FR-${prefix}-${suffix}`;
}

export function validateCommission(input: CommissionInput): CommissionResult {
  const email = input.email.trim();
  if (!email) {
    return { ok: false, error: "Enter an email for your bench ticket." };
  }
  if (!EMAIL_RE.test(email)) {
    return { ok: false, error: "Enter a valid email address." };
  }
  if (input.stamp === "initials") {
    const mono = input.monogram.trim();
    if (!mono) {
      return { ok: false, error: "Enter up to 5 initials for cap engraving." };
    }
    if (!MONOGRAM_RE.test(mono)) {
      return { ok: false, error: "Use letters, numbers, or dots (max 5 chars)." };
    }
  }
  return { ok: true, ticketCode: makeTicketCode(email, input.stamp) };
}
