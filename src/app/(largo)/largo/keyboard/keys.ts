export type PianoKey = { note: string; hz: number; asset: string; line: string; alt: string; focus: string; sharp: boolean };

/** One octave from middle C. `sharp` puts a black key on the right-hand edge, as on a real keyboard. */
export const KEYS: PianoKey[] = [
  { note: "C", hz: 261.63, asset: "strap", line: "Checked twice.", alt: "Red gloves tightening a red sling around a black grand piano", focus: "50% 55%", sharp: true },
  { note: "D", hz: 293.66, asset: "wrapped", line: "Gift wrapping included.", alt: "Two movers beside a piano wrapped in a red quilted blanket", focus: "50% 78%", sharp: true },
  { note: "E", hz: 329.63, asset: "above", line: "Best not to look.", alt: "A grand piano hanging high above two movers on the pavement", focus: "50% 45%", sharp: false },
  { note: "F", hz: 349.23, asset: "stairs", line: "Two millimetres spare.", alt: "Two movers carrying an upright piano up a narrow pink staircase", focus: "50% 55%", sharp: true },
  { note: "G", hz: 392.0, asset: "caster", line: "Felt first. Then floor.", alt: "Red gloves guiding a brass caster into a felt cup on a wooden floor", focus: "50% 62%", sharp: true },
  { note: "A", hz: 440.0, asset: "lunch", line: "Never sit under the piano.", alt: "Two movers having lunch on a bench under a hanging grand piano", focus: "50% 100%", sharp: true },
  { note: "B", hz: 493.88, asset: "tuning", line: "Tuned a week later. Free.", alt: "A mover tuning the strings inside an open grand piano", focus: "50% 30%", sharp: false },
];

/** Arrow keys, Home and End, wrapping at both ends. Null when the key isn't ours. */
export function nextKey(current: number, key: string, count = KEYS.length): number | null {
  if (key === "ArrowRight" || key === "ArrowDown") return (current + 1) % count;
  if (key === "ArrowLeft" || key === "ArrowUp") return (current - 1 + count) % count;
  if (key === "Home") return 0;
  if (key === "End") return count - 1;
  return null;
}
