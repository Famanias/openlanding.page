import { clamp, lerp, seededRandom } from '../utils/math';
import { WindwardPalette, hexToRgba } from '../utils/palette';

export type CloudPlaneId =
  | 'farHorizon'
  | 'upperMid'
  | 'behindSpires'
  | 'aroundSpireBase'
  | 'frontBillows';

interface CumulusPuff {
  x: number;
  y: number;
  rx: number;
  ry: number;
  bobPhase: number;
  hasCurl: boolean;
  curlSide: number;
}

interface CloudRidgeSample {
  x: number;
  y: number;
  bobPhase: number;
  isCrest: boolean;
}

interface CloudPlaneConfig {
  id: CloudPlaneId;
  tileWidth: number;
  baseY: number;
  speedPxPerSec: number;
  parallaxMultiplier: number;
  scrollMultiplier: number;
  inkWidth: number;
  bobAmplitude: number;
  valleyLiftLeft: number;
  valleyLiftRight: number;
  useFarPalette: boolean;
  shadowDepth: number;
  /** Pre-computed fused scalloped upper envelope across [0, tileWidth) — zero X-intersections! */
  ridge: CloudRidgeSample[];
  /** Tasteful Moebius tucked-puff internal crease curls */
  curls: { x: number; y: number; rx: number; ry: number; side: number; bobPhase: number }[];
  /** Subtle far-horizon strata flats */
  flats: { x: number; y: number; width: number }[];
}

interface MistWisp {
  anchorX: number;
  anchorY: number;
  width: number;
  height: number;
  phase: number;
  speed: number;
}

const TILE_WIDTH = 2400;
const SAMPLE_STEP = 18;

/**
 * Generates a periodic, seamlessly tileable fused Ligne Claire cumulus ridge.
 * By computing the exact upper envelope `min_i(puffTop(x))` across overlapping
 * cumulus domes (including wrap-around copies at +/- tileWidth), neighboring
 * puffs merge cleanly into authentic continuous Franco-Belgian cloud banks with
 * ZERO intersecting arc crossovers ("bubble lines").
 */
