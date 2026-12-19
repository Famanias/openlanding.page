import { DerivedHerbariumPalette, RGB } from './palette';
import { createRng, fbm2D } from './prng';
import { LOGICAL_HEIGHT, LOGICAL_WIDTH } from './types';

export interface PrecomputedPaperField {
  width: number;
  height: number;
  tone: Float32Array;
  edge: Float32Array;
  grain: Float32Array;
  specks: Array<{ x: number; y: number; r: number; alpha: number }>;
}

export interface CachedCyanotypeTextures {
  paperCanvas: HTMLCanvasElement;
  veilDarkCanvas: HTMLCanvasElement;
  veilLightCanvas: HTMLCanvasElement;
}

function rgbaStr([r, g, b]: RGB, alpha: number): string {
  return `rgba(${r}, ${g}, ${b}, ${alpha.toFixed(3)})`;
}

function paintRadialSprite(
  canvas: HTMLCanvasElement,
  innerColor: string,
  outerColor: string
): void {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const size = canvas.width;
  const half = size * 0.5;
  ctx.clearRect(0, 0, size, size);
  const grad = ctx.createRadialGradient(half, half, size * 0.06, half, half, half);
  grad.addColorStop(0, innerColor);
  grad.addColorStop(1, outerColor);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);
}

/**
 * Computes the deterministic multi-scale photographic paper heightfield,
 * brushed emulsion border mask, fine analog grain, and dust specks ONCE on mount.
 * Subsequent dual-color palette changes re-tint the paper in ~3ms without recomputing FBM noise.
 */
export function createPrecomputedPaperField(): PrecomputedPaperField {
  const width = 480;
  const height = 270;
  const total = width * height;
  const tone = new Float32Array(total);
  const edge = new Float32Array(total);
  const grain = new Float32Array(total);

  const rng = createRng(184309);

  for (let y = 0; y < height; y++) {
    const ny = y / height;
    for (let x = 0; x < width; x++) {
      const nx = x / width;

      const broadCloud = fbm2D(nx * 3.2, ny * 2.1, 41, 4);
      const mediumWash = fbm2D(nx * 9.5 + 3.1, ny * 6.2 - 1.4, 87, 3);
      const finePaper = fbm2D(nx * 46, ny * 28, 133, 2);

      const diagGlow = Math.max(0, nx * 0.65 + ny * 0.55 - 0.35);

      const topEdgeDist = ny * 450;
      const leftEdgeDist = nx * 800;
      const rightEdgeDist = (1 - nx) * 800;
      const edgeNoise = fbm2D(nx * 11, ny * 11, 211, 3);
      const brushStreak = fbm2D(nx * 4.5, ny * 26, 317, 2);

      let edgeWash = 0;
      const topBrushDepth = 16 + edgeNoise * 28 + Math.pow(1 - nx, 1.5) * 24 + brushStreak * 10;
      if (topEdgeDist < topBrushDepth) {
        const k = 1 - topEdgeDist / topBrushDepth;
        edgeWash = Math.max(edgeWash, Math.pow(k, 1.8) * 0.48);
      }

      const sideDepth = 9 + edgeNoise * 14;
      if (leftEdgeDist < sideDepth) {
        const k = 1 - leftEdgeDist / sideDepth;
        edgeWash = Math.max(edgeWash, Math.pow(k, 1.7) * 0.52);
      }
      if (rightEdgeDist < sideDepth) {
        const k = 1 - rightEdgeDist / sideDepth;
        edgeWash = Math.max(edgeWash, Math.pow(k, 1.7) * 0.44);
      }

      const uldx = nx - 0.27;
      const uldy = ny - 0.35;
      const deepPocket = Math.exp(-(uldx * uldx * 4.0 + uldy * uldy * 4.8)) * 0.28;

      const idx = y * width + x;
      tone[idx] =
        0.42 * (broadCloud - 0.5) +
        0.22 * (mediumWash - 0.5) +
        0.09 * (finePaper - 0.5) +
        diagGlow * 0.28 -
        deepPocket;
      edge[idx] = edgeWash;
      grain[idx] = (rng() - 0.5) * 13;
    }
  }

  const speckRng = createRng(99417);
  const specks: PrecomputedPaperField['specks'] = [];
  for (let i = 0; i < 150; i++) {
    specks.push({
      x: speckRng() * LOGICAL_WIDTH,
      y: speckRng() * LOGICAL_HEIGHT,
      r: 0.4 + speckRng() * 1.15,
      alpha: 0.14 + speckRng() * 0.34,
    });
  }

  return { width, height, tone, edge, grain, specks };
}

/**
 * Allocates reusable offscreen canvases for the cyanotype paper base and atmospheric exposure veils.
 */
export function allocateCyanotypeTextures(): CachedCyanotypeTextures {
  const paperCanvas = document.createElement('canvas');
  paperCanvas.width = LOGICAL_WIDTH;
  paperCanvas.height = LOGICAL_HEIGHT;

  const veilDarkCanvas = document.createElement('canvas');
  veilDarkCanvas.width = 128;
  veilDarkCanvas.height = 128;

  const veilLightCanvas = document.createElement('canvas');
  veilLightCanvas.width = 128;
  veilLightCanvas.height = 128;

  return { paperCanvas, veilDarkCanvas, veilLightCanvas };
}

