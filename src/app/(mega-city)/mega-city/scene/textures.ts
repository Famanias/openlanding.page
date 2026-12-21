// Procedural vintage screen-print textures, halftone dot patterns, crosshatching,
// and hand-inked architectural drawing primitives.

import { createRng, PALETTE, rgba } from './palette';

export interface PrintPatterns {
  paperGrain: CanvasPattern | null;
  halftoneDark: CanvasPattern | null;
  halftoneWarm: CanvasPattern | null;
  hatchDiag: CanvasPattern | null;
  hatchCross: CanvasPattern | null;
  ribVertical: CanvasPattern | null;
}

export function createPrintPatterns(ctx: CanvasRenderingContext2D): PrintPatterns {
  const rng = createRng(948271);

  // 1. Subtle vintage screen-print paper fiber & stipple grain tile (160x160)
  const grainCanvas = document.createElement('canvas');
  grainCanvas.width = 160;
  grainCanvas.height = 160;
  const gCtx = grainCanvas.getContext('2d');
  if (gCtx) {
    const img = gCtx.createImageData(160, 160);
    const data = img.data;
    for (let i = 0; i < data.length; i += 4) {
      const n = rng();
      if (n > 0.72) {
        // Warm parchment fleck
        data[i] = 244;
        data[i + 1] = 226;
        data[i + 2] = 188;
        data[i + 3] = Math.floor((n - 0.72) * 58);
      } else if (n < 0.24) {
        // Deep sepia ink fleck
        data[i] = 28;
        data[i + 1] = 17;
        data[i + 2] = 14;
        data[i + 3] = Math.floor((0.24 - n) * 80);
      }
    }
    gCtx.putImageData(img, 0, 0);
    // Faint horizontal paper fibers
    gCtx.strokeStyle = 'rgba(42, 24, 18, 0.045)';
    gCtx.lineWidth = 0.7;
    for (let f = 0; f < 34; f++) {
      const fx = rng() * 160;
      const fy = rng() * 160;
      const len = 8 + rng() * 24;
      gCtx.beginPath();
      gCtx.moveTo(fx, fy);
      gCtx.lineTo(fx + len, fy + (rng() - 0.5) * 3);
      gCtx.stroke();
    }
  }

  // 2. Staggered halftone dot screen (dark ink shadow)
  const htDark = document.createElement('canvas');
  htDark.width = 10;
  htDark.height = 10;
  const hdCtx = htDark.getContext('2d');
  if (hdCtx) {
    hdCtx.fillStyle = rgba(PALETTE.inkBlack, 0.22);
    hdCtx.beginPath();
    hdCtx.arc(2.5, 2.5, 1.15, 0, Math.PI * 2);
    hdCtx.arc(7.5, 7.5, 1.15, 0, Math.PI * 2);
    hdCtx.fill();
  }

  // 3. Warm rust halftone screen (mid-distance atmospheric shading)
  const htWarm = document.createElement('canvas');
  htWarm.width = 8;
  htWarm.height = 8;
  const hwCtx = htWarm.getContext('2d');
  if (hwCtx) {
    hwCtx.fillStyle = rgba(PALETTE.rustRed, 0.2);
    hwCtx.beginPath();
    hwCtx.arc(2, 2, 0.95, 0, Math.PI * 2);
    hwCtx.arc(6, 6, 0.95, 0, Math.PI * 2);
    hwCtx.fill();
  }

  // 4. Fine architectural 45-degree ink hatching
  const hatch1 = document.createElement('canvas');
  hatch1.width = 12;
  hatch1.height = 12;
  const h1Ctx = hatch1.getContext('2d');
  if (h1Ctx) {
    h1Ctx.strokeStyle = rgba(PALETTE.inkBlack, 0.34);
    h1Ctx.lineWidth = 0.95;
    h1Ctx.beginPath();
    h1Ctx.moveTo(-2, 10);
    h1Ctx.lineTo(10, -2);
    h1Ctx.moveTo(2, 14);
    h1Ctx.lineTo(14, 2);
    h1Ctx.stroke();
  }

  // 5. Dense crosshatching for near-black foreground industrial shadow faces
  const hatch2 = document.createElement('canvas');
  hatch2.width = 10;
  hatch2.height = 10;
  const h2Ctx = hatch2.getContext('2d');
  if (h2Ctx) {
    h2Ctx.strokeStyle = rgba(PALETTE.inkBlack, 0.44);
    h2Ctx.lineWidth = 0.85;
    h2Ctx.beginPath();
    h2Ctx.moveTo(0, 10);
    h2Ctx.lineTo(10, 0);
    h2Ctx.moveTo(0, 0);
    h2Ctx.lineTo(10, 10);
    h2Ctx.stroke();
  }

  // 6. Corrugated vertical industrial cladding ribs
  const rib = document.createElement('canvas');
  rib.width = 8;
  rib.height = 16;
  const rCtx = rib.getContext('2d');
  if (rCtx) {
    rCtx.strokeStyle = rgba(PALETTE.inkBlack, 0.32);
    rCtx.lineWidth = 1.1;
    rCtx.beginPath();
    rCtx.moveTo(2, 0);
    rCtx.lineTo(2, 16);
    rCtx.stroke();
    rCtx.strokeStyle = rgba(PALETTE.sunlitCopper, 0.14);
    rCtx.beginPath();
    rCtx.moveTo(3.5, 0);
    rCtx.lineTo(3.5, 16);
    rCtx.stroke();
  }

  return {
    paperGrain: ctx.createPattern(grainCanvas, 'repeat'),
    halftoneDark: ctx.createPattern(htDark, 'repeat'),
    halftoneWarm: ctx.createPattern(htWarm, 'repeat'),
    hatchDiag: ctx.createPattern(hatch1, 'repeat'),
    hatchCross: ctx.createPattern(hatch2, 'repeat'),
    ribVertical: ctx.createPattern(rib, 'repeat'),
  };
}

