import { clamp, damp, lerp, Vec2 } from '../utils/math';
import { WindwardPalette } from '../utils/palette';
import { SCENE_ANCHORS } from '../geometry/spireGeometry';
import { WindField } from './WindField';

interface PennantSpec {
  anchor: Vec2;
  length: number;
  baseWidth: number;
  forkDepth: number;
  segments: number;
  phase: number;
  waveFreq: number;
  spatialK: number;
  distant?: boolean;
}

interface VerticalBannerSpec {
  anchor: Vec2;
  width: number;
  length: number;
  phase: number;
}

const MAIN_CITADEL_PENNANTS: PennantSpec[] = [
  // Grand summit pennant streaming right
  {
    anchor: SCENE_ANCHORS.summitPennantBase,
    length: 112,
    baseWidth: 16,
    forkDepth: 18,
    segments: 16,
    phase: 0.2,
    waveFreq: 2.3,
    spatialK: 0.056,
  },
  // Secondary rigging mast small flag
  {
    anchor: SCENE_ANCHORS.riggingFlagBase,
    length: 28,
    baseWidth: 12,
    forkDepth: 4,
    segments: 10,
    phase: 1.7,
    waveFreq: 2.85,
    spatialK: 0.105,
  },
  // Left sandstone arch watchtower pennant
  {
    anchor: SCENE_ANCHORS.archTowerPennantBase,
    length: 62,
    baseWidth: 12,
    forkDepth: 11,
    segments: 13,
    phase: 3.1,
    waveFreq: 2.45,
    spatialK: 0.072,
  },
];

const NEEDLE_PENNANT: PennantSpec = {
  anchor: SCENE_ANCHORS.needlePennantBase,
  length: 60,
  baseWidth: 10,
  forkDepth: 10,
  segments: 12,
  phase: 2.3,
  waveFreq: 2.35,
  spatialK: 0.068,
  distant: true,
};

const FAR_TOWER_PENNANT: PennantSpec = {
  anchor: SCENE_ANCHORS.farTowerPennantBase,
  length: 56,
  baseWidth: 11,
  forkDepth: 10,
  segments: 12,
  phase: 4.2,
  waveFreq: 2.55,
  spatialK: 0.072,
};

const CITADEL_LEFT_BANNER: VerticalBannerSpec = {
  anchor: SCENE_ANCHORS.leftCliffBannerBase,
  width: 12,
  length: 44,
  phase: 0.9,
};

const FAR_TOWER_BANNERS: VerticalBannerSpec[] = [
  { anchor: SCENE_ANCHORS.farBannerLeftBase, width: 12, length: 42, phase: 1.8 },
  { anchor: SCENE_ANCHORS.farBannerRightBase, width: 12, length: 46, phase: 2.6 },
];

/**
 * Pure pennant centerline vertical displacement evaluated from a monotonically
 * integrated clothPhase so wave speed stays smooth and never jumps or reverses
 * when wind gusts fluctuate over time.
 */
export function evaluatePennantWaveY(
  u: number,
  length: number,
  spatialK: number,
  waveFreq: number,
  clothPhase: number,
  phaseOffset: number,
  windStrength: number,
  active: number
): number {
  const env = Math.pow(clamp(u, 0, 1), 1.3);
  const amp = (2.8 + clamp(windStrength, 0.2, 2.0) * 3.1) * active * env;
  const wave1 = Math.sin(u * length * spatialK - clothPhase * waveFreq + phaseOffset);
  const wave2 =
    0.22 *
    Math.sin(
      u * length * spatialK * 1.8 -
        clothPhase * waveFreq * 1.45 +
        phaseOffset * 1.6
    );
  return (wave1 + wave2) * amp;
}

/**
 * Multi-segment cloth wave physics for all pennants, hanging wall banners,
 * draped festoon bunting strings, pulley hook, and both catenary suspension bridges.
 */
export class ClothAndBridgeSystem {
  private clothPhase = 0;
  private smoothedWind = 1.0;

