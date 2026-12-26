import { clamp01, lerp } from './foundry';

export interface AtmospherePhase {
  scrollProgress: number;
  emberFactor: number; // 1 = full glowing foundry embers, 0 = none
  petalFactor: number; // 0 = none, 1 = full sakura petals
  surfaceColor: string; // interpolated RGB hex for dark-to-stone transitions
  driftDirection: number; // -1..1 gentle vertical bias (+1 drifting down for petals, slightly buoyant for embers)
}

export interface WaterRipple {
  x: number;
  y: number;
  radius: number;
  maxRadius: number;
  strength: number; // 0..1 fading as radius approaches maxRadius
  age: number;
}

export interface MagneticOffset {
  x: number;
  y: number;
}

export interface DispatchValidationResult {
  valid: boolean;
  error?: string;
}

export interface AmbientParticleSpec {
  id: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  rotation: number;
  spin: number;
  swayPhase: number;
  swayAmp: number;
  depth: number; // 0.35..1 parallax/opacity depth
}

/**
 * Interpolates between volcanic obsidian (#0c0b0a) and warm gallery stone (#f3f0ea)
 * and transitions the live particle field from molten bronze embers to sakura petals.
 */
export function computeAtmospherePhase(rawScrollProgress: number): AtmospherePhase {
  const scrollProgress = clamp01(rawScrollProgress);

  // Embers dominate Hero, Craft Prelude, and Kinetic Aperture (0..0.34),
  // cross-morph cleanly across 0.34..0.48, and resolve into pure sakura petals
  // across the sunlit Stone chapters (0.48..0.85).
  const morphToPetal = clamp01((scrollProgress - 0.34) / 0.14);
  const footerReturn = clamp01((scrollProgress - 0.88) / 0.12);

  const petalFactor = Math.round(morphToPetal * (1 - footerReturn * 0.72) * 1000) / 1000;
  const emberFactor = Math.round((1 - morphToPetal) * 1000) / 1000;

  // Smooth RGB lerp between obsidian (#0c0b0a) and stone (#f3f0ea)
  const stoneWeight = clamp01((scrollProgress - 0.38) / 0.16) * (1 - footerReturn);
  const r = Math.round(lerp(12, 243, stoneWeight));
  const g = Math.round(lerp(11, 240, stoneWeight));
  const b = Math.round(lerp(10, 234, stoneWeight));
  const surfaceColor = `rgb(${r}, ${g}, ${b})`;

  // Embers float slightly upward/diagonally (-0.45), petals drift gently downward (+1.0).
  const driftDirection = Math.round(lerp(-0.45, 1, morphToPetal) * 100) / 100;

  return {
    scrollProgress,
    emberFactor,
    petalFactor,
    surfaceColor,
    driftDirection,
  };
}

export type BackgroundZone = 'obsidian' | 'stone' | 'sand';

export interface SectionBoundaries {
  stoneStartY: number;
  sandStartY: number;
  darkResumeY: number;
}

/**
 * Determines which open-canvas material band a viewport Y coordinate belongs to
 * so the z-0 live background paints pixel-exact obsidian/stone/sand backdrops
 * and switches embers to sakura petals right at the architectural louver seams.
 */
export function resolveBackgroundZone(
  viewportY: number,
  bounds: SectionBoundaries
): BackgroundZone {
  if (viewportY >= bounds.darkResumeY) return 'obsidian';
  if (viewportY >= bounds.sandStartY) return 'sand';
  if (viewportY >= bounds.stoneStartY) return 'stone';
  return 'obsidian';
}

/**
 * Clamps magnetic cursor attraction offset so buttons move with weighty restraint
 * without ever drifting away from their click target.
 */
export function computeMagneticOffset(
  cursorX: number,
  cursorY: number,
  centerX: number,
  centerY: number,
  strength = 0.26,
  maxOffsetPx = 10
): MagneticOffset {
  const dx = (cursorX - centerX) * strength;
  const dy = (cursorY - centerY) * strength;
  const dist = Math.hypot(dx, dy);

  if (dist <= maxOffsetPx || dist === 0) {
    return {
      x: Math.round(dx * 100) / 100,
      y: Math.round(dy * 100) / 100,
    };
  }

  const ratio = maxOffsetPx / dist;
  return {
    x: Math.round(dx * ratio * 100) / 100,
    y: Math.round(dy * ratio * 100) / 100,
  };
}