/** Draws a crisp architectural ink polygon with optional hatch shading and hand-drawn weight */
export function drawInkedPolygon(
  ctx: CanvasRenderingContext2D,
  pts: Array<[number, number]>,
  fillStyle: string | CanvasGradient,
  strokeStyle: string = PALETTE.inkBlack,
  lineWidth = 1.6,
  overlayPattern: CanvasPattern | null = null
): void {
  if (pts.length < 3) return;
  ctx.beginPath();
  ctx.moveTo(pts[0][0], pts[0][1]);
  for (let i = 1; i < pts.length; i++) {
    ctx.lineTo(pts[i][0], pts[i][1]);
  }
  ctx.closePath();
  ctx.fillStyle = fillStyle;
  ctx.fill();
  if (overlayPattern) {
    ctx.fillStyle = overlayPattern;
    ctx.fill();
  }
  if (lineWidth > 0) {
    ctx.strokeStyle = strokeStyle;
    ctx.lineWidth = lineWidth;
    ctx.lineJoin = 'miter';
    ctx.stroke();
  }
}

/** Draws an architectural steel X-braced lattice truss girder between two points */
export function drawHorizontalTruss(
  ctx: CanvasRenderingContext2D,
  x1: number,
  x2: number,
  y: number,
  height: number,
  bays: number,
  fillDark: string,
  litColor: string,
  strokeWidth = 1.5
): void {
  const left = Math.min(x1, x2);
  const width = Math.abs(x2 - x1);
  if (width < 4 || bays < 1) return;
  const bayW = width / bays;

  // Top sunlit deck chord
  ctx.fillStyle = litColor;
  ctx.fillRect(left, y, width, Math.max(2.5, height * 0.2));
  // Bottom shadow chord
  ctx.fillStyle = fillDark;
  ctx.fillRect(left, y + height * 0.82, width, Math.max(2.5, height * 0.22));

  // Cross-bracing steel diagonals and verticals
  ctx.strokeStyle = fillDark;
  ctx.lineWidth = strokeWidth;
  ctx.beginPath();
  for (let i = 0; i <= bays; i++) {
    const bx = left + i * bayW;
    ctx.moveTo(bx, y + height * 0.15);
    ctx.lineTo(bx, y + height * 0.9);
    if (i < bays) {
      const nx = left + (i + 1) * bayW;
      ctx.moveTo(bx, y + height * 0.16);
      ctx.lineTo(nx, y + height * 0.86);
      ctx.moveTo(nx, y + height * 0.16);
      ctx.lineTo(bx, y + height * 0.86);
    }
  }
  ctx.stroke();

  // Crisp top and bottom outer ink lines
  ctx.strokeStyle = PALETTE.inkBlack;
  ctx.lineWidth = Math.max(1.2, strokeWidth);
  ctx.beginPath();
  ctx.moveTo(left, y);
  ctx.lineTo(left + width, y);
  ctx.moveTo(left, y + height * 0.22);
  ctx.lineTo(left + width, y + height * 0.22);
  ctx.moveTo(left, y + height);
  ctx.lineTo(left + width, y + height);
  ctx.stroke();
}

