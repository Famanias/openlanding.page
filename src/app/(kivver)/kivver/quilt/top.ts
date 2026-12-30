import { BufferGeometry, Float32BufferAttribute, Uint32BufferAttribute } from "three";
import { HOMES, PLOT } from "../homes";
import { LEFT, PATCHES, TOP } from "./cloth";
import { fabric } from "./fabrics";
import { pack } from "./sewer";

type Piece = { points: [number, number][]; cloth: string };
type Block = (c: string[]) => Piece[];

const quad = (x0: number, y0: number, x1: number, y1: number, cloth: string): Piece => ({ points: [[x0, y0], [x1, y0], [x1, y1], [x0, y1]], cloth });
const tri = (a: [number, number], b: [number, number], c: [number, number], cloth: string): Piece => ({ points: [a, b, c], cloth });
/** Two triangles that make a square. `way` is the corner where the first one sits. */
const halves = (x0: number, y0: number, x1: number, y1: number, way: number, a: string, b: string): Piece[] => {
  const p: [number, number][] = [[x0, y0], [x1, y0], [x1, y1], [x0, y1]];
  const q = (i: number) => p[(way + i) % 4];
  return [tri(q(3), q(0), q(1), a), tri(q(1), q(2), q(3), b)];
};

/** Blocks quilters have used for two hundred years, by their usual names. Each fills a square from 0 to 1. */
export const BLOCKS: Record<string, Block> = {
  ninePatch: ([a, b]) => Array.from({ length: 9 }, (_, i) => quad((i % 3) / 3, Math.floor(i / 3) / 3, ((i % 3) + 1) / 3, (Math.floor(i / 3) + 1) / 3, i % 2 ? b : a)),
  pinwheel: ([a, b]) => [...halves(0, 0, 0.5, 0.5, 0, a, b), ...halves(0.5, 0, 1, 0.5, 1, a, b), ...halves(0.5, 0.5, 1, 1, 2, a, b), ...halves(0, 0.5, 0.5, 1, 3, a, b)],
  flyingGeese: ([a, b, c]) => Array.from({ length: 4 }, (_, i) => {
    const y0 = i / 4, y1 = (i + 1) / 4;
    return [tri([0, y1], [0.5, y0], [1, y1], i % 2 ? c : a), tri([0, y0], [0.5, y0], [0, y1], b), tri([0.5, y0], [1, y0], [1, y1], b)];
  }).flat(),
  ohioStar: ([a, b, c]) => {
    const t = 1 / 3;
    const out: Piece[] = [quad(t, t, 2 * t, 2 * t, c)];
    for (const [x, y] of [[0, 0], [2, 0], [0, 2], [2, 2]]) out.push(quad(x * t, y * t, (x + 1) * t, (y + 1) * t, b));
    for (const [x, y, flat] of [[1, 0, 1], [1, 2, 1], [0, 1, 0], [2, 1, 0]]) {
      const x0 = x * t, y0 = y * t, x1 = x0 + t, y1 = y0 + t, m: [number, number] = [x0 + t / 2, y0 + t / 2];
      out.push(tri([x0, y0], [x1, y0], m, flat ? b : a), tri([x1, y0], [x1, y1], m, flat ? a : b), tri([x1, y1], [x0, y1], m, flat ? b : a), tri([x0, y1], [x0, y0], m, flat ? a : b));
    }
    return out;
  },
  sawtooth: ([a, b, c]) => {
    const q = 0.25;
    const out: Piece[] = [quad(q, q, 1 - q, 1 - q, c), quad(0, 0, q, q, b), quad(1 - q, 0, 1, q, b), quad(0, 1 - q, q, 1, b), quad(1 - q, 1 - q, 1, 1, b)];
    out.push(tri([q, 0], [0.5, q], [q, q], a), tri([1 - q, 0], [1 - q, q], [0.5, q], a), tri([q, 0], [1 - q, 0], [0.5, q], b));
    out.push(tri([q, 1], [q, 1 - q], [0.5, 1 - q], a), tri([1 - q, 1], [0.5, 1 - q], [1 - q, 1 - q], a), tri([1 - q, 1], [q, 1], [0.5, 1 - q], b));
    out.push(tri([0, q], [q, q], [q, 0.5], a), tri([0, 1 - q], [q, 0.5], [q, 1 - q], a), tri([0, 1 - q], [0, q], [q, 0.5], b));
    out.push(tri([1, q], [1 - q, 0.5], [1 - q, q], a), tri([1, 1 - q], [1 - q, 1 - q], [1 - q, 0.5], a), tri([1, q], [1, 1 - q], [1 - q, 0.5], b));
    return out;
  },
  logCabin: ([a, b, c]) => {
    const out: Piece[] = [quad(0.38, 0.38, 0.62, 0.62, c)];
    for (let i = 0; i < 3; i++) {
      const o = 0.38 - 0.1267 * (i + 1), n = 0.38 - 0.1267 * i, lo = Math.max(0, o);
      out.push(quad(lo, lo, 1 - n, n, i % 2 ? a : "sprig"), quad(1 - n, lo, 1 - lo, 1 - n, a), quad(n, 1 - n, 1 - lo, 1 - lo, b), quad(lo, n, n, 1 - lo, i % 2 ? b : "stripegreen"));
    }
    return out;
  },
  furrows: ([a, b]) => Array.from({ length: 6 }, (_, i) => quad(0, i / 6, 1, (i + 1) / 6, i % 2 ? b : a)),
  rows: ([a, b]) => Array.from({ length: 6 }, (_, i) => quad(i / 6, 0, (i + 1) / 6, 1, i % 2 ? b : a)),
  churnDash: ([a, b]) => {
    const t = 1 / 3, h = 1 / 6;
    return [
      quad(t, t, 2 * t, 2 * t, b), ...halves(0, 0, t, t, 0, b, a), ...halves(2 * t, 0, 1, t, 1, b, a), ...halves(2 * t, 2 * t, 1, 1, 2, b, a), ...halves(0, 2 * t, t, 1, 3, b, a),
      quad(t, 0, 2 * t, h, b), quad(t, h, 2 * t, t, a), quad(t, 1 - h, 2 * t, 1, b), quad(t, 2 * t, 2 * t, 1 - h, a),
      quad(0, t, h, 2 * t, b), quad(h, t, t, 2 * t, a), quad(1 - h, t, 1, 2 * t, b), quad(2 * t, t, 1 - h, 2 * t, a),
    ];
  },
  /** A field with a border. Homes stand on this one. */
  yard: ([a, b, c]) => [
    quad(0.1, 0.1, 0.9, 0.9, a), quad(0.1, 0, 0.9, 0.1, b), quad(0.1, 0.9, 0.9, 1, b), quad(0, 0.1, 0.1, 0.9, b), quad(0.9, 0.1, 1, 0.9, b),
    quad(0, 0, 0.1, 0.1, c), quad(0.9, 0, 1, 0.1, c), quad(0, 0.9, 0.1, 1, c), quad(0.9, 0.9, 1, 1, c),
  ],
  pasture: ([a, b]) => [...halves(0, 0, 0.5, 0.5, 2, a, b), ...halves(0.5, 0, 1, 0.5, 3, a, b), ...halves(0.5, 0.5, 1, 1, 0, a, b), ...halves(0, 0.5, 0.5, 1, 1, a, b)],
};

