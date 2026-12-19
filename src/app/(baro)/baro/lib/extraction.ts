export type RoastProfileId = 'light' | 'medium' | 'dark';

export interface RoastPreset {
  id: RoastProfileId;
  label: string;
  originSample: string;
  recommendedTempC: number;
  recommendedPreInfusionSec: number;
  recommendedGrindMicrons: number;
  doseGrams: number;
  targetYieldGrams: number;
}

export const ROAST_PRESETS: Record<RoastProfileId, RoastPreset> = {
  light: {
    id: 'light',
    label: 'Light Nordic',
    originSample: 'Washed Yirgacheffe · Ethiopia',
    recommendedTempC: 94.5,
    recommendedPreInfusionSec: 6,
    recommendedGrindMicrons: 220,
    doseGrams: 18.0,
    targetYieldGrams: 40.0,
  },
  medium: {
    id: 'medium',
    label: 'Medium Omni',
    originSample: 'Huila Pink Bourbon · Colombia',
    recommendedTempC: 93.0,
    recommendedPreInfusionSec: 4,
    recommendedGrindMicrons: 250,
    doseGrams: 18.0,
    targetYieldGrams: 36.0,
  },
  dark: {
    id: 'dark',
    label: 'Dark Italian',
    originSample: 'Sul de Minas Blend · Brazil',
    recommendedTempC: 90.0,
    recommendedPreInfusionSec: 2,
    recommendedGrindMicrons: 280,
    doseGrams: 18.0,
    targetYieldGrams: 31.0,
  },
};

export interface ExtractionInput {
  roast: RoastProfileId;
  tempC: number;
  preInfusionSec: number;
  grindMicrons: number;
}

export interface CurvePoint {
  timeSec: number;
  pressureBar: number;
  flowMlS: number;
}

export type ExtractionStatus = 'Under-Extracted' | 'Dialed In' | 'Over-Extracted';

export interface ExtractionResult {
  shotTimeSec: number;
  doseGrams: number;
  yieldGrams: number;
  ratioLabel: string;
  peakBar: number;
  status: ExtractionStatus;
  flavorProfile: string;
  cremaRichness: number; // 0.35 - 1.0
  curve: CurvePoint[];
}

export function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

