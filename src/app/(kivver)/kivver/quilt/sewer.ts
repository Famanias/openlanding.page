import { BoxGeometry, BufferAttribute, BufferGeometry, CatmullRomCurve3, Color, Euler, Float32BufferAttribute, LatheGeometry, Matrix4, Quaternion, ShapeGeometry, Shape, SphereGeometry, TubeGeometry, Uint32BufferAttribute, Vector2, Vector3 } from "three";
import { mergeVertices } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { TessellateModifier } from "three/examples/jsm/modifiers/TessellateModifier.js";
import { fabric } from "./fabrics";

/** What a part is made of: a fabric (with an optional tint), or a plain colour with its roughness. */
export type Stuff = { fabric?: string; colour?: string; rough?: number; scale?: number; shade?: number };
export type Pose = { at?: [number, number, number]; turn?: [number, number, number]; size?: [number, number, number] | number };

const colour = new Color();
const matrix = new Matrix4();
const quaternion = new Quaternion();
const euler = new Euler();
export function poseMatrix(p: Pose, out = new Matrix4()) {
  const s = p.size === undefined ? [1, 1, 1] : typeof p.size === "number" ? [p.size, p.size, p.size] : p.size;
  return out.compose(new Vector3(...(p.at ?? [0, 0, 0])), quaternion.setFromEuler(euler.set(...(p.turn ?? [0, 0, 0]))).clone(), new Vector3(...(s as [number, number, number])));
}

/** Collects parts into one mesh. Each vertex remembers where on the flat quilt it belongs. */
export class Sewer {
  private p: number[] = [];
  private n: number[] = [];
  private uv: number[] = [];
  private rest: number[] = [];
  private info: number[] = [];
  private tint: number[] = [];
  private index: number[] = [];
  /** Where the next parts go: a place on the quilt, the home and patch they belong to, and a turn. */
  place = { x: 0, z: 0, home: -1, patch: -1 };
  base = new Matrix4();
  /** Parts further down are darker, as they are under a real house. */
  ground = 0;

  add(geometry: BufferGeometry, stuff: Stuff, pose: Pose | Matrix4 = {}) {
    const m = matrix.multiplyMatrices(this.base, pose instanceof Matrix4 ? pose : poseMatrix(pose));
    const flip = m.determinant() < 0;
    const normalMatrix = m.clone().invert().transpose();
    const pos = geometry.getAttribute("position");
    const nor = geometry.getAttribute("normal");
    const uvs = geometry.getAttribute("uv");
    const from = this.p.length / 3;
    const layer = stuff.fabric ? fabric(stuff.fabric) : -1;
    if (stuff.colour) colour.set(stuff.colour);
    else colour.setRGB(1, 1, 1);
    const v = new Vector3();
    const scale = stuff.scale ?? 1;
    for (let i = 0; i < pos.count; i++) {
      v.fromBufferAttribute(pos, i).applyMatrix4(m);
      this.p.push(v.x, v.y, v.z);
      const low = Math.min(1, Math.max(0, (v.y - 0.005) / 0.09));
      v.fromBufferAttribute(nor, i).transformDirection(normalMatrix);
      this.n.push(v.x, v.y, v.z);
      this.uv.push(uvs ? uvs.getX(i) * scale : 0, uvs ? uvs.getY(i) * scale : 0);
      this.rest.push(this.place.x, this.place.z);
      this.info.push(layer, this.place.home, this.place.patch, (stuff.shade ?? 1) * (this.ground ? 1 - this.ground * (1 - low) : 1));
      this.tint.push(colour.r, colour.g, colour.b, stuff.rough ?? 0.8);
    }
    const idx = geometry.index;
    const count = idx ? idx.count : pos.count;
    for (let i = 0; i < count; i += 3) {
      const a = from + (idx ? idx.getX(i) : i);
      const b = from + (idx ? idx.getX(i + 1) : i + 1);
      const c = from + (idx ? idx.getX(i + 2) : i + 2);
      if (flip) this.index.push(a, c, b);
      else this.index.push(a, b, c);
    }
    return this;
  }

