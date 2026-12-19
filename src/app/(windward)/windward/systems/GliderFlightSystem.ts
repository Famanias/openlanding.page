import { clamp, lerp, seededRandom } from '../utils/math';
import { WindwardPalette, hexToRgba } from '../utils/palette';
import { WindField } from './WindField';

interface GliderAgent {
  centerX: number;
  centerY: number;
  radiusX: number;
  radiusY: number;
  freqX: number;
  freqY: number;
  phase: number;
  scale: number;
  depthWeight: number;
  entryOffsetX: number;
  entryOffsetY: number;
  nudgeY: number;
  nudgeBank: number;
}

interface WindWisp {
  startX: number;
  startY: number;
  length: number;
  curlHeight: number;
  period: number;
  phase: number;
}

interface DustMote {
  x: number;
  y: number;
  size: number;
  speedX: number;
  phase: number;
  alpha: number;
}

/**
 * Soaring paper-winged / canvas gliders riding thermals in the warm sunlit sky
 * pocket to the left of the citadel, plus subtle Moebius atmospheric wind-stream
 * wisps and golden dust motes.
 */
export class GliderFlightSystem {
  private gliders: GliderAgent[];
  private wisps: WindWisp[];
  private motes: DustMote[];
  private atmosphereDrift = 0;

  constructor() {
    // 5 gliders anchored around the exact sunlit pocket (x: 900 -> 1185, y: 500 -> 700)
    // matching the reference's iconic trio + 2 extra distant depth gliders
    this.gliders = [
      {
        // Primary foreground glider (matches lower-left glider at ~1020, 680)
        centerX: 1018,
        centerY: 668,
        radiusX: 72,
        radiusY: 32,
        freqX: 0.24,
        freqY: 0.48,
        phase: 0.35,
        scale: 1.08,
        depthWeight: 0.92,
        entryOffsetX: -360,
        entryOffsetY: 95,
        nudgeY: 0,
        nudgeBank: 0,
      },
      {
        // Mid-height glider (matches central glider at ~1076, 592)
        centerX: 1068,
        centerY: 590,
        radiusX: 86,
        radiusY: 28,
        freqX: 0.21,
        freqY: 0.42,
        phase: 2.15,
        scale: 0.86,
        depthWeight: 0.78,
        entryOffsetX: -410,
        entryOffsetY: 40,
        nudgeY: 0,
        nudgeBank: 0,
      },
      {
        // Smaller distant glider closer to the spire (matches ~1140, 636)
        centerX: 1126,
        centerY: 632,
        radiusX: 54,
        radiusY: 22,
        freqX: 0.27,
        freqY: 0.54,
        phase: 4.1,
        scale: 0.58,
        depthWeight: 0.62,
        entryOffsetX: -300,
        entryOffsetY: -45,
        nudgeY: 0,
        nudgeBank: 0,
      },
      {
        // High sweeping thermal glider in upper-mid open gap
        centerX: 960,
        centerY: 536,
        radiusX: 98,
        radiusY: 30,
        freqX: 0.18,
        freqY: 0.36,
        phase: 5.2,
        scale: 0.72,
        depthWeight: 0.7,
        entryOffsetX: -440,
        entryOffsetY: -70,
        nudgeY: 0,
        nudgeBank: 0,
      },
      {
        // Very distant soaring glider near horizon haze
        centerX: 1096,
        centerY: 516,
        radiusX: 62,
        radiusY: 18,
        freqX: 0.19,
        freqY: 0.38,
        phase: 1.1,
        scale: 0.44,
        depthWeight: 0.48,
        entryOffsetX: -280,
        entryOffsetY: -95,
        nudgeY: 0,
        nudgeBank: 0,
      },
    ];

    this.wisps = [
      { startX: 140, startY: 310, length: 240, curlHeight: 16, period: 13.5, phase: 0.1 },
      { startX: 460, startY: 455, length: 280, curlHeight: 20, period: 15.0, phase: 0.42 },
      { startX: 220, startY: 585, length: 210, curlHeight: 14, period: 11.8, phase: 0.74 },
      { startX: 740, startY: 370, length: 230, curlHeight: 18, period: 14.2, phase: 0.25 },
    ];

    const rand = seededRandom(88412);
    this.motes = [];
    for (let i = 0; i < 28; i++) {
      this.motes.push({
        x: rand() * 1920,
        y: 360 + rand() * 440,
        size: 1.2 + rand() * 1.9,
        speedX: 8 + rand() * 14,
        phase: rand() * Math.PI * 2,
        alpha: 0.22 + rand() * 0.38,
      });
    }
  }

