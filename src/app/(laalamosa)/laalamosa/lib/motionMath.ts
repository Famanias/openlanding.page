export type ParallaxStrength = 'none' | 'subtle' | 'medium' | 'dramatic';

export interface MagneticOffset {
  x: number;
  y: number;
}

export interface ParallaxConfig {
  /** Vertical travel percent range [startPercent, endPercent] applied to inner media */
  yRange: [string, string];
  /** Minimum scale required so vertical drift never reveals frame edges */
  overscanScale: number;
}

/**
 * Computes a clamped magnetic pull offset in pixels for a pointer inside a button's rect.
 * Keeps displacement gentle so interactive targets never dodge the user's click.
 */
export function clampMagneticOffset(params: {
  pointerX: number;
  pointerY: number;
  rectLeft: number;
  rectTop: number;
  rectWidth: number;
  rectHeight: number;
  maxPullPx?: number;
  pullFactor?: number;
}): MagneticOffset {
  const {
    pointerX,
    pointerY,
    rectLeft,
    rectTop,
    rectWidth,
    rectHeight,
    maxPullPx = 6,
    pullFactor = 0.22,
  } = params;

  if (rectWidth <= 0 || rectHeight <= 0 || maxPullPx <= 0) {
    return { x: 0, y: 0 };
  }

  const centerX = rectLeft + rectWidth / 2;
  const centerY = rectTop + rectHeight / 2;
  const rawX = (pointerX - centerX) * pullFactor;
  const rawY = (pointerY - centerY) * pullFactor;

  const clamp = (val: number, limit: number) => Math.max(-limit, Math.min(limit, val));

  return {
    x: Number(clamp(rawX, maxPullPx).toFixed(2)),
    y: Number(clamp(rawY, maxPullPx).toFixed(2)),
  };
}

/**
 * Returns guaranteed edge-safe parallax vertical drift range and matching overscan scale.
 * Overscan is always >= 1 + (2 * maxDriftPercent / 100) + safety margin so images never gap.
 */
export function computeParallaxRange(
  strength: ParallaxStrength,
  reducedMotion = false,
): ParallaxConfig {
  if (reducedMotion || strength === 'none') {
    return {
      yRange: ['0%', '0%'],
      overscanScale: 1,
    };
  }

  if (strength === 'subtle') {
    return {
      yRange: ['-5%', '5%'],
      overscanScale: 1.12,
    };
  }

  if (strength === 'medium') {
    return {
      yRange: ['-9%', '9%'],
      overscanScale: 1.2,
    };
  }

  // dramatic
  return {
    yRange: ['-13%', '13%'],
    overscanScale: 1.28,
  };
}

/**
 * Splits a headline string into balanced rhythmic phrase chunks for masked line-by-line reveals.
 * Preserves natural word boundaries without breaking individual words.
 */
export function splitHeadlineChunks(text: string, wordsPerChunk = 3): string[] {
  const words = text.trim().split(/\s+/).filter(Boolean);
  if (words.length === 0) return [];
  const step = Math.max(1, Math.floor(wordsPerChunk));

  const chunks: string[] = [];
  for (let i = 0; i < words.length; i += step) {
    chunks.push(words.slice(i, i + step).join(' '));
  }

  // Prevent a trailing single-word orphan chunk when there are multiple chunks
  if (chunks.length >= 2) {
    const lastWords = chunks[chunks.length - 1].split(' ');
    if (lastWords.length === 1) {
      const last = chunks.pop()!;
      chunks[chunks.length - 1] = `${chunks[chunks.length - 1]} ${last}`;
    }
  }

  return chunks;
}