function buildFusedCumulusPlane(cfg: {
  id: CloudPlaneId;
  baseY: number;
  speedPxPerSec: number;
  parallaxMultiplier: number;
  scrollMultiplier: number;
  inkWidth: number;
  bobAmplitude: number;
  seed: number;
  puffCount: number;
  minRx: number;
  maxRx: number;
  minRy: number;
  maxRy: number;
  valleyLiftLeft: number;
  valleyLiftRight: number;
  useFarPalette: boolean;
  shadowDepth: number;
}): CloudPlaneConfig {
  const rand = seededRandom(cfg.seed);
  const puffs: CumulusPuff[] = [];

  // Create sculpted multi-scale cumulus clusters (large domes + flanking shoulder puffs)
  const step = TILE_WIDTH / cfg.puffCount;
  for (let i = 0; i < cfg.puffCount; i++) {
    const cx = (i * step + (rand() - 0.5) * step * 0.55 + TILE_WIDTH) % TILE_WIDTH;
    const rx = lerp(cfg.minRx, cfg.maxRx, rand());
    const ry = lerp(cfg.minRy, cfg.maxRy, rand());
    const theta = (cx / TILE_WIDTH) * Math.PI * 2;
    // Periodic macro undulation (guaranteed identical at x=0 and x=TILE_WIDTH)
    const macroWave =
      Math.sin(theta * 2 + cfg.seed * 0.3) * (cfg.maxRy * 0.38) +
      Math.cos(theta * 3 - cfg.seed * 0.7) * (cfg.maxRy * 0.24);
    const y = macroWave + (rand() - 0.5) * (cfg.maxRy * 0.26);
    const bobPhase = Math.floor(rand() * 4) * (Math.PI / 2) + theta;

    puffs.push({
      x: cx,
      y,
      rx,
      ry,
      bobPhase,
      hasCurl: rand() > 0.45,
      curlSide: rand() > 0.5 ? 1 : -1,
    });

    // Add a smaller secondary shoulder puff to create organic cauliflower cumulus clusters
    if (rand() > 0.32) {
      const sRx = rx * lerp(0.45, 0.72, rand());
      const sRy = ry * lerp(0.48, 0.74, rand());
      const dir = rand() > 0.5 ? 1 : -1;
      const sx = (cx + dir * rx * lerp(0.55, 0.88, rand()) + TILE_WIDTH) % TILE_WIDTH;
      puffs.push({
        x: sx,
        y: y + ry * lerp(0.08, 0.28, rand()),
        rx: sRx,
        ry: sRy,
        bobPhase,
        hasCurl: false,
        curlSide: dir,
      });
    }
  }

  // Sample fused upper envelope y(x) = min over all puffs (with seamless periodic wrap)
  const sampleCount = Math.floor(TILE_WIDTH / SAMPLE_STEP);
  const rawY = new Float32Array(sampleCount);
  const phases = new Float32Array(sampleCount);

  for (let s = 0; s < sampleCount; s++) {
    const x = s * SAMPLE_STEP;
    let bestY = cfg.maxRy * 0.45;
    let bestPhase = (x / TILE_WIDTH) * Math.PI * 2;

    for (let p = 0; p < puffs.length; p++) {
      const puff = puffs[p];
      // Shortest periodic horizontal distance on [0, TILE_WIDTH)
      let dx = x - puff.x;
      if (dx > TILE_WIDTH * 0.5) dx -= TILE_WIDTH;
      if (dx < -TILE_WIDTH * 0.5) dx += TILE_WIDTH;

      if (Math.abs(dx) < puff.rx) {
        const u = dx / puff.rx;
        // Slightly fuller cumulus dome profile
        const dome = Math.sqrt(Math.max(0, 1 - u * u));
        const topY = puff.y - dome * puff.ry;
        if (topY < bestY) {
          bestY = topY;
          bestPhase = puff.bobPhase;
        }
      }
    }
    rawY[s] = bestY;
    phases[s] = bestPhase;
  }

  // Light periodic smoothing pass (keeps crisp cumulus notches while removing jagged stairsteps)
  const ridge: CloudRidgeSample[] = [];
  for (let s = 0; s < sampleCount; s++) {
    const prev = rawY[(s - 1 + sampleCount) % sampleCount];
    const curr = rawY[s];
    const next = rawY[(s + 1) % sampleCount];
    const smoothY = prev * 0.2 + curr * 0.6 + next * 0.2;
    ridge.push({
      x: s * SAMPLE_STEP,
      y: smoothY,
      bobPhase: phases[s],
      isCrest: curr <= prev && curr <= next,
    });
  }

  // Build selective internal tucked-puff ink curl strokes that sit cleanly *inside* the cloud body
  const curls: CloudPlaneConfig['curls'] = [];
  for (const puff of puffs) {
    if (!puff.hasCurl) continue;
    const sampleIdx = Math.floor(((puff.x % TILE_WIDTH) + TILE_WIDTH) % TILE_WIDTH / SAMPLE_STEP) % sampleCount;
    const envY = ridge[sampleIdx].y;
    const curlY = Math.max(envY + puff.ry * 0.36, puff.y + puff.ry * 0.08);
    curls.push({
      x: puff.x + puff.curlSide * puff.rx * 0.22,
      y: curlY,
      rx: puff.rx * 0.44,
      ry: puff.ry * 0.3,
      side: puff.curlSide,
      bobPhase: puff.bobPhase,
    });
  }

  // Subtle horizontal cloud-flat shadow strokes for far horizon depth
  const flats: CloudPlaneConfig['flats'] = [];
  if (cfg.useFarPalette) {
    for (let i = 0; i < 16; i++) {
      const fx = rand() * TILE_WIDTH;
      const sampleIdx = Math.floor(fx / SAMPLE_STEP) % sampleCount;
      flats.push({
        x: fx,
        y: ridge[sampleIdx].y + lerp(16, 36, rand()),
        width: lerp(65, 165, rand()),
      });
    }
  }

  return {
    id: cfg.id,
    tileWidth: TILE_WIDTH,
    baseY: cfg.baseY,
    speedPxPerSec: cfg.speedPxPerSec,
    parallaxMultiplier: cfg.parallaxMultiplier,
    scrollMultiplier: cfg.scrollMultiplier,
    inkWidth: cfg.inkWidth,
    bobAmplitude: cfg.bobAmplitude,
    valleyLiftLeft: cfg.valleyLiftLeft,
    valleyLiftRight: cfg.valleyLiftRight,
    useFarPalette: cfg.useFarPalette,
    shadowDepth: cfg.shadowDepth,
    ridge,
    curls,
    flats,
  };
}

/**
 * 5-layer seamless horizontally wrapping Ligne Claire cumulus cloud sea.
 * Every layer drifts left-to-right (matching the prevailing wind direction of
 * the right-streaming summit pennants) with fused sculpted silhouettes and
 * authentic Moebius upper-ridge ink outlines.
 */