  update(dt: number, windField: WindField, time: number): void {
    const decay = Math.exp(-3.2 * dt);
    const globalWind = windField.getGlobalWind(time);
    this.atmosphereDrift += dt * (0.65 + clamp(globalWind.strength, 0.2, 2.2) * 0.35);
    for (const g of this.gliders) {
      const wind = windField.sample(g.centerX, g.centerY, time);
      const targetNudgeY = clamp(wind.vy * 18, -18, 18);
      const targetBank = clamp(wind.vy * 0.25, -0.22, 0.22);
      g.nudgeY = lerp(g.nudgeY * decay, targetNudgeY, clamp(dt * 3.5, 0, 1));
      g.nudgeBank = lerp(g.nudgeBank * decay, targetBank, clamp(dt * 4.0, 0, 1));
    }
  }

  drawGliders(
    ctx: CanvasRenderingContext2D,
    palette: WindwardPalette,
    time: number,
    gliderEnter: number,
    parallaxX: number,
    parallaxY: number,
    scrollProgress: number
  ): void {
    const enter = clamp(gliderEnter, 0, 1);
    if (enter <= 0.005) return;

    const invEnter = 1 - enter;
    const scrollLift = -scrollProgress * 58;

    for (let i = 0; i < this.gliders.length; i++) {
      const g = this.gliders[i];
      // Stagger entrance gracefully across the 5 gliders
      const localEnter = clamp((enter - i * 0.07) / (1 - i * 0.07), 0, 1);
      if (localEnter <= 0.005) continue;

      const t = time;
      const ax = t * g.freqX + g.phase;
      const ay = t * g.freqY + g.phase * 1.3;

      // Figure-eight / elliptical thermal loop
      const baseX = g.centerX + Math.sin(ax) * g.radiusX;
      const baseY = g.centerY + Math.sin(ay) * g.radiusY;

      // Instantaneous tangent velocity for realistic banking tilt
      const vx = Math.cos(ax) * g.radiusX * g.freqX;
      const vy = Math.cos(ay) * g.radiusY * g.freqY;

      // Smooth curve entrance from left horizon
      const entryEase = 1 - Math.pow(1 - localEnter, 3);
      const x =
        baseX +
        g.entryOffsetX * (1 - entryEase) +
        parallaxX * g.depthWeight;
      const y =
        baseY +
        g.entryOffsetY * (1 - entryEase) +
        Math.sin((1 - entryEase) * Math.PI) * -28 +
        g.nudgeY +
        parallaxY * g.depthWeight +
        scrollLift * g.depthWeight;

      // Subtle Z-depth pulse along figure-8 orbit
      const zDepth = 0.88 + 0.16 * Math.cos(ax);
      const drawScale = g.scale * zDepth;
      const bankAngle = clamp(Math.atan2(vy, Math.abs(vx) + 28) * 0.72 + g.nudgeBank, -0.42, 0.42);
      const wingFlex = Math.sin(time * 2.2 + g.phase) * 0.12;
      const facingRight = vx >= -4;

      const depthAlpha = lerp(0.62, 1.0, g.depthWeight) * clamp(localEnter * 1.4, 0, 1);
      const inkColor = g.depthWeight < 0.65 ? palette.inkDistant : palette.inkPrimary;

      this.drawSingleGlider(
        ctx,
        x,
        y,
        drawScale,
        bankAngle,
        wingFlex,
        facingRight,
        palette,
        inkColor,
        depthAlpha * (1 - invEnter * 0.2)
      );
    }
  }

