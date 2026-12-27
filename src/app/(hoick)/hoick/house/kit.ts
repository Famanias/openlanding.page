/**
 * A small modelling kit. Every shape is written into one long list per material, so the whole house
 * is drawn in a few dozen calls. It knows nothing about WebGL and also runs in tests.
 *
 * Each vertex carries, besides position, normal, uv and colour:
 *   surf   roughness, metalness, glow, room (0 is outdoors, -1 the outside walls of the wing)
 *   pivot  the middle of its piece
 *   build  when its piece arrives, and from which direction
 */
export type V3 = readonly [number, number, number];
export type Bucket = { position: number[]; normal: number[]; uv: number[]; color: number[]; surf: number[]; pivot: number[]; build: number[]; index: number[] };
export type Box = { min: V3; max: V3; room: number; material: string };
export type Look = { color?: string; rough?: number; metal?: number; glow?: number };
type BoxOptions = { bevel?: number; grain?: 0 | 1 | 2; skip?: string; shift?: number };

const linear = (c: number) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
const cache = new Map<string, V3>();
function rgb(hex: string): V3 {
  let c = cache.get(hex);
  if (!c) {
    const n = parseInt(hex.slice(1), 16);
    c = [linear((n >> 16) / 255), linear(((n >> 8) & 255) / 255), linear((n & 255) / 255)];
    cache.set(hex, c);
  }
  return c;
}