export class CloudSeaSystem {
  private planes: Record<CloudPlaneId, CloudPlaneConfig>;
  private offsets: Record<CloudPlaneId, number>;
  private mistWisps: MistWisp[];

  constructor() {
    this.planes = {
      farHorizon: buildFusedCumulusPlane({
        id: 'farHorizon',
        baseY: 734,
        speedPxPerSec: 4.2,
        parallaxMultiplier: 0.26,
        scrollMultiplier: 0.18,
        inkWidth: 1.0,
        bobAmplitude: 1.8,
        seed: 109,
        puffCount: 24,
        minRx: 52,
        maxRx: 122,
        minRy: 14,
        maxRy: 30,
        valleyLiftLeft: -18,
        valleyLiftRight: -8,
        useFarPalette: true,
        shadowDepth: 22,
      }),
      upperMid: buildFusedCumulusPlane({
        id: 'upperMid',
        baseY: 786,
        speedPxPerSec: 7.8,
        parallaxMultiplier: 0.4,
        scrollMultiplier: 0.34,
        inkWidth: 1.25,
        bobAmplitude: 2.6,
        seed: 211,
        puffCount: 19,
        minRx: 66,
        maxRx: 148,
        minRy: 22,
        maxRy: 44,
        valleyLiftLeft: -22,
        valleyLiftRight: -16,
        useFarPalette: true,
        shadowDepth: 32,
      }),
      behindSpires: buildFusedCumulusPlane({
        id: 'behindSpires',
        baseY: 852,
        speedPxPerSec: 12.2,
        parallaxMultiplier: 0.56,
        scrollMultiplier: 0.54,
        inkWidth: 1.5,
        bobAmplitude: 3.4,
        seed: 317,
        puffCount: 15,
        minRx: 86,
        maxRx: 185,
        minRy: 30,
        maxRy: 62,
        valleyLiftLeft: -18,
        valleyLiftRight: -52,
        useFarPalette: false,
        shadowDepth: 44,
      }),
      aroundSpireBase: buildFusedCumulusPlane({
        id: 'aroundSpireBase',
        baseY: 932,
        speedPxPerSec: 17.0,
        parallaxMultiplier: 0.78,
        scrollMultiplier: 0.82,
        inkWidth: 1.75,
        bobAmplitude: 4.2,
        seed: 431,
        puffCount: 13,
        minRx: 108,
        maxRx: 215,
        minRy: 40,
        maxRy: 80,
        valleyLiftLeft: -56,
        valleyLiftRight: -10,
        useFarPalette: false,
        shadowDepth: 56,
      }),
      frontBillows: buildFusedCumulusPlane({
        id: 'frontBillows',
        baseY: 1026,
        speedPxPerSec: 23.0,
        parallaxMultiplier: 1.0,
        scrollMultiplier: 1.18,
        inkWidth: 2.0,
        bobAmplitude: 5.0,
        seed: 547,
        puffCount: 10,
        minRx: 138,
        maxRx: 265,
        minRy: 56,
        maxRy: 118,
        valleyLiftLeft: -116,
        valleyLiftRight: 42,
        useFarPalette: false,
        shadowDepth: 72,
      }),
    };

    this.offsets = {
      farHorizon: 180,
      upperMid: 610,
      behindSpires: 940,
      aroundSpireBase: 320,
      frontBillows: 780,
    };

    this.mistWisps = [
      { anchorX: 1246, anchorY: 794, width: 118, height: 20, phase: 0.2, speed: 0.55 },
      { anchorX: 1362, anchorY: 882, width: 170, height: 26, phase: 1.9, speed: 0.42 },
      { anchorX: 1506, anchorY: 858, width: 140, height: 22, phase: 3.4, speed: 0.48 },
      { anchorX: 1648, anchorY: 760, width: 110, height: 18, phase: 4.8, speed: 0.52 },
    ];
  }

  update(dt: number, windStrength: number, lifeBlend: number): void {
    const moveFactor = Math.max(0.18, lifeBlend) * clamp(windStrength, 0.2, 2.2);
    const ids: CloudPlaneId[] = [
      'farHorizon',
      'upperMid',
      'behindSpires',
      'aroundSpireBase',
      'frontBillows',
    ];
    for (const id of ids) {
      const plane = this.planes[id];
      this.offsets[id] =
        (this.offsets[id] + plane.speedPxPerSec * moveFactor * dt) % plane.tileWidth;
    }
  }

