import type { HoldColor } from "../climb/routeData";

export type CircuitId = "ladder" | "slab" | "overhang" | "roof";

export interface BoardHold {
  x: number;
  y: number;
  scale: number;
  rotate: number;
  label?: string;
}

export interface CircuitSpec {
  id: CircuitId;
  color: HoldColor;
  grade: string;
  name: string;
  setter: string;
  angle: string;
  moves: number;
  style: string;
  beta: string;
  holds: readonly BoardHold[];
}

export const CIRCUITS: readonly CircuitSpec[] = [
  {
    id: "ladder",
    color: "green",
    grade: "V0–V1",
    name: "Easy Ladder",
    setter: "Maren K.",
    angle: "0° Vertical",
    moves: 5,
    style: "Open jugs · Warm-up",
    beta: "Keep arms straight and step high before reaching up. Every crescent bucket sits on a natural ladder rhythm.",
    holds: [
      { x: 24, y: 82, scale: 1.0, rotate: -6, label: "START" },
      { x: 42, y: 65, scale: 0.96, rotate: 4 },
      { x: 28, y: 49, scale: 1.02, rotate: -10 },
      { x: 48, y: 31, scale: 0.98, rotate: 6 },
      { x: 38, y: 14, scale: 1.05, rotate: 0, label: "TOP" },
    ],
  },
  {
    id: "slab",
    color: "ochre",
    grade: "V2–V3",
    name: "Balance Slab",
    setter: "Tariq D.",
    angle: "−5° Positive",
    moves: 4,
    style: "Volumes · Footwork",
    beta: "Trust the flat beveled edges with your hips tight to the birch. Stand tall slowly — never lunge.",
    holds: [
      { x: 64, y: 80, scale: 1.04, rotate: -18, label: "START" },
      { x: 36, y: 58, scale: 1.0, rotate: 24 },
      { x: 68, y: 37, scale: 1.02, rotate: -14 },
      { x: 54, y: 15, scale: 1.08, rotate: 12, label: "TOP" },
    ],
  },
  {
    id: "overhang",
    color: "cobalt",
    grade: "V4–V5",
    name: "North Arete",
    setter: "Sora H.",
    angle: "20° Overhang",
    moves: 5,
    style: "Slopers · Compression",
    beta: "Squeeze inward against the curved side-pulls and breathe before committing left to the chalked ridge.",
    holds: [
      { x: 22, y: 80, scale: 1.0, rotate: -16, label: "START" },
      { x: 74, y: 64, scale: 0.96, rotate: 20 },
      { x: 30, y: 46, scale: 1.04, rotate: -26 },
      { x: 70, y: 29, scale: 0.95, rotate: 14 },
      { x: 46, y: 13, scale: 1.05, rotate: -4, label: "TOP" },
    ],
  },
  {
    id: "roof",
    color: "vermilion",
    grade: "V6–V7",
    name: "Redline Dyno",
    setter: "Niko B.",
    angle: "38° Steep",
    moves: 4,
    style: "Crimps · Dynamic",
    beta: "Low tension off the start bar. Snap your hips dead center and absorb the swing through bent elbows.",
    holds: [
      { x: 74, y: 78, scale: 0.96, rotate: -4, label: "START" },
      { x: 25, y: 56, scale: 1.02, rotate: 6 },
      { x: 72, y: 33, scale: 0.98, rotate: -8 },
      { x: 52, y: 12, scale: 1.06, rotate: 2, label: "TOP" },
    ],
  },
] as const;

export function getCircuit(id: CircuitId): CircuitSpec {
  const found = CIRCUITS.find((c) => c.id === id);
  if (!found) throw new Error(`Unknown circuit: ${id}`);
  return found;
}
