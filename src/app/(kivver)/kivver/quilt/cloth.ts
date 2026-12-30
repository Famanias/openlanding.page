import { DataTexture, DataUtils, HalfFloatType, LinearFilter, RGBAFormat, Vector3 } from "three";

/** One patch is one unit. The quilt is 13 by 13 patches and lies on a bed whose top is at y = 0. */
export const PATCHES = 13;
export const LEFT = -6.5;
export const TOP = -5.5;
export const RIGHT = LEFT + PATCHES;
export const FOOT = TOP + PATCHES;
/** Where the mattress ends and the quilt hangs down. */
export const BED = { half: 4.55, foot: 5.7, radius: 0.5 };

const STEP = 0.125;
const PAD = 4;
const N = Math.round(PATCHES / STEP) + 1 + PAD * 2;
const X0 = LEFT - PAD * STEP;
const Z0 = TOP - PAD * STEP;

const smooth = (a: number, b: number, v: number) => {
  const t = Math.min(1, Math.max(0, (v - a) / (b - a)));
  return t * t * (3 - 2 * t);
};

/** Kentucky from west to east: flat river country, the bluegrass, then the mountains. */
const HILLS: [number, number, number, number][] = [
  // x, z, width, height
  [-3.4, -2.6, 1.5, 0.34], [-1.4, 0.6, 1.5, 0.3], [-3.9, 3.0, 1.4, 0.3], [0.6, -3.4, 1.7, 0.52], [1.4, 2.0, 1.25, 0.42],
  [3.3, -2.2, 1.35, 0.86], [2.5, 0.2, 1.0, 0.42], [4.0, 1.2, 1.15, 0.8], [2.9, 3.7, 1.2, 0.56], [-0.6, 4.2, 1.3, 0.3], [-1.9, -4.4, 1.6, 0.42], [4.3, -4.4, 1.3, 0.8],
];
export function relief(x: number, z: number) {
  let h = 0;
  for (const [hx, hz, w, a] of HILLS) h += a * Math.exp(-((x - hx) ** 2 + ((z - hz) * 1.15) ** 2) / (w * w));
  h += 0.05 * Math.sin(x * 1.7 + z * 0.6) * Math.sin(z * 1.3 - x * 0.4);
  // The cloth lies down again before it goes over the edge of the bed.
  return h * smooth(BED.half + 0.25, BED.half - 0.9, Math.abs(x)) * smooth(BED.foot + 0.25, BED.foot - 1, z);
}

/** Along the mattress, round its edge, then straight down. */
function over(e: number, r: number): [number, number] {
  if (e <= 0) return [e, 0];
  const quarter = (r * Math.PI) / 2;
  return e < quarter ? [r * Math.sin(e / r), r * (1 - Math.cos(e / r))] : [r, r + e - quarter];
}

/** Where a point of the flat quilt is, with the hills up (1) or smoothed down (0). */
export function lay(x: number, z: number, hills: number, out: Float32Array, i: number) {
  const s = Math.sign(x) || 1;
  const [ox, dx] = over(Math.abs(x) - BED.half, BED.radius);
  const [oz, dz] = over(z - BED.foot, BED.radius);
  const drop = Math.pow(dx ** 4 + dz ** 4, 0.25);
  const hang = smooth(0.15, 1.8, drop);
  // Folds where it hangs.
  const corner = 1 - 0.85 * Math.min(1, (Math.min(dx, dz) / (Math.max(dx, dz) + 0.01)) * 1.6);
  const fold = 0.17 * hang * corner * (Math.sin((dx > dz ? z * 2.9 : x * 2.7) + (s > 0 ? 1 : 0)) + 0.45 * Math.sin((dx > dz ? z : x) * 5.3 + 2) + 0.4);
  const h = relief(x, z);
  out[i] = s * (BED.half + ox + (dx > 0 ? fold * Math.min(1, dx / (dz + 0.2)) : 0));
  out[i + 1] = h * hills - drop + 0.03 * (1 - hills) * Math.sin(x * 2.1 + z) * Math.sin(z * 1.7);
  out[i + 2] = BED.foot + oz + (dz > 0 ? fold * Math.min(1, dz / (dx + 0.2)) : 0);
}

export type Pull = { x: number; z: number; dx: number; dy: number; dz: number };

/**
 * The quilt as a grid of points. Hills and folds are fixed, pulls and waves are worked out here every
 * frame. The shader and the camera read the same grid, so whatever stands on the quilt moves with it.
 */