  private evalCompLift(screenX: number, plane: CloudPlaneConfig): number {
    const normX = clamp(screenX / 1920, 0, 1);
    const leftWeight = Math.pow(1 - normX, 2.35);
    const rightWeight = Math.pow(normX, 2.35);
    return leftWeight * plane.valleyLiftLeft + rightWeight * plane.valleyLiftRight;
  }

  drawPlane(
    ctx: CanvasRenderingContext2D,
    id: CloudPlaneId,
    palette: WindwardPalette,
    time: number,
    revealProgress: number,
    parallaxX: number,
    parallaxY: number,
    scrollProgress: number
  ): void {
    const rev = clamp(revealProgress, 0, 1);
    if (rev <= 0.002) return;

    const plane = this.planes[id];
    const offset = this.offsets[id];
    const verticalEntry = (1 - rev) * 44;
    const scrollPart = scrollProgress * 44 * plane.scrollMultiplier;

    ctx.save();
    ctx.globalAlpha *= rev;

    if (rev < 0.995) {
      const sweepWidth = lerp(-120, 2240, rev);
      ctx.beginPath();
      ctx.rect(-260, 0, sweepWidth + 260, 1300);
      ctx.clip();
    }

    const px = parallaxX * plane.parallaxMultiplier;
    const py = parallaxY * plane.parallaxMultiplier + verticalEntry + scrollPart;
    ctx.translate(px, py);

    const baseShift = ((offset % plane.tileWidth) + plane.tileWidth) % plane.tileWidth;
    const startX = baseShift - plane.tileWidth;

    // Collect continuous visible ridge points across both seamless tile copies
    const pts: { x: number; y: number }[] = [];
    for (let copy = 0; copy < 2; copy++) {
      const tileOrigin = startX + copy * plane.tileWidth;
      for (let i = 0; i < plane.ridge.length; i++) {
        const s = plane.ridge[i];
        const x = tileOrigin + s.x;
        if (x < -280 || x > 2240) continue;
        const bob = Math.sin(time * 0.52 + s.bobPhase) * plane.bobAmplitude;
        const y = plane.baseY + s.y + this.evalCompLift(x, plane) + bob;
        pts.push({ x, y });
      }
    }

    if (pts.length < 3) {
      ctx.restore();
      return;
    }

    const fillMain = plane.useFarPalette ? palette.cloudFarFill : palette.cloudCrown;
    const fillShade = plane.useFarPalette ? palette.cloudFarShade : palette.cloudMidShade;
    const fillDeep = plane.useFarPalette ? palette.cloudFarShade : palette.cloudDeepShadow;
    const inkColor = plane.useFarPalette ? palette.inkCloudFar : palette.inkPrimary;

    // 1. Main sculpted cumulus silhouette fill (warm sunlit rim crest)
    ctx.fillStyle = palette.cloudRim;
    ctx.beginPath();
    ctx.moveTo(pts[0].x, 1280);
    ctx.lineTo(pts[0].x, pts[0].y);
    for (let i = 1; i < pts.length; i++) {
      ctx.lineTo(pts[i].x, pts[i].y);
    }
    ctx.lineTo(pts[pts.length - 1].x, 1280);
    ctx.closePath();
    ctx.fill();

    // 2. Luminous cream cloud body slightly below the sunlit top rim
    ctx.fillStyle = fillMain;
    ctx.beginPath();
    ctx.moveTo(pts[0].x, 1280);
    const rimThickness = plane.useFarPalette ? 4 : 8;
    for (let i = 0; i < pts.length; i++) {
      ctx.lineTo(pts[i].x, pts[i].y + rimThickness);
    }
    ctx.lineTo(pts[pts.length - 1].x, 1280);
    ctx.closePath();
    ctx.fill();

    // 3. Organic mid-billow gouache shadow contour following the ridge valleys cleanly
    ctx.fillStyle = hexToRgba(fillShade, plane.useFarPalette ? 0.58 : 0.78);
    ctx.beginPath();
    ctx.moveTo(pts[0].x, 1280);
    for (let i = 0; i < pts.length; i += 2) {
      const p = pts[i];
      const waveDrop =
        plane.shadowDepth * (0.58 + 0.24 * Math.sin(p.x * 0.012 + plane.baseY * 0.1));
      ctx.lineTo(p.x, p.y + waveDrop);
    }
    const lastPt = pts[pts.length - 1];
    ctx.lineTo(lastPt.x, lastPt.y + plane.shadowDepth * 0.65);
    ctx.lineTo(lastPt.x, 1280);
    ctx.closePath();
    ctx.fill();

    // 4. Deeper cool mauve underside shadow band in lower cloud troughs
    if (!plane.useFarPalette) {
      ctx.fillStyle = hexToRgba(fillDeep, 0.52);
      ctx.beginPath();
      ctx.moveTo(pts[0].x, 1280);
      for (let i = 0; i < pts.length; i += 2) {
        const p = pts[i];
        const deepDrop =
          plane.shadowDepth * (1.12 + 0.22 * Math.cos(p.x * 0.009 - 0.8));
        ctx.lineTo(p.x, p.y + deepDrop);
      }
      ctx.lineTo(lastPt.x, lastPt.y + plane.shadowDepth * 1.15);
      ctx.lineTo(lastPt.x, 1280);
      ctx.closePath();
      ctx.fill();
    }

    // 5. Single continuous Ligne Claire outer ridge ink stroke (ZERO overlapping X-lines!)
    ctx.strokeStyle = inkColor;
    ctx.lineWidth = plane.inkWidth;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(pts[0].x, pts[0].y);
    for (let i = 1; i < pts.length; i++) {
      ctx.lineTo(pts[i].x, pts[i].y);
    }
    ctx.stroke();

    // 6. Selective Moebius tucked-puff internal curl lines (batched, delicate)
    ctx.strokeStyle = hexToRgba(inkColor, plane.useFarPalette ? 0.45 : 0.68);
    ctx.lineWidth = plane.inkWidth * 0.72;
    ctx.beginPath();
    for (let copy = 0; copy < 2; copy++) {
      const tileOrigin = startX + copy * plane.tileWidth;
      for (const curl of plane.curls) {
        const cx = tileOrigin + curl.x;
        if (cx < -220 || cx > 2180) continue;
        const bob = Math.sin(time * 0.52 + curl.bobPhase) * plane.bobAmplitude;
        const cy = plane.baseY + curl.y + this.evalCompLift(cx, plane) + bob;
        const startA = curl.side > 0 ? Math.PI * 1.18 : Math.PI * 1.32;
        const endA = curl.side > 0 ? Math.PI * 1.72 : Math.PI * 1.88;
        ctx.moveTo(cx + curl.rx * Math.cos(startA), cy + curl.ry * Math.sin(startA));
        ctx.ellipse(cx, cy, curl.rx, curl.ry, 0, startA, endA);
      }
    }
    ctx.stroke();

    // 7. Crisp horizontal cloud-sea flat creases on far horizon planes for receding depth
    if (plane.useFarPalette && plane.flats.length > 0) {
      ctx.strokeStyle = hexToRgba(inkColor, 0.36);
      ctx.lineWidth = 0.85;
      ctx.beginPath();
      for (let copy = 0; copy < 2; copy++) {
        const tileOrigin = startX + copy * plane.tileWidth;
        for (const f of plane.flats) {
          const fx = tileOrigin + f.x;
          if (fx + f.width < -200 || fx > 2160) continue;
          const fy = plane.baseY + f.y + this.evalCompLift(fx, plane);
          ctx.moveTo(fx, fy);
          ctx.quadraticCurveTo(fx + f.width * 0.5, fy - 2.2, fx + f.width, fy);
        }
      }
      ctx.stroke();
    }

    ctx.restore();
  }

