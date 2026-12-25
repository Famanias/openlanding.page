import type { Goal, ItemChoice, ScoreRange } from "./options";

export type QuizState = {
  step: number;
  /** 1 when moving forward, -1 when going back. Drives the slide direction. */
  direction: 1 | -1;
  goal: Goal | null;
  range: ScoreRange | null;
  items: ItemChoice[];
  itemsError: boolean;
  submitted: boolean;
};

export type QuizAction =
  | { type: "goal"; value: Goal }
  | { type: "range"; value: ScoreRange }
  | { type: "item"; value: ItemChoice }
  | { type: "next" }
  | { type: "back" }
  | { type: "submitted" };

export const STEP_COUNT = 4;

export const INITIAL_QUIZ: QuizState = {
  step: 0,
  direction: 1,
  goal: null,
  range: null,
  items: [],
  itemsError: false,
  submitted: false,
};

function toggleItem(items: ItemChoice[], value: ItemChoice): ItemChoice[] {
  if (items.includes(value)) return items.filter((i) => i !== value);
  if (value === "unsure") return ["unsure"];
  return [...items.filter((i) => i !== "unsure"), value];
}

export function quizReducer(state: QuizState, action: QuizAction): QuizState {
  if (state.submitted) return state;
  switch (action.type) {
    case "goal":
      return { ...state, goal: action.value, step: 1, direction: 1 };
    case "range":
      return { ...state, range: action.value, step: 2, direction: 1 };
    case "item":
      return { ...state, items: toggleItem(state.items, action.value), itemsError: false };
    case "next":
      if (state.step === 2 && state.items.length === 0) return { ...state, itemsError: true };
      return { ...state, step: Math.min(STEP_COUNT - 1, state.step + 1), direction: 1, itemsError: false };
    case "submitted":
      return { ...state, submitted: true };
    case "back":
      return { ...state, step: Math.max(0, state.step - 1), direction: -1, itemsError: false };
  }
}

export type Contact = { name: string; email: string; phone: string; sms: boolean };
export type ContactErrors = Partial<Record<"name" | "email" | "phone", string>>;

function digitsOf(phone: string): string {
  const digits = phone.replace(/\D/g, "");
  return (digits.length > 10 && digits.startsWith("1") ? digits.slice(1) : digits).slice(0, 10);
}

export function formatPhone(value: string): string {
  const d = digitsOf(value);
  if (d.length <= 3) return d;
  if (d.length <= 6) return `(${d.slice(0, 3)}) ${d.slice(3)}`;
  return `(${d.slice(0, 3)}) ${d.slice(3, 6)}-${d.slice(6)}`;
}

export function validateContact(c: Contact): ContactErrors {
  const errors: ContactErrors = {};
  if (!c.name.trim()) errors.name = "Enter your first name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(c.email.trim())) errors.email = "Enter an email like name@example.com.";
  const digits = digitsOf(c.phone);
  if (digits.length > 0 && digits.length < 10) errors.phone = "Enter all 10 digits, or leave this empty.";
  else if (c.sms && digits.length === 0) errors.phone = "Add a mobile number, or untick text updates.";
  return errors;
}