/**
 * Spawns a bounded ripple in the footer water reflection pool queue.
 */
export function addWaterRipple(
  ripples: WaterRipple[],
  x: number,
  y: number,
  maxRadius = 180,
  strength = 0.9,
  maxCount = 24
): WaterRipple[] {
  const next: WaterRipple = {
    x,
    y,
    radius: 4,
    maxRadius: Math.max(40, maxRadius),
    strength: clamp01(strength),
    age: 0,
  };
  const trimmed = ripples.length >= maxCount ? ripples.slice(ripples.length - maxCount + 1) : ripples;
  return [...trimmed, next];
}

/**
 * Advances active water ripples and removes rings that have fully dissipated.
 */
export function stepWaterRipples(ripples: WaterRipple[], dtSeconds: number): WaterRipple[] {
  const dt = Math.max(0, Math.min(0.1, dtSeconds));
  const next: WaterRipple[] = [];

  for (const ripple of ripples) {
    const expansionRate = 68 + ripple.maxRadius * 0.28;
    const radius = ripple.radius + expansionRate * dt;
    const progress = radius / ripple.maxRadius;
    if (progress >= 1) continue;

    next.push({
      ...ripple,
      radius,
      age: ripple.age + dt,
      strength: Math.max(0, (1 - progress) * (1 - progress) * 0.92),
    });
  }

  return next;
}

/**
 * Computes combined horizontal refraction displacement caused by active water ripples
 * at a given reflection scanline coordinate.
 */
export function sampleRippleDisplacement(
  ripples: WaterRipple[],
  sampleX: number,
  sampleY: number
): number {
  let offset = 0;
  for (const ripple of ripples) {
    const dx = sampleX - ripple.x;
    const dy = (sampleY - ripple.y) * 1.9; // Foreshortened water plane aspect
    const dist = Math.hypot(dx, dy);
    const bandWidth = 28;
    const delta = Math.abs(dist - ripple.radius);
    if (delta < bandWidth) {
      const envelope = 1 - delta / bandWidth;
      offset += Math.sin(((dist - ripple.radius) / bandWidth) * Math.PI * 2) * envelope * ripple.strength * 9;
    }
  }
  return Math.max(-18, Math.min(18, offset));
}

/**
 * Generates deterministic initial ambient particle specs for ember-to-sakura canvas.
 */
export function createParticleField(count: number, width: number, height: number): AmbientParticleSpec[] {
  const particles: AmbientParticleSpec[] = [];
  for (let i = 0; i < count; i++) {
    // Deterministic seeded distribution avoids hydration mismatches or clustering
    const s1 = Math.sin(i * 12.9898 + 78.233) * 43758.5453;
    const s2 = Math.sin(i * 93.9898 + 67.345) * 28473.2145;
    const s3 = Math.sin(i * 45.164 + 19.191) * 19381.9123;
    const r1 = s1 - Math.floor(s1);
    const r2 = s2 - Math.floor(s2);
    const r3 = s3 - Math.floor(s3);
    const depth = 0.35 + r3 * 0.65;

    particles.push({
      id: i,
      x: r1 * width,
      y: r2 * height,
      vx: (r3 - 0.5) * 14,
      vy: 18 + r2 * 24,
      size: 2.6 + depth * 5.6,
      rotation: r1 * Math.PI * 2,
      spin: (r2 - 0.5) * 1.4,
      swayPhase: r3 * Math.PI * 2,
      swayAmp: 12 + r1 * 24,
      depth,
    });
  }
  return particles;
}

/**
 * Validates email input for the interactive footer quarterly dispatch subscription.
 */
export function validateDispatchEmail(rawEmail: string): DispatchValidationResult {
  const email = rawEmail.trim();
  if (!email) {
    return { valid: false, error: 'Enter an email address to receive dispatches.' };
  }
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return { valid: false, error: 'Enter a valid email address.' };
  }
  return { valid: true };
}

/**
 * Formats live local time in Kanazawa (Asia/Tokyo) with clean tabular digits.
 */
export function formatKanazawaTime(date: Date): string {
  try {
    return new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Asia/Tokyo',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false,
    }).format(date);
  } catch {
    return '12:00:00';
  }
}
