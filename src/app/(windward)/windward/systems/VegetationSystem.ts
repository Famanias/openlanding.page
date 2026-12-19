import { clamp, lerp, seededRandom } from '../utils/math';
import { WindwardPalette } from '../utils/palette';
import { WindField } from './WindField';

interface GrassBlade {
  x: number;
  y: number;
  height: number;
  baseLean: number;
  curve: number;
  width: number;
  stiffness: number;
  phase: number;
  hasSeedHead: boolean;
  tone: 'dark' | 'mid' | 'moss';
}

interface ScrubTuft {
  x: number;
  y: number;
  radius: number;
  phase: number;
}

/**
 * 95+ individually authored coastal grass blades, arching seed-head reeds, and
 * scrub tufts anchored along the shadowed bottom-right foreground ledge.
 * Driven by traveling left-to-right wind waves and local pointer gusts.
 */
export class VegetationSystem {
  private blades: GrassBlade[] = [];
  private tufts: ScrubTuft[] = [];

  constructor() {
    const rand = seededRandom(73519);

    // 1. Expressive sweeping foreground grass fan on lower-left moss slope (x: 1185 -> 1495, y: 985 -> 1088)
    for (let i = 0; i < 38; i++) {
      const t = i / 37;
      const x = lerp(1188, 1495, t) + (rand() - 0.5) * 16;
      const y = lerp(1082, 994, t) + (rand() - 0.5) * 16;
      this.blades.push({
        x,
        y,
        height: 52 + rand() * 76,
        baseLean: -0.45 + rand() * 0.52,
        curve: 18 + rand() * 32,
        width: 1.45 + rand() * 1.45,
        stiffness: 0.65 + rand() * 0.65,
        phase: rand() * Math.PI * 2,
        hasSeedHead: rand() > 0.56,
        tone: rand() > 0.42 ? 'dark' : 'mid',
      });
    }

    // 2. Upper-right cliff edge coastal grass tufts behind the dark rock ledge (x: 1650 -> 1925, y: 775 -> 888)
    for (let i = 0; i < 28; i++) {
      const t = i / 27;
      const x = lerp(1652, 1922, t) + (rand() - 0.5) * 14;
      const y = lerp(882, 774, t) + (rand() - 0.5) * 14;
      this.blades.push({
        x,
        y,
        height: 30 + rand() * 52,
        baseLean: -0.28 + rand() * 0.48,
        curve: 12 + rand() * 18,
        width: 1.25 + rand() * 1.15,
        stiffness: 0.78 + rand() * 0.58,
        phase: rand() * Math.PI * 2,
        hasSeedHead: rand() > 0.68,
        tone: rand() > 0.45 ? 'dark' : 'moss',
      });
    }

    // 3. Bold foreground bottom-right reeds sweeping upward across the rock corner (x: 1715 -> 1935, y: 945 -> 1098)
    for (let i = 0; i < 34; i++) {
      const t = i / 33;
      const x = lerp(1715, 1932, t) + (rand() - 0.5) * 16;
      const y = lerp(1086, 956, t) + (rand() - 0.5) * 26;
      this.blades.push({
        x,
        y,
        height: 66 + rand() * 94,
        baseLean: -0.48 + rand() * 0.46,
        curve: 24 + rand() * 34,
        width: 1.65 + rand() * 1.85,
        stiffness: 0.6 + rand() * 0.55,
        phase: rand() * Math.PI * 2,
        hasSeedHead: rand() > 0.62,
        tone: rand() > 0.3 ? 'dark' : 'mid',
      });
    }

    // 4. Low scrub moss tufts nestled along crevices and turf edges
    const tuftCoords: [number, number, number][] = [
      [1315, 1068, 17],
      [1390, 1044, 19],
      [1455, 1018, 21],
      [1665, 1062, 24],
      [1728, 1034, 22],
      [1796, 976, 18],
      [1862, 938, 20],
      [1776, 852, 16],
      [1854, 818, 17],
    ];
    for (const [x, y, radius] of tuftCoords) {
      this.tufts.push({ x, y, radius, phase: rand() * Math.PI * 2 });
    }
  }