const YARDS = [["meadow", "cherry", "butter"], ["nile", "indigo", "pink"], ["leaf", "butter", "cherry"], ["butter", "sky", "rose"], ["meadow", "lavender", "plum"], ["mint", "rose", "indigo"]];
const FIELDS: [string, string[]][] = [
  ["furrows", ["leaf", "wheat"]], ["ninePatch", ["pink", "sprig"]], ["pasture", ["meadow", "leaf"]], ["flyingGeese", ["indigo", "nile", "cherry"]], ["pinwheel", ["butter", "sky"]],
  ["ohioStar", ["cherry", "sprig", "butter"]], ["rows", ["stripegreen", "mint"]], ["logCabin", ["pink", "leaf", "cherry"]], ["sawtooth", ["indigovine", "mint", "tangerine"]], ["furrows", ["moss", "meadow"]],
  ["churnDash", ["mint", "rose"]], ["pasture", ["nile", "moss"]], ["ninePatch", ["skycheck", "leaf"]], ["pinwheel", ["lavender", "sprig"]], ["rows", ["wheat", "meadow"]],
  ["ohioStar", ["indigo", "nile", "pink"]], ["furrows", ["pinkcheck", "leaf"]], ["logCabin", ["lavender", "moss", "butter"]], ["sawtooth", ["cherrydot", "sprig", "sky"]], ["pasture", ["leaf", "wheat"]], ["churnDash", ["sprig", "indigo"]],
];

