// Coordinated 9.5-second 5-phase cinematic introduction timeline state & phase mapping.
// Phase 1 (0.0 - 1.5s): Parchment canvas, architectural blueprint lines, paper grain, sun outline & vermilion fill.
// Phase 2 (1.5 - 3.5s): Distant skyline silhouettes, towers & antennas rising, atmospheric haze bands.
// Phase 3 (3.5 - 6.0s): Midground industrial architecture, bridges, railway piers rising & tracks extruding along curve.
// Phase 4 (6.0 - 8.0s): Foreground dark framing structures & ducts, staggered lights/windows, fans/steam, first train motion.
// Phase 5 (8.0 - 9.5s): Seamless transition into full continuous living environment (zero jump or reset).

import { clamp, smoothstep } from './palette';

export interface IntroProgress {
  /** Master normalized timeline progress 0..1 over INTRO_DURATION_SEC */
  total: number;
  /** Elapsed intro seconds 0..INTRO_DURATION_SEC */
  seconds: number;
  /** Phase 1 (0 - 1.5s): Construction blueprint lines & grain */
  blueprintAlpha: number;
  sunStroke: number;
  sunFill: number;
  cloudsReveal: number;
  /** Phase 2 (1.5 - 3.5s): Distant skyline rise & ink fill */
  distantSkylineDraw: number;
  distantSkylineFill: number;
  distantHaze: number;
  /** Phase 3 (3.5 - 6.0s): Midground architecture & sweeping railway build */
  midgroundDraw: number;
  midgroundFill: number;
  railwayPiers: number;
  railwayDeck: number;
  railwayRails: number;
  /** Phase 4 (6.0 - 8.0s): Foreground framing structures, lights, steam & trains */
  foregroundReveal: number;
  lightsActivation: number;
  machineryActivation: number;
  trainMotionFactor: number;
  /** Phase 5 (8.0 - 9.5s): Living state completion */
  livingFactor: number;
  /** Current semantic phase label for inspection/data-attributes */
  phaseName:
    | 'phase-1-first-light'
    | 'phase-2-distant-city'
    | 'phase-3-industrial-construction'
    | 'phase-4-city-activation'
    | 'phase-5-living';
  /** True once intro is 100% finished and static architectural layers can be cached */
  isComplete: boolean;
}

export const INTRO_DURATION_SEC = 9.5;

export function computeIntroProgress(seconds: number): IntroProgress {
  const s = clamp(seconds, 0, INTRO_DURATION_SEC);
  const total = s / INTRO_DURATION_SEC;

  // Blueprint grid appears quickly in Phase 1, lingers subtly during construction, then fades cleanly in Phase 5
  const blueprintIn = smoothstep(0.05, 0.7, s);
  const blueprintOut = 1 - smoothstep(6.2, 8.6, s);
  const blueprintAlpha = blueprintIn * blueprintOut;

  // Phase 1: 0.0 - 1.5s
  const sunStroke = smoothstep(0.15, 0.95, s);
  const sunFill = smoothstep(0.7, 1.55, s);
  const cloudsReveal = smoothstep(1.0, 2.3, s);

  // Phase 2: 1.5 - 3.5s
  const distantSkylineDraw = smoothstep(1.45, 2.85, s);
  const distantSkylineFill = smoothstep(2.15, 3.5, s);
  const distantHaze = smoothstep(2.0, 3.6, s);

  // Phase 3: 3.5 - 6.0s
  const midgroundDraw = smoothstep(3.35, 4.95, s);
  const midgroundFill = smoothstep(4.15, 5.75, s);
  const railwayPiers = smoothstep(3.85, 5.15, s);
  const railwayDeck = smoothstep(4.35, 5.85, s);
  const railwayRails = smoothstep(4.9, 6.2, s);

  // Phase 4: 6.0 - 8.0s
  const foregroundReveal = smoothstep(5.85, 7.35, s);
  const lightsActivation = smoothstep(6.35, 7.85, s);
  const machineryActivation = smoothstep(6.6, 8.15, s);
  const trainMotionFactor = smoothstep(6.75, 8.4, s);

  // Phase 5: 8.0 - 9.5s
  const livingFactor = smoothstep(7.9, 9.5, s);

  let phaseName: IntroProgress['phaseName'] = 'phase-5-living';
  if (s < 1.5) phaseName = 'phase-1-first-light';
  else if (s < 3.5) phaseName = 'phase-2-distant-city';
  else if (s < 6.0) phaseName = 'phase-3-industrial-construction';
  else if (s < 8.0) phaseName = 'phase-4-city-activation';

  return {
    total,
    seconds: s,
    blueprintAlpha,
    sunStroke,
    sunFill,
    cloudsReveal,
    distantSkylineDraw,
    distantSkylineFill,
    distantHaze,
    midgroundDraw,
    midgroundFill,
    railwayPiers,
    railwayDeck,
    railwayRails,
    foregroundReveal,
    lightsActivation,
    machineryActivation,
    trainMotionFactor,
    livingFactor,
    phaseName,
    isComplete: s >= INTRO_DURATION_SEC - 0.001,
  };
}

export const COMPLETE_INTRO_PROGRESS: IntroProgress = computeIntroProgress(INTRO_DURATION_SEC);
