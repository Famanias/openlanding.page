export const GOALS = [
  { id: "boat", name: "Boat", phrase: "a boat", price: 1240, alt: "a small wooden sailing boat in front of a huge low sun" },
  { id: "greenhouse", name: "Greenhouse", phrase: "a greenhouse", price: 890, alt: "a glass greenhouse full of tomato plants" },
  { id: "piano", name: "Piano", phrase: "a piano", price: 650, alt: "an old upright piano and its stool" },
] as const;

export type GoalId = (typeof GOALS)[number]["id"];

/** Round up to the nearest this many dollars. */
export const STEPS = [1, 2, 5, 10] as const;

/** Dot spacing for each step: a bigger round-up is a bigger dot. */
export const STEP_PITCH = [0.86, 1.05, 1.45, 2] as const;

export const PURCHASES_A_DAY = 3;

/** On average, rounding up to the nearest $n leaves half of $n. */
export function plan(price: number, step: number) {
  const dots = Math.ceil(price / (step / 2));
  const days = Math.ceil(dots / PURCHASES_A_DAY);
  return { dots, days, months: Math.max(1, Math.round(days / 30.44)) };
}

const count = (n: number, unit: string) => `${n} ${unit}${n === 1 ? "" : "s"}`;

export function duration(months: number): string {
  const years = Math.floor(months / 12);
  const rest = months % 12;
  if (!years) return count(rest, "month");
  return rest ? `${count(years, "year")}, ${count(rest, "month")}` : count(years, "year");
}

export function emailProblem(value: string): string | null {
  const v = value.trim();
  if (!v) return "Add your email first.";
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) ? null : "That email is missing something, like name@example.com.";
}