  update(dt: number, windField: WindField, time: number): void {
    const safeDt = clamp(dt, 0, 0.05);
    const globalWind = windField.getGlobalWind(time);
    const targetWind = clamp(globalWind.strength, 0.2, 2.2);
    this.smoothedWind = damp(this.smoothedWind, targetWind, 2.4, safeDt);
    // Integrate phase incrementally so velocity is always strictly positive and continuous
    this.clothPhase += safeDt * (0.68 + this.smoothedWind * 0.44);
  }

  getClothPhase(): number {
    return this.clothPhase;
  }

  getSmoothedWind(): number {
    return this.smoothedWind;
  }

  reset(): void {
    this.clothPhase = 0;
    this.smoothedWind = 1.0;
  }
  drawMainCitadelCloth(
    ctx: CanvasRenderingContext2D,
    palette: WindwardPalette,
    windField: WindField,
    time: number,
    inkReveal: number,
    clothRamp: number
  ): void {
    if (inkReveal <= 0.01) return;

    // 1. Pennants attached to main citadel
    for (const p of MAIN_CITADEL_PENNANTS) {
      this.drawPennant(ctx, p, palette, windField, time, inkReveal, clothRamp);
    }

    // 2. Left cliff dwelling hanging vertical banner
    this.drawVerticalBanner(
      ctx,
      CITADEL_LEFT_BANNER,
      palette,
      windField,
      time,
      inkReveal,
      clothRamp
    );

    // 3. Festoon bunting strings draped across left scaffolding
    for (let i = 0; i < SCENE_ANCHORS.buntingStrings.length; i++) {
      this.drawBunting(
        ctx,
        SCENE_ANCHORS.buntingStrings[i],
        palette,
        windField,
        time,
        inkReveal,
        clothRamp,
        i * 1.9
      );
    }

    // 4. Gently swinging pulley/lantern hook under right scaffold crane
    this.drawSwingingPulley(
      ctx,
      SCENE_ANCHORS.pulleyAnchor,
      palette,
      windField,
      time,
      inkReveal,
      clothRamp
    );
  }

  drawNeedlePennant(
    ctx: CanvasRenderingContext2D,
    palette: WindwardPalette,
    windField: WindField,
    time: number,
    inkReveal: number,
    clothRamp: number
  ): void {
    if (inkReveal <= 0.01) return;
    this.drawPennant(ctx, NEEDLE_PENNANT, palette, windField, time, inkReveal, clothRamp);
  }

  drawFarTowerCloth(
    ctx: CanvasRenderingContext2D,
    palette: WindwardPalette,
    windField: WindField,
    time: number,
    inkReveal: number,
    clothRamp: number
  ): void {
    if (inkReveal <= 0.01) return;
    this.drawPennant(ctx, FAR_TOWER_PENNANT, palette, windField, time, inkReveal, clothRamp);
    for (const b of FAR_TOWER_BANNERS) {
      this.drawVerticalBanner(ctx, b, palette, windField, time, inkReveal, clothRamp);
    }
  }

  drawUpperSuspensionBridge(
    ctx: CanvasRenderingContext2D,
    palette: WindwardPalette,
    windField: WindField,
    time: number,
    inkReveal: number,
    clothRamp: number,
    leftAnchor: Vec2,
    rightAnchor: Vec2
  ): void {
    this.drawCatenaryBridge(
      ctx,
      leftAnchor,
      rightAnchor,
      36,
      17,
      18,
      palette.inkPrimary,
      palette.timberLit,
      1.55,
      windField,
      time,
      inkReveal,
      clothRamp,
      0.4
    );
  }

