export type SessionSlot = "morning" | "midday" | "evening";

export interface BookingInput {
  slot: SessionSlot;
  email: string;
}

export interface BookingResult {
  ok: boolean;
  error?: string;
  passCode?: string;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateBooking(input: BookingInput): BookingResult {
  const email = input.email.trim();
  if (!email) return { ok: false, error: "Enter an email for your wall pass." };
  if (!EMAIL_RE.test(email)) return { ok: false, error: "Enter a valid email address." };

  let hash = 0;
  for (let i = 0; i < email.length; i++) {
    hash = (hash * 31 + email.charCodeAt(i)) % 9000;
  }
  const slotTag = input.slot === "morning" ? "AM" : input.slot === "midday" ? "MD" : "PM";
  const num = String(1000 + hash).slice(0, 4);
  return { ok: true, passCode: `CX-${slotTag}-${num}` };
}