  /**
   * Soft curling mist wisps hugging the lower base of the main spire and under the stone arch.
   */
  drawSpireMistWisps(
    ctx: CanvasRenderingContext2D,
    palette: WindwardPalette,
    time: number,
    revealProgress: number,
    parallaxX: number,
    parallaxY: number
  ): void {
    const rev = clamp(revealProgress, 0, 1);
    if (rev <= 0.01) return;

    ctx.save();
    ctx.translate(parallaxX * 0.72, parallaxY * 0.72);

    for (const w of this.mistWisps) {
      const cycle = (time * w.speed + w.phase) % (Math.PI * 2);
      const driftX = Math.sin(cycle) * 26;
      const driftY = Math.cos(cycle * 0.7) * 4.5;
      const pulseAlpha = (0.24 + 0.18 * Math.sin(cycle)) * rev;

      const cx = w.anchorX + driftX;
      const cy = w.anchorY + driftY;

      const grad = ctx.createRadialGradient(cx, cy, 4, cx, cy, w.width * 0.62);
      grad.addColorStop(0, hexToRgba(palette.cloudCrown, pulseAlpha));
      grad.addColorStop(0.65, hexToRgba(palette.cloudRim, pulseAlpha * 0.45));
      grad.addColorStop(1, hexToRgba(palette.cloudCrown, 0));

      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.ellipse(cx, cy, w.width * 0.62, w.height, 0, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.restore();
  }
}