/** Repeatable random numbers, so the house is the same on every visit. */
export function dice(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export class Kit {
  readonly buckets = new Map<string, Bucket>();
  readonly boxes: Box[] = [];
  /** Metres covered by one repeat of a texture. */
  constructor(private readonly sizes: Record<string, number> = {}) {}

  private tint: V3 = [1, 1, 1];
  private rough = 0.7;
  private metal = 0;
  private glow = 0;
  private roomNow = 0;
  private when: [number, number, number, number] = [-10, 0, 0, 0];
  private middle: V3 | null = null;
  /** Rotation around y, then translation. */
  private frame = { c: 1, s: 0, x: 0, y: 0, z: 0 };

  look(l: Look) {
    this.tint = rgb(l.color ?? "#FFFFFF");
    this.rough = l.rough ?? 0.7;
    this.metal = l.metal ?? 0;
    this.glow = l.glow ?? 0;
    return this;
  }
  /** Multiplies the current colour, for boards and bricks that differ a little. */
  shade(k: number) {
    this.tint = [this.tint[0] * k, this.tint[1] * k, this.tint[2] * k];
    return this;
  }
  get currentRoom() {
    return this.roomNow;
  }
  room(n: number) {
    this.roomNow = n;
    return this;
  }
  /** Pieces from now on arrive at `start`, coming from the given offset. */
  arrive(start: number, dx = 0, dy = 0, dz = 0) {
    this.when = [start, dx, dy, dz];
    return this;
  }
  /** Everything built inside `make` stands at this place, turned around y, and arrives as one piece. */
  put(x: number, y: number, z: number, turn: number, make: () => void) {
    const [frame, middle] = [this.frame, this.middle];
    const c = Math.cos(turn);
    const s = Math.sin(turn);
    const o = this.frame;
    this.frame = { c: o.c * c - o.s * s, s: o.s * c + o.c * s, x: o.x + o.c * x + o.s * z, y: o.y + y, z: o.z - o.s * x + o.c * z };
    if (!middle) this.middle = [this.frame.x, this.frame.y, this.frame.z];
    make();
    this.frame = frame;
    this.middle = middle;
  }

  private bucket(material: string) {
    let b = this.buckets.get(material);
    if (!b) this.buckets.set(material, (b = { position: [], normal: [], uv: [], color: [], surf: [], pivot: [], build: [], index: [] }));
    return b;
  }
  private world(p: V3): V3 {
    const f = this.frame;
    return [f.x + f.c * p[0] + f.s * p[2], f.y + p[1], f.z - f.s * p[0] + f.c * p[2]];
  }
  private vertex(b: Bucket, p: V3, n: V3, u: number, v: number, pivot: V3) {
    const f = this.frame;
    const w = this.world(p);
    b.position.push(w[0], w[1], w[2]);
    b.normal.push(f.c * n[0] + f.s * n[2], n[1], -f.s * n[0] + f.c * n[2]);
    b.uv.push(u, v);
    b.color.push(this.tint[0], this.tint[1], this.tint[2]);
    b.surf.push(this.rough, this.metal, this.glow, this.roomNow);
    b.pivot.push(pivot[0], pivot[1], pivot[2]);
    b.build.push(this.when[0], this.when[1], this.when[2], this.when[3]);
    return b.position.length / 3 - 1;
  }
  /** Adds two triangles that face the same way as `towards`. */
  private face(b: Bucket, i: number[], towards: V3) {
    const at = (k: number): V3 => [b.position[k * 3], b.position[k * 3 + 1], b.position[k * 3 + 2]];
    const f = this.frame;
    const t: V3 = [f.c * towards[0] + f.s * towards[2], towards[1], -f.s * towards[0] + f.c * towards[2]];
    const n = cross(sub(at(i[1]), at(i[0])), sub(at(i[2]), at(i[0])));
    const flip = n[0] * t[0] + n[1] * t[1] + n[2] * t[2] < 0;
    for (let k = 1; k + 1 < i.length; k++) b.index.push(i[0], flip ? i[k + 1] : i[k], flip ? i[k] : i[k + 1]);
  }

  /** A box between two corners. With a bevel its edges catch the light. `skip` leaves out faces, e.g. "-y". */
  box(material: string, a: V3, z: V3, { bevel = 0, grain = 1, skip = "", shift = 0 }: BoxOptions = {}) {
    const b = this.bucket(material);
    const lo: V3 = [Math.min(a[0], z[0]), Math.min(a[1], z[1]), Math.min(a[2], z[2])];
    const hi: V3 = [Math.max(a[0], z[0]), Math.max(a[1], z[1]), Math.max(a[2], z[2])];
    const mid: V3 = [(lo[0] + hi[0]) / 2, (lo[1] + hi[1]) / 2, (lo[2] + hi[2]) / 2];
    const pivot = this.middle ?? this.world(mid);
    const size = this.sizes[material] ?? 1;
    const r = Math.min(bevel, (hi[0] - lo[0]) / 2.01, (hi[1] - lo[1]) / 2.01, (hi[2] - lo[2]) / 2.01);
    this.note(lo, hi, material);
    const ids: number[][] = [[], [], []];
    for (let ax = 0; ax < 3; ax++) {
      const across = [0, 1, 2].filter((k) => k !== ax);
      const v = across.includes(grain) ? grain : across[1];
      const u = across[0] === v ? across[1] : across[0];
      for (let c = 0; c < 8; c++) {
        const p = [0, 1, 2].map((k) => {
          const high = (c >> k) & 1;
          return (high ? hi[k] : lo[k]) + (k === ax ? 0 : high ? -r : r);
        }) as unknown as V3;
        const n = [0, 0, 0];
        n[ax] = (c >> ax) & 1 ? 1 : -1;
        ids[ax][c] = this.vertex(b, p, n as unknown as V3, p[u] / size + shift * 0.37, p[v] / size + shift, pivot);
      }
    }
    for (let ax = 0; ax < 3; ax++) {
      const [p, q] = [0, 1, 2].filter((k) => k !== ax);
      for (const side of [0, 1]) {
        if (skip.includes(`${side ? "+" : "-"}${"xyz"[ax]}`)) continue;
        const n = [0, 0, 0];
        n[ax] = side ? 1 : -1;
        const base = side << ax;
        this.face(b, [base, base | (1 << p), base | (1 << p) | (1 << q), base | (1 << q)].map((c) => ids[ax][c]), n as unknown as V3);
      }
    }
    if (r <= 0) return this;
    for (let along = 0; along < 3; along++) {
      const [p, q] = [0, 1, 2].filter((k) => k !== along);
      for (let s = 0; s < 4; s++) {
        const c = ((s & 1) << p) | ((s >> 1) << q);
        const n = [0, 0, 0];
        n[p] = s & 1 ? 1 : -1;
        n[q] = s >> 1 ? 1 : -1;
        this.face(b, [ids[p][c], ids[p][c | (1 << along)], ids[q][c | (1 << along)], ids[q][c]], n as unknown as V3);
      }
    }
    for (let c = 0; c < 8; c++) this.face(b, [ids[0][c], ids[1][c], ids[2][c]], [c & 1 ? 1 : -1, c & 2 ? 1 : -1, c & 4 ? 1 : -1]);
    return this;
  }

  private note(lo: V3, hi: V3, material: string) {
    const p = [lo, hi, [lo[0], lo[1], hi[2]] as V3, [hi[0], hi[1], lo[2]] as V3].map((v) => this.world(v));
    const pick = (f: (...v: number[]) => number): V3 => [f(...p.map((v) => v[0])), f(...p.map((v) => v[1])), f(...p.map((v) => v[2]))];
    this.boxes.push({ min: pick(Math.min), max: pick(Math.max), room: this.roomNow, material });
  }

  /** A flat shape with any number of corners. */
  flat(material: string, corners: V3[], uv?: [number, number][], towards?: V3) {
    const b = this.bucket(material);
    const n = towards ?? unit(cross(sub(corners[1], corners[0]), sub(corners[2], corners[0])));
    const size = this.sizes[material] ?? 1;
    const mid = corners.reduce<V3>((s, c) => [s[0] + c[0] / corners.length, s[1] + c[1] / corners.length, s[2] + c[2] / corners.length], [0, 0, 0]);
    const pivot = this.middle ?? this.world(mid);
    const steep = Math.abs(n[1]) > 0.7;
    const sideways = Math.abs(n[0]) > Math.abs(n[2]);
    this.face(b, corners.map((c, i) => this.vertex(b, c, unit(n), uv ? uv[i][0] : (sideways && !steep ? c[2] : c[0]) / size, uv ? uv[i][1] : (steep ? c[2] : c[1]) / size, pivot)), n);
    return this;
  }

  /** A grid of points from a function of u and v, with smooth normals. They point along `out`, or away from `from`. */
  sheet(material: string, nu: number, nv: number, at: (u: number, v: number) => V3, { out, from, uv = [1, 1] }: { out?: V3; from?: V3; uv?: [number, number] } = {}) {
    const b = this.bucket(material);
    const mid = at(0.5, 0.5);
    const pivot = this.middle ?? this.world(mid);
    const e = 1e-3;
    const first = b.position.length / 3;
    for (let j = 0; j <= nv; j++)
      for (let i = 0; i <= nu; i++) {
        const u = i / nu;
        const v = j / nv;
        const du = sub(at(Math.min(u + e, 1), v), at(Math.max(u - e, 0), v));
        const dv = sub(at(u, Math.min(v + e, 1)), at(u, Math.max(v - e, 0)));
        const p = at(u, v);
        let n = unit(cross(du, dv));
        const o = out ?? sub(p, from ?? mid);
        if (n[0] * o[0] + n[1] * o[1] + n[2] * o[2] < 0) n = [-n[0], -n[1], -n[2]];
        this.vertex(b, p, n, u * uv[0], v * uv[1], pivot);
      }
    for (let j = 0; j < nv; j++)
      for (let i = 0; i < nu; i++) {
        const k = first + j * (nu + 1) + i;
        const n: V3 = [b.normal[k * 3], b.normal[k * 3 + 1], b.normal[k * 3 + 2]];
        const f = this.frame;
        this.face(b, [k, k + 1, k + nu + 2, k + nu + 1], [f.c * n[0] - f.s * n[2], n[1], f.s * n[0] + f.c * n[2]]);
      }
    return this;
  }

  /** A turned shape: lamp shades, vases, bowls, knobs. `line` holds radius and height from bottom to top. */
  turned(material: string, x: number, y: number, z: number, line: [number, number][], sides = 20) {
    const b = this.bucket(material);
    const ys = line.map((l) => l[1]);
    const pivot = this.middle ?? this.world([x, y + (Math.min(...ys) + Math.max(...ys)) / 2, z]);
    const r = Math.max(...line.map((l) => l[0]));
    this.note([x - r, y + Math.min(...ys), z - r], [x + r, y + Math.max(...ys), z + r], material);
    // Each section has its own two rings, so sharp turns stay sharp and gentle ones are smoothed.
    const slope = (i: number): [number, number] => {
      const [dr, dy] = [line[i + 1][0] - line[i][0], line[i + 1][1] - line[i][1]];
      const l = Math.hypot(dr, dy) || 1;
      return [dy / l, -dr / l];
    };
    for (let s = 0; s + 1 < line.length; s++) {
      const n = slope(s);
      const ends = [s > 0 ? slope(s - 1) : n, s + 2 < line.length ? slope(s + 1) : n].map((o) => (o[0] * n[0] + o[1] * n[1] > 0.75 ? unit([o[0] + n[0], o[1] + n[1], 0]) : [n[0], n[1], 0]));
      const first = b.position.length / 3;
      for (let k = 0; k < 2; k++)
        for (let i = 0; i <= sides; i++) {
          const t = (i / sides) * Math.PI * 2;
          const [c, d] = [Math.cos(t), Math.sin(t)];
          this.vertex(b, [x + c * line[s + k][0], y + line[s + k][1], z + d * line[s + k][0]], [c * ends[k][0], ends[k][1], d * ends[k][0]], (i / sides) * 2, line[s + k][1], pivot);
        }
      for (let i = 0; i < sides; i++) {
        const t = ((i + 0.5) / sides) * Math.PI * 2;
        const k = first + i;
        // The two rings can meet in a point, so the outward direction is given, not measured.
        const quad = line[s][0] < 1e-6 ? [k + sides + 1, k + sides + 2, k + 1] : [k, k + 1, k + sides + 2, k + sides + 1];
        this.face(b, quad, [Math.cos(t) * n[0], n[1], Math.sin(t) * n[0]]);
      }
    }
    return this;
  }

  /** A round bar between two points, optionally thinner at the end. */
  bar(material: string, from: V3, to: V3, r0: number, r1 = r0, sides = 8) {
    const b = this.bucket(material);
    const axis = unit(sub(to, from));
    const helper: V3 = Math.abs(axis[1]) > 0.9 ? [1, 0, 0] : [0, 1, 0];
    const p = unit(cross(axis, helper));
    const q = cross(axis, p);
    const pivot = this.middle ?? this.world([(from[0] + to[0]) / 2, (from[1] + to[1]) / 2, (from[2] + to[2]) / 2]);
    const length = Math.hypot(...(sub(to, from) as [number, number, number]));
    const first = b.position.length / 3;
    for (const end of [0, 1])
      for (let i = 0; i <= sides; i++) {
        const t = (i / sides) * Math.PI * 2;
        const n: V3 = [p[0] * Math.cos(t) + q[0] * Math.sin(t), p[1] * Math.cos(t) + q[1] * Math.sin(t), p[2] * Math.cos(t) + q[2] * Math.sin(t)];
        const c = end ? to : from;
        const r = end ? r1 : r0;
        this.vertex(b, [c[0] + n[0] * r, c[1] + n[1] * r, c[2] + n[2] * r], n, (i / sides) * 1.5, end * length, pivot);
      }
    for (let i = 0; i < sides; i++) {
      const t = ((i + 0.5) / sides) * Math.PI * 2;
      const n: V3 = [p[0] * Math.cos(t) + q[0] * Math.sin(t), p[1] * Math.cos(t) + q[1] * Math.sin(t), p[2] * Math.cos(t) + q[2] * Math.sin(t)];
      this.face(b, [first + i, first + i + 1, first + i + sides + 2, first + i + sides + 1], n);
    }
    return this;
  }

  /** A stuffed box: cushions, pillows, mattresses. A higher `firm` is closer to a box. */
  soft(material: string, a: V3, z: V3, firm = 5, detail = 6) {
    const b = this.bucket(material);
    const c: V3 = [(a[0] + z[0]) / 2, (a[1] + z[1]) / 2, (a[2] + z[2]) / 2];
    const h: V3 = [Math.abs(z[0] - a[0]) / 2, Math.abs(z[1] - a[1]) / 2, Math.abs(z[2] - a[2]) / 2];
    const pivot = this.middle ?? this.world(c);
    const size = this.sizes[material] ?? 1;
    this.note([c[0] - h[0], c[1] - h[1], c[2] - h[2]], [c[0] + h[0], c[1] + h[1], c[2] + h[2]], material);
    for (let ax = 0; ax < 3; ax++)
      for (const side of [-1, 1]) {
        const [p, q] = [0, 1, 2].filter((k) => k !== ax);
        const first = b.position.length / 3;
        for (let j = 0; j <= detail; j++)
          for (let i = 0; i <= detail; i++) {
            const d = [0, 0, 0];
            d[ax] = side;
            d[p] = Math.tan(((i / detail) * 2 - 1) * (Math.PI / 4));
            d[q] = Math.tan(((j / detail) * 2 - 1) * (Math.PI / 4));
            const t = (Math.abs(d[0]) ** firm + Math.abs(d[1]) ** firm + Math.abs(d[2]) ** firm) ** (-1 / firm);
            const s = d.map((v) => v * t);
            const n = unit(s.map((v, k) => (Math.sign(v) * Math.abs(v) ** (firm - 1)) / h[k]) as unknown as V3);
            const w: V3 = [c[0] + s[0] * h[0], c[1] + s[1] * h[1], c[2] + s[2] * h[2]];
            this.vertex(b, w, n, w[p] / size, w[q] / size, pivot);
          }
        const n = [0, 0, 0];
        n[ax] = side;
        for (let j = 0; j < detail; j++)
          for (let i = 0; i < detail; i++) {
            const k = first + j * (detail + 1) + i;
            this.face(b, [k, k + 1, k + detail + 2, k + detail + 1], n as unknown as V3);
          }
      }
    return this;
  }

  /** A soft shadow on the floor where something stands. */
  contact(x0: number, z0: number, x1: number, z1: number, y: number, soft = 0.18) {
    const [a, b, c, d] = [x0 - soft, z0 - soft, x1 + soft, z1 + soft];
    const [u, v] = [(c - a) / 2 / soft, (d - b) / 2 / soft];
    return this.flat("contact", [[a, y, b], [c, y, b], [c, y, d], [a, y, d]], [[-u, -v], [u, -v], [u, v], [-u, v]], [0, 1, 0]);
  }

  triangles(material?: string) {
    let n = 0;
    for (const [name, b] of this.buckets) if (!material || name === material) n += b.index.length / 3;
    return n;
  }
}

export const sub = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
export const cross = (a: V3, b: V3): V3 => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
export const unit = (a: V3): V3 => {
  const l = Math.hypot(a[0], a[1], a[2]) || 1;
  return [a[0] / l, a[1] / l, a[2] / l];
};
