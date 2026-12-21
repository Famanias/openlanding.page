// Continuous environmental motion: pooled steam/haze/dust particles, asynchronous illuminated windows,
// red aviation warning beacons, rotating ventilation fans, swaying catenary cables with electrical pulses,
// and distant aerial silhouettes. Zero per-frame heap allocations.

import { clamp, createRng, lerp, PALETTE, rgba, SCENE_WIDTH } from './palette';

export interface AnimatedWindow {
  x: number;
  y: number;
  w: number;
  h: number;
  layer: 'distant' | 'midground' | 'foreground';
  lit: boolean;
  brightness: number;
  targetBrightness: number;
  nextToggleTime: number;
  flickerPhase: number;
  warmTint: string;
}

export interface AviationBeacon {
  x: number;
  y: number;
  radius: number;
  period: number;
  phase: number;
  layer: 'distant' | 'midground' | 'foreground';
}

export interface VentFan {
  x: number;
  y: number;
  radius: number;
  blades: number;
  baseSpeed: number;
  angle: number;
  layer: 'midground' | 'foreground';
}

export interface CatenaryCable {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  sag: number;
  thickness: number;
  swayAmp: number;
  swayFreq: number;
  phase: number;
  layer: 'midground' | 'foreground';
  pulseProgress: number; // < 0 means inactive
  pulseSpeed: number;
  nextPulseTime: number;
}

export interface SteamEmitter {
  x: number;
  y: number;
  vx: number;
  vy: number;
  spread: number;
  baseRadius: number;
  rate: number;
  layer: 'midground' | 'foreground';
  backlit: boolean;
  accum: number;
}

interface SteamParticle {
  active: boolean;
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  maxRadius: number;
  age: number;
  life: number;
  seed: number;
  layer: 'midground' | 'foreground';
  backlit: boolean;
}

interface HazeWisp {
  x: number;
  y: number;
  width: number;
  height: number;
  speed: number;
  alpha: number;
  seed: number;
  depthBand: 0 | 1; // 0 = between far & mid skyline, 1 = canyon mist behind railway
}

interface DustMote {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  phase: number;
}

interface DistantAircraft {
  x: number;
  y: number;
  vx: number;
  scale: number;
  blinkPhase: number;
}

const MAX_STEAM_PARTICLES = 150;

export class DynamicEnvironment {
  readonly windows: AnimatedWindow[] = [];
  readonly beacons: AviationBeacon[] = [];
  readonly fans: VentFan[] = [];
  readonly cables: CatenaryCable[] = [];
  readonly emitters: SteamEmitter[] = [];
  private readonly steamPool: SteamParticle[] = [];
  private readonly hazeWisps: HazeWisp[] = [];
  private readonly dustMotes: DustMote[] = [];
  private readonly aircraft: DistantAircraft[] = [];
  private readonly rng = createRng(554433);
  private timeSec = 0;

  constructor() {
    this.initPools();
    this.initBeacons();
    this.initFans();
    this.initCables();
    this.initEmitters();
    this.initWindows();
    this.initHazeAndDust();
    this.initAircraft();
  }

  private initPools(): void {
    for (let i = 0; i < MAX_STEAM_PARTICLES; i++) {
      this.steamPool.push({
        active: false,
        x: 0,
        y: 0,
        vx: 0,
        vy: 0,
        radius: 6,
        maxRadius: 34,
        age: 0,
        life: 3,
        seed: i * 1.37,
        layer: 'midground',
        backlit: false,
      });
    }
  }

