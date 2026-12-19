import { CyanotypeTone } from './types';

export type RGB = [number, number, number];

export interface HSV {
  /** Hue in degrees [0, 360) */
  h: number;
  /** Saturation in [0, 1] */
  s: number;
  /** Value (brightness) in [0, 1] */
  v: number;
}

export interface DualColorTheme {
  paperHex: string;
  floraHex: string;
}

export interface TonePalette {
  rim: RGB;
  core: RGB;
  stem: RGB;
  vein: RGB;
  halo: RGB;
}

export interface DerivedHerbariumPalette {
  paperHex: string;
  floraHex: string;
  paperBase: RGB;
  paperDeep: RGB;
  paperLift: RGB;
  paperEdge: RGB;
  paperVignette: RGB;
  speckColor: RGB;
  tones: Record<CyanotypeTone, TonePalette>;
}

export interface ColorPreset {
  id: string;
  name: string;
  paperHex: string;
  floraHex: string;
}

export const DEFAULT_DUAL_THEME: DualColorTheme = {
  paperHex: '#102F50',
  floraHex: '#E6EFDF',
};

export const HERBARIUM_PRESETS: ColorPreset[] = [
  { id: 'cyanotype', name: 'Cyanotype', paperHex: '#102F50', floraHex: '#E6EFDF' },
  { id: 'vandyke', name: 'Sepia', paperHex: '#3A2317', floraHex: '#F3E5CF' },
  { id: 'anthotype', name: 'Forest', paperHex: '#123529', floraHex: '#E2EFE0' },
  { id: 'nocturne', name: 'Plum', paperHex: '#2C1838', floraHex: '#F0E4EE' },
  { id: 'inverted', name: 'Parchment', paperHex: '#EBE5D8', floraHex: '#1A2D42' },
];

export function clamp(value: number, min: number, max: number): number {
  return value < min ? min : value > max ? max : value;
}