/** Draws a vertical X-braced steel lattice support tower */
export function drawVerticalLatticeTower(
  ctx: CanvasRenderingContext2D,
  x: number,
  topY: number,
  bottomY: number,
  topWidth: number,
  bottomWidth: number,
  bays: number,
  inkColor: string,
  highlightColor: string,
  lineWidth = 1.6
): void {
  const h = bottomY - topY;
  if (h <= 4 || bays < 1) return;

  const getLeft = (t: number) => x - (topWidth + (bottomWidth - topWidth) * t) * 0.5;
  const getRight = (t: number) => x + (topWidth + (bottomWidth - topWidth) * t) * 0.5;

  // Sunlit side strut highlight
  ctx.strokeStyle = highlightColor;
  ctx.lineWidth = lineWidth * 1.45;
  ctx.beginPath();
  ctx.moveTo(getLeft(0) + 1.2, topY);
  ctx.lineTo(getLeft(1) + 1.2, bottomY);
  ctx.stroke();

  // Primary ink truss frame + X-diagonals
  ctx.strokeStyle = inkColor;
  ctx.lineWidth = lineWidth;
  ctx.beginPath();
  ctx.moveTo(getLeft(0), topY);
  ctx.lineTo(getLeft(1), bottomY);
  ctx.moveTo(getRight(0), topY);
  ctx.lineTo(getRight(1), bottomY);

  for (let i = 0; i < bays; i++) {
    const t0 = i / bays;
    const t1 = (i + 1) / bays;
    const y0 = topY + h * t0;
    const y1 = topY + h * t1;
    const l0 = getLeft(t0);
    const r0 = getRight(t0);
    const l1 = getLeft(t1);
    const r1 = getRight(t1);

    ctx.moveTo(l0, y0);
    ctx.lineTo(r0, y0);
    ctx.moveTo(l0, y0);
    ctx.lineTo(r1, y1);
    ctx.moveTo(r0, y0);
    ctx.lineTo(l1, y1);
  }
  ctx.moveTo(getLeft(1), bottomY);
  ctx.lineTo(getRight(1), bottomY);
  ctx.stroke();
}

/**
 * Draws an oversized ribbed curved industrial duct/pipe with cylindrical burnt-orange highlight,
 * shadow side, ink outline, and bolted collar flanges.
 */
export function drawIndustrialPipe(
  ctx: CanvasRenderingContext2D,
  points: Array<[number, number]>,
  radius: number,
  sunOnRight: boolean,
  flangeIndices: number[] = []
): void {
  if (points.length < 2) return;

  const strokePath = () => {
    ctx.beginPath();
    ctx.moveTo(points[0][0], points[0][1]);
    for (let i = 1; i < points.length - 1; i++) {
      const mx = (points[i][0] + points[i + 1][0]) * 0.5;
      const my = (points[i][1] + points[i + 1][1]) * 0.5;
      ctx.quadraticCurveTo(points[i][0], points[i][1], mx, my);
    }
    const last = points[points.length - 1];
    ctx.lineTo(last[0], last[1]);
  };

  ctx.save();
  ctx.lineCap = 'butt';
  ctx.lineJoin = 'round';

  // 1. Thick outer ink silhouette
  strokePath();
  ctx.strokeStyle = PALETTE.inkBlack;
  ctx.lineWidth = radius * 2 + 5.5;
  ctx.stroke();

  // 2. Deep industrial umber base pipe body
  strokePath();
  ctx.strokeStyle = PALETTE.deepBrown;
  ctx.lineWidth = radius * 2;
  ctx.stroke();

  // 3. Burnt orange mid-tone shifted toward sun
  const dir = sunOnRight ? 1 : -1;
  ctx.save();
  ctx.translate(dir * radius * 0.24, -radius * 0.14);
  strokePath();
  ctx.strokeStyle = PALETTE.burntOrange;
  ctx.lineWidth = radius * 1.18;
  ctx.stroke();
  ctx.restore();

  // 4. Crisp sunlit copper highlight strip
  ctx.save();
  ctx.translate(dir * radius * 0.44, -radius * 0.22);
  strokePath();
  ctx.strokeStyle = PALETTE.sunlitCopper;
  ctx.lineWidth = Math.max(2.5, radius * 0.34);
  ctx.stroke();
  ctx.restore();

  // 5. Shadow-side deep near-black crescent line
  ctx.save();
  ctx.translate(-dir * radius * 0.56, radius * 0.2);
  strokePath();
  ctx.strokeStyle = PALETTE.nearBlack;
  ctx.lineWidth = Math.max(3, radius * 0.62);
  ctx.stroke();
  ctx.restore();

  // 6. Bolted collar flange rings at specified segment stations
  for (const idx of flangeIndices) {
    if (idx <= 0 || idx >= points.length) continue;
    const prev = points[idx - 1];
    const curr = points[idx];
    const dx = curr[0] - prev[0];
    const dy = curr[1] - prev[1];
    const len = Math.hypot(dx, dy) || 1;
    const nx = -dy / len;
    const ny = dx / len;
    const rCollar = radius * 1.14;

    ctx.strokeStyle = PALETTE.inkBlack;
    ctx.lineWidth = 8.5;
    ctx.beginPath();
    ctx.moveTo(curr[0] - nx * rCollar, curr[1] - ny * rCollar);
    ctx.lineTo(curr[0] + nx * rCollar, curr[1] + ny * rCollar);
    ctx.stroke();

    ctx.strokeStyle = PALETTE.burntOrange;
    ctx.lineWidth = 3.2;
    ctx.beginPath();
    ctx.moveTo(curr[0] - nx * (rCollar * 0.85), curr[1] - ny * (rCollar * 0.85));
    ctx.lineTo(curr[0] + nx * (rCollar * 0.85), curr[1] + ny * (rCollar * 0.85));
    ctx.stroke();
  }

  ctx.restore();
}