  private initBeacons(): void {
    const specs: Array<[number, number, number, number, AviationBeacon['layer']]> = [
      // Distant towers
      [509, 128, 3.2, 2.9, 'distant'],
      [811, 198, 2.8, 3.4, 'distant'],
      [1224, 96, 3.0, 2.6, 'distant'],
      [1425, 118, 2.8, 3.8, 'distant'],
      // Midground radio masts & roofs
      [654, 210, 4.4, 2.4, 'midground'],
      [365, 224, 4.2, 3.1, 'midground'],
      [611, 512, 4.5, 2.7, 'midground'],
      [310, 614, 5.2, 2.1, 'midground'],
      [1632, 240, 4.0, 2.9, 'midground'],
      [1480, 560, 3.8, 3.5, 'midground'],
      // Foreground equipment indicators
      [165, 855, 4.8, 2.3, 'foreground'],
      [1868, 520, 4.6, 2.8, 'foreground'],
      [1894, 275, 5.4, 3.2, 'foreground'],
      [1878, 865, 4.2, 2.5, 'foreground'],
    ];
    for (let i = 0; i < specs.length; i++) {
      const [x, y, radius, period, layer] = specs[i];
      this.beacons.push({ x, y, radius, period, phase: this.rng() * Math.PI * 2, layer });
    }
  }

  private initFans(): void {
    this.fans.push(
      // Right modular tower rooftop turbines
      { x: 1562, y: 448, radius: 17, blades: 5, baseSpeed: 2.8, angle: 0.4, layer: 'midground' },
      { x: 1608, y: 452, radius: 14, blades: 4, baseSpeed: -3.4, angle: 1.9, layer: 'midground' },
      // Midground left industrial exhaust turbine
      { x: 425, y: 695, radius: 18, blades: 6, baseSpeed: 2.3, angle: 1.1, layer: 'midground' },
      // Foreground right machinery exhaust fan
      { x: 1585, y: 896, radius: 22, blades: 6, baseSpeed: 3.1, angle: 0.7, layer: 'foreground' },
      // Foreground left ventilation intake
      { x: 196, y: 590, radius: 16, blades: 5, baseSpeed: -2.6, angle: 2.4, layer: 'foreground' }
    );
  }

  private initCables(): void {
    const specs: Array<[number, number, number, number, number, number, CatenaryCable['layer']]> = [
      // Left cantilevered walkway sagging power lines
      [238, 378, 372, 374, 26, 2.1, 'midground'],
      [246, 384, 456, 366, 38, 1.6, 'midground'],
      // Central mid-truss bridge cables
      [688, 725, 922, 725, 22, 1.5, 'midground'],
      [924, 725, 1142, 725, 18, 1.4, 'midground'],
      [698, 868, 892, 866, 28, 2.0, 'midground'],
      [895, 866, 1085, 865, 24, 1.8, 'midground'],
      // Right lower viaduct utility cables
      [1300, 825, 1490, 882, 34, 1.9, 'midground'],
      // Upper-right foreground overhead truss bridge catenary cables
      [1355, 8, 1742, 118, 44, 2.8, 'foreground'],
      [1405, 16, 1744, 128, 30, 1.9, 'foreground'],
      // Left foreground building hanging conduit
      [122, 650, 255, 795, 32, 2.3, 'foreground'],
    ];

    for (let i = 0; i < specs.length; i++) {
      const [x1, y1, x2, y2, sag, thickness, layer] = specs[i];
      this.cables.push({
        x1,
        y1,
        x2,
        y2,
        sag,
        thickness,
        swayAmp: 2.2 + this.rng() * 2.5,
        swayFreq: 0.7 + this.rng() * 0.65,
        phase: this.rng() * Math.PI * 2,
        layer,
        pulseProgress: -1,
        pulseSpeed: 0.45 + this.rng() * 0.35,
        nextPulseTime: 2 + this.rng() * 8,
      });
    }
  }

  private initEmitters(): void {
    this.emitters.push(
      // Iconic right modular tower tall smokestack
      { x: 1702, y: 172, vx: -16, vy: -24, spread: 9, baseRadius: 11, rate: 5.2, layer: 'midground', backlit: true, accum: 0 },
      // Midground left industrial chimney
      { x: 562, y: 472, vx: -12, vy: -19, spread: 7, baseRadius: 9, rate: 3.4, layer: 'midground', backlit: true, accum: 0 },
      // Midground right terrace vent
      { x: 1418, y: 545, vx: -10, vy: -16, spread: 6, baseRadius: 8, rate: 2.6, layer: 'midground', backlit: false, accum: 0 },
      // Foreground left oversized curved ventilation pipe exhaust
      { x: 108, y: 360, vx: 14, vy: -22, spread: 8, baseRadius: 10, rate: 3.0, layer: 'foreground', backlit: true, accum: 0 },
      // Foreground lower-right steam relief valve
      { x: 1720, y: 690, vx: -18, vy: -20, spread: 8, baseRadius: 9, rate: 2.8, layer: 'foreground', backlit: false, accum: 0 }
    );
  }

