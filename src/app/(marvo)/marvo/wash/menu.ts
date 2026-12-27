export type Level = { id: "dusty" | "muddy" | "worse"; name: string; price: number; asset: string; alt: string; receipt: string };

export const LEVELS: Level[] = [
  { id: "dusty", name: "Dusty", price: 9, asset: "car-dusty", alt: "A small yellow coupe, dull with road dust", receipt: "Foam, brushes, rinse" },
  { id: "muddy", name: "Muddy", price: 16, asset: "car-muddy", alt: "The same yellow coupe, sprayed with mud up to the windows", receipt: "Twice round the brushes" },
  { id: "worse", name: "Don\u2019t ask", price: 24, asset: "car-worse", alt: "The same yellow coupe buried in mud, with weeds growing on the bonnet and a bird\u2019s nest on the roof", receipt: "We didn\u2019t. Nest rehomed" },
];

/** The brush starts just off the right of the photo and ends just off the left. Percent across the photo. */
export const brushAt = (washed: number) => 113 - washed * 1.3;

/** How much of the left of the photo is still dirty, in percent. */
export const dirtyWidth = (washed: number) => Math.min(100, Math.max(0, brushAt(washed)));

export const isClean = (washed: number) => dirtyWidth(washed) <= 0;

/** Four digits for the keypad at the gate, never starting with a zero. */
export const keypadCode = (random: number) => String(1000 + Math.floor(Math.min(0.99999, Math.max(0, random)) * 9000));