  draw(
    ctx: CanvasRenderingContext2D,
    palette: WindwardPalette,
    windField: WindField,
    time: number,
    grassSprout: number,
    lifeBlend: number
  ): void {
    const sprout = clamp(grassSprout, 0, 1);
    if (sprout <= 0.005) return;

    const motionScale = lerp(0.15, 1.0, clamp(lifeBlend, 0, 1));

    ctx.save();
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    // 1. Low scrub bushes with hand-inked scalloped outlines
    for (const tuft of this.tufts) {
      const localS = clamp((sprout - 0.1) / 0.9, 0, 1);
      if (localS <= 0.01) continue;
      const wind = windField.sample(tuft.x, tuft.y, time);
      const sway = Math.sin(time * 2.2 + tuft.phase) * 2.4 * wind.strength * motionScale;
      const r = tuft.radius * localS;

      ctx.fillStyle = palette.mossShadow;
      ctx.strokeStyle = palette.inkPrimary;
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(tuft.x - r, tuft.y + r * 0.25);
      ctx.quadraticCurveTo(
        tuft.x - r * 0.65 + sway,
        tuft.y - r * 0.78,
        tuft.x - r * 0.1 + sway,
        tuft.y - r * 0.52
      );
      ctx.quadraticCurveTo(
        tuft.x + r * 0.2 + sway,
        tuft.y - r * 0.98,
        tuft.x + r * 0.55 + sway,
        tuft.y - r * 0.45
      );
      ctx.quadraticCurveTo(
        tuft.x + r * 0.95 + sway,
        tuft.y - r * 0.55,
        tuft.x + r,
        tuft.y + r * 0.25
      );
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    }

    // 2. Individual arching coastal grass blades & seed-head reeds
    for (let i = 0; i < this.blades.length; i++) {
      const b = this.blades[i];
      const stagger = (i % 9) * 0.04;
      const localS = clamp((sprout - stagger) / (1 - stagger), 0, 1);
      if (localS <= 0.01) continue;

      const wind = windField.sample(b.x, b.y, time);
      const gustWave =
        Math.sin(time * 2.6 - b.x * 0.014 + b.phase) * 0.55 +
        Math.sin(time * 4.8 - b.x * 0.025 + b.phase * 1.4) * 0.25;
      const bend =
        (b.baseLean + (wind.vx * 0.42 + gustWave * 0.34 * wind.strength) * motionScale) /
        b.stiffness;

      const h = b.height * localS;
      const tipX =
        b.x + Math.sin(bend) * h + b.curve * Math.sign(bend + 0.15) * 0.52 * localS;
      const tipY = b.y - Math.cos(clamp(bend * 0.75, -1.1, 1.1)) * h;
      const ctrlX = b.x + Math.sin(bend * 0.48) * h * 0.54;
      const ctrlY = b.y - h * 0.58;

      const bladeColor =
        b.tone === 'dark'
          ? palette.grassDark
          : b.tone === 'mid'
          ? palette.grassMid
          : palette.mossShadow;

      ctx.strokeStyle = bladeColor;
      ctx.lineWidth = b.width * localS;
      ctx.beginPath();
      ctx.moveTo(b.x, b.y);
      ctx.quadraticCurveTo(ctrlX, ctrlY, tipX, tipY);
      ctx.stroke();

      // Delicate wheat/reed seed-head flicks along arching tips
      if (b.hasSeedHead && localS > 0.65) {
        const seedScale = clamp((localS - 0.65) / 0.35, 0, 1);
        ctx.strokeStyle = palette.inkPrimary;
        ctx.lineWidth = 1.05;
        for (let k = 0; k < 4; k++) {
          const u = 0.72 + k * 0.085;
          const inv = 1 - u;
          const sx = inv * inv * b.x + 2 * inv * u * ctrlX + u * u * tipX;
          const sy = inv * inv * b.y + 2 * inv * u * ctrlY + u * u * tipY;
          ctx.beginPath();
          ctx.moveTo(sx, sy);
          ctx.lineTo(sx + (4.2 + wind.vx * 2.5) * seedScale, sy - 4.2 * seedScale);
          ctx.stroke();
        }
      }
    }

    ctx.restore();
  }
}
