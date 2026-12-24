/** Scroll speed read as a tempo marking. Slow is the brand, so rest is Largo, never zero. */
export const REST_BPM = 40;
export const MAX_BPM = 200;
const TOP_SPEED = 4200;

export function bpmFor(pxPerSecond: number): number {
  const t = Math.min(1, Math.max(0, Math.abs(pxPerSecond) / TOP_SPEED));
  return Math.round(REST_BPM + (MAX_BPM - REST_BPM) * t);
}

export type Tempo = "Largo" | "Adagio" | "Andante" | "Allegro" | "Presto";

export function tempoName(bpm: number): Tempo {
  if (bpm < 66) return "Largo";
  if (bpm < 84) return "Adagio";
  if (bpm < 116) return "Andante";
  if (bpm < 164) return "Allegro";
  return "Presto";
}

/** 1 = as broad as the lettering goes, 0 = fully condensed. */
export function broadness(bpm: number): number {
  return 1 - Math.min(1, Math.max(0, (bpm - REST_BPM) / (MAX_BPM - REST_BPM)));
}
