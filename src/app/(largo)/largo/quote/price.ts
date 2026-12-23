export type InstrumentId = "upright" | "grand" | "harp" | "harpsichord";

export const INSTRUMENTS: { id: InstrumentId; name: string; kg: number; base: number; perFloor: number; alt: string }[] = [
  { id: "upright", name: "Upright", kg: 230, base: 240, perFloor: 35, alt: "A black upright piano hanging level in red slings" },
  { id: "grand", name: "Grand", kg: 480, base: 620, perFloor: 60, alt: "A black concert grand piano hanging level in red slings" },
  { id: "harp", name: "Harp", kg: 40, base: 120, perFloor: 10, alt: "A concert harp hanging level in red slings" },
  { id: "harpsichord", name: "Harpsichord", kg: 65, base: 180, perFloor: 15, alt: "An ivory harpsichord hanging level in red slings" },
];

export const TOP_FLOOR = 7;
const HOIST_FROM_FLOOR = 3;
const HOIST_FEE = 380;

export type Route = "door" | "stairs" | "window";
export type Quote = { price: number; crew: number; hours: number; route: Route };

export function quoteFor(id: InstrumentId, floor: number): Quote {
  const item = INSTRUMENTS.find((i) => i.id === id)!;
  const level = Math.min(TOP_FLOOR, Math.max(0, Math.round(floor)));
  const route: Route = level === 0 ? "door" : item.kg > 100 && level >= HOIST_FROM_FLOOR ? "window" : "stairs";
  const crew = (item.kg > 300 ? 4 : item.kg > 100 ? 3 : 2) + (route === "window" ? 1 : 0);
  const hours = Math.round((1 + item.kg / 480 + level * 0.2 + (route === "window" ? 1 : 0)) * 2) / 2;
  return { price: item.base + item.perFloor * level + (route === "window" ? HOIST_FEE : 0), crew, hours, route };
}

export function hoursLabel(hours: number): string {
  const whole = Math.floor(hours);
  return `${whole}${hours % 1 ? "½" : ""} ${hours === 1 ? "hour" : "hours"}`;
}

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
export function bookingErrors(form: { email: string; date: string }, today: string): { email?: string; date?: string } {
  const errors: { email?: string; date?: string } = {};
  if (!form.date) errors.date = "Pick a day.";
  else if (form.date <= today) errors.date = "Pick a day after today.";
  if (!EMAIL.test(form.email.trim())) errors.email = "We need an email to reply to.";
  return errors;
}
