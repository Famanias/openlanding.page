import { clamp, damp, lerp, Vec2 } from '../utils/math';
import { WindwardPalette, lerpColor } from '../utils/palette';
import { WindField } from './WindField';

interface WindmillUnit {
  hub: Vec2;
  radius: number;
  baseAngularSpeed: number;
  angle: number;
  angularVelocity: number;
  /** Subtle 3/4 perspective horizontal squash to match the reference angle. */
  skewX: number;
  sailWidth: number;
  lineWidth: number;
}

/**
 * Twin 4-blade wooden canvas-sailed windmill kinematics & Ligne Claire drawing.
 * Driven by WindField gusts with realistic rotational inertia and smooth Stage 4
 * acceleration from rest (`windmillRamp`: 0 -> 1).
 */
export class WindmillAnimator {
  private primary: WindmillUnit;
  private secondary: WindmillUnit;

  constructor(primaryHub: Vec2, secondaryHub: Vec2) {
    this.primary = {
      hub: primaryHub,
      radius: 74,
      baseAngularSpeed: 0.58,
      angle: 0.52,
      angularVelocity: 0,
      skewX: 0.86,
      sailWidth: 19,
      lineWidth: 1.55,
    };
    this.secondary = {
      hub: secondaryHub,
      radius: 58,
      baseAngularSpeed: 0.71,
      angle: 1.18,
      angularVelocity: 0,
      skewX: 0.82,
      sailWidth: 15,
      lineWidth: 1.4,
    };
  }

  reset(): void {
    this.primary.angle = 0.52;
    this.primary.angularVelocity = 0;
    this.secondary.angle = 1.18;
    this.secondary.angularVelocity = 0;
  }

  update(dt: number, windField: WindField, time: number, windmillRamp: number): void {
    const ramp = clamp(windmillRamp, 0, 1);

    const sampleP = windField.sample(this.primary.hub.x, this.primary.hub.y, time);
    const targetVelP =
      this.primary.baseAngularSpeed * clamp(sampleP.strength, 0.25, 2.5) * ramp;
    this.primary.angularVelocity = damp(this.primary.angularVelocity, targetVelP, 2.2, dt);
    this.primary.angle =
      (this.primary.angle + this.primary.angularVelocity * dt) % (Math.PI * 2);

    const sampleS = windField.sample(this.secondary.hub.x, this.secondary.hub.y, time);
    const targetVelS =
      this.secondary.baseAngularSpeed * clamp(sampleS.strength, 0.25, 2.5) * ramp;
    this.secondary.angularVelocity = damp(this.secondary.angularVelocity, targetVelS, 2.6, dt);
    this.secondary.angle =
      (this.secondary.angle + this.secondary.angularVelocity * dt) % (Math.PI * 2);
  }

  drawPrimary(
    ctx: CanvasRenderingContext2D,
    palette: WindwardPalette,
    structureReveal: number,
    fillReveal: number,
    windGust: number
  ): void {
    this.drawUnit(ctx, this.primary, palette, structureReveal, fillReveal, windGust, true);
  }

  drawSecondary(
    ctx: CanvasRenderingContext2D,
    palette: WindwardPalette,
    structureReveal: number,
    fillReveal: number,
    windGust: number
  ): void {
    this.drawUnit(ctx, this.secondary, palette, structureReveal, fillReveal, windGust, false);
  }

