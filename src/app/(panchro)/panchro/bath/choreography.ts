export type BathBeatId = "load" | "develop" | "wash" | "scan";

export type BathBeatSpec = {
  id: BathBeatId;
  index: 0 | 1 | 2 | 3;
  code: string;
  label: string;
  eyebrow: string;
  headline: string;
  note: string;
  start: number;
  end: number;
  isLight: boolean;
};

export const TOTAL_BATH_FRAMES = 24;

export const BATH_BEATS: readonly BathBeatSpec[] = [
  {
    id: "load",
    index: 0,
    code: "00A",
    label: "LOAD",
    eyebrow: "Chicago · 35mm & 120 Mail-In Lab",
    headline: "Shoot it.\nMail it.",
    note: "Hand-loaded in total darkness onto steel spirals.",
    start: 0,
    end: 0.25,
    isLight: false,
  },
  {
    id: "develop",
    index: 1,
    code: "01A",
    label: "DEVELOP",
    eyebrow: "C-41 · B&W · ECN-2",
    headline: "Run at\n38.0 °C.",
    note: "Fresh chemistry. Measured agitation. Zero shortcuts.",
    start: 0.25,
    end: 0.52,
    isLight: false,
  },
  {
    id: "wash",
    index: 2,
    code: "02A",
    label: "WASH",
    eyebrow: "Safelight → 5000K Daylight",
    headline: "Pulled\nclean.",
    note: "Squeegeed flat and dried in filtered air.",
    start: 0.52,
    end: 0.77,
    isLight: true,
  },
  {
    id: "scan",
    index: 3,
    code: "03A",
    label: "SCAN",
    eyebrow: "Archival 16-Bit TIFF & Proofs",
    headline: "Back in\ntwo days.",
    note: "Color-balanced on a calibrated 5000K lightbox.",
    start: 0.77,
    end: 1.0,
    isLight: true,
  },
];

export type BathFrameState = {
  progress: number;
  frameIndex: number; // 1..24
  beatIndex: 0 | 1 | 2 | 3;
  beat: BathBeatSpec;
  /** 0 = deep ruby darkroom (#180605), 1 = 5000K archival lightbox (#F6F3EC) */
  roomLightness: number;
  isLightHeader: boolean;
  /** 0..1 film-strip vertical travel fraction */
  stripShift: number;
  /** simulated chemistry temperature displayed during development */
  tempC: string;
  /** simulated process timer string MM:SS */
  timerText: string;
  /** opacity [0..1] for each beat copy overlay */
  beatOpacities: [number, number, number, number];
  /** vertical pixel translate for subtle parallax handoff */
  beatOffsets: [number, number, number, number];
  /** film-edge frame stamp e.g. 00A..36A */
  frameStamp: string;
  /** subtle optical shutter flash strength near wash threshold */
  shutterPulse: number;
};

function clamp01(v: number): number {
  if (!Number.isFinite(v)) return 0;
  return Math.max(0, Math.min(1, v));
}

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = clamp01((x - edge0) / (edge1 - edge0));
  return t * t * (3 - 2 * t);
}

function formatClock(totalSeconds: number): string {
  const clamped = Math.max(0, Math.round(totalSeconds));
  const m = Math.floor(clamped / 60);
  const s = clamped % 60;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

export function sampleBathProgress(rawProgress: number): BathFrameState {
  const progress = clamp01(rawProgress);
  const frameIndex = Math.min(
    TOTAL_BATH_FRAMES,
    Math.max(1, Math.round(1 + progress * (TOTAL_BATH_FRAMES - 1))),
  );

  let beatIndex: 0 | 1 | 2 | 3 = 0;
  if (progress >= 0.77) beatIndex = 3;
  else if (progress >= 0.52) beatIndex = 2;
  else if (progress >= 0.25) beatIndex = 1;

  const beat = BATH_BEATS[beatIndex];

  // Smooth optical transition from ruby darkroom to 5000K lightbox between 0.48 and 0.68
  const roomLightness = smoothstep(0.48, 0.68, progress);
  const isLightHeader = roomLightness >= 0.55;

  // Temperature settles at 38.0°C during chemistry, cools toward 20.0°C wash
  let tempVal = 21.0;
  if (progress < 0.22) {
    tempVal = 21.0 + smoothstep(0.05, 0.22, progress) * 17.0;
  } else if (progress <= 0.52) {
    tempVal = 38.0;
  } else {
    tempVal = 38.0 - smoothstep(0.52, 0.85, progress) * 16.0;
  }

  const timerText = formatClock(progress * 195); // 03:15 classic C-41 dev cycle
  const frameNum = Math.round(progress * 36);
  const frameStamp = `${String(frameNum).padStart(2, "0")}A`;

  // Beat overlay crossfade windows with crisp dwell time
  const windows: Array<[number, number, number, number]> = [
    [0.0, 0.0, 0.18, 0.25],
    [0.21, 0.28, 0.45, 0.52],
    [0.49, 0.56, 0.71, 0.77],
    [0.74, 0.81, 1.0, 1.0],
  ];

  const beatOpacities: [number, number, number, number] = [0, 0, 0, 0];
  const beatOffsets: [number, number, number, number] = [0, 0, 0, 0];

  for (let i = 0; i < 4; i++) {
    const [fadeInStart, fadeInEnd, fadeOutStart, fadeOutEnd] = windows[i];
    let op = 1;
    if (i > 0 && progress < fadeInEnd) {
      op = smoothstep(fadeInStart, fadeInEnd, progress);
    } else if (i < 3 && progress > fadeOutStart) {
      op = 1 - smoothstep(fadeOutStart, fadeOutEnd, progress);
    }
    if (progress < fadeInStart && i > 0) op = 0;
    if (progress > fadeOutEnd && i < 3) op = 0;
    beatOpacities[i] = Number(op.toFixed(4));

    // Gentle vertical glide in/out
    const enterShift = i === 0 ? 0 : (1 - smoothstep(fadeInStart, fadeInEnd, progress)) * 22;
    const exitShift = i === 3 ? 0 : smoothstep(fadeOutStart, fadeOutEnd, progress) * -22;
    beatOffsets[i] = Number((enterShift + exitShift).toFixed(2));
  }

  // Subtle peak highlight as darkroom door opens into 5000K lightbox
  const distFromDoor = Math.abs(progress - 0.57);
  const shutterPulse = distFromDoor < 0.09 ? Number((1 - distFromDoor / 0.09).toFixed(3)) : 0;

  return {
    progress,
    frameIndex,
    beatIndex,
    beat,
    roomLightness: Number(roomLightness.toFixed(4)),
    isLightHeader,
    stripShift: Number(progress.toFixed(4)),
    tempC: `${tempVal.toFixed(1)} °C`,
    timerText,
    beatOpacities,
    beatOffsets,
    frameStamp,
    shutterPulse,
  };
}
