'use client';

export type BootAlphaBbox = readonly [number, number, number, number];

export interface BootFitInput {
  bbox: BootAlphaBbox;
  imgWidth: number;
  imgHeight: number;
  shaftScale: number;
}

export interface BootFitBox {
  /** Tight cropped box width (% of shared stage container width) */
  boxWidthPct: number;
  /** Tight cropped box height (% of shared stage container height) */
  boxHeightPct: number;
  /** Horizontal centering offset (% of shared stage container width) */
  boxLeftPct: number;
  /** Shared sole floor line offset (always 0 so all Vibram lug soles align) */
  boxBottomPct: number;
  /** Natural image scaled width (% of tight cropped box) */
  imgWidthPct: number;
  /** Natural image scaled height (% of tight cropped box) */
  imgHeightPct: number;
  /** Horizontal crop shift (% of tight cropped box) */
  imgLeftPct: number;
  /** Vertical crop shift (% of tight cropped box) */
  imgTopPct: number;
  /** Tight content aspect ratio (width / height) */
  contentAspectRatio: number;
}

export interface RectLike {
  left: number;
  top: number;
  width: number;
  height: number;
}

export interface BezierFlightKeyframe {
  offset: number;
  dx: number;
  dy: number;
  scale: number;
  rotateDeg: number;
  opacity: number;
  transform: string;
}

export interface ParallaxStepResult {
  mx: number;
  my: number;
  settled: boolean;
  bootTransform: string;
}

function round4(n: number): number {
  return Math.round(n * 10000) / 10000;
}

/**
 * Computes the minimum shared container aspect ratio (width / height) needed so every
 * transparent boot cut-out fits at its exact relative shaftScale while resting on bottom: 0.
 */
export function computeSharedMaxAspectRatio(items: readonly BootFitInput[]): number {
  let maxAr = 1;
  for (const item of items) {
    const [x0, y0, x1, y1] = item.bbox;
    const cw = Math.max(1e-4, (x1 - x0) * item.imgWidth);
    const ch = Math.max(1e-4, (y1 - y0) * item.imgHeight);
    const neededAr = (cw / ch) * item.shaftScale;
    if (neededAr > maxAr) {
      maxAr = neededAr;
    }
  }
  return Math.ceil(maxAr * 10000) / 10000;
}

/**
 * Computes distortion-free sole-baseline containment coordinates for a transparent boot cut-out.
 * Guarantees every boot's lowest non-transparent sole pixel sits at bottom: 0 while preserving
 * natural image proportions and relative shaft height (10" > 8" > 6").
 */
export function computeFitBox(
  bbox: BootAlphaBbox,
  imgW: number,
  imgH: number,
  boxAr: number,
  shaftScale: number,
): BootFitBox {
  const [x0, y0, x1, y1] = bbox;
  const bw = Math.max(1e-4, x1 - x0);
  const bh = Math.max(1e-4, y1 - y0);
  const safeBoxAr = Math.max(0.1, boxAr);
  const safeShaftScale = Math.max(0.1, Math.min(1, shaftScale));

  const contentAr = (bw * imgW) / (bh * imgH);
  const effectiveHeightRatio = Math.min(safeShaftScale, safeBoxAr / contentAr);

  const boxHeightPct = effectiveHeightRatio * 100;
  const boxWidthPct = ((effectiveHeightRatio * contentAr) / safeBoxAr) * 100;
  const boxLeftPct = (100 - boxWidthPct) / 2;

  const imgWidthPct = 100 / bw;
  const imgHeightPct = 100 / bh;
  const imgLeftPct = -(x0 / bw) * 100;
  const imgTopPct = -(y0 / bh) * 100;

  return {
    boxWidthPct: round4(boxWidthPct),
    boxHeightPct: round4(boxHeightPct),
    boxLeftPct: round4(boxLeftPct),
    boxBottomPct: 0,
    imgWidthPct: round4(imgWidthPct),
    imgHeightPct: round4(imgHeightPct),
    imgLeftPct: round4(imgLeftPct),
    imgTopPct: round4(imgTopPct),
    contentAspectRatio: round4(contentAr),
  };
}

/**
 * Computes a balanced giant split-word scale factor (<= 1) so long names such as
 * "Builder / Pro" and "Over / Lander" hold consistent visual span with "Hot / Shot".
 */
export function computeGiantWordScale(left: string, right: string, refUnits = 8.4): number {
  const glyphWidth = (ch: string): number => {
    if ('ilI1″\''.includes(ch)) return 0.55;
    if ('mwMW'.includes(ch)) return 1.25;
    return 1;
  };
  const combined = `${left}${right}`;
  let units = 0;
  for (const ch of combined) {
    units += glyphWidth(ch);
  }
  if (units <= 0) return 1;
  return round4(Math.min(1, refUnits / units));
}

/**
 * Generates 17 quadratic Bezier flight keyframes from the stage boot to the bag target.
 * controlX = midX + 0.1 * dx, controlY = min(startY, endY) - 140,
 * scale 1 -> 0.12, rotate 0 -> -14deg, fading out over the final 10%.
 */