  drawLowerSuspensionBridge(
    ctx: CanvasRenderingContext2D,
    palette: WindwardPalette,
    windField: WindField,
    time: number,
    inkReveal: number,
    clothRamp: number,
    leftAnchor: Vec2,
    rightAnchor: Vec2
  ): void {
    this.drawCatenaryBridge(
      ctx,
      leftAnchor,
      rightAnchor,
      21,
      12,
      12,
      palette.inkDistant,
      palette.timberDark,
      1.25,
      windField,
      time,
      inkReveal,
      clothRamp,
      2.1
    );
  }

  private drawPennant(
    ctx: CanvasRenderingContext2D,
    spec: PennantSpec,
    palette: WindwardPalette,
    windField: WindField,
    time: number,
    inkReveal: number,
    clothRamp: number
  ): void {
    const rev = clamp(inkReveal, 0, 1);
    const wind = windField.sample(spec.anchor.x, spec.anchor.y, time);
    const gustStrength = clamp(lerp(this.smoothedWind, wind.strength, 0.35), 0.2, 2.1);
    const active = lerp(0.14, 1.0, clamp(clothRamp, 0, 1));
    // Droop slightly when wind is very calm or before Stage 4 wind awakening
    const droop = lerp(15, 2.2, clamp(active * Math.min(1, gustStrength * 0.9), 0, 1));
    const stretch = lerp(0.76, 1.03, clamp(active * (0.68 + gustStrength * 0.22), 0, 1));

    const topPts: Vec2[] = [];
    const botPts: Vec2[] = [];
    const n = spec.segments;

    for (let i = 0; i <= n; i++) {
      const u = i / n;
      const x = spec.anchor.x + u * spec.length * stretch;
      const waveY = evaluatePennantWaveY(
        u,
        spec.length,
        spec.spatialK,
        spec.waveFreq,
        this.clothPhase,
        spec.phase,
        gustStrength,
        active
      );
      const yCenter =
        spec.anchor.y +
        droop * u * u +
        waveY -
        u * 3.2 * active;

      const halfWidth = lerp(spec.baseWidth * 0.5, 1.8, Math.pow(u, 0.85));
      topPts.push({ x, y: yCenter - halfWidth });
      botPts.push({ x, y: yCenter + halfWidth });
    }

    const tailTip = topPts[n];
    const tailBot = botPts[n];
    const forkPoint: Vec2 = {
      x: lerp(topPts[n - 1].x, tailTip.x, 0.45) - spec.forkDepth * 0.35 * stretch,
      y: (tailTip.y + tailBot.y) * 0.5,
    };

    const inkColor = spec.distant ? palette.inkDistant : palette.inkPrimary;
    const lw = spec.distant ? 1.2 : 1.5;

    ctx.save();
    ctx.globalAlpha *= rev;
    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';

    // Fill vibrant vermilion pennant body
    ctx.fillStyle = palette.pennantLit;
    ctx.beginPath();
    ctx.moveTo(topPts[0].x, topPts[0].y);
    for (let i = 1; i <= n; i++) ctx.lineTo(topPts[i].x, topPts[i].y);
    if (spec.forkDepth > 5) {
      ctx.lineTo(forkPoint.x, forkPoint.y);
    }
    for (let i = n; i >= 0; i--) ctx.lineTo(botPts[i].x, botPts[i].y);
    ctx.closePath();
    ctx.fill();

    // Subtle fold shadow bands along troughs of the traveling wave
    ctx.fillStyle = palette.pennantShadow;
    ctx.globalAlpha *= 0.42;
    ctx.beginPath();
    for (let i = Math.floor(n * 0.25); i <= Math.floor(n * 0.72); i++) {
      if (i === Math.floor(n * 0.25)) ctx.moveTo(topPts[i].x, lerp(topPts[i].y, botPts[i].y, 0.45));
      else ctx.lineTo(topPts[i].x, lerp(topPts[i].y, botPts[i].y, 0.45));
    }
    for (let i = Math.floor(n * 0.72); i >= Math.floor(n * 0.25); i--) {
      ctx.lineTo(botPts[i].x, botPts[i].y);
    }
    ctx.closePath();
    ctx.fill();

    // Crisp Ligne Claire ink contour
    ctx.globalAlpha = rev;
    ctx.strokeStyle = inkColor;
    ctx.lineWidth = lw;
    ctx.beginPath();
    ctx.moveTo(topPts[0].x, topPts[0].y);
    for (let i = 1; i <= n; i++) ctx.lineTo(topPts[i].x, topPts[i].y);
    if (spec.forkDepth > 5) {
      ctx.lineTo(forkPoint.x, forkPoint.y);
    }
    for (let i = n; i >= 0; i--) ctx.lineTo(botPts[i].x, botPts[i].y);
    ctx.closePath();
    ctx.stroke();

    ctx.restore();
  }