/** The blocks that are not homes, chosen so that no neighbour is the same. */
export function blockAt(col: number, row: number): [string, string[]] {
  const home = HOMES.findIndex((h) => h.at[0] === col && h.at[1] === row);
  if (home >= 0) return ["yard", YARDS[home % YARDS.length]];
  if (PLOT[0] === col && PLOT[1] === row) return ["yard", ["muslin", "sprig", "muslin"]];
  return FIELDS[(col * 5 + row * 8 + (col * row) % 3) % FIELDS.length];
}

const SASH = 0.045;
/** Rows of points close to the seams, where the cloth bends most. */
const spread = (n: number) => Array.from({ length: n + 1 }, (_, i) => { const t = i / n; return 0.5 - 0.5 * Math.cos(t * Math.PI) * (0.72 + 0.28 * Math.abs(Math.cos(t * Math.PI))); });

/** The top of the quilt: every piece of cloth is cut, sewn to its neighbours and stuffed. */
export function pieceTop(detail: number) {
  const rest: number[] = [], pos: number[] = [], nor: number[] = [], uv: number[] = [], info: number[] = [], tint: number[] = [], edge: number[] = [], along: number[] = [], index: number[] = [];
  let turn = 0;
  let pieces = 0;

  const sew = (points: [number, number][], cloth: string, patch: number) => {
    pieces++;
    // Counter-clockwise from above, whichever way it was drawn.
    let area = 0;
    points.forEach(([x, z], i) => { const [x2, z2] = points[(i + 1) % points.length]; area += x * z2 - x2 * z; });
    if (area < 0) points = [...points].reverse();
    const sides = points.map((a, i) => {
      const b = points[(i + 1) % points.length];
      const l = Math.hypot(b[0] - a[0], b[1] - a[1]);
      return { a, tx: (b[0] - a[0]) / l, tz: (b[1] - a[1]) / l };
    });
    const inner = (Math.abs(area) / 2) / points.reduce((sum, a, i) => sum + Math.hypot(points[(i + 1) % points.length][0] - a[0], points[(i + 1) % points.length][1] - a[1]), 0) * 2;
    const height = Math.min(0.085, 0.02 + inner * 0.36);
    const k = 0.02 + inner * 0.3;
    const layer = fabric(cloth);
    const angle = turn++ * 2.399;
    const slide = turn * 0.377;
    const c = Math.cos(angle), s = Math.sin(angle);
    const shade = 0.95 + ((turn * 37) % 11) / 100;
    const from = pos.length / 3;
    const put = (x: number, z: number) => {
      const d = sides.map((e) => (x - e.a[0]) * -e.tz + (z - e.a[1]) * e.tx);
      let h = height, gx = 0, gz = 0;
      d.forEach((v) => { h *= 1 - Math.exp(-Math.max(0, v) / k); });
      sides.forEach((e, i) => {
        const g = Math.exp(-Math.max(0, d[i]) / k);
        const f = Math.min(9, (h * g) / (k * Math.max(0.12, 1 - g)));
        gx += f * -e.tz;
        gz += f * e.tx;
      });
      const l = Math.hypot(gx, 1, gz);
      rest.push(x, z);
      pos.push(0, h, 0);
      nor.push(-gx / l, 1 / l, -gz / l);
      uv.push((x * c - z * s) * 2.5 + slide, (x * s + z * c) * 2.5 + slide * 0.7);
      info.push(layer, -1, patch, 1);
      tint.push(shade, shade, shade, 1);
      edge.push(d[0], d[1], d[2], d[3] ?? 9);
      along.push(...[0, 1, 2, 3].map((i) => (sides[i] ? (x - sides[i].a[0]) * sides[i].tx + (z - sides[i].a[1]) * sides[i].tz : 0)));
    };
    const size = Math.max(...sides.map((e, i) => Math.hypot(points[(i + 1) % points.length][0] - e.a[0], points[(i + 1) % points.length][1] - e.a[1])));
    const n = Math.max(3, Math.round((3 + size * 9) * detail));
    const t = spread(n);
    if (points.length === 4) {
      const [a, b, e, f] = points;
      for (const v of t) for (const u of t) put((a[0] * (1 - u) + b[0] * u) * (1 - v) + (f[0] * (1 - u) + e[0] * u) * v, (a[1] * (1 - u) + b[1] * u) * (1 - v) + (f[1] * (1 - u) + e[1] * u) * v);
      for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) { const p = from + j * (n + 1) + i; index.push(p, p + n + 1, p + 1, p + 1, p + n + 1, p + n + 2); }
    } else {
      const [a, b, e] = points;
      const at: number[][] = [];
      let next = from;
      for (let j = 0; j <= n; j++) {
        at.push([]);
        for (let i = 0; i <= n - j; i++) {
          let u = t[i], v = t[j];
          const w = t[n - i - j], sum = u + v + w;
          u /= sum; v /= sum;
          put(a[0] + (b[0] - a[0]) * u + (e[0] - a[0]) * v, a[1] + (b[1] - a[1]) * u + (e[1] - a[1]) * v);
          at[j].push(next++);
        }
      }
      for (let j = 0; j < n; j++) for (let i = 0; i < n - j; i++) {
        index.push(at[j][i], at[j + 1][i], at[j][i + 1]);
        if (i < n - j - 1) index.push(at[j][i + 1], at[j + 1][i], at[j + 1][i + 1]);
      }
    }
  };

  for (let row = 0; row < PATCHES; row++)
    for (let col = 0; col < PATCHES; col++) {
      const x0 = LEFT + col + SASH, z0 = TOP + row + SASH, w = 1 - SASH * 2;
      const [name, colours] = blockAt(col, row);
      for (const p of BLOCKS[name](colours)) sew(p.points.map(([x, y]) => [x0 + x * w, z0 + y * w]), p.cloth, row * PATCHES + col);
    }
  // Strips between the patches, with a small square where they cross.
  for (let row = 0; row <= PATCHES; row++)
    for (let col = 0; col <= PATCHES; col++) {
      const x = LEFT + col, z = TOP + row;
      const l = Math.max(LEFT, x - SASH), r = Math.min(LEFT + PATCHES, x + SASH), u = Math.max(TOP, z - SASH), d = Math.min(TOP + PATCHES, z + SASH);
      sew([[l, u], [r, u], [r, d], [l, d]], "cherry", -1);
      if (col < PATCHES) sew([[x + SASH, u], [x + 1 - SASH, u], [x + 1 - SASH, d], [x + SASH, d]], "sprig", -1);
      if (row < PATCHES) sew([[l, z + SASH], [r, z + SASH], [r, z + 1 - SASH], [l, z + 1 - SASH]], "sprig", -1);
    }

  const g = new BufferGeometry();
  g.setAttribute("position", new Float32BufferAttribute(pos, 3));
  g.setAttribute("uv", new Float32BufferAttribute(uv, 2));
  g.setAttribute("aRest", new Float32BufferAttribute(rest, 2));
  pack(g, nor, info, tint);
  g.setAttribute("aEdge", new Float32BufferAttribute(edge, 4));
  g.setAttribute("aAlong", new Float32BufferAttribute(along, 4));
  g.setIndex(new Uint32BufferAttribute(index, 1));
  return { geometry: g, pieces };
}