export class Cloth {
  readonly position: DataTexture;
  readonly normal: DataTexture;
  readonly grid = { x: X0, z: Z0, step: STEP, n: N };
  private readonly up = new Float32Array(N * N * 3);
  private readonly down = new Float32Array(N * N * 3);
  private readonly now = new Float32Array(N * N * 3);
  private readonly facing = new Float32Array(N * N * 3);
  private readonly wave = new Float32Array(N * N);
  private readonly speed = new Float32Array(N * N);
  private readonly p16 = new Uint16Array(N * N * 4);
  private readonly n16 = new Uint16Array(N * N * 4);
  private energy = 0;
  private told = "";

  constructor() {
    for (let j = 0; j < N; j++)
      for (let i = 0; i < N; i++) {
        const k = (j * N + i) * 3;
        lay(X0 + i * STEP, Z0 + j * STEP, 1, this.up, k);
        lay(X0 + i * STEP, Z0 + j * STEP, 0, this.down, k);
      }
    const texture = (data: Uint16Array) => {
      const t = new DataTexture(data, N, N, RGBAFormat, HalfFloatType);
      t.minFilter = t.magFilter = LinearFilter;
      t.needsUpdate = true;
      return t;
    };
    this.position = texture(this.p16);
    this.normal = texture(this.n16);
    this.update(0, 1, null, null);
  }

  /** Something lands on the quilt, or lets go of it. */
  thump(x: number, z: number, strength: number, width = 0.55) {
    for (let j = 1; j < N - 1; j++)
      for (let i = 1; i < N - 1; i++) {
        const r2 = (X0 + i * STEP - x) ** 2 + (Z0 + j * STEP - z) ** 2;
        if (r2 < width * width * 9) this.speed[j * N + i] += strength * Math.exp(-r2 / (width * width));
      }
    this.energy = 1;
  }

  get moving() {
    return this.energy > 0.002;
  }

  /** Returns whether anything has changed. */
  update(dt: number, hills: number, pull: Pull | null, press: { x: number; z: number; k: number } | null) {
    if (this.energy > 0.002 && dt > 0) {
      const steps = Math.min(4, Math.ceil(dt / 0.009));
      const h = Math.min(dt / steps, 0.011);
      const { wave, speed } = this;
      let peak = 0;
      for (let s = 0; s < steps; s++) {
        for (let j = 1; j < N - 1; j++)
          for (let i = 1; i < N - 1; i++) {
            const k = j * N + i;
            const lap = wave[k - 1] + wave[k + 1] + wave[k - N] + wave[k + N] - 4 * wave[k];
            speed[k] += (lap * 1450 - wave[k] * 26) * h;
          }
        const drag = Math.exp(-3.1 * h);
        for (let k = 0; k < wave.length; k++) {
          speed[k] *= drag;
          wave[k] += speed[k] * h;
          const size = Math.abs(wave[k]) + Math.abs(speed[k]) * 0.05;
          if (size > peak) peak = size;
        }
      }
      this.energy = peak;
      if (peak <= 0.002) {
        wave.fill(0);
        speed.fill(0);
      }
    }
    const state = [hills.toFixed(4), this.energy > 0.002 ? Math.random() : 0, pull ? [pull.x, pull.z, pull.dx, pull.dy, pull.dz].map((v) => v.toFixed(3)) : "", press && press.k > 0.01 ? [press.x.toFixed(3), press.z.toFixed(3), press.k.toFixed(3)] : ""].join();
    if (state === this.told) return false;
    this.told = state;

    const { up, down, now, wave } = this;
    const reach = pull ? Math.hypot(pull.dx, pull.dy, pull.dz) : 0;
    for (let j = 0; j < N; j++)
      for (let i = 0; i < N; i++) {
        const c = j * N + i;
        const k = c * 3;
        let x = down[k] + (up[k] - down[k]) * hills;
        let y = down[k + 1] + (up[k + 1] - down[k + 1]) * hills + wave[c];
        let z = down[k + 2] + (up[k + 2] - down[k + 2]) * hills;
        if (reach > 0.002) {
          const rx = X0 + i * STEP - pull!.x;
          const rz = Z0 + j * STEP - pull!.z;
          const r = Math.hypot(rx, rz);
          if (r < 5) {
            // A tent round the fingers, with pleats running away from it.
            const w = 1 / Math.pow(1 + (r / 0.62) ** 2, 1.25);
            const pleat = Math.cos(Math.atan2(rz, rx) * 7 + 0.6) * 0.075 * reach * smooth(0.1, 0.7, r) * Math.exp(-r * 0.75);
            x += pull!.dx * w;
            y += pull!.dy * w + pleat;
            z += pull!.dz * w;
          }
        }
        if (press && press.k > 0.01) {
          const r2 = (X0 + i * STEP - press.x) ** 2 + (Z0 + j * STEP - press.z) ** 2;
          if (r2 < 4) y -= press.k * (0.09 * Math.exp(-r2 / 0.16) - 0.035 * Math.exp(-((Math.sqrt(r2) - 0.75) ** 2) / 0.08));
        }
        now[k] = x;
        now[k + 1] = y;
        now[k + 2] = z;
      }
    this.shade();
    return true;
  }