export function computeExtractionProfile(input: ExtractionInput): ExtractionResult {
  const preset = ROAST_PRESETS[input.roast];
  const tempC = clamp(input.tempC, 88.0, 96.0);
  const preInfusionSec = clamp(Math.round(input.preInfusionSec), 0, 8);
  const grindMicrons = clamp(input.grindMicrons, 180, 340);

  // Baseline grind delta relative to roast sweet-spot (finer = slower shot, coarser = faster shot)
  const grindDelta = preset.recommendedGrindMicrons - grindMicrons; // positive if finer
  const tempDelta = tempC - preset.recommendedTempC;

  // Compute realistic extraction duration (seconds)
  const baseBrewTime = input.roast === 'light' ? 24.5 : input.roast === 'medium' ? 24.2 : 24.8;
  const grindTimeShift = grindDelta * 0.135; // ~1.35s per 10um
  const rawShotTime = baseBrewTime + preInfusionSec + grindTimeShift - tempDelta * 0.35;
  const shotTimeSec = Number(clamp(rawShotTime, 15.0, 44.0).toFixed(1));

  // Yield adjusts slightly with flow resistance (coarser yields a bit higher before cutoff)
  const yieldShift = -grindDelta * 0.055 + preInfusionSec * 0.15;
  const yieldGrams = Number(clamp(preset.targetYieldGrams + yieldShift, 24.0, 50.0).toFixed(1));

  const ratioVal = Number((yieldGrams / preset.doseGrams).toFixed(1));
  const ratioLabel = `1:${ratioVal.toFixed(1)} · ${yieldGrams.toFixed(1)} g`;

  // Rotary pump holds 9.0 bar cleanly unless grind is too coarse to build full puck resistance
  const resistancePenalty = grindMicrons > 305 ? (grindMicrons - 305) * 0.045 : 0;
  const peakBar = Number(clamp(9.0 - resistancePenalty, 6.8, 9.0).toFixed(1));

  // Extraction balance evaluation combining time, temp, and grind
  const extractionIndex =
    (shotTimeSec - 28.0) * 0.65 + (tempC - preset.recommendedTempC) * 1.45;

  let status: ExtractionStatus = 'Dialed In';
  if (extractionIndex < -4.5) {
    status = 'Under-Extracted';
  } else if (extractionIndex > 5.2) {
    status = 'Over-Extracted';
  }

  let flavorProfile: string;
  if (status === 'Under-Extracted') {
    flavorProfile =
      input.roast === 'light'
        ? 'Sharp Lime Acidity · Thin Body'
        : 'Bright Tartness · Fast Crema';
  } else if (status === 'Over-Extracted') {
    flavorProfile =
      input.roast === 'dark'
        ? 'Charred Cacao · Dry Finish'
        : 'Astringent Bitterness · Heavy Tannin';
  } else {
    if (input.roast === 'light') {
      flavorProfile = 'Bergamot Honey · Silky Clarity';
    } else if (input.roast === 'medium') {
      flavorProfile = 'Sweet Caramel · Velvet Crema';
    } else {
      flavorProfile = 'Toasted Hazelnut · Syrupy Crema';
    }
  }

  const cremaBase = input.roast === 'dark' ? 0.96 : input.roast === 'medium' ? 0.84 : 0.66;
  const cremaRichness = Number(
    clamp(cremaBase - Math.abs(extractionIndex) * 0.03, 0.35, 1.0).toFixed(2)
  );

  // Sample 64 curve points across the shot duration for smooth canvas rendering
  const steps = 64;
  const curve: CurvePoint[] = [];
  const avgFlow = yieldGrams / Math.max(1, shotTimeSec - preInfusionSec * 0.5);

  for (let i = 0; i <= steps; i++) {
    const t = (i / steps) * shotTimeSec;
    let pressureBar = 0;
    let flowMlS = 0;

    if (preInfusionSec > 0 && t <= preInfusionSec) {
      // Soft 2.2-bar rotary line-pressure soak
      const pFrac = t / preInfusionSec;
      pressureBar = 2.2 * (1 - Math.exp(-4.2 * pFrac));
      flowMlS = 0.25 + 0.35 * pFrac;
    } else {
      const brewT = t - preInfusionSec;
      const brewDur = Math.max(1, shotTimeSec - preInfusionSec);
      const rampDur = 2.2;
      const tailStart = brewDur - 2.4;

      if (brewT < rampDur) {
        const r = brewT / rampDur;
        const startBar = preInfusionSec > 0 ? 2.2 : 0.0;
        pressureBar = startBar + (peakBar - startBar) * (1 - Math.pow(1 - r, 3));
        flowMlS = 0.55 + (avgFlow * 0.85 - 0.55) * r;
      } else if (brewT > tailStart) {
        const d = clamp((brewT - tailStart) / 2.4, 0, 1);
        pressureBar = peakBar * (1 - d * 0.82);
        flowMlS = avgFlow * (1.18 - d * 0.88);
      } else {
        // Stable flat 9-bar rotary plateau with slight natural puck erosion increasing flow
        const midFrac = (brewT - rampDur) / Math.max(1, tailStart - rampDur);
        pressureBar = peakBar - midFrac * 0.12;
        flowMlS = avgFlow * (0.88 + midFrac * 0.32);
      }
    }

    curve.push({
      timeSec: Number(t.toFixed(2)),
      pressureBar: Number(clamp(pressureBar, 0, 10).toFixed(2)),
      flowMlS: Number(clamp(flowMlS, 0, 4.5).toFixed(2)),
    });
  }

  return {
    shotTimeSec,
    doseGrams: preset.doseGrams,
    yieldGrams,
    ratioLabel,
    peakBar,
    status,
    flavorProfile,
    cremaRichness,
    curve,
  };
}

export interface ScrollTelemetry {
  pressureBar: number;
  timerSec: number;
  yieldGrams: number;
  tempC: number;
  phaseLabel: string;
}

export function computeScrollTelemetry(scrollProgress: number): ScrollTelemetry {
  const p = clamp(scrollProgress, 0, 1);

  // Pressure climbs smoothly from 0.0 bar during pre-infusion (0..0.18) to locked 9.0 bar by 0.32
  let pressureBar: number;
  if (p < 0.02) {
    pressureBar = 0.0;
  } else if (p < 0.16) {
    pressureBar = (p / 0.16) * 2.4;
  } else if (p < 0.32) {
    const ramp = (p - 0.16) / 0.16;
    pressureBar = 2.4 + (9.0 - 2.4) * (1 - Math.pow(1 - ramp, 2.4));
  } else {
    pressureBar = 9.0;
  }

  const timerSec = p * 28.0;
  // Yield starts flowing after initial 4-second pre-infusion (p > 0.14)
  const yieldProgress = p <= 0.14 ? 0 : (p - 0.14) / 0.86;
  const yieldGrams = Math.pow(yieldProgress, 1.08) * 36.0;

  let phaseLabel = 'Standby · Ready';
  if (p >= 0.02 && p < 0.16) {
    phaseLabel = 'Pre-Infusion Soak';
  } else if (p >= 0.16 && p < 0.32) {
    phaseLabel = 'Pressurizing to 9 Bar';
  } else if (p >= 0.32 && p < 0.94) {
    phaseLabel = '9-Bar Extraction';
  } else if (p >= 0.94) {
    phaseLabel = 'Shot Complete · Crema Locked';
  }

  return {
    pressureBar: Number(pressureBar.toFixed(1)),
    timerSec: Number(timerSec.toFixed(1)),
    yieldGrams: Number(yieldGrams.toFixed(1)),
    tempC: 93.0,
    phaseLabel,
  };
}
