export interface WaveRibbonSpec {
  id: string;
  baseY: number;
  amplitude: number;
  frequency: number;
  speed: number;
  phase: number;
  thickness: number;
  opacity: number;
  color: string;
  coreColor: string;
}

/** Curated phase used for reduced-motion static renders so the composition stays balanced. */
export const REDUCED_MOTION_WAVE_TIME = 6.4;

/** Maximum device pixel ratio for the hero backdrop canvas to balance sharpness and GPU cost. */
export const MAX_WAVE_DPR = 1.5;

/** Default Talus hero wave ribbons used by the Canvas 2D fallback renderer and math verification. */
export const HERO_WAVE_RIBBONS: readonly WaveRibbonSpec[] = [
  {
    id: 'deep-cobalt-swell',
    baseY: 0.08,
    amplitude: 0.24,
    frequency: 1.45,
    speed: 0.52,
    phase: 0.4,
    thickness: 0.34,
    opacity: 0.55,
    color: 'rgba(30, 58, 138, 0.68)',
    coreColor: 'rgba(59, 130, 246, 0.34)',
  },
  {
    id: 'sapphire-primary',
    baseY: -0.02,
    amplitude: 0.2,
    frequency: 1.9,
    speed: 0.74,
    phase: 1.75,
    thickness: 0.22,
    opacity: 0.82,
    color: 'rgba(37, 99, 235, 0.78)',
    coreColor: 'rgba(147, 197, 253, 0.65)',
  },
  {
    id: 'counter-current',
    baseY: -0.08,
    amplitude: 0.16,
    frequency: 2.35,
    speed: -0.58,
    phase: 3.1,
    thickness: 0.18,
    opacity: 0.72,
    color: 'rgba(59, 130, 246, 0.72)',
    coreColor: 'rgba(191, 219, 254, 0.58)',
  },
  {
    id: 'ice-crest-primary',
    baseY: 0.04,
    amplitude: 0.14,
    frequency: 2.85,
    speed: 0.92,
    phase: 4.5,
    thickness: 0.1,
    opacity: 0.92,
    color: 'rgba(96, 165, 250, 0.85)',
    coreColor: 'rgba(224, 242, 254, 0.92)',
  },
  {
    id: 'ice-crest-filament',
    baseY: -0.05,
    amplitude: 0.11,
    frequency: 3.4,
    speed: -0.84,
    phase: 5.6,
    thickness: 0.075,
    opacity: 0.84,
    color: 'rgba(147, 197, 253, 0.78)',
    coreColor: 'rgba(240, 249, 255, 0.94)',
  },
];

export function clampWaveDpr(devicePixelRatio: number, maxDpr = MAX_WAVE_DPR): number {
  if (!Number.isFinite(devicePixelRatio) || devicePixelRatio <= 0) {
    return 1;
  }
  return Math.min(Math.max(devicePixelRatio, 1), maxDpr);
}

/** Frame-rate independent exponential damping step. */
export function stepDampedValue(
  current: number,
  target: number,
  lambda: number,
  dtSeconds: number
): number {
  if (!Number.isFinite(dtSeconds) || dtSeconds <= 0) {
    return current;
  }
  const safeDt = Math.min(dtSeconds, 0.1);
  const factor = 1 - Math.exp(-Math.max(lambda, 0) * safeDt);
  return current + (target - current) * factor;
}

/**
 * Evaluates normalized vertical wave displacement in [-1, 1] for a given ribbon
 * at normalized horizontal coordinate x in [-1, 1], time t (seconds), and energy in [0, 1].
 */
export function evaluateWaveRibbonY(
  ribbon: WaveRibbonSpec,
  x: number,
  time: number,
  energy = 0
): number {
  const clampedEnergy = Math.min(Math.max(energy, 0), 1);
  const ampScale = 1 + clampedEnergy * 0.18;
  const phaseShift = time * ribbon.speed;

  const primary = Math.sin(x * ribbon.frequency * Math.PI - phaseShift + ribbon.phase);
  const harmonic =
    0.42 * Math.sin(x * ribbon.frequency * 1.72 * Math.PI + phaseShift * 0.68 + ribbon.phase * 1.6);
  const swell =
    0.24 * Math.cos(x * ribbon.frequency * 0.65 * Math.PI - phaseShift * 1.22 - ribbon.phase * 0.5);

  const edgeTaper = 1 - 0.22 * x * x;
  return ribbon.baseY + (primary + harmonic + swell) * ribbon.amplitude * 0.62 * ampScale * edgeTaper;
}

/**
 * Computes horizontal shoulder-framing intensity in [0, 1] so waves glow strongly
 * around the left/right edges of the central command box and dissolve cleanly to obsidian at the viewport margins.
 */
export function evaluateHorizontalEnvelope(x: number): number {
  const absX = Math.min(Math.abs(x), 1);
  const edgeFade = Math.max(0, 1 - Math.pow(absX, 2.2));
  const shoulderBoost = 0.78 + 0.34 * Math.exp(-Math.pow((absX - 0.44) / 0.28, 2));
  return Math.min(1, edgeFade * shoulderBoost);
}
