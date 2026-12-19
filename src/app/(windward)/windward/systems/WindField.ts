import { clamp } from '../utils/math';

export interface WindSample {
  /** Horizontal breeze velocity (positive = left-to-right prevailing wind). */
  vx: number;
  /** Vertical updraft/eddy component. */
  vy: number;
  /** Combined scalar wind intensity (typically ~0.4 -> 2.4). */
  strength: number;
  /** Normalized passing gust pulse (0 -> 1). */
  gust: number;
}

interface PointerEddy {
  x: number;
  y: number;
  vx: number;
  vy: number;
  energy: number;
  radius: number;
}

/**
 * Unified wind simulation combining:
 * 1. Steady left-to-right high-altitude prevailing breeze (matching summit pennants)
 * 2. Slow multi-octave harmonic gusts sweeping from left to right across the 1920px stage
 * 3. Decaying local pointer-motion wind eddies
 */
export class WindField {
  private strengthMultiplier = 1.0;
  private eddies: PointerEddy[] = [];

  setStrength(multiplier: number): void {
    this.strengthMultiplier = clamp(multiplier, 0.2, 2.0);
  }

  getStrength(): number {
    return this.strengthMultiplier;
  }

  /**
   * Inject a gentle localized wind gust from pointer movement in stage coordinates.
   */
  injectPointerGust(x: number, y: number, vx: number, vy: number): void {
    const speed = Math.hypot(vx, vy);
    if (speed < 18) return;
    const clampedSpeed = clamp(speed, 0, 900);
    const scale = (clampedSpeed / 900) * 1.25;
    const nx = vx / speed;
    const ny = vy / speed;

    if (this.eddies.length > 10) {
      this.eddies.shift();
    }
    this.eddies.push({
      x,
      y,
      vx: nx * scale,
      vy: ny * scale,
      energy: clamp(0.45 + scale * 0.55, 0.4, 1.0),
      radius: 230,
    });
  }

  update(dt: number): void {
    const decay = Math.exp(-2.4 * Math.max(0, dt));
    for (let i = this.eddies.length - 1; i >= 0; i--) {
      const e = this.eddies[i];
      e.energy *= decay;
      // Eddies drift gently downwind (left-to-right) as they dissipate
      e.x += (65 * this.strengthMultiplier + e.vx * 90) * dt;
      e.y += e.vy * 45 * dt;
      e.radius += 55 * dt;
      if (e.energy < 0.02) {
        this.eddies.splice(i, 1);
      }
    }
  }

  reset(): void {
    this.eddies = [];
  }

  /**
   * Global wind telemetry used by windmills and large suspension bridges.
   */
  getGlobalWind(time: number): { strength: number; gust: number } {
    const slowWave =
      0.5 +
      0.32 * Math.sin(time * 0.43) +
      0.18 * Math.sin(time * 0.97 + 1.3);
    const gust = clamp(slowWave, 0, 1);
    const strength = (0.72 + gust * 0.56) * this.strengthMultiplier;
    return { strength, gust };
  }

  /**
   * Evaluate wind vector at a specific point in 1920x1080 virtual stage space.
   */
  sample(x: number, y: number, time: number): WindSample {
    // Traveling gust wave moving left -> right across the stage
    const phase = time * 1.15 - x * 0.0024 - y * 0.0005;
    const waveA = Math.sin(phase);
    const waveB = Math.sin(phase * 1.73 + 2.1) * 0.5;
    const waveC = Math.sin(time * 0.37 - x * 0.0009 + 0.7) * 0.4;
    const gust = clamp(0.5 + (waveA + waveB + waveC) * 0.28, 0, 1);

    let vx = (0.75 + gust * 0.65) * this.strengthMultiplier;
    let vy = (Math.sin(time * 0.8 + x * 0.003) * 0.14) * this.strengthMultiplier;

    for (let i = 0; i < this.eddies.length; i++) {
      const e = this.eddies[i];
      const dx = x - e.x;
      const dy = y - e.y;
      const distSq = dx * dx + dy * dy;
      const rSq = e.radius * e.radius;
      if (distSq < rSq) {
        const falloff = (1 - distSq / rSq) * e.energy;
        vx += e.vx * falloff * 1.35;
        vy += e.vy * falloff * 1.1;
      }
    }

    return {
      vx,
      vy,
      strength: Math.hypot(vx, vy),
      gust,
    };
  }
}
