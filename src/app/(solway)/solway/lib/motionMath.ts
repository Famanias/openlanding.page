/**
 * Pure motion math, word-reveal tokenization, magnetic pull clamping,
 * and scroll-scrubbed curtain/parallax interpolation helpers.
 */

export interface EditorialSegment {
  text: string;
  italic?: boolean;
}

export interface WordToken {
  word: string;
  italic: boolean;
  index: number;
  segmentIndex: number;
  isLineBreak?: boolean;
}

export interface MagneticRect {
  left: number;
  top: number;
  width: number;
  height: number;
}

export interface Point2D {
  x: number;
  y: number;
}

/**
 * Splits structured editorial text segments into individual word tokens
 * while preserving italic emphasis and explicit line breaks.
 */
export function tokenizeEditorialSegments(
  lines: EditorialSegment[][]
): WordToken[][] {
  let globalIndex = 0;
  return lines.map((line) => {
    const tokens: WordToken[] = [];
    line.forEach((segment, segmentIndex) => {
      const words = segment.text
        .trim()
        .split(/\s+/)
        .filter((w) => w.length > 0);
      words.forEach((word) => {
        tokens.push({
          word,
          italic: Boolean(segment.italic),
          index: globalIndex,
          segmentIndex,
        });
        globalIndex += 1;
      });
    });
    return tokens;
  });
}

/**
 * Computes calm, decelerating stagger delay for word-by-word serif reveals.
 */
export function computeWordDelay(
  wordIndex: number,
  baseDelay = 0,
  step = 0.045,
  maxSpread = 0.55
): number {
  const safeIndex = Math.max(0, wordIndex);
  const offset = Math.min(maxSpread, safeIndex * step);
  return Number((baseDelay + offset).toFixed(4));
}

/**
 * Computes a clamped circular magnetic pull vector for fine-pointer controls.
 */
export function computeMagneticOffset(
  cursorX: number,
  cursorY: number,
  rect: MagneticRect,
  maxOffset = 7,
  strength = 0.28
): Point2D {
  if (rect.width <= 0 || rect.height <= 0 || maxOffset <= 0) {
    return { x: 0, y: 0 };
  }

  const centerX = rect.left + rect.width * 0.5;
  const centerY = rect.top + rect.height * 0.5;

  const rawX = (cursorX - centerX) * strength;
  const rawY = (cursorY - centerY) * strength;
  const dist = Math.hypot(rawX, rawY);

  if (dist <= 0.0001) {
    return { x: 0, y: 0 };
  }

  if (dist > maxOffset) {
    const scale = maxOffset / dist;
    return {
      x: Number((rawX * scale).toFixed(3)),
      y: Number((rawY * scale).toFixed(3)),
    };
  }

  return {
    x: Number(rawX.toFixed(3)),
    y: Number(rawY.toFixed(3)),
  };
}

/**
 * Maps scroll entry progress [0, 1] to a curtain top-inset percentage [maxInset, 0]
 * using a smooth cubic ease-out curve.
 */
export function mapScrollToCurtainInset(
  progress: number,
  maxInsetPct = 14
): number {
  const clamped = Math.max(0, Math.min(1, progress));
  // Open curtain fully by 60% of the scroll window so images settle cleanly in view
  const normalized = Math.min(1, clamped / 0.6);
  const eased = 1 - Math.pow(1 - normalized, 3);
  return Number(((1 - eased) * maxInsetPct).toFixed(3));
}

/**
 * Maps normalized viewport traversal progress [0, 1] to symmetric vertical parallax offset.
 */
export function mapScrollToParallax(
  progress: number,
  rangePx = 28
): number {
  const clamped = Math.max(0, Math.min(1, progress));
  return Number(((clamped * 2 - 1) * rangePx).toFixed(3));
}