  private drawVerticalBanner(
    ctx: CanvasRenderingContext2D,
    spec: VerticalBannerSpec,
    palette: WindwardPalette,
    windField: WindField,
    time: number,
    inkReveal: number,
    clothRamp: number
  ): void {
    const rev = clamp(inkReveal, 0, 1);
    const wind = windField.sample(spec.anchor.x, spec.anchor.y, time);
    const active = lerp(0.12, 1.0, clamp(clothRamp, 0, 1));
    const swayBase = (4.5 + wind.vx * 5.2) * active;

    const segs = 8;
    const leftPts: Vec2[] = [];
    const rightPts: Vec2[] = [];
    const hw = spec.width * 0.5;

    for (let i = 0; i <= segs; i++) {
      const u = i / segs;
      const env = u * u;
      const ripple =
        Math.sin(u * 3.6 - this.clothPhase * 2.1 + spec.phase) *
        2.1 *
        active *
        clamp(this.smoothedWind, 0.3, 1.8);
      const xOffset = (swayBase * env + ripple * u) * 0.82;
      const y = spec.anchor.y + u * spec.length;
      leftPts.push({ x: spec.anchor.x - hw + xOffset, y });
      rightPts.push({ x: spec.anchor.x + hw + xOffset, y });
    }

    const notch: Vec2 = {
      x: (leftPts[segs].x + rightPts[segs].x) * 0.5 - 1,
      y: leftPts[segs].y - 8,
    };

    ctx.save();
    ctx.globalAlpha *= rev;
    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';

    ctx.fillStyle = palette.pennantLit;
    ctx.beginPath();
    ctx.moveTo(leftPts[0].x, leftPts[0].y);
    for (let i = 1; i <= segs; i++) ctx.lineTo(leftPts[i].x, leftPts[i].y);
    ctx.lineTo(notch.x, notch.y);
    for (let i = segs; i >= 0; i--) ctx.lineTo(rightPts[i].x, rightPts[i].y);
    ctx.closePath();
    ctx.fill();

    // Right edge fold shadow
    ctx.fillStyle = palette.pennantShadow;
    ctx.globalAlpha *= 0.35;
    ctx.beginPath();
    for (let i = 0; i <= segs; i++) {
      const mx = lerp(leftPts[i].x, rightPts[i].x, 0.58);
      if (i === 0) ctx.moveTo(mx, leftPts[i].y);
      else ctx.lineTo(mx, leftPts[i].y);
    }
    for (let i = segs; i >= 0; i--) ctx.lineTo(rightPts[i].x, rightPts[i].y);
    ctx.closePath();
    ctx.fill();

    ctx.globalAlpha = rev;
    ctx.strokeStyle = palette.inkPrimary;
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(leftPts[0].x, leftPts[0].y);
    for (let i = 1; i <= segs; i++) ctx.lineTo(leftPts[i].x, leftPts[i].y);
    ctx.lineTo(notch.x, notch.y);
    for (let i = segs; i >= 0; i--) ctx.lineTo(rightPts[i].x, rightPts[i].y);
    ctx.closePath();
    ctx.stroke();

    ctx.restore();
  }

