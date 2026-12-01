import { MAX_PARTY } from "../counter/seats";

export type Reservation = { name: string; email: string; date: string; seats: readonly number[] };
export type ReservationErrors = Partial<Record<keyof Reservation, string>>;

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/;

/** `today` is passed in (YYYY-MM-DD) so validation stays deterministic. */
export function validateReservation(input: Reservation, today: string): { ok: boolean; errors: ReservationErrors } {
  const errors: ReservationErrors = {};
  const name = input.name.trim();
  if (!name) errors.name = "Tell us whose seat it is.";
  else if (name.length > 80) errors.name = "Keep the name under 80 characters.";

  if (!EMAIL.test(input.email.trim())) errors.email = "We need an email to send the confirmation.";

  if (!ISO_DATE.test(input.date) || Number.isNaN(Date.parse(input.date))) errors.date = "Pick an evening.";
  else if (input.date < today) errors.date = "That fire has already gone out. Pick a later evening.";

  if (input.seats.length < 1) errors.seats = "Choose at least one seat at the counter.";
  else if (input.seats.length > MAX_PARTY) errors.seats = `The counter seats up to ${MAX_PARTY} per booking.`;

  return { ok: Object.keys(errors).length === 0, errors };
}