  /** Something that lies on the cloth and bends with it. `points` are on the flat quilt. */
  ribbon(points: [number, number][], width: number, stuff: Stuff, o: { lift?: number; edge?: (t: number) => number; repeat?: number; arch?: number } = {}) {
    const from = this.p.length / 3;
    const layer = stuff.fabric ? fabric(stuff.fabric) : -1;
    if (stuff.colour) colour.set(stuff.colour);
    else colour.setRGB(1, 1, 1);
    const across = 4;
    let length = 0;
    points.forEach(([x, z], i) => {
      const [ax, az] = points[Math.max(0, i - 1)];
      const [bx, bz] = points[Math.min(points.length - 1, i + 1)];
      const len = Math.hypot(bx - ax, bz - az) || 1;
      const nx = -(bz - az) / len, nz = (bx - ax) / len;
      if (i) length += Math.hypot(x - points[i - 1][0], z - points[i - 1][1]);
      const side = o.edge?.(length) ?? 0;
      for (let k = 0; k <= across; k++) {
        const s = k / across - 0.5;
        const off = s * width + side;
        this.p.push(0, (o.lift ?? 0.02) + (o.arch ?? 0.012) * (1 - 4 * s * s), 0);
        const lean = 8 * s * (o.arch ?? 0.012) / width;
        const l = Math.hypot(lean, 1);
        this.n.push((nx * lean) / l, 1 / l, (nz * lean) / l);
        this.uv.push((s + 0.5) * width * (stuff.scale ?? 2), length * (o.repeat ?? 1) * (stuff.scale ?? 2));
        this.rest.push(x + nx * off, z + nz * off);
        this.info.push(layer, this.place.home, this.place.patch, stuff.shade ?? 1);
        this.tint.push(colour.r, colour.g, colour.b, stuff.rough ?? 0.8);
      }
    });
    for (let i = 0; i < points.length - 1; i++)
      for (let k = 0; k < across; k++) {
        const a = from + i * (across + 1) + k;
        this.index.push(a, a + 1, a + across + 1, a + 1, a + across + 2, a + across + 1);
      }
    return this;
  }

  finish() {
    const g = new BufferGeometry();
    g.setAttribute("position", new Float32BufferAttribute(this.p, 3));
    g.setAttribute("uv", new Float32BufferAttribute(this.uv, 2));
    g.setAttribute("aRest", new Float32BufferAttribute(this.rest, 2));
    pack(g, this.n, this.info, this.tint);
    g.setIndex(new Uint32BufferAttribute(this.index, 1));
    return g;
  }
}

/** Directions, fabrics and dyes in as few bytes as they need. There are a lot of vertices. */
export function pack(g: BufferGeometry, normal: number[], info: number[], tint: number[]) {
  const count = normal.length / 3;
  const n = new Int8Array(count * 4);
  const i16 = new Int16Array(count * 4);
  const t = new Uint8Array(count * 4);
  for (let i = 0; i < count; i++) {
    for (let c = 0; c < 3; c++) n[i * 4 + c] = Math.round(normal[i * 3 + c] * 127);
    for (let c = 0; c < 3; c++) i16[i * 4 + c] = Math.round(info[i * 4 + c]);
    i16[i * 4 + 3] = Math.round(info[i * 4 + 3] * 1000);
    for (let c = 0; c < 3; c++) t[i * 4 + c] = Math.round(Math.sqrt(Math.min(1, Math.max(0, tint[i * 4 + c]))) * 255);
    t[i * 4 + 3] = Math.round((tint[i * 4 + 3] / 5) * 255);
  }
  g.setAttribute("normal", new BufferAttribute(n, 4, true));
  g.setAttribute("aInfo", new BufferAttribute(i16, 4));
  g.setAttribute("aTint", new BufferAttribute(t, 4, true));
}

const cache = new Map<string, BufferGeometry>();
const once = (key: string, make: () => BufferGeometry) => {
  let g = cache.get(key);
  if (!g) cache.set(key, (g = make()));
  return g;
};
export const forgetShapes = () => {
  cache.forEach((g) => g.dispose());
  cache.clear();
};

/** A sewn box with stuffing: flat seams, round cheeks. */
export function cushion(w: number, h: number, d: number, bulge = 0.12, soft = 0.12, cuts = 7) {
  return once(`c${w},${h},${d},${bulge},${soft},${cuts}`, () => {
    const g = new BoxGeometry(2, 2, 2, cuts, cuts, cuts);
    const p = g.getAttribute("position") as BufferAttribute;
    const n = g.getAttribute("normal") as BufferAttribute;
    const uv = g.getAttribute("uv") as BufferAttribute;
    const small = Math.min(w, h, d);
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i), y = p.getY(i), z = p.getZ(i);
      const ax = Math.abs(n.getX(i)), ay = Math.abs(n.getY(i));
      uv.setXY(i, (ax > 0.5 ? z * d : x * w) / 2, (ay > 0.5 ? z * d : y * h) / 2);
      const cx = 1 - x * x, cy = 1 - y * y, cz = 1 - z * z;
      const corner = soft * small * 0.5;
      const round = (a: number, b: number) => Math.pow(Math.abs(a), 6) * Math.pow(Math.abs(b), 6) * corner;
      p.setXYZ(
        i,
        x * (w / 2 + bulge * small * cy * cz) - Math.sign(x) * (round(x, y) + round(x, z)) * 0.6,
        y * (h / 2 + bulge * small * cx * cz) - Math.sign(y) * (round(y, x) + round(y, z)) * 0.6,
        z * (d / 2 + bulge * small * cx * cy) - Math.sign(z) * (round(z, x) + round(z, y)) * 0.6,
      );
    }
    g.computeVertexNormals();
    return g;
  });
}