export function computeBezierFlightKeyframes(
  startRect: RectLike,
  endRect: RectLike,
  steps = 16,
): BezierFlightKeyframe[] {
  const count = Math.max(2, Math.floor(steps));
  const sx = startRect.left + startRect.width / 2;
  const sy = startRect.top + startRect.height / 2;
  const ex = endRect.left + endRect.width / 2;
  const ey = endRect.top + endRect.height / 2;

  const dxTotal = ex - sx;
  const cx = (sx + ex) / 2 + 0.1 * dxTotal;
  const cy = Math.min(sy, ey) - 140;

  const frames: BezierFlightKeyframe[] = [];
  for (let i = 0; i <= count; i += 1) {
    const t = i / count;
    const inv = 1 - t;
    const x = inv * inv * sx + 2 * inv * t * cx + t * t * ex;
    const y = inv * inv * sy + 2 * inv * t * cy + t * t * ey;

    const dx = round4(x - sx);
    const dy = round4(y - sy);
    const scale = round4(1 + (0.12 - 1) * t);
    const rotateDeg = round4(-14 * t);
    const opacity = t <= 0.9 ? 1 : round4(Math.max(0, 1 - (t - 0.9) / 0.1));

    frames.push({
      offset: round4(t),
      dx,
      dy,
      scale,
      rotateDeg,
      opacity,
      transform: `translate3d(${dx}px, ${dy}px, 0) scale(${scale}) rotate(${rotateDeg}deg)`,
    });
  }
  return frames;
}

/**
 * Advances fine-pointer parallax and grounded 3D boot tilt by one damped step.
 * Keeps vertical Y translation strictly 0 so the boot stays planted on its sole.
 */
export function computeParallaxStep(
  currentX: number,
  currentY: number,
  targetX: number,
  targetY: number,
  ease = 0.07,
): ParallaxStepResult {
  const clampedTx = Math.max(-1, Math.min(1, targetX));
  const clampedTy = Math.max(-1, Math.min(1, targetY));

  let mx = currentX + (clampedTx - currentX) * ease;
  let my = currentY + (clampedTy - currentY) * ease;

  const settled = Math.abs(clampedTx - mx) < 0.0015 && Math.abs(clampedTy - my) < 0.0015;
  if (settled) {
    mx = clampedTx;
    my = clampedTy;
  }

  const txPx = round4(mx * 6);
  const ryDeg = round4(mx * 7);
  const rxDeg = round4(-my * 4);

  return {
    mx: round4(mx),
    my: round4(my),
    settled,
    bootTransform: `translate3d(${txPx}px, 0px, 0px) rotateY(${ryDeg}deg) rotateX(${rxDeg}deg)`,
  };
}

/**
 * Computes perimeter parallax layer offset for a given depth factor d.
 */
export function computeLayerParallaxTransform(mx: number, my: number, depth: number): string {
  const px = round4(-mx * depth);
  const py = round4(-my * depth * 0.6);
  return `translate3d(${px}px, ${py}px, 0px)`;
}

/**
 * Steps build index cleanly within bounds (supports non-wrapping arrow bounds or wrap).
 */
export function resolveNextBuildIndex(
  currentIndex: number,
  delta: -1 | 1,
  total: number,
  wrap = true,
): number {
  if (total <= 1) return 0;
  if (wrap) {
    return (currentIndex + delta + total) % total;
  }
  return Math.max(0, Math.min(total - 1, currentIndex + delta));
}

/**
 * Ensures the active build stays within the currently filtered build set.
 */
export function resolveFilteredActiveBuild<T extends string>(
  activeBuildId: T,
  filteredIds: readonly T[],
): T {
  if (filteredIds.length === 0) return activeBuildId;
  return filteredIds.includes(activeBuildId) ? activeBuildId : filteredIds[0];
}

export interface CarouselSlotPose {
  offset: number;
  xUnits: number;
  yPx: number;
  scale: number;
  opacity: number;
  zIndex: number;
  interactive: boolean;
}

/**
 * Computes shortest signed circular offset of `index` relative to `activeIndex`
 * so the selected boot is always at offset 0 (dead center) flanked symmetrically.
 */
export function computeCircularOffset(
  index: number,
  activeIndex: number,
  total: number,
): number {
  if (total <= 1) return 0;
  let diff = (((index - activeIndex) % total) + total) % total;
  if (diff > Math.floor(total / 2)) {
    diff -= total;
  }
  return diff;
}

/**
 * Computes deterministic carousel position, scale, depth, and visibility for a signed slot offset.
 * Offset 0 is always centered and enlarged; ±1..±4 flank smoothly outward; |offset| >= 5 stays hidden off-edge.
 */
export function computeCarouselSlotPose(offset: number): CarouselSlotPose {
  const abs = Math.abs(offset);
  const sign = offset < 0 ? -1 : offset > 0 ? 1 : 0;

  if (abs === 0) {
    return {
      offset,
      xUnits: 0,
      yPx: -4,
      scale: 1.42,
      opacity: 1,
      zIndex: 10,
      interactive: true,
    };
  }
  if (abs === 1) {
    return {
      offset,
      xUnits: sign * 1.32,
      yPx: 0,
      scale: 1.02,
      opacity: 0.86,
      zIndex: 8,
      interactive: true,
    };
  }
  if (abs === 2) {
    return {
      offset,
      xUnits: sign * 2.38,
      yPx: 0,
      scale: 0.9,
      opacity: 0.72,
      zIndex: 6,
      interactive: true,
    };
  }
  if (abs === 3) {
    return {
      offset,
      xUnits: sign * 3.32,
      yPx: 0,
      scale: 0.8,
      opacity: 0.56,
      zIndex: 4,
      interactive: true,
    };
  }
  if (abs === 4) {
    return {
      offset,
      xUnits: sign * 4.16,
      yPx: 0,
      scale: 0.7,
      opacity: 0.36,
      zIndex: 2,
      interactive: true,
    };
  }
  return {
    offset,
    xUnits: round4(sign * (4.16 + (abs - 4) * 0.78)),
    yPx: 0,
    scale: 0.6,
    opacity: 0,
    zIndex: 1,
    interactive: false,
  };
}