/**
 * Fast real-time re-tinting of the precomputed photographic paper field and exposure veils
 * for any dual-color palette. Designed to run smoothly while dragging the color wheel.
 */
export function tintCyanotypeTextures(
  field: PrecomputedPaperField,
  textures: CachedCyanotypeTextures,
  palette: DerivedHerbariumPalette,
  scratchCanvas: HTMLCanvasElement
): void {
  const { width, height, tone, edge, grain, specks } = field;

  if (scratchCanvas.width !== width || scratchCanvas.height !== height) {
    scratchCanvas.width = width;
    scratchCanvas.height = height;
  }

  const rawCtx = scratchCanvas.getContext('2d');
  if (rawCtx) {
    const img = rawCtx.createImageData(width, height);
    const data = img.data;

    const [br, bg, bb] = palette.paperBase;
    const [lr, lg, lb] = palette.paperLift;
    const [er, eg, eb] = palette.paperEdge;

    // Delta vectors for tone modulation and brushed border wash
    const dToneR = (lr - br) * 1.65;
    const dToneG = (lg - bg) * 1.65;
    const dToneB = (lb - bb) * 1.65;

    const dEdgeR = (er - br) * 1.95;
    const dEdgeG = (eg - bg) * 1.95;
    const dEdgeB = (eb - bb) * 1.95;

    const total = width * height;
    for (let i = 0; i < total; i++) {
      const t = tone[i];
      const e = edge[i];
      const g = grain[i];

      let r = br + t * dToneR + e * dEdgeR + g * 0.72;
      let gr = bg + t * dToneG + e * dEdgeG + g * 0.85;
      let b = bb + t * dToneB + e * dEdgeB + g;

      r = r < 0 ? 0 : r > 255 ? 255 : r;
      gr = gr < 0 ? 0 : gr > 255 ? 255 : gr;
      b = b < 0 ? 0 : b > 255 ? 255 : b;

      const p = i * 4;
      data[p] = r;
      data[p + 1] = gr;
      data[p + 2] = b;
      data[p + 3] = 255;
    }

    rawCtx.putImageData(img, 0, 0);
  }

  const pCtx = textures.paperCanvas.getContext('2d');
  if (pCtx) {
    pCtx.imageSmoothingEnabled = true;
    pCtx.drawImage(scratchCanvas, 0, 0, LOGICAL_WIDTH, LOGICAL_HEIGHT);

    // Subtle deep chemical pooling in upper-left negative space
    const deepGrad = pCtx.createRadialGradient(420, 290, 40, 420, 290, 560);
    deepGrad.addColorStop(0, rgbaStr(palette.paperDeep, 0.26));
    deepGrad.addColorStop(0.65, rgbaStr(palette.paperDeep, 0.08));
    deepGrad.addColorStop(1, rgbaStr(palette.paperDeep, 0));
    pCtx.fillStyle = deepGrad;
    pCtx.fillRect(0, 0, LOGICAL_WIDTH, LOGICAL_HEIGHT);

    // Soft photographic lift behind dense lower-right flora
    const liftGrad = pCtx.createRadialGradient(1260, 680, 90, 1220, 660, 640);
    liftGrad.addColorStop(0, rgbaStr(palette.paperLift, 0.22));
    liftGrad.addColorStop(0.55, rgbaStr(palette.paperLift, 0.09));
    liftGrad.addColorStop(1, rgbaStr(palette.paperLift, 0));
    pCtx.fillStyle = liftGrad;
    pCtx.fillRect(0, 0, LOGICAL_WIDTH, LOGICAL_HEIGHT);

    // Pre-baked contact-print edge vignette
    const vignette = pCtx.createRadialGradient(
      LOGICAL_WIDTH * 0.52,
      LOGICAL_HEIGHT * 0.52,
      LOGICAL_WIDTH * 0.36,
      LOGICAL_WIDTH * 0.5,
      LOGICAL_HEIGHT * 0.5,
      LOGICAL_WIDTH * 0.68
    );
    vignette.addColorStop(0, rgbaStr(palette.paperVignette, 0));
    vignette.addColorStop(1, rgbaStr(palette.paperVignette, 0.22));
    pCtx.fillStyle = vignette;
    pCtx.fillRect(0, 0, LOGICAL_WIDTH, LOGICAL_HEIGHT);

    // Delicate analog chemical specks
    for (let i = 0; i < specks.length; i++) {
      const sp = specks[i];
      pCtx.fillStyle = rgbaStr(palette.speckColor, sp.alpha);
      pCtx.beginPath();
      pCtx.arc(sp.x, sp.y, sp.r, 0, Math.PI * 2);
      pCtx.fill();
    }
  }

  paintRadialSprite(
    textures.veilDarkCanvas,
    rgbaStr(palette.paperDeep, 1),
    rgbaStr(palette.paperDeep, 0)
  );
  paintRadialSprite(
    textures.veilLightCanvas,
    rgbaStr(palette.paperLift, 1),
    rgbaStr(palette.paperBase, 0)
  );
}
