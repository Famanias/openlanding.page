// Shared retro-futuristic screen-print palette, color blending, deterministic PRNG, and viewport mapping

export const PALETTE = {
  parchmentSky: '#F3E5C2',
  parchmentWarm: '#EDD7AA',
  horizonPeach: '#E4A870',
  atmosphericAmber: '#D98B4E',
  vermilionSun: '#E7471D',
  vermilionDeep: '#D63D17',
  burntOrange: '#CB592B',
  sunlitCopper: '#DF7A3E',
  rustRed: '#8B3727',
  midRust: '#6A2B21',
  deepBrown: '#38231E',
  darkUmber: '#241714',
  nearBlack: '#141312',
  inkBlack: '#100E0D',
  activeSignal: '#FF4925',
  signalCore: '#FFE0A3',
  windowAmber: '#F59B42',
  windowHot: '#FFD485',
  cloudLight: '#F3DCBA',
  cloudMid: '#E9B98A',
  cloudShadow: '#D78852',
  trainSteel: '#26201E',
  trainRoof: '#3E302A',
  trainHighlight: '#D97B43',
  railSteel: '#E69F63',
  railDark: '#1C1513',
} as const;

export const SCENE_WIDTH = 1920;
export const SCENE_HEIGHT = 1080;

export interface Rgb {
  r: number;
  g: number;
  b: number;
}

export function hexToRgb(hex: string): Rgb {
  const clean = hex.replace('#', '');
  const n = parseInt(clean, 16);
  return {
    r: (n >> 16) & 255,
    g: (n >> 8) & 255,
    b: n & 255,
  };
}

export function lerpColor(hexA: string, hexB: string, t: number): string {
  const clamped = Math.max(0, Math.min(1, t));
  const a = hexToRgb(hexA);
  const b = hexToRgb(hexB);
  const r = Math.round(a.r + (b.r - a.r) * clamped);
  const g = Math.round(a.g + (b.g - a.g) * clamped);
  const bl = Math.round(a.b + (b.b - a.b) * clamped);
  return `rgb(${r},${g},${bl})`;
}

export function rgba(hex: string, alpha: number): string {
  const { r, g, b } = hexToRgb(hex);
  const a = Math.max(0, Math.min(1, alpha));
  return `rgba(${r},${g},${b},${a.toFixed(3)})`;
}

export function clamp(val: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, val));
}

export function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

export function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = clamp((x - edge0) / (edge1 - edge0), 0, 1);
  return t * t * (3 - 2 * t);
}

/** Deterministic Mulberry32 PRNG for reproducible architectural ink detail */
export function createRng(seed: number): () => number {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export interface ViewportTransform {
  /** Scale factor converting canonical 1920x1080 scene coordinates to CSS pixels */
  scale: number;
  /** X offset in CSS pixels */
  offsetX: number;
  /** Y offset in CSS pixels */
  offsetY: number;
  /** Visible scene bounds in canonical 1920x1080 space */
  visibleMinX: number;
  visibleMaxX: number;
  visibleMinY: number;
  visibleMaxY: number;
  isPortrait: boolean;
}

/**
 * Computes an edge-to-edge uniform scale transform without stretching or letterboxing.
 * On desktop/ultrawide (aspect >= 16:9 or near it), uses standard cover centered on the hero composition.
 * On portrait/mobile screens, shifts the focal center slightly right-of-center (x ~ 1030) so both
 * the monumental vermilion sun AND the sweeping elevated S-curve railway + trains stay framed together.
 */
export function computeViewportTransform(
  viewportWidth: number,
  viewportHeight: number
): ViewportTransform {
  const w = Math.max(1, viewportWidth);
  const h = Math.max(1, viewportHeight);
  const scaleX = w / SCENE_WIDTH;
  const scaleY = h / SCENE_HEIGHT;
  const scale = Math.max(scaleX, scaleY);
  const isPortrait = h > w * 1.05;

  // Center on hero sun + S-curve railway in portrait; exact center on landscape
  const focalSceneX = isPortrait ? 1050 : SCENE_WIDTH * 0.5;
  const focalSceneY = isPortrait ? 550 : SCENE_HEIGHT * 0.5;

  let offsetX = w * 0.5 - focalSceneX * scale;
  let offsetY = h * 0.5 - focalSceneY * scale;

  // Clamp offsets so the 1920x1080 canvas always covers the viewport edge-to-edge with zero margins
  const minOffsetX = w - SCENE_WIDTH * scale;
  const minOffsetY = h - SCENE_HEIGHT * scale;
  offsetX = clamp(offsetX, minOffsetX, 0);
  offsetY = clamp(offsetY, minOffsetY, 0);

  return {
    scale,
    offsetX,
    offsetY,
    visibleMinX: -offsetX / scale,
    visibleMaxX: (w - offsetX) / scale,
    visibleMinY: -offsetY / scale,
    visibleMaxY: (h - offsetY) / scale,
    isPortrait,
  };
}