  private drawSingleGlider(
    ctx: CanvasRenderingContext2D,
    x: number,
    y: number,
    scale: number,
    bankAngle: number,
    wingFlex: number,
    facingRight: boolean,
    palette: WindwardPalette,
    inkColor: string,
    alpha: number
  ): void {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(bankAngle);
    if (!facingRight) {
      ctx.scale(-1, 1);
    }
    ctx.scale(scale, scale);
    ctx.globalAlpha *= alpha;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.strokeStyle = inkColor;

    const lw = Math.max(0.9, 1.25 / Math.sqrt(scale));
    const liftY = -12 - wingFlex * 14;

    // Far (upper-back) swept wing
    ctx.fillStyle = palette.sailShadow;
    ctx.beginPath();
    ctx.moveTo(4, -1);
    ctx.lineTo(18, liftY * 0.92);
    ctx.lineTo(2, -5);
    ctx.lineTo(-10, -2);
    ctx.closePath();
    ctx.fill();
    ctx.lineWidth = lw;
    ctx.stroke();

    // Near (front-left) broad swept canvas wing
    ctx.fillStyle = palette.sailLit;
    ctx.beginPath();
    ctx.moveTo(6, 0);
    ctx.lineTo(-24, liftY * 0.68);
    ctx.lineTo(-15, 2.5);
    ctx.lineTo(0, 3.5);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Delicate wing spar rib line
    ctx.lineWidth = lw * 0.65;
    ctx.beginPath();
    ctx.moveTo(2, 0.5);
    ctx.lineTo(-21, liftY * 0.62);
    ctx.stroke();

    // Slender fuselage & tiny forked tail fin
    ctx.fillStyle = palette.timberLit;
    ctx.beginPath();
    ctx.moveTo(13, 2);
    ctx.lineTo(-11, 5.2);
    ctx.lineTo(-16, 8.2);
    ctx.lineTo(-10, 2.5);
    ctx.lineTo(6, -0.8);
    ctx.closePath();
    ctx.fill();
    ctx.lineWidth = lw;
    ctx.stroke();

    ctx.restore();
  }

  /**
   * Subtle Moebius atmospheric wind-stream wisps curling across the open sky
   * plus sparse sunlit golden dust motes near the horizon.
   */
  drawAtmospherePolish(
    ctx: CanvasRenderingContext2D,
    palette: WindwardPalette,
    windStrength: number,
    time: number,
    polishAlpha: number,
    parallaxX: number,
    parallaxY: number
  ): void {
    const a = clamp(polishAlpha, 0, 1);
    if (a <= 0.01) return;

    ctx.save();
    ctx.translate(parallaxX * 0.45, parallaxY * 0.45);

    // 1. Faint hand-inked curling wind-stream wisps
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    for (const w of this.wisps) {
      const cycle = (this.atmosphereDrift / w.period + w.phase) % 1;
      // Only visible during the active 45% window of its period so the sky stays calm
      if (cycle > 0.48) continue;
      const u = cycle / 0.48; // 0 -> 1
      const fade = Math.sin(u * Math.PI);
      const driftX = u * 180;

      // Head and tail progress along the ribbon curve
      const head = clamp(u * 1.45, 0, 1);
      const tail = clamp((u - 0.32) * 1.48, 0, 1);
      if (head <= tail + 0.01) continue;

      const steps = 20;
      ctx.beginPath();
      let started = false;
      for (let i = 0; i <= steps; i++) {
        const s = lerp(tail, head, i / steps);
        const px = w.startX + driftX + s * w.length;
        const curl =
          Math.sin(s * Math.PI * 1.8) * w.curlHeight * 0.45 -
          Math.pow(Math.max(0, s - 0.65), 2) * w.curlHeight * 1.4;
        const py = w.startY + curl;
        if (!started) {
          ctx.moveTo(px, py);
          started = true;
        } else {
          ctx.lineTo(px, py);
        }
      }

      ctx.strokeStyle = hexToRgba(palette.windWisp, fade * 0.34 * a);
      ctx.lineWidth = 1.4;
      ctx.stroke();
    }

    // 2. Sparse slow-drifting sunlit dust motes catching the warm horizon glow
    const _windHint = windStrength;
    void _windHint;
    for (const m of this.motes) {
      const mx = ((m.x + this.atmosphereDrift * m.speedX) % 2020) - 50;
      const my = m.y + Math.sin(time * 0.8 + m.phase) * 9;
      const twinkle = 0.55 + 0.45 * Math.sin(time * 1.6 + m.phase * 2.1);

      ctx.fillStyle = hexToRgba(palette.dustMote, m.alpha * twinkle * a);
      ctx.beginPath();
      ctx.arc(mx, my, m.size, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.restore();
  }
}