  private drawUnit(
    ctx: CanvasRenderingContext2D,
    unit: WindmillUnit,
    palette: WindwardPalette,
    structureReveal: number,
    fillReveal: number,
    windGust: number,
    isPrimary: boolean
  ): void {
    const rev = clamp(structureReveal, 0, 1);
    if (rev <= 0.005) return;

    const fillAlpha = clamp(fillReveal, 0, 1);
    const ink = palette.inkPrimary;

    ctx.save();
    ctx.translate(unit.hub.x, unit.hub.y);

    // Subtle 3/4 turret perspective matching the reference
    ctx.scale(unit.skewX, 1);

    // Small wooden nacelle / tail vane behind hub (visible on secondary mill too)
    if (!isPrimary) {
      ctx.save();
      ctx.fillStyle = palette.timberLit;
      ctx.strokeStyle = ink;
      ctx.lineWidth = unit.lineWidth;
      ctx.lineJoin = 'round';
      ctx.globalAlpha = fillAlpha;
      ctx.beginPath();
      ctx.moveTo(0, -5);
      ctx.lineTo(-26, -12);
      ctx.lineTo(-28, 6);
      ctx.lineTo(0, 5);
      ctx.closePath();
      ctx.fill();
      ctx.globalAlpha = rev;
      ctx.stroke();
      ctx.restore();
    }

    // 4 blades
    const bladeCount = 4;
    const len = unit.radius * lerp(0.15, 1, rev);
    const sailStart = len * 0.22;
    const sailEnd = len * 0.98;
    const wNear = unit.sailWidth * 0.72;
    const wFar = unit.sailWidth;

    for (let i = 0; i < bladeCount; i++) {
      const a = unit.angle + (i * Math.PI) / 2;
      // Lower-right arc passes into subtle shadow for volumetric 2.5D depth
      const shadowArc = clamp((Math.sin(a) + Math.cos(a) * 0.5 + 0.4) * 0.55, 0, 1);
      const sailColor = lerpColor(palette.sailLit, palette.sailShadow, shadowArc * 0.85);
      const billow = (1.6 + windGust * 2.4) * Math.sin(a * 2 + 0.5);

      ctx.save();
      ctx.rotate(a);

      // 1. Canvas sail polygon (trapezoidal taut cloth with gentle wind billow curve)
      if (fillAlpha > 0.01) {
        ctx.save();
        ctx.globalAlpha = fillAlpha;
        ctx.fillStyle = sailColor;
        ctx.beginPath();
        ctx.moveTo(sailStart, 2);
        ctx.lineTo(sailEnd, 2);
        ctx.lineTo(sailEnd, wFar);
        ctx.quadraticCurveTo(
          (sailStart + sailEnd) * 0.5,
          (wNear + wFar) * 0.5 + billow,
          sailStart,
          wNear
        );
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      }

      // 2. Canvas sail ink outline & cloth lattice stitch lines
      ctx.strokeStyle = ink;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.globalAlpha = rev;
      ctx.lineWidth = unit.lineWidth * 0.9;
      ctx.beginPath();
      ctx.moveTo(sailStart, 2);
      ctx.lineTo(sailEnd, 2);
      ctx.lineTo(sailEnd, wFar);
      ctx.quadraticCurveTo(
        (sailStart + sailEnd) * 0.5,
        (wNear + wFar) * 0.5 + billow,
        sailStart,
        wNear
      );
      ctx.closePath();
      ctx.stroke();

      // Wooden cross-rungs & sail ribs inside frame
      const rungs = 4;
      ctx.lineWidth = unit.lineWidth * 0.68;
      for (let r = 1; r < rungs; r++) {
        const t = r / rungs;
        const rx = lerp(sailStart, sailEnd, t);
        const rw = lerp(wNear, wFar, t) + billow * Math.sin(t * Math.PI) * 0.4;
        ctx.beginPath();
        ctx.moveTo(rx, 1.5);
        ctx.lineTo(rx, rw);
        ctx.stroke();
      }
      // Mid-sail longitudinal stitch line
      ctx.lineWidth = unit.lineWidth * 0.52;
      ctx.globalAlpha = rev * 0.72;
      ctx.beginPath();
      ctx.moveTo(sailStart, wNear * 0.52);
      ctx.lineTo(sailEnd, wFar * 0.52);
      ctx.stroke();

      // 3. Tapered main wooden spar beam
      ctx.globalAlpha = rev;
      ctx.fillStyle = palette.timberLit;
      ctx.beginPath();
      ctx.moveTo(0, -2.5);
      ctx.lineTo(len, -1.2);
      ctx.lineTo(len, 1.5);
      ctx.lineTo(0, 2.8);
      ctx.closePath();
      if (fillAlpha > 0.05) {
        ctx.fill();
      }
      ctx.lineWidth = unit.lineWidth;
      ctx.stroke();

      ctx.restore();
    }

    // Central timber hub cap
    ctx.globalAlpha = fillAlpha;
    ctx.fillStyle = palette.timberDark;
    ctx.beginPath();
    ctx.arc(0, 0, isPrimary ? 6.5 : 5.2, 0, Math.PI * 2);
    ctx.fill();

    ctx.globalAlpha = rev;
    ctx.strokeStyle = ink;
    ctx.lineWidth = unit.lineWidth;
    ctx.stroke();

    // Inner iron axle pin
    ctx.fillStyle = palette.wallPlaster;
    ctx.beginPath();
    ctx.arc(-1, -1, isPrimary ? 2.2 : 1.7, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();
  }
}
