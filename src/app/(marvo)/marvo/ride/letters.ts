/** "WASH ME", as somebody's finger wrote it. Each letter is 100 units tall and made of pen strokes. */
type Letter = { width: number; strokes: string[] };

const LETTERS: Record<string, Letter> = {
  W: { width: 80, strokes: ["M0 0C6 35 12 70 18 101C26 72 32 46 38 29C44 50 50 75 57 100C64 70 70 35 79 -3"] },
  A: { width: 62, strokes: ["M0 102C10 70 22 30 31 0C40 32 50 68 62 101", "M12 67C26 63 40 62 53 64"] },
  S: { width: 56, strokes: ["M52 13C41 -6 8 -5 6 20C4 45 54 44 55 73C56 105 14 108 0 86"] },
  H: { width: 58, strokes: ["M3 0C5 35 4 70 2 101", "M55 -3C53 35 55 70 57 99", "M4 53C20 48 38 49 55 47"] },
  M: { width: 82, strokes: ["M2 101C4 66 6 34 9 2C20 28 30 48 40 65C50 46 60 24 72 -1C75 34 78 66 81 101"] },
  E: { width: 54, strokes: ["M51 2C34 1 18 2 4 4C3 36 3 68 5 98C20 100 36 98 54 95", "M5 50C18 47 32 47 45 47"] },
};
const GAP = 24;
const SPACE = 78;

export type Stroke = { d: string; x: number; y: number };
export type Writing = { strokes: Stroke[]; width: number; height: number };

/** One line on wide screens, two on tall ones. */
export function write(lines: string[], lineHeight = 134): Writing {
  const strokes: Stroke[] = [];
  let width = 0;
  lines.forEach((line, row) => {
    let x = 0;
    for (const char of line) {
      const letter = LETTERS[char];
      if (!letter) {
        x += SPACE - GAP;
        continue;
      }
      for (const d of letter.strokes) strokes.push({ d, x, y: row * lineHeight });
      x += letter.width + GAP;
    }
    width = Math.max(width, x - GAP);
  });
  return { strokes, width, height: (lines.length - 1) * lineHeight + 100 };
}

export const isTall = (aspect: number) => aspect < 0.8;

/** Where the writing sits on the glass, as fractions of the stage. */
export function placeWriting(aspect: number) {
  const place = isTall(aspect) ? { lines: ["WASH", "ME"], left: 0.13, top: 0.17, width: 0.74, stretch: 1.55, tallest: 0.4 } : { lines: ["WASH ME"], left: 0.12, top: 0.2, width: 0.76, stretch: 1.42, tallest: 0.42 };
  // Tablets and very wide windows get squatter letters, so the button below always has room.
  const { width, height } = write(place.lines);
  const natural = (place.width * aspect * height) / width;
  return { ...place, stretch: Math.min(place.stretch, place.tallest / natural) };
}