  private shade() {
    const { now, facing, p16, n16 } = this;
    const half = DataUtils.toHalfFloat;
    for (let j = 0; j < N; j++)
      for (let i = 0; i < N; i++) {
        const c = j * N + i;
        const l = (j * N + Math.max(0, i - 1)) * 3;
        const r = (j * N + Math.min(N - 1, i + 1)) * 3;
        const u = (Math.max(0, j - 1) * N + i) * 3;
        const d = (Math.min(N - 1, j + 1) * N + i) * 3;
        const ax = now[r] - now[l], ay = now[r + 1] - now[l + 1], az = now[r + 2] - now[l + 2];
        const bx = now[d] - now[u], by = now[d + 1] - now[u + 1], bz = now[d + 2] - now[u + 2];
        let nx = by * az - bz * ay, ny = bz * ax - bx * az, nz = bx * ay - by * ax;
        const len = Math.hypot(nx, ny, nz) || 1;
        nx /= len; ny /= len; nz /= len;
        const k = c * 3;
        facing[k] = nx; facing[k + 1] = ny; facing[k + 2] = nz;
        const q = c * 4;
        p16[q] = half(now[k]); p16[q + 1] = half(now[k + 1]); p16[q + 2] = half(now[k + 2]); p16[q + 3] = 15360;
        n16[q] = half(nx); n16[q + 1] = half(ny); n16[q + 2] = half(nz); n16[q + 3] = 0;
      }
    this.position.needsUpdate = true;
    this.normal.needsUpdate = true;
  }

  /** The same smoothing as in the shader, for one point. */
  private read(from: Float32Array, x: number, z: number, out: Vector3) {
    const fx = Math.min(N - 3, Math.max(1, (x - X0) / STEP));
    const fz = Math.min(N - 3, Math.max(1, (z - Z0) / STEP));
    const i = Math.floor(fx), j = Math.floor(fz);
    const weights = (t: number) => [(1 - t) ** 3 / 6, (4 - 6 * t * t + 3 * t ** 3) / 6, (1 + 3 * t + 3 * t * t - 3 * t ** 3) / 6, t ** 3 / 6];
    const wx = weights(fx - i), wz = weights(fz - j);
    out.set(0, 0, 0);
    for (let b = 0; b < 4; b++)
      for (let a = 0; a < 4; a++) {
        const k = ((j + b - 1) * N + i + a - 1) * 3;
        const w = wx[a] * wz[b];
        out.x += from[k] * w;
        out.y += from[k + 1] * w;
        out.z += from[k + 2] * w;
      }
    return out;
  }
  at(x: number, z: number, out: Vector3) {
    return this.read(this.now, x, z, out);
  }
  up_(x: number, z: number, out: Vector3) {
    return this.read(this.facing, x, z, out).normalize();
  }

  /** Where a ray meets the top of the quilt, as a point of the flat quilt. */
  hit(from: Vector3, way: Vector3): { x: number; z: number } | null {
    const p = new Vector3();
    let before = 1;
    for (let t = 0.3; t < 50; t += 0.12) {
      const x = from.x + way.x * t, y = from.y + way.y * t, z = from.z + way.z * t;
      if (Math.abs(x) > BED.half + 0.3 || z < TOP || z > BED.foot + 0.3) { before = 1; continue; }
      const gap = y - this.at(x, z, p).y;
      if (gap < 0) {
        const back = (0.12 * -gap) / (before - gap);
        return { x: x - way.x * back, z: z - way.z * back };
      }
      before = gap;
    }
    return null;
  }
  dispose() {
    this.position.dispose();
    this.normal.dispose();
  }
}

/** The middle of a patch on the flat quilt. */
export const centre = ([col, row]: [number, number]): [number, number] => [LEFT + col + 0.5, TOP + row + 0.5];
