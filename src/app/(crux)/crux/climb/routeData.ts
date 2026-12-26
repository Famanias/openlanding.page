export type HoldColor = "cobalt" | "vermilion" | "green" | "ochre";

export interface ClimbMove {
  index: number;
  code: string;
  name: string;
  holdType: string;
  note: string;
  heightMeters: number;
  /** Wall coordinates in percentages (0..100) of the vertical birch slab */
  x: number;
  y: number;
  color: HoldColor;
  scale: number;
  rotate: number;
  isCrux?: boolean;
  isTop?: boolean;
}

export const HERO_PROBLEM: readonly ClimbMove[] = [
  {
    index: 0,
    code: "01",
    name: "Start",
    holdType: "Crescent jug",
    note: "Match both hands low. Heels tucked under the lip.",
    heightMeters: 0.9,
    x: 24,
    y: 80,
    color: "cobalt",
    scale: 1.0,
    rotate: -14,
  },
  {
    index: 1,
    code: "02",
    name: "Drift",
    holdType: "Dual sloper",
    note: "Shift hips left into the plywood before you reach.",
    heightMeters: 1.8,
    x: 68,
    y: 63,
    color: "cobalt",
    scale: 0.96,
    rotate: 18,
  },
  {
    index: 2,
    code: "03",
    name: "Pinch",
    holdType: "Bevel volume",
    note: "Quiet toe flag right. Lock off tight at chest height.",
    heightMeters: 2.7,
    x: 31,
    y: 45,
    color: "cobalt",
    scale: 1.06,
    rotate: -26,
  },
  {
    index: 3,
    code: "04",
    name: "Crux",
    holdType: "Flat crimp",
    note: "Snap off the left foot. Stick the chalked edge dead center.",
    heightMeters: 3.6,
    x: 70,
    y: 28,
    color: "vermilion",
    scale: 0.94,
    rotate: 8,
    isCrux: true,
  },
  {
    index: 4,
    code: "05",
    name: "Top",
    holdType: "Finish rim",
    note: "Match two seconds for control. Drop clean to the pad.",
    heightMeters: 4.5,
    x: 47,
    y: 12,
    color: "green",
    scale: 1.08,
    rotate: -4,
    isTop: true,
  },
] as const;

export interface ClimbFrame {
  progress: number;
  /** 0..4 continuous fractional move along the 5-hold line */
  moveProgress: number;
  /** Discrete currently reached hold (0..4) */
  activeIndex: number;
  /** 0..1 SVG route chalk-line draw progress */
  traceLength: number;
  /** Height along the 4.5m wall */
  heightMeters: number;
  /** Vertical pan offset (in % of wall height, negative moves wall downward so top holds enter) */
  wallShiftPct: number;
  /** Gentle zoom surge during the dynamic crux jump */
  wallScale: number;
  /** 0..1 burst envelope peaking right as the climber sticks Move 04 Crux */
  cruxBurst: number;
  /** true once the finish hold is matched */
  sent: boolean;
  /** Current horizontal camera nudge % toward the active hold */
  panX: number;
}

export function clamp01(value: number): number {
  if (Number.isNaN(value)) return 0;
  return Math.max(0, Math.min(1, value));
}

export function easeInOutCubic(t: number): number {
  const c = clamp01(t);
  return c < 0.5 ? 4 * c * c * c : 1 - Math.pow(-2 * c + 2, 3) / 2;
}

export function climbAt(rawProgress: number): ClimbFrame {
  const progress = clamp01(rawProgress);
  const eased = easeInOutCubic(Math.min(1, progress / 0.92));
  const moveProgress = eased * (HERO_PROBLEM.length - 1);
  const activeIndex = Math.min(HERO_PROBLEM.length - 1, Math.floor(moveProgress + 0.35));

  const lo = Math.min(HERO_PROBLEM.length - 1, Math.floor(moveProgress));
  const hi = Math.min(HERO_PROBLEM.length - 1, lo + 1);
  const frac = moveProgress - lo;
  const from = HERO_PROBLEM[lo];
  const to = HERO_PROBLEM[hi];

  const heightMeters = Number((from.heightMeters + (to.heightMeters - from.heightMeters) * frac).toFixed(1));
  const currentX = from.x + (to.x - from.x) * frac;
  const panX = Number(((50 - currentX) * 0.08).toFixed(2));

  // Wall glides downward as you scroll so the camera climbs from 01 START (bottom) up to 05 TOP (upper middle)
  const wallShiftPct = Number((-9.5 + eased * 19).toFixed(2));

  // Subtle dynamic punch around moveProgress = 3 (04 CRUX)
  const distToCrux = Math.abs(moveProgress - 3);
  const cruxBurst = distToCrux < 0.65 ? Number(Math.pow(1 - distToCrux / 0.65, 2).toFixed(3)) : 0;
  const wallScale = Number((1 + cruxBurst * 0.045 + eased * 0.02).toFixed(4));

  const sent = progress >= 0.91;

  return {
    progress,
    moveProgress: Number(moveProgress.toFixed(4)),
    activeIndex: sent ? HERO_PROBLEM.length - 1 : activeIndex,
    traceLength: Number(clamp01(eased).toFixed(4)),
    heightMeters: sent ? 4.5 : heightMeters,
    wallShiftPct,
    wallScale,
    cruxBurst,
    sent,
    panX,
  };
}

export function trackProgress(scrollY: number, trackTop: number, trackHeight: number, viewportHeight: number): number {
  const span = Math.max(1, trackHeight - viewportHeight);
  return clamp01((scrollY - trackTop) / span);
}

/** Builds a smooth polyline/bezier SVG path connecting hold centers on a 100x100 viewBox */
export function buildRoutePath(points: ReadonlyArray<{ x: number; y: number }>): string {
  if (points.length === 0) return "";
  let d = `M ${points[0].x} ${points[0].y}`;
  for (let i = 1; i < points.length; i++) {
    const prev = points[i - 1];
    const curr = points[i];
    const midY = (prev.y + curr.y) / 2;
    d += ` C ${prev.x} ${midY}, ${curr.x} ${midY}, ${curr.x} ${curr.y}`;
  }
  return d;
}
