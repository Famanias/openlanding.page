/**
 * Pure math & ordered Bayer dithering / halftone engine
 * for the live North Atlantic twilight footer atmosphere.
 */

export const BAYER_4X4: readonly (readonly number[])[] = [
  [0, 8, 2, 10],
  [12, 4, 14, 6],
  [3, 11, 1, 9],
  [15, 7, 13, 5],
];

export interface DitherPaletteStep {
  fill: string;
  radiusScale: number;
  glyph: 'none' | 'dot' | 'square' | 'cross';
}

/**
 * Dark Pastoral Obsidian & Moss tonal ramp.
 * Kept restrained so bone-white and stone-gray footer typography
 * preserves high WCAG contrast across every region.
 */
export const SOLWAY_DITHER_PALETTE: readonly DitherPaletteStep[] = [
  { fill: 'transparent', radiusScale: 0, glyph: 'none' },
  { fill: 'rgba(92, 99, 80, 0.24)', radiusScale: 0.28, glyph: 'dot' },
  { fill: 'rgba(116, 125, 101, 0.36)', radiusScale: 0.42, glyph: 'dot' },
  { fill: 'rgba(142, 150, 128, 0.46)', radiusScale: 0.56, glyph: 'square' },
  { fill: 'rgba(184, 189, 174, 0.54)', radiusScale: 0.66, glyph: 'cross' },
];

export function getBayerThreshold(col: number, row: number): number {
  const x = ((col % 4) + 4) % 4;
  const y = ((row % 4) + 4) % 4;
  return (BAYER_4X4[y][x] + 0.5) / 16;
}

/**
 * Evaluates a layered North Atlantic mist + distant Highland ridge elevation field
 * at normalized coordinates nx in [0, 1], ny in [0, 1] (0 = top of footer, 1 = bottom).
 */
export function sampleAtmosphereField(
  nx: number,
  ny: number,
  timeSeconds: number,
  pointerX = 0.5,
  pointerY = 0.72
): number {
  // Subtle horizontal drift mimicking coastal mist moving across sea lochs
  const driftA = timeSeconds * 0.18;
  const driftB = timeSeconds * 0.11;
  const swell = timeSeconds * 0.32;

  // 1. Distant Highland ridge silhouette rising smoothly in the lower half
  const ridgeFar =
    0.58 +
    0.095 * Math.sin(nx * 5.2 + 0.8 + driftB * 0.35) +
    0.045 * Math.sin(nx * 11.4 - 1.3) +
    0.022 * Math.cos(nx * 21.0 + 0.4);

  const ridgeNear =
    0.76 +
    0.065 * Math.sin(nx * 3.9 - 0.6 - driftB * 0.2) +
    0.03 * Math.cos(nx * 9.8 + 1.7);

  // Soft silhouette band around the far horizon (northern twilight glow above the ridge)
  const horizonGlow = Math.exp(-Math.pow((ny - (ridgeFar - 0.05)) / 0.16, 2)) * 0.52;

  // Drifting sea-mist ribbons weaving through the mid-to-lower footer
  const mistWave1 =
    0.5 +
    0.5 *
      Math.sin(
        nx * 6.4 - driftA + Math.sin(ny * 5.0 + driftB) * 1.15
      );
  const mistWave2 =
    0.5 +
    0.5 *
      Math.cos(
        nx * 10.2 + driftB * 1.3 - ny * 7.5 + Math.sin(swell * 0.5) * 0.5
      );
  const mistField = (mistWave1 * 0.6 + mistWave2 * 0.4) * 0.42;

  // Lower loch / tidal contour shimmer below the near ridge
  const inNearTerrain = ny > ridgeNear ? (ny - ridgeNear) * 2.1 : 0;
  const tideRipples =
    ny > ridgeFar
      ? (0.5 + 0.5 * Math.sin(ny * 42.0 - swell + Math.sin(nx * 8.0 + driftA))) *
        0.24
      : 0;

  // Gentle pointer-reactive mist bloom (very subtle, editorial calm)
  const dx = (nx - pointerX) * 1.45;
  const dy = ny - pointerY;
  const pointerBloom = Math.exp(-(dx * dx + dy * dy) * 7.5) * 0.19;

  // Smooth vertical envelope: keeps top border near pure obsidian (#070807)
  // so footer links remain razor-sharp, opening up richly across the lower two-thirds
  const topFade = Math.min(1, Math.max(0, (ny - 0.04) / 0.34));
  const topEnvelope = topFade * topFade * (3 - 2 * topFade);

  // Combine layers into [0, 1] luminance
  const raw =
    (horizonGlow + mistField * (0.35 + ny * 0.85) + tideRipples + inNearTerrain + pointerBloom) *
    topEnvelope;

  return Math.max(0, Math.min(1, raw));
}

/**
 * Quantizes continuous luminance into discrete ordered Bayer dither palette indices.
 */
export function quantizeDitherLevel(
  intensity: number,
  col: number,
  row: number,
  paletteLength = SOLWAY_DITHER_PALETTE.length
): number {
  const clamped = Math.max(0, Math.min(1, intensity));
  const maxIndex = Math.max(1, paletteLength - 1);
  const scaled = clamped * maxIndex;
  const base = Math.floor(scaled);
  const frac = scaled - base;
  const threshold = getBayerThreshold(col, row);
  const level = frac > threshold ? base + 1 : base;
  return Math.max(0, Math.min(maxIndex, level));
}