  private initWindows(): void {
    const addBlock = (
      x: number,
      y: number,
      w: number,
      h: number,
      cols: number,
      rows: number,
      layer: AnimatedWindow['layer'],
      density: number
    ) => {
      const cw = w / cols;
      const ch = h / rows;
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          if (this.rng() > density) continue;
          const lit = this.rng() > 0.35;
          const warmTint =
            this.rng() > 0.28
              ? PALETTE.windowAmber
              : this.rng() > 0.45
                ? PALETTE.windowHot
                : PALETTE.activeSignal;
          this.windows.push({
            x: x + c * cw + cw * 0.22,
            y: y + r * ch + ch * 0.24,
            w: Math.max(2.5, cw * 0.56),
            h: Math.max(2.5, ch * 0.44),
            layer,
            lit,
            brightness: lit ? 0.65 + this.rng() * 0.35 : 0.08,
            targetBrightness: lit ? 0.85 : 0.08,
            nextToggleTime: 1.5 + this.rng() * 14,
            flickerPhase: this.rng() * 100,
            warmTint,
          });
        }
      }
    };

    // Distant rust towers
    addBlock(480, 210, 62, 230, 5, 16, 'distant', 0.24);
    addBlock(1272, 95, 76, 360, 4, 22, 'distant', 0.22);
    addBlock(1418, 225, 108, 250, 6, 14, 'distant', 0.25);

    // Midground left industrial buildings
    addBlock(338, 425, 92, 165, 6, 10, 'midground', 0.32);
    addBlock(545, 500, 195, 115, 12, 6, 'midground', 0.28);
    addBlock(285, 695, 195, 195, 10, 10, 'midground', 0.36);
    addBlock(520, 690, 145, 220, 7, 11, 'midground', 0.3);

    // Midground right iconic modular apartment/reactor tower
    addBlock(1510, 488, 220, 240, 8, 9, 'midground', 0.38);
    addBlock(1365, 588, 105, 125, 6, 7, 'midground', 0.34);

    // Foreground left & right deep shadow frames
    addBlock(18, 45, 86, 265, 4, 14, 'foreground', 0.34);
    addBlock(22, 875, 190, 170, 6, 5, 'foreground', 0.32);
    addBlock(1830, 315, 78, 240, 4, 10, 'foreground', 0.34);
    addBlock(1445, 905, 210, 140, 7, 5, 'foreground', 0.32);
  }

  private initHazeAndDust(): void {
    for (let i = 0; i < 16; i++) {
      const band: 0 | 1 = i < 9 ? 0 : 1;
      this.hazeWisps.push({
        x: this.rng() * (SCENE_WIDTH + 600) - 300,
        y: band === 0 ? 415 + this.rng() * 140 : 540 + this.rng() * 180,
        width: 280 + this.rng() * 340,
        height: 46 + this.rng() * 58,
        speed: (band === 0 ? 10 : 17) + this.rng() * 12,
        alpha: (band === 0 ? 0.22 : 0.17) + this.rng() * 0.14,
        seed: this.rng() * Math.PI * 2,
        depthBand: band,
      });
    }

    for (let i = 0; i < 42; i++) {
      this.dustMotes.push({
        x: this.rng() * SCENE_WIDTH,
        y: 120 + this.rng() * 760,
        vx: -8 - this.rng() * 14,
        vy: -3 + this.rng() * 6,
        size: 1.2 + this.rng() * 2.2,
        alpha: 0.18 + this.rng() * 0.38,
        phase: this.rng() * Math.PI * 2,
      });
    }
  }

  private initAircraft(): void {
    this.aircraft.push(
      { x: 420, y: 270, vx: 22, scale: 0.9, blinkPhase: 0.3 },
      { x: 1480, y: 215, vx: -16, scale: 0.68, blinkPhase: 2.1 },
      { x: 980, y: 318, vx: 13, scale: 0.55, blinkPhase: 4.0 }
    );
  }

  /** Pre-seed steam plumes when skipping straight to living state (?autostart=1 or reduced motion) */
  warmStart(): void {
    for (let i = 0; i < 45; i++) {
      this.update(0.12, 1, 0, 0, false);
    }
  }

  update(
    dt: number,
    activityFactor: number,
    pointerSceneX: number,
    pointerSceneY: number,
    reducedMotion: boolean
  ): void {
    const safeDt = clamp(dt, 0, 0.1);
    const motionScale = reducedMotion ? 0.2 : 1.0;
    this.timeSec += safeDt * motionScale;

    // 1. Update rotating fans (accelerate gently when pointer passes nearby)
    for (const fan of this.fans) {
      const dist = Math.hypot(pointerSceneX - fan.x, pointerSceneY - fan.y);
      const boost = dist < 240 ? 1 + (1 - dist / 240) * 1.45 : 1;
      fan.angle += fan.baseSpeed * boost * activityFactor * safeDt * motionScale;
    }

    // 2. Update asynchronous window toggles and subtle electrical flickers
    for (const w of this.windows) {
      if (this.timeSec >= w.nextToggleTime && activityFactor > 0.3) {
        w.lit = this.rng() > 0.42;
        w.targetBrightness = w.lit ? 0.62 + this.rng() * 0.38 : 0.06;
        w.nextToggleTime = this.timeSec + 2.5 + this.rng() * 14;
      }
      // Occasional subtle electrical flicker
      const flick =
        w.lit && Math.sin(this.timeSec * 19 + w.flickerPhase) > 0.985 ? 0.45 : 1.0;
      w.brightness = lerp(w.brightness, w.targetBrightness * flick, 1 - Math.exp(-5 * safeDt));
    }

    // 3. Update cable electrical pulses (also triggered softly when pointer passes near midpoint)
    for (const c of this.cables) {
      const mx = (c.x1 + c.x2) * 0.5;
      const my = (c.y1 + c.y2) * 0.5 + c.sag * 0.5;
      const pointerNear = Math.hypot(pointerSceneX - mx, pointerSceneY - my) < 160;

      if (c.pulseProgress < 0) {
        if (
          activityFactor > 0.5 &&
          (this.timeSec >= c.nextPulseTime || (pointerNear && this.rng() < 0.06))
        ) {
          c.pulseProgress = 0;
        }
      } else {
        c.pulseProgress += c.pulseSpeed * safeDt * motionScale;
        if (c.pulseProgress > 1.05) {
          c.pulseProgress = -1;
          c.nextPulseTime = this.timeSec + 4 + this.rng() * 12;
        }
      }
    }

    // 4. Emit & step pooled steam particles
    const windBiasX = clamp((pointerSceneX - 960) / 960, -1, 1) * 12;
    for (const em of this.emitters) {
      if (activityFactor > 0.25) {
        em.accum += em.rate * activityFactor * safeDt * (reducedMotion ? 0.35 : 1);
        while (em.accum >= 1) {
          em.accum -= 1;
          this.spawnSteam(em);
        }
      }
    }

    for (const p of this.steamPool) {
      if (!p.active) continue;
      p.age += safeDt * motionScale;
      if (p.age >= p.life) {
        p.active = false;
        continue;
      }
      const prog = p.age / p.life;
      const turb = Math.sin(this.timeSec * 2.1 + p.seed + prog * 5) * 9;
      p.x += (p.vx + windBiasX * 0.55 + turb) * safeDt * motionScale;
      p.y += p.vy * (1 - prog * 0.45) * safeDt * motionScale;
      p.radius = lerp(p.radius, p.maxRadius, 1 - Math.exp(-1.5 * safeDt));
    }

    // 5. Drift haze wisps & sunlit dust motes
    for (const w of this.hazeWisps) {
      w.x += (w.speed + windBiasX * 0.3) * safeDt * motionScale;
      if (w.x > SCENE_WIDTH + w.width * 0.6) {
        w.x = -w.width * 0.6;
      }
    }

    for (const d of this.dustMotes) {
      d.x += (d.vx + windBiasX * 0.7) * safeDt * motionScale;
      d.y += (d.vy + Math.sin(this.timeSec * 1.4 + d.phase) * 4) * safeDt * motionScale;
      if (d.x < -15) d.x = SCENE_WIDTH + 15;
      if (d.x > SCENE_WIDTH + 15) d.x = -15;
      if (d.y < 80) d.y = 880;
      if (d.y > 880) d.y = 80;
    }

    // 6. Distant aircraft silhouettes
    for (const ac of this.aircraft) {
      ac.x += ac.vx * safeDt * motionScale;
      if (ac.vx > 0 && ac.x > 1680) ac.x = 240;
      if (ac.vx < 0 && ac.x < 240) ac.x = 1680;
    }
  }

  private spawnSteam(em: SteamEmitter): void {
    for (let i = 0; i < this.steamPool.length; i++) {
      const p = this.steamPool[i];
      if (!p.active) {
        p.active = true;
        p.x = em.x + (this.rng() - 0.5) * em.spread;
        p.y = em.y + (this.rng() - 0.5) * 4;
        p.vx = em.vx + (this.rng() - 0.5) * 14;
        p.vy = em.vy - this.rng() * 10;
        p.radius = em.baseRadius * (0.75 + this.rng() * 0.5);
        p.maxRadius = p.radius * (3.2 + this.rng() * 1.8);
        p.age = 0;
        p.life = 2.8 + this.rng() * 2.4;
        p.seed = this.rng() * 100;
        p.layer = em.layer;
        p.backlit = em.backlit;
        return;
      }
    }
  }

  drawHazeBand(ctx: CanvasRenderingContext2D, band: 0 | 1, revealAlpha: number): void {
    if (revealAlpha <= 0.01) return;
    ctx.save();
    for (const w of this.hazeWisps) {
      if (w.depthBand !== band) continue;
      const yOsc = Math.sin(this.timeSec * 0.45 + w.seed) * 6;
      const grad = ctx.createRadialGradient(
        w.x,
        w.y + yOsc,
        w.height * 0.15,
        w.x,
        w.y + yOsc,
        w.width * 0.55
      );
      const col = band === 0 ? PALETTE.horizonPeach : PALETTE.atmosphericAmber;
      grad.addColorStop(0, rgba(col, w.alpha * revealAlpha));
      grad.addColorStop(0.55, rgba(col, w.alpha * 0.42 * revealAlpha));
      grad.addColorStop(1, rgba(col, 0));

      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.ellipse(w.x, w.y + yOsc, w.width * 0.55, w.height, 0, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  drawDistantAircraft(ctx: CanvasRenderingContext2D, revealAlpha: number): void {
    if (revealAlpha <= 0.05) return;
    ctx.save();
    for (const ac of this.aircraft) {
      const dir = ac.vx >= 0 ? 1 : -1;
      const s = ac.scale;
      ctx.save();
      ctx.translate(ac.x, ac.y);
      ctx.scale(dir * s, s);
      ctx.fillStyle = rgba(PALETTE.rustRed, 0.72 * revealAlpha);
      ctx.beginPath();
      ctx.moveTo(14, 0);
      ctx.lineTo(-4, -3.5);
      ctx.lineTo(-12, -1.5);
      ctx.lineTo(-15, -5);
      ctx.lineTo(-13, 1.5);
      ctx.lineTo(4, 2.5);
      ctx.closePath();
      ctx.fill();

      // Tiny blinking strobe
      const blink = Math.sin(this.timeSec * 4.5 + ac.blinkPhase) > 0.65 ? 1 : 0.2;
      ctx.fillStyle = rgba(PALETTE.activeSignal, blink * revealAlpha);
      ctx.beginPath();
      ctx.arc(-8, -1, 1.6, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
    ctx.restore();
  }

  drawWindows(
    ctx: CanvasRenderingContext2D,
    layer: AnimatedWindow['layer'],
    activation: number
  ): void {
    if (activation <= 0.01) return;
    ctx.save();
    for (let i = 0; i < this.windows.length; i++) {
      const w = this.windows[i];
      if (w.layer !== layer) continue;
      // Staggered activation during Phase 4
      const stagger = clamp((activation * 1.35) - (i % 19) * 0.02, 0, 1);
      const a = w.brightness * stagger;
      if (a <= 0.06) continue;
      ctx.fillStyle = rgba(w.warmTint, a * (layer === 'distant' ? 0.68 : 0.92));
      ctx.fillRect(w.x, w.y, w.w, w.h);
    }
    ctx.restore();
  }

  drawBeacons(
    ctx: CanvasRenderingContext2D,
    layer: AviationBeacon['layer'],
    activation: number
  ): void {
    if (activation <= 0.01) return;
    ctx.save();
    for (const b of this.beacons) {
      if (b.layer !== layer) continue;
      const wave = 0.5 + 0.5 * Math.sin((this.timeSec / b.period) * Math.PI * 2 + b.phase);
      const intensity = (0.28 + 0.72 * Math.pow(wave, 2.2)) * activation;

      // Soft localized glow halo
      const haloR = b.radius * (3.8 + intensity * 2.2);
      const grad = ctx.createRadialGradient(b.x, b.y, 0.5, b.x, b.y, haloR);
      grad.addColorStop(0, rgba(PALETTE.activeSignal, 0.72 * intensity));
      grad.addColorStop(0.4, rgba(PALETTE.vermilionSun, 0.25 * intensity));
      grad.addColorStop(1, rgba(PALETTE.vermilionSun, 0));
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(b.x, b.y, haloR, 0, Math.PI * 2);
      ctx.fill();

      // Crisp incandescent center
      ctx.fillStyle = rgba(PALETTE.signalCore, 0.85 * intensity);
      ctx.beginPath();
      ctx.arc(b.x, b.y, b.radius * 0.52, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  drawFans(
    ctx: CanvasRenderingContext2D,
    layer: VentFan['layer'],
    reveal: number
  ): void {
    if (reveal <= 0.05) return;
    ctx.save();
    ctx.globalAlpha = reveal;
    for (const fan of this.fans) {
      if (fan.layer !== layer) continue;
      ctx.save();
      ctx.translate(fan.x, fan.y);

      // Circular recessed housing
      ctx.fillStyle = PALETTE.nearBlack;
      ctx.strokeStyle = PALETTE.burntOrange;
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.arc(0, 0, fan.radius, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Rotating fan blades
      ctx.rotate(fan.angle);
      ctx.fillStyle = PALETTE.deepBrown;
      ctx.strokeStyle = PALETTE.sunlitCopper;
      ctx.lineWidth = 1.1;
      for (let i = 0; i < fan.blades; i++) {
        ctx.rotate((Math.PI * 2) / fan.blades);
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(fan.radius * 0.86, -fan.radius * 0.2);
        ctx.lineTo(fan.radius * 0.86, fan.radius * 0.14);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      }

      // Center hub
      ctx.fillStyle = PALETTE.burntOrange;
      ctx.beginPath();
      ctx.arc(0, 0, fan.radius * 0.22, 0, Math.PI * 2);
      ctx.fill();

      // Protective cross grille
      ctx.rotate(-fan.angle);
      ctx.strokeStyle = PALETTE.inkBlack;
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(-fan.radius, 0);
      ctx.lineTo(fan.radius, 0);
      ctx.moveTo(0, -fan.radius);
      ctx.lineTo(0, fan.radius);
      ctx.stroke();

      ctx.restore();
    }
    ctx.restore();
  }

  drawCables(
    ctx: CanvasRenderingContext2D,
    layer: CatenaryCable['layer'],
    reveal: number
  ): void {
    if (reveal <= 0.05) return;
    ctx.save();
    ctx.globalAlpha = reveal;

    for (const c of this.cables) {
      if (c.layer !== layer) continue;
      const sway = Math.sin(this.timeSec * c.swayFreq + c.phase) * c.swayAmp;
      const cx = (c.x1 + c.x2) * 0.5 + sway * 0.45;
      const cy = (c.y1 + c.y2) * 0.5 + c.sag + sway;

      // Primary ink cable anchored strictly to (x1,y1) and (x2,y2)
      ctx.strokeStyle = PALETTE.inkBlack;
      ctx.lineWidth = c.thickness;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(c.x1, c.y1);
      ctx.quadraticCurveTo(cx, cy, c.x2, c.y2);
      ctx.stroke();

      // Subtle copper rim sheen
      ctx.strokeStyle = rgba(PALETTE.burntOrange, 0.35);
      ctx.lineWidth = Math.max(0.8, c.thickness * 0.4);
      ctx.beginPath();
      ctx.moveTo(c.x1, c.y1 - 0.7);
      ctx.quadraticCurveTo(cx, cy - 0.7, c.x2, c.y2 - 0.7);
      ctx.stroke();

      // Travelling electrical conduit pulse
      if (c.pulseProgress >= 0 && c.pulseProgress <= 1) {
        const t = c.pulseProgress;
        const omt = 1 - t;
        const px = omt * omt * c.x1 + 2 * omt * t * cx + t * t * c.x2;
        const py = omt * omt * c.y1 + 2 * omt * t * cy + t * t * c.y2;

        const grad = ctx.createRadialGradient(px, py, 0.5, px, py, 14);
        grad.addColorStop(0, rgba(PALETTE.windowHot, 0.95));
        grad.addColorStop(0.45, rgba(PALETTE.activeSignal, 0.55));
        grad.addColorStop(1, rgba(PALETTE.activeSignal, 0));
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(px, py, 14, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    ctx.restore();
  }

  drawSteam(ctx: CanvasRenderingContext2D, layer: SteamParticle['layer']): void {
    ctx.save();
    for (const p of this.steamPool) {
      if (!p.active || p.layer !== layer) continue;
      const prog = p.age / p.life;
      const fadeIn = clamp(prog * 4.5, 0, 1);
      const fadeOut = clamp((1 - prog) * 1.4, 0, 1);
      const alpha = fadeIn * fadeOut * (p.backlit ? 0.42 : 0.32);

      // Stylized multi-lobe organic cloud puff tinted warm amber where backlit by the sun
      const col = p.backlit ? PALETTE.cloudLight : PALETTE.horizonPeach;
      const rim = p.backlit ? PALETTE.cloudMid : PALETTE.atmosphericAmber;

      const grad = ctx.createRadialGradient(
        p.x - p.radius * 0.2,
        p.y - p.radius * 0.2,
        p.radius * 0.1,
        p.x,
        p.y,
        p.radius
      );
      grad.addColorStop(0, rgba(col, alpha));
      grad.addColorStop(0.65, rgba(rim, alpha * 0.55));
      grad.addColorStop(1, rgba(rim, 0));

      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
      ctx.fill();

      // Turbulent edge lobe
      const lx = p.x + Math.cos(p.seed + prog * 3.2) * p.radius * 0.45;
      const ly = p.y + Math.sin(p.seed + prog * 2.7) * p.radius * 0.35;
      ctx.beginPath();
      ctx.arc(lx, ly, p.radius * 0.62, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  drawDustMotes(ctx: CanvasRenderingContext2D, reveal: number): void {
    if (reveal <= 0.05) return;
    ctx.save();
    for (const d of this.dustMotes) {
      const shimmer = 0.5 + 0.5 * Math.sin(this.timeSec * 2.2 + d.phase);
      ctx.fillStyle = rgba(PALETTE.parchmentSky, d.alpha * shimmer * reveal);
      ctx.beginPath();
      ctx.arc(d.x, d.y, d.size, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }
}