export function hexToRgb(hex: string): RGB {
  const cleaned = hex.trim().replace(/^#/, '');
  const full =
    cleaned.length === 3
      ? cleaned
          .split('')
          .map((ch) => ch + ch)
          .join('')
      : cleaned;

  if (!/^[0-9a-fA-F]{6}$/.test(full)) {
    return [16, 47, 80];
  }

  return [
    parseInt(full.slice(0, 2), 16),
    parseInt(full.slice(2, 4), 16),
    parseInt(full.slice(4, 6), 16),
  ];
}

export function rgbToHex([r, g, b]: RGB): string {
  const toByte = (n: number) =>
    Math.round(clamp(n, 0, 255))
      .toString(16)
      .padStart(2, '0')
      .toUpperCase();
  return `#${toByte(r)}${toByte(g)}${toByte(b)}`;
}

export function rgbToHsv([r, g, b]: RGB): HSV {
  const rn = clamp(r, 0, 255) / 255;
  const gn = clamp(g, 0, 255) / 255;
  const bn = clamp(b, 0, 255) / 255;

  const max = Math.max(rn, gn, bn);
  const min = Math.min(rn, gn, bn);
  const delta = max - min;

  let h = 0;
  if (delta > 1e-6) {
    if (max === rn) {
      h = 60 * (((gn - bn) / delta) % 6);
    } else if (max === gn) {
      h = 60 * ((bn - rn) / delta + 2);
    } else {
      h = 60 * ((rn - gn) / delta + 4);
    }
  }
  if (h < 0) h += 360;

  const s = max > 1e-6 ? delta / max : 0;
  return { h, s, v: max };
}

export function hsvToRgb({ h, s, v }: HSV): RGB {
  const hue = ((h % 360) + 360) % 360;
  const sat = clamp(s, 0, 1);
  const val = clamp(v, 0, 1);

  const c = val * sat;
  const x = c * (1 - Math.abs(((hue / 60) % 2) - 1));
  const m = val - c;

  let r1 = 0;
  let g1 = 0;
  let b1 = 0;

  if (hue < 60) {
    [r1, g1, b1] = [c, x, 0];
  } else if (hue < 120) {
    [r1, g1, b1] = [x, c, 0];
  } else if (hue < 180) {
    [r1, g1, b1] = [0, c, x];
  } else if (hue < 240) {
    [r1, g1, b1] = [0, x, c];
  } else if (hue < 300) {
    [r1, g1, b1] = [x, 0, c];
  } else {
    [r1, g1, b1] = [c, 0, x];
  }

  return [
    Math.round((r1 + m) * 255),
    Math.round((g1 + m) * 255),
    Math.round((b1 + m) * 255),
  ];
}

export function mixRgb(a: RGB, b: RGB, t: number): RGB {
  const k = clamp(t, 0, 1);
  return [
    Math.round(a[0] + (b[0] - a[0]) * k),
    Math.round(a[1] + (b[1] - a[1]) * k),
    Math.round(a[2] + (b[2] - a[2]) * k),
  ];
}

export function relativeLuminance([r, g, b]: RGB): number {
  return (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;
}

/**
 * Converts a point relative to a color wheel's center into Hue [0..360) and Saturation [0..1].
 */
export function wheelPointToHueSat(
  dx: number,
  dy: number,
  radius: number
): { h: number; s: number } {
  const dist = Math.hypot(dx, dy);
  const s = clamp(dist / Math.max(1, radius), 0, 1);
  let deg = (Math.atan2(dy, dx) * 180) / Math.PI;
  if (deg < 0) deg += 360;
  return { h: deg, s };
}

/**
 * Converts Hue [0..360) and Saturation [0..1] back to (dx, dy) offsets from wheel center.
 */
export function hueSatToWheelPoint(
  h: number,
  s: number,
  radius: number
): { dx: number; dy: number } {
  const rad = (h * Math.PI) / 180;
  const dist = clamp(s, 0, 1) * radius;
  return {
    dx: Math.cos(rad) * dist,
    dy: Math.sin(rad) * dist,
  };
}

/**
 * Derives a complete photographic photogram color system (paper emulsion tones,
 * brushed edges, exposure halos, and all 4 botanical depth tones) from any
 * dual-color (paperHex, floraHex) pair.
 */
export function deriveHerbariumPalette(theme: DualColorTheme): DerivedHerbariumPalette {
  const paperBase = hexToRgb(theme.paperHex);
  const floraBase = hexToRgb(theme.floraHex);
  const isLightPaper = relativeLuminance(paperBase) > relativeLuminance(floraBase);

  // Subtle paper emulsion tonal shifts (works seamlessly for both dark-ground cyanotypes and light-ground positive prints)
  const paperDeep = isLightPaper
    ? mixRgb(paperBase, [255, 255, 255], 0.16)
    : mixRgb(paperBase, [0, 0, 0], 0.34);

  const paperLift = mixRgb(paperBase, floraBase, 0.18);
  const paperEdge = mixRgb(paperBase, floraBase, isLightPaper ? 0.24 : 0.46);
  const paperVignette = isLightPaper
    ? mixRgb(paperBase, floraBase, 0.22)
    : mixRgb(paperBase, [0, 0, 0], 0.52);

  const speckColor = mixRgb(paperBase, floraBase, 0.78);

  // Calibrated intermediate photogram exposure ramp between paperBase and floraBase
  const midBright = mixRgb(paperBase, floraBase, 0.86);
  const paleRim = mixRgb(paperBase, floraBase, 0.76);
  const paleCore = mixRgb(paperBase, floraBase, 0.58);
  const dustyRim = mixRgb(paperBase, floraBase, 0.49);
  const dustyCore = mixRgb(paperBase, floraBase, 0.33);
  const ghostRim = mixRgb(paperBase, floraBase, 0.39);
  const ghostCore = mixRgb(paperBase, floraBase, 0.23);

  const tones: Record<CyanotypeTone, TonePalette> = {
    ivory: {
      rim: floraBase,
      core: midBright,
      stem: mixRgb(paperBase, floraBase, 0.91),
      vein: mixRgb(paperBase, floraBase, 0.2),
      halo: mixRgb(paperBase, floraBase, 0.68),
    },
    paleCyan: {
      rim: paleRim,
      core: paleCore,
      stem: mixRgb(paperBase, floraBase, 0.7),
      vein: mixRgb(paperBase, floraBase, 0.12),
      halo: mixRgb(paperBase, floraBase, 0.5),
    },
    dustyBlue: {
      rim: dustyRim,
      core: dustyCore,
      stem: mixRgb(paperBase, floraBase, 0.44),
      vein: mixRgb(paperBase, floraBase, 0.08),
      halo: mixRgb(paperBase, floraBase, 0.36),
    },
    ghostBlue: {
      rim: ghostRim,
      core: ghostCore,
      stem: mixRgb(paperBase, floraBase, 0.33),
      vein: mixRgb(paperBase, floraBase, 0.06),
      halo: mixRgb(paperBase, floraBase, 0.28),
    },
  };

  return {
    paperHex: rgbToHex(paperBase),
    floraHex: rgbToHex(floraBase),
    paperBase,
    paperDeep,
    paperLift,
    paperEdge,
    paperVignette,
    speckColor,
    tones,
  };
}