  private drawBunting(
    ctx: CanvasRenderingContext2D,
    cfg: { start: Vec2; end: Vec2; sag: number; count: number },
    palette: WindwardPalette,
    windField: WindField,
    time: number,
    inkReveal: number,
    clothRamp: number,
    phaseOffset: number
  ): void {
    const rev = clamp(inkReveal, 0, 1);
    const wind = windField.sample(cfg.start.x, cfg.start.y, time);
    const active = lerp(0.15, 1.0, clamp(clothRamp, 0, 1));
    const sway = Math.sin(this.clothPhase * 1.6 + phaseOffset) * 3.2 * this.smoothedWind * active;

    const midX = (cfg.start.x + cfg.end.x) * 0.5 + sway * 0.8;
    const midY = (cfg.start.y + cfg.end.y) * 0.5 + cfg.sag + Math.abs(sway) * 0.3;

    ctx.save();
    ctx.globalAlpha *= rev;
    ctx.strokeStyle = palette.inkPrimary;
    ctx.lineWidth = 1.15;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    // Rope catenary
    ctx.beginPath();
    ctx.moveTo(cfg.start.x, cfg.start.y);
    ctx.quadraticCurveTo(midX, midY, cfg.end.x, cfg.end.y);
    ctx.stroke();

    // Miniature triangular bunting flags
    for (let i = 1; i <= cfg.count; i++) {
      const t = i / (cfg.count + 1);
      const u = 1 - t;
      const px = u * u * cfg.start.x + 2 * u * t * midX + t * t * cfg.end.x;
      const py = u * u * cfg.start.y + 2 * u * t * midY + t * t * cfg.end.y;
      const flutter =
        Math.sin(this.clothPhase * 2.8 + i * 0.9 + phaseOffset) *
        2.0 *
        clamp(this.smoothedWind, 0.3, 1.8) *
        active;

      ctx.fillStyle = i % 2 === 0 ? palette.pennantLit : palette.sailLit;
      ctx.beginPath();
      ctx.moveTo(px - 3.2, py);
      ctx.lineTo(px + 3.2, py);
      ctx.lineTo(px + 2.2 + flutter, py + 8.5);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    }

    ctx.restore();
  }