/** Two pieces of cloth cut to one outline, sewn together and stuffed. Lies in the xy plane. */
export function plush(key: string, outline: [number, number][], thick: number, fine = 0.05, puff = 0.12, back = true) {
  return once(`p${key},${thick},${fine},${puff}`, () => {
    const raw = new ShapeGeometry(new Shape(outline.map(([x, y]) => new Vector2(x, y)))).toNonIndexed();
    const flat = new TessellateModifier(fine, 7).modify(raw);
    const p = flat.getAttribute("position");
    const sides = outline.map((a, i) => [a, outline[(i + 1) % outline.length]] as const);
    const depth = (x: number, y: number) => {
      let best = 1e9;
      for (const [[ax, ay], [bx, by]] of sides) {
        const dx = bx - ax, dy = by - ay;
        const t = Math.min(1, Math.max(0, ((x - ax) * dx + (y - ay) * dy) / (dx * dx + dy * dy || 1)));
        best = Math.min(best, Math.hypot(x - ax - dx * t, y - ay - dy * t));
      }
      const u = Math.min(1, best / puff);
      return thick * Math.sqrt(Math.max(0, 1 - (1 - u) * (1 - u)));
    };
    const g = new BufferGeometry();
    const pos: number[] = [], nor: number[] = [], uv: number[] = [];
    const e = 0.006;
    for (const side of back ? [1, -1] : [1])
      for (let t = 0; t < p.count; t += 3)
        for (const k of side > 0 ? [0, 1, 2] : [0, 2, 1]) {
          const x = p.getX(t + k), y = p.getY(t + k);
          pos.push(x, y, depth(x, y) * side);
          const gx = (depth(x + e, y) - depth(x - e, y)) / (2 * e), gy = (depth(x, y + e) - depth(x, y - e)) / (2 * e);
          const l = Math.hypot(gx, gy, 1);
          nor.push(-gx / l, -gy / l, side / l);
          uv.push(x, y);
        }
    raw.dispose();
    flat.dispose();
    g.setAttribute("position", new Float32BufferAttribute(pos, 3));
    g.setAttribute("normal", new Float32BufferAttribute(nor, 3));
    g.setAttribute("uv", new Float32BufferAttribute(uv, 2));
    const shared = mergeVertices(g, 1e-4);
    g.dispose();
    return shared;
  });
}

/** Rounds off a hand-drawn outline. */
export const smoothOutline = (points: [number, number][], per = 4): [number, number][] => {
  const curve = new CatmullRomCurve3(points.map(([x, y]) => new Vector3(x, y, 0)), true, "centripetal");
  return curve.getPoints(points.length * per).slice(0, -1).map((v) => [v.x, v.y]);
};

export const turned = (profile: [number, number][], around = 20) =>
  once(`t${profile.join(";")},${around}`, () => new LatheGeometry(profile.map(([r, y]) => new Vector2(r, y)), around));

export const ball = (cuts = 12) => once(`b${cuts}`, () => new SphereGeometry(1, cuts, Math.max(6, Math.round(cuts * 0.7))));

export const cord = (points: [number, number, number][], radius: number, around = 6, closed = false, per = 4) =>
  new TubeGeometry(new CatmullRomCurve3(points.map((p) => new Vector3(...p)), closed, "centripetal"), Math.max(4, points.length * per), radius, around, closed);

/** One short stitch along x, as few triangles as still look round. */
export const stitch = () =>
  once("stitch", () => {
    const g = new BufferGeometry();
    const p: number[] = [-0.5, 0, 0], idx: number[] = [];
    for (const x of [-0.3, 0.3]) for (let i = 0; i < 5; i++) p.push(x, Math.sin((i / 5) * 6.2832) * 0.5, Math.cos((i / 5) * 6.2832) * 0.5);
    p.push(0.5, 0, 0);
    for (let i = 0; i < 5; i++) {
      const a = 1 + i, b = 1 + ((i + 1) % 5);
      idx.push(0, a, b, a, a + 5, b, b, a + 5, b + 5, a + 5, 11, b + 5);
    }
    g.setAttribute("position", new Float32BufferAttribute(p, 3));
    g.setIndex(idx);
    g.computeVertexNormals();
    return g;
  });

/** A straight piece of thread from one point to another. */
export const strand = (a: [number, number, number], b: [number, number, number], radius: number, around = 5) =>
  new TubeGeometry(new CatmullRomCurve3([new Vector3(...a), new Vector3((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2), new Vector3(...b)]), 2, radius, around);
