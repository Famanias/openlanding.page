import { clamp, easeOutCubic, smoothstep } from '../utils/math';

export const INTRO_DURATION_SECONDS = 7.0;

export type IntroStageId =
  | 'paper-sky'
  | 'ink-drafting'
  | 'cloud-promontory'
  | 'wind-awakening'
  | 'living-loop';

export interface IntroRevealState {
  progress: number;
  stageId: IntroStageId;
  stageLabel: string;

  // Stage 1: Paper & Sky Gouache Wash (0.00 -> 0.26)
  paperVisible: number;
  skyWash: number;
  skyGlowBloom: number;

  // Stage 2: Ligne Claire Ink Drafting & Spire Color Fill (0.16 -> 0.60)
  farSpireInk: number;
  farSpireFill: number;
  farCliffInk: number;
  farCliffFill: number;
  mainRockInk: number;
  mainRockFill: number;
  archAndStairsInk: number;
  archAndStairsFill: number;
  citadelCrownInk: number;
  citadelCrownFill: number;
  scaffoldingAndBridgesInk: number;
  scaffoldingAndBridgesFill: number;

  // Stage 3: Rolling Cloud Sea & Foreground Promontory (0.37 -> 0.74)
  cloudsFarReveal: number;
  cloudsMidReveal: number;
  cloudsNearReveal: number;
  foregroundRockReveal: number;
  foregroundRockInk: number;
  grassSprout: number;

  // Stage 4: Wind Awakening & Seamless Handoff (0.63 -> 1.00)
  windmillStructureInk: number;
  windmillRamp: number;
  clothRamp: number;
  gliderEnter: number;
  atmospherePolish: number;
  lifeBlend: number;
}

export function getIntroStageMeta(progress: number): {
  stageId: IntroStageId;
  stageLabel: string;
} {
  const p = clamp(progress, 0, 1);
  if (p >= 0.999) {
    return { stageId: 'living-loop', stageLabel: 'Living Loop' };
  }
  if (p < 0.24) {
    return { stageId: 'paper-sky', stageLabel: 'Paper & Sky Wash' };
  }
  if (p < 0.54) {
    return { stageId: 'ink-drafting', stageLabel: 'Ink Drafting & Color' };
  }
  if (p < 0.72) {
    return { stageId: 'cloud-promontory', stageLabel: 'Cloud Sea & Ledge' };
  }
  return { stageId: 'wind-awakening', stageLabel: 'Wind Awakening' };
}

/**
 * Pure, deterministic, 100% scrubbable 4-stage reveal evaluator (progress 0 -> 1).
 * Trailing ~0.05 normalized progress (~0.35s) separates each inked outline from its
 * matte gouache wash fill. `lifeBlend` eases smoothly across [0.65, 1.0] for a zero-cut
 * handoff into the infinite living loop.
 */
export function evaluateIntroReveal(rawProgress: number): IntroRevealState {
  const progress = clamp(rawProgress, 0, 1);
  const { stageId, stageLabel } = getIntroStageMeta(progress);

  // Stage 1: Paper & Sky Gouache Wash (0.00 -> 0.26)
  const paperVisible = 1;
  const skyWash = smoothstep(0.01, 0.25, progress);
  const skyGlowBloom = easeOutCubic(smoothstep(0.04, 0.27, progress));

  // Stage 2: Ligne Claire Ink Drafting & Spire Color Fill (0.16 -> 0.60)
  // Color fills trail ~0.05 (~0.35s) behind their corresponding ink stroke paths.
  const farSpireInk = smoothstep(0.16, 0.30, progress);
  const farSpireFill = smoothstep(0.21, 0.35, progress);

  const farCliffInk = smoothstep(0.19, 0.34, progress);
  const farCliffFill = smoothstep(0.24, 0.39, progress);

  const mainRockInk = smoothstep(0.22, 0.42, progress);
  const mainRockFill = smoothstep(0.27, 0.47, progress);

  const archAndStairsInk = smoothstep(0.29, 0.46, progress);
  const archAndStairsFill = smoothstep(0.34, 0.51, progress);

  const citadelCrownInk = smoothstep(0.33, 0.52, progress);
  const citadelCrownFill = smoothstep(0.38, 0.57, progress);

  const scaffoldingAndBridgesInk = smoothstep(0.39, 0.56, progress);
  const scaffoldingAndBridgesFill = smoothstep(0.44, 0.60, progress);

  // Stage 3: Rolling Cloud Sea & Foreground Promontory (0.37 -> 0.74)
  const cloudsFarReveal = smoothstep(0.37, 0.58, progress);
  const cloudsMidReveal = smoothstep(0.42, 0.65, progress);
  const cloudsNearReveal = smoothstep(0.48, 0.70, progress);

  const foregroundRockInk = smoothstep(0.51, 0.67, progress);
  const foregroundRockReveal = smoothstep(0.54, 0.71, progress);
  const grassSprout = easeOutCubic(smoothstep(0.58, 0.74, progress));

  // Stage 4: Wind Awakening & Seamless Handoff (0.63 -> 1.00)
  const windmillStructureInk = smoothstep(0.45, 0.63, progress);
  const windmillRamp = smoothstep(0.63, 0.94, progress);
  const clothRamp = smoothstep(0.63, 0.90, progress);
  const gliderEnter = easeOutCubic(smoothstep(0.66, 0.96, progress));
  const atmospherePolish = smoothstep(0.70, 1.0, progress);
  const lifeBlend = smoothstep(0.65, 1.0, progress);

  return {
    progress,
    stageId,
    stageLabel,
    paperVisible,
    skyWash,
    skyGlowBloom,
    farSpireInk,
    farSpireFill,
    farCliffInk,
    farCliffFill,
    mainRockInk,
    mainRockFill,
    archAndStairsInk,
    archAndStairsFill,
    citadelCrownInk,
    citadelCrownFill,
    scaffoldingAndBridgesInk,
    scaffoldingAndBridgesFill,
    cloudsFarReveal,
    cloudsMidReveal,
    cloudsNearReveal,
    foregroundRockReveal,
    foregroundRockInk,
    grassSprout,
    windmillStructureInk,
    windmillRamp,
    clothRamp,
    gliderEnter,
    atmospherePolish,
    lifeBlend,
  };
}
