import { clamp, lerp, Vec2 } from '../utils/math';

export type PointTuple = readonly [number, number];

/**
 * Trace a polyline / polygon path cleanly onto Canvas2D.
 */
export function tracePoints(
  ctx: CanvasRenderingContext2D,
  points: readonly PointTuple[],
  closed = false
): void {
  if (points.length < 2) return;
  ctx.beginPath();
  ctx.moveTo(points[0][0], points[0][1]);
  for (let i = 1; i < points.length; i++) {
    ctx.lineTo(points[i][0], points[i][1]);
  }
  if (closed) {
    ctx.closePath();
  }
}

/**
 * Draws an ink stroke progressively along its true arc length (progress 0 -> 1)
 * for authentic Ligne Claire pen-drafting during the intro reveal.
 */
export function strokeProgressPath(
  ctx: CanvasRenderingContext2D,
  points: readonly PointTuple[],
  progress: number,
  options: {
    color: string;
    lineWidth: number;
    closed?: boolean;
    alpha?: number;
  }
): void {
  const p = clamp(progress, 0, 1);
  if (p <= 0.001 || points.length < 2) return;

  const { color, lineWidth, closed = false, alpha = 1 } = options;
  ctx.save();
  ctx.strokeStyle = color;
  ctx.lineWidth = lineWidth;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  if (alpha < 0.999) {
    ctx.globalAlpha *= alpha;
  }

  if (p >= 0.999) {
    tracePoints(ctx, points, closed);
    ctx.stroke();
    ctx.restore();
    return;
  }

  const pts: PointTuple[] = closed ? [...points, points[0]] : [...points];
  const segLengths: number[] = [];
  let totalLength = 0;
  for (let i = 0; i < pts.length - 1; i++) {
    const len = Math.hypot(pts[i + 1][0] - pts[i][0], pts[i + 1][1] - pts[i][1]);
    segLengths.push(len);
    totalLength += len;
  }

  if (totalLength <= 0.001) {
    ctx.restore();
    return;
  }

  const targetLength = totalLength * p;
  let accum = 0;

  ctx.beginPath();
  ctx.moveTo(pts[0][0], pts[0][1]);
  for (let i = 0; i < segLengths.length; i++) {
    const segLen = segLengths[i];
    if (accum + segLen <= targetLength) {
      ctx.lineTo(pts[i + 1][0], pts[i + 1][1]);
      accum += segLen;
    } else {
      const remain = targetLength - accum;
      const frac = segLen > 0 ? remain / segLen : 0;
      const ix = lerp(pts[i][0], pts[i + 1][0], frac);
      const iy = lerp(pts[i][1], pts[i + 1][1], frac);
      ctx.lineTo(ix, iy);
      break;
    }
  }
  ctx.stroke();
  ctx.restore();
}

/**
 * Fill a Ligne Claire gouache plane with alpha controlled by reveal wash progress.
 */
export function fillGouachePolygon(
  ctx: CanvasRenderingContext2D,
  points: readonly PointTuple[],
  fillStyle: string | CanvasGradient,
  washAlpha: number
): void {
  const a = clamp(washAlpha, 0, 1);
  if (a <= 0.002 || points.length < 3) return;
  ctx.save();
  ctx.globalAlpha *= a;
  ctx.fillStyle = fillStyle;
  tracePoints(ctx, points, true);
  ctx.fill();
  ctx.restore();
}

/**
 * Draw a filled + ink-outlined Ligne Claire polygon with independent fill wash
 * and stroke drafting progress.
 */
export function drawLigneClaireShape(
  ctx: CanvasRenderingContext2D,
  points: readonly PointTuple[],
  fillStyle: string | CanvasGradient,
  inkColor: string,
  lineWidth: number,
  inkProgress: number,
  fillProgress: number,
  closed = true
): void {
  fillGouachePolygon(ctx, points, fillStyle, fillProgress);
  strokeProgressPath(ctx, points, inkProgress, {
    color: inkColor,
    lineWidth,
    closed,
  });
}

/**
 * Draw crisp Moebius geological fissures / hatching strokes progressively.
 */
export function drawInkStrokes(
  ctx: CanvasRenderingContext2D,
  strokes: readonly (readonly PointTuple[])[],
  progress: number,
  inkColor: string,
  lineWidth: number,
  alpha = 1
): void {
  const p = clamp(progress, 0, 1);
  if (p <= 0.002 || strokes.length === 0) return;

  const n = strokes.length;
  for (let i = 0; i < n; i++) {
    const start = (i / n) * 0.55;
    const end = start + 0.45;
    const localP = clamp((p - start) / (end - start), 0, 1);
    if (localP <= 0.001) continue;
    strokeProgressPath(ctx, strokes[i], localP, {
      color: inkColor,
      lineWidth,
      closed: false,
      alpha,
    });
  }
}

/**
 * Draw a conical or pitched terracotta shingle roof with lit/shadow split and ink tile lines.
 */
export function drawConicalRoof(
  ctx: CanvasRenderingContext2D,
  apex: Vec2,
  baseLeft: Vec2,
  baseRight: Vec2,
  litColor: string,
  shadowColor: string,
  inkColor: string,
  lineWidth: number,
  inkProgress: number,
  fillProgress: number,
  shingleRows = 5
): void {
  const midX = lerp(baseLeft.x, baseRight.x, 0.56);
  const midY = lerp(baseLeft.y, baseRight.y, 0.56) + 3;

  // Lit left slope
  fillGouachePolygon(
    ctx,
    [
      [apex.x, apex.y],
      [baseLeft.x, baseLeft.y],
      [midX, midY],
    ],
    litColor,
    fillProgress
  );

  // Shaded right slope
  fillGouachePolygon(
    ctx,
    [
      [apex.x, apex.y],
      [midX, midY],
      [baseRight.x, baseRight.y],
    ],
    shadowColor,
    fillProgress
  );

  // Crisp shingle course lines
  if (inkProgress > 0.25) {
    const rowP = clamp((inkProgress - 0.25) / 0.75, 0, 1);
    ctx.save();
    ctx.strokeStyle = inkColor;
    ctx.lineWidth = Math.max(0.75, lineWidth * 0.62);
    ctx.lineCap = 'round';
    ctx.globalAlpha *= 0.65 * rowP;
    for (let r = 1; r <= shingleRows; r++) {
      const t = r / (shingleRows + 0.6);
      const lx = lerp(apex.x, baseLeft.x, t);
      const ly = lerp(apex.y, baseLeft.y, t);
      const rx = lerp(apex.x, baseRight.x, t);
      const ry = lerp(apex.y, baseRight.y, t);
      const cx = lerp(lx, rx, 0.5);
      const cy = lerp(ly, ry, 0.5) + 2.5 * t;
      ctx.beginPath();
      ctx.moveTo(lx, ly);
      ctx.quadraticCurveTo(cx, cy, rx, ry);
      ctx.stroke();
    }
    ctx.restore();
  }

  // Outer silhouette ink
  strokeProgressPath(
    ctx,
    [
      [baseLeft.x, baseLeft.y],
      [apex.x, apex.y],
      [baseRight.x, baseRight.y],
      [midX, midY],
      [baseLeft.x, baseLeft.y],
    ],
    inkProgress,
    {
      color: inkColor,
      lineWidth,
      closed: false,
    }
  );
}