  private drawSwingingPulley(
    ctx: CanvasRenderingContext2D,
    anchor: Vec2,
    palette: WindwardPalette,
    windField: WindField,
    time: number,
    inkReveal: number,
    clothRamp: number
  ): void {
    const rev = clamp(inkReveal, 0, 1);
    const wind = windField.sample(anchor.x, anchor.y, time);
    const active = lerp(0.1, 1.0, clamp(clothRamp, 0, 1));
    const angle =
      (0.1 + 0.14 * Math.sin(time * 2.1 + 0.8)) * clamp(wind.strength, 0.3, 2.0) * active;
    const ropeLen = 28;
    const bx = anchor.x + Math.sin(angle) * ropeLen;
    const by = anchor.y + Math.cos(angle) * ropeLen;

    ctx.save();
    ctx.globalAlpha *= rev;
    ctx.strokeStyle = palette.inkPrimary;
    ctx.lineWidth = 1.3;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(anchor.x, anchor.y);
    ctx.lineTo(bx, by);
    ctx.stroke();

    // Tiny basket/pulley weight
    ctx.fillStyle = palette.timberLit;
    ctx.beginPath();
    ctx.arc(bx, by + 3, 3.8, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  }

  private drawCatenaryBridge(
    ctx: CanvasRenderingContext2D,
    left: Vec2,
    right: Vec2,
    baseSag: number,
    railHeight: number,
    stanchionCount: number,
    inkColor: string,
    plankColor: string,
    lineWidth: number,
    windField: WindField,
    time: number,
    inkReveal: number,
    clothRamp: number,
    phase: number
  ): void {
    const rev = clamp(inkReveal, 0, 1);
    if (rev <= 0.01) return;

    const midX = (left.x + right.x) * 0.5;
    const midY = (left.y + right.y) * 0.5;
    const wind = windField.sample(midX, midY, time);
    const active = lerp(0.1, 1.0, clamp(clothRamp, 0, 1));

    // Low-amplitude catenary sway locked tightly at t=0 and t=1
    const swayY = Math.sin(time * 1.45 + phase) * 3.8 * wind.strength * active;
    const swayX = Math.cos(time * 1.1 + phase) * 2.2 * wind.strength * active;

    const evalDeck = (t: number): Vec2 => {
      const envelope = 4 * t * (1 - t); // 0 at both anchors, 1 at center
      const ripple = Math.sin(t * Math.PI * 3 - time * 2.8 + phase) * 1.1 * wind.gust * active;
      const x = lerp(left.x, right.x, t) + swayX * envelope;
      const y = lerp(left.y, right.y, t) + (baseSag + swayY + ripple) * envelope;
      return { x, y };
    };

    const evalRail = (t: number): Vec2 => {
      const d = evalDeck(t);
      return { x: d.x, y: d.y - railHeight };
    };

    const maxT = clamp(rev, 0, 1);
    const steps = 28;

    ctx.save();
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    // 1. Thick wooden deck band between main bottom cable and lower edge
    ctx.fillStyle = plankColor;
    ctx.beginPath();
    for (let i = 0; i <= steps; i++) {
      const t = (i / steps) * maxT;
      const p = evalDeck(t);
      if (i === 0) ctx.moveTo(p.x, p.y - 2.2);
      else ctx.lineTo(p.x, p.y - 2.2);
    }
    for (let i = steps; i >= 0; i--) {
      const t = (i / steps) * maxT;
      const p = evalDeck(t);
      ctx.lineTo(p.x, p.y + 3.2);
    }
    ctx.closePath();
    ctx.fill();

    // 2. Vertical rope stanchions & plank tick dividers
    ctx.strokeStyle = inkColor;
    ctx.lineWidth = Math.max(0.85, lineWidth * 0.68);
    for (let i = 1; i < stanchionCount; i++) {
      const t = i / stanchionCount;
      if (t > maxT) break;
      const d = evalDeck(t);
      const r = evalRail(t);
      ctx.beginPath();
      ctx.moveTo(r.x, r.y);
      ctx.lineTo(d.x, d.y + 2.5);
      ctx.stroke();
    }

    // 3. Upper handrail rope (back & front subtle double rope)
    ctx.lineWidth = lineWidth * 0.88;
    ctx.beginPath();
    for (let i = 0; i <= steps; i++) {
      const t = (i / steps) * maxT;
      const r = evalRail(t);
      if (i === 0) ctx.moveTo(r.x, r.y);
      else ctx.lineTo(r.x, r.y);
    }
    ctx.stroke();

    // Mid guide wire
    ctx.lineWidth = lineWidth * 0.52;
    ctx.globalAlpha *= 0.65;
    ctx.beginPath();
    for (let i = 0; i <= steps; i++) {
      const t = (i / steps) * maxT;
      const d = evalDeck(t);
      const y = d.y - railHeight * 0.5;
      if (i === 0) ctx.moveTo(d.x, y);
      else ctx.lineTo(d.x, y);
    }
    ctx.stroke();
    ctx.globalAlpha = 1;

    // 4. Lower deck main structural cables
    ctx.lineWidth = lineWidth * 1.15;
    ctx.beginPath();
    for (let i = 0; i <= steps; i++) {
      const t = (i / steps) * maxT;
      const d = evalDeck(t);
      if (i === 0) ctx.moveTo(d.x, d.y - 2);
      else ctx.lineTo(d.x, d.y - 2);
    }
    ctx.stroke();

    ctx.beginPath();
    for (let i = 0; i <= steps; i++) {
      const t = (i / steps) * maxT;
      const d = evalDeck(t);
      if (i === 0) ctx.moveTo(d.x, d.y + 3);
      else ctx.lineTo(d.x, d.y + 3);
    }
    ctx.stroke();

    ctx.restore();
  }
}
