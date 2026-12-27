import * as THREE from "three";
import { dice, Kit } from "./kit";
import { COVERS, ROOF_THICK, heightOf, inset, peak, points, under, type Cover, type RoofState } from "./roof";
import { FRAME, WHEN } from "./shell";

export type CoveringStyle = "shingle" | "metal" | "clay";
export const COVERINGS: Record<CoveringStyle, { name: string; swatch: string }> = {
  shingle: { name: "Shingle", swatch: "#6F6A66" },
  metal: { name: "Standing seam", swatch: "#2F3B40" },
  clay: { name: "Clay tile", swatch: "#B4623F" },
};
export const COVERING_STYLES = Object.keys(COVERINGS) as CoveringStyle[];

/** Width of a piece and how much of it stays uncovered by the row above. Metal runs from eaves to ridge in one piece. */
export const LAY: Record<CoveringStyle, { width: number; show: number; max: number }> = {
  shingle: { width: 0.25, show: 0.24, max: 5200 },
  clay: { width: 0.262, show: 0.33, max: 3600 },
  metal: { width: 0.43, show: 99, max: 260 },
};

/** One piece of each covering. x across, y away from the roof, +z towards the eaves. */
export function pieces(style: CoveringStyle) {
  const kit = new Kit({ shake: 0.8 });
  kit.arrive(-10);
  if (style === "shingle") {
    kit.look({ color: "#FFFFFF", rough: 0.88 }).box("shake", [-0.122, -0.012, -0.24], [0.122, 0.012, 0.15], { bevel: 0.004, grain: 2 });
  } else if (style === "clay") {
    const w = LAY.clay.width + 0.03;
    const wave = (u: number) => (u < 0.62 ? Math.sin((u / 0.62) * Math.PI) * 0.052 : -Math.sin(((u - 0.62) / 0.38) * Math.PI) * 0.014);
    kit.look({ color: "#FFFFFF", rough: 0.78 });
    kit.sheet("solid", 14, 1, (u, v) => [(u - 0.5) * w, wave(u) + 0.012, 0.21 - v * 0.42], { out: [0, 1, 0] });
    kit.sheet("solid", 14, 1, (u, v) => [(u - 0.5) * w, wave(u) + 0.012 - v * 0.018, 0.21], { out: [0, 0, 1] });
  } else {
    const w = LAY.metal.width / 2;
    kit.look({ color: "#FFFFFF", rough: 0.5, metal: 0.3 });
    kit.box("solid", [-w, -0.004, -0.5], [w, 0.004, 0.5]);
    kit.box("solid", [w - 0.009, 0, -0.5], [w + 0.009, 0.036, 0.5], { bevel: 0.004 });
  }
  return kit;
}
/** A piece of ridge, half round, 0.4 m long. */
export function ridgePiece() {
  const kit = new Kit();
  kit.arrive(-10).look({ color: "#FFFFFF", rough: 0.7 });
  kit.sheet("solid", 10, 1, (u, v) => [(v - 0.5) * 0.42, Math.sin(u * Math.PI) * 0.085 - 0.03, Math.cos(u * Math.PI) * 0.125], { out: [0, 1, 0] });
  for (const s of [-1, 1]) kit.flat("solid", Array.from({ length: 9 }, (_, i) => [s * 0.21, Math.sin((i / 8) * Math.PI) * 0.085 - 0.03, Math.cos((i / 8) * Math.PI) * 0.125] as const), undefined, [s, 0, 0]);
  return kit;
}
export const rafterPiece = () => {
  const kit = new Kit({ timber: 1 });
  kit.arrive(-10).look({ color: "#FFFFFF", rough: 0.78 }).box("timber", [-0.5, -0.5, -0.5], [0.5, 0.5, 0.5], { grain: 2 });
  return kit;
};
/** Half-round gutter, 1 m long, to be stretched. */
export function gutterPiece() {
  const kit = new Kit();
  kit.arrive(WHEN.trim, 0, 0.4, 0).look({ color: FRAME, rough: 0.4, metal: 0.5 });
  for (const [r, out] of [[0.062, -1], [0.054, 1]] as const) kit.sheet("solid", 12, 1, (u, v) => [v - 0.5, -Math.sin(u * Math.PI) * r, -Math.cos(u * Math.PI) * r], { out: [0, out, 0] });
  for (const s of [-1, 1]) kit.flat("solid", Array.from({ length: 9 }, (_, i) => [s * 0.5, -Math.sin((i / 8) * Math.PI) * 0.062, Math.cos((i / 8) * Math.PI) * 0.062] as const), undefined, [s, 0, 0]);
  return kit;
}
export function skylightPiece() {
  const kit = new Kit();
  kit.room(0).arrive(WHEN.tiles + 0.6, 0, 0.5, 0).look({ color: FRAME, rough: 0.42, metal: 0.3 });
  const [w, l] = [0.41, 0.56];
  kit.box("solid", [-w, -0.05, -l], [-w + 0.07, 0.075, l], { bevel: 0.01 }).box("solid", [w - 0.07, -0.05, -l], [w, 0.075, l], { bevel: 0.01 });
  kit.box("solid", [-w, -0.05, -l], [w, 0.075, -l + 0.07], { bevel: 0.01 }).box("solid", [-w, -0.05, l - 0.07], [w, 0.075, l], { bevel: 0.01 });
  kit.look({ color: "#3B3730", rough: 0.9, glow: 1 }).box("solid", [-w + 0.06, -0.04, -l + 0.06], [w - 0.06, 0.014, l - 0.06]);
  kit.flat("glass", [[-w + 0.06, 0.055, l - 0.06], [w - 0.06, 0.055, l - 0.06], [w - 0.06, 0.055, -l + 0.06], [-w + 0.06, 0.055, -l + 0.06]], undefined, [0, 1, 0]);
  return kit;
}
export const SKYLIGHTS = [-1.55, 1.55];
/** Their distance from the middle of the house. The hole for them in `surface.ts` uses the same numbers. */
const SKY_Z = 1.2;

export type Motion = {
  /** Clock of the build. */
  clock: number;
  /** 0 to 1: the new covering runs down from the ridge. */
  swap: number;
  /** How much the tiles rattle while the roof is being pulled, and the phase of that. */
  stir: number;
  phase: number;
};

type Slot = { mesh: THREE.InstancedMesh; side: THREE.InstancedBufferAttribute };

/** The slopes of one part of the roof, each from its lower to its upper edge. */
function slopesOf(s: RoofState, c: (typeof COVERS)[number]) {
  const p = points(s, c);
  const steep = (j: number) => (p[j + 1].y - p[j].y) / Math.max(0.01, p[j + 1].z - p[j].z);
  const slopes: [(typeof p)[number], (typeof p)[number]][] = [];
  for (let i = 0; i < 4; i++) {
    // Neighbouring strips with the same pitch are one slope, so that its rows run through.
    const first = i;
    while (i < 3 && Math.abs(steep(i + 1) - steep(i)) < 0.03 && Math.abs(steep(i)) > 0.03) i++;
    const [a, b] = [p[first], p[i + 1]];
    slopes.push(b.y > a.y || (b.y === a.y && first < 2) ? [a, b] : [b, a]);
  }
  return slopes;
}

/** What the roof really takes: whole tiles, counted on the slopes they are laid on. */
export function countTiles(s: RoofState, style: CoveringStyle) {
  let n = 0;
  const { width, show } = LAY[style];
  for (const c of COVERS) {
    const ends = c.leftIsFree ? 2 : 1;
    for (const [lo, hi] of slopesOf(s, c)) {
      const length = Math.hypot(hi.z - lo.z, hi.y - lo.y);
      const rows = style === "metal" ? 1 : Math.ceil(length / show);
      for (let r = 0; r < rows; r++) {
        const y = lo.y + ((hi.y - lo.y) * (r + 0.5)) / rows;
        n += Math.ceil(Math.max(0, c.x1 - c.x0 - ends * inset(s, c, y)) / width);
      }
    }
    if (s.hip > 0.02) n += ends * Math.ceil((c.half * Math.hypot(s.hip * c.half, heightOf(s, c))) / (width * (style === "metal" ? 2 : show)));
  }
  return n;
}

/** Lays rafters, boards, tiles and ridge for any roof. Called again for every step of a change. */
export class Roofing {
  readonly tiles = {} as Record<CoveringStyle, Slot>;
  readonly deck: THREE.BufferGeometry;
  counts = { tiles: 0, rafters: 0 };
  private readonly roll = Float32Array.from({ length: 6000 }, dice(77));
  private readonly m = new THREE.Matrix4();
  private readonly deckPosition: THREE.BufferAttribute;
  private readonly deckNormal: THREE.BufferAttribute;
  private readonly deckUv: THREE.BufferAttribute;

  constructor(make: (style: CoveringStyle, max: number) => THREE.InstancedMesh, private readonly ridge: Slot, private readonly rafters: Slot) {
    for (const style of COVERING_STYLES) {
      const mesh = make(style, LAY[style].max);
      this.tiles[style] = Roofing.slot(mesh);
      const tone = { shingle: ["#8A837C", 0.36], clay: ["#BE6B47", 0.3], metal: ["#434B4D", 0.05] }[style] as [string, number];
      const base = new THREE.Color(tone[0]);
      const c = new THREE.Color();
      for (let i = 0; i < LAY[style].max; i++) {
        const k = this.roll[(i * 7) % 6000];
        c.copy(base).multiplyScalar(1 - tone[1] / 2 + k * tone[1]);
        if (style !== "metal") c.r *= 0.96 + this.roll[(i * 13) % 6000] * 0.1;
        mesh.setColorAt(i, c);
      }
    }
    // Room for every slab: four slopes and two ends of four strips, on both parts of the house.
    const slabs = 24;
    this.deck = new THREE.BufferGeometry();
    this.deckPosition = new THREE.BufferAttribute(new Float32Array(slabs * 24 * 3), 3).setUsage(THREE.DynamicDrawUsage);
    this.deckNormal = new THREE.BufferAttribute(new Float32Array(slabs * 24 * 3), 3).setUsage(THREE.DynamicDrawUsage);
    this.deck.setAttribute("position", this.deckPosition);
    this.deck.setAttribute("normal", this.deckNormal);
    const color = new Float32Array(slabs * 24 * 3);
    const surf = new Float32Array(slabs * 24 * 4);
    const build = new Float32Array(slabs * 24 * 4);
    const index: number[] = [];
    // Faces: top, bottom, then four edges. The bottom is seen under the eaves.
    const tones = ["#FFFFFF", "#FFFFFF", FRAME, FRAME, FRAME, FRAME].map((h) => new THREE.Color(h));
    // The underside is painted white, so it cancels the colour of the board it shares its picture with.
    tones[1].setRGB(1.05, 1.5, 2.7);
    for (let s = 0; s < slabs; s++)
      for (let f = 0; f < 6; f++)
        for (let v = 0; v < 4; v++) {
          const i = (s * 6 + f) * 4 + v;
          tones[f].toArray(color, i * 3);
          surf.set([0.7, f > 1 ? 0.1 : f ? 0 : 0.03, 0, 0], i * 4);
          build.set([WHEN.deck, 0, 1.2, 0], i * 4);
          if (!v) index.push(i, i + 1, i + 2, i, i + 2, i + 3);
        }
    this.deck.setAttribute("color", new THREE.BufferAttribute(color, 3));
    this.deck.setAttribute("aSurf", new THREE.BufferAttribute(surf, 4));
    this.deck.setAttribute("aBuild", new THREE.BufferAttribute(build, 4));
    // Slabs grow out of their own middle, so the pivot is the position's own memory.
    this.deck.setAttribute("aPivot", this.deckPosition);
    this.deckUv = new THREE.BufferAttribute(new Float32Array(slabs * 24 * 2), 2).setUsage(THREE.DynamicDrawUsage);
    this.deck.setAttribute("uv", this.deckUv);
    this.deck.setIndex(index);
  }

  static slot(mesh: THREE.InstancedMesh): Slot {
    const side = new THREE.InstancedBufferAttribute(new Float32Array(mesh.count * 2), 2).setUsage(THREE.DynamicDrawUsage);
    mesh.geometry.setAttribute("aSide", side);
    mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    mesh.frustumCulled = false;
    return { mesh, side };
  }

  lay(s: RoofState, now: CoveringStyle, before: CoveringStyle, motion: Motion) {
    this.layDeck(s);
    this.layRafters(s, motion.clock);
    this.layRidge(s, now, motion);
    for (const style of COVERING_STYLES) {
      const slot = this.tiles[style];
      const on = style === now || (style === before && motion.swap < 1);
      slot.mesh.visible = on && motion.clock > WHEN.tiles;
      if (on) this.layTiles(slot, style, s, motion, style === now ? (now === before ? 0 : 1) : -1);
    }
    this.counts.tiles = countTiles(s, now);
  }

  private layTiles(slot: Slot, style: CoveringStyle, s: RoofState, motion: Motion, turn: -1 | 0 | 1) {
    const { width, show, max } = LAY[style];
    const array = slot.mesh.instanceMatrix.array as Float32Array;
    const side = slot.side.array as Float32Array;
    let n = 0;
    const top = 0.022;
    /** Lays one slope. `at` gives a point for a distance along x and up the slope. */
    const slope = (k: number, end: 0 | 1, length: number, a0: number, a1: number, ox: number, oy: number, oz: number, ux: number, uy: number, uz: number, sx: number, sz: number, limit?: (t: number) => number) => {
      if (length < 0.05) return;
      // Away from the roof: across the slope and its sideways direction.
      let [nx, ny, nz] = [uy * sz - uz * 0, uz * sx - ux * sz, ux * 0 - uy * sx];
      if (ny < 0) [nx, ny, nz] = [-nx, -ny, -nz];
      const rows = style === "metal" ? 1 : Math.ceil(length / show);
      const cols = Math.ceil((a1 - a0) / width) + 1;
      const run = heightOf(s, COVERS[k]) + 1;
      for (let r = 0; r < rows; r++) {
        const t = style === "metal" ? length / 2 : r * show + 0.12;
        const reach = limit ? limit(t - 0.2) : 1e3;
        for (let c = 0; c < cols && n < max; c++) {
          const seed = this.roll[(n * 3 + k * 501) % 6000];
          const a = a0 + (c + (style !== "clay" && r % 2 ? 0 : 0.5)) * width;
          if (a - width / 2 > a1 || a < a0 - 0.02 || Math.abs(a - (a0 + a1) / 2) > reach + width) continue;
          const height = oy + uy * t;
          // When this piece arrives, when it is swapped, and how it rattles.
          const far = Math.max(0, 1 - (height - COVERS[k].eave) / run);
          let grow = 1;
          let lift = 0;
          let tip = 0;
          if (motion.clock < WHEN.tiles + 1.6) {
            const g = Math.min(Math.max((motion.clock - WHEN.tiles - ((height - COVERS[k].eave) / run) * 0.75 - seed * 0.12 - k * 0.15) / 0.3, 0), 1);
            grow = Math.min(1, g * 3);
            lift = (1 - g) ** 3 * 1.6;
            tip = (1 - g) ** 2 * 1.1;
          }
          if (turn) {
            const w = Math.min(Math.max((motion.swap * 1.45 - far * 0.85 - ((a + 7) / 18) * 0.25) / 0.3, 0), 1);
            // The old piece tips up and away, the new one falls into its place.
            if (turn < 0) {
              if (w >= 0.5) grow = 0;
              tip += w * 3;
              lift += w * 0.3;
            } else {
              if (w <= 0.5) grow = 0;
              tip -= (1 - w) * 3;
              lift += (1 - w) * 0.3;
            }
          }
          if (motion.stir > 0.001) {
            const wave = Math.max(0, Math.sin(motion.phase - far * 9 + seed * 1.4 + a * 0.35));
            lift += wave * motion.stir * 0.2;
            tip += wave * motion.stir * 0.55;
          }
          if (grow <= 0) continue;
          if (style === "metal") tip *= 0.25;
          const lay = (style === "metal" ? 0 : style === "clay" ? 0.06 : 0.085) + tip * 0.6;
          const [cs, sn] = [Math.cos(lay), Math.sin(lay)];
          // Columns: across, away from the roof, towards the eaves.
          const [dx, dy, dz] = [-ux * cs + nx * sn, -uy * cs + ny * sn, -uz * cs + nz * sn];
          const [ax, ay, az] = [nx * cs + ux * sn, ny * cs + uy * sn, nz * cs + uz * sn];
          const [px, py, pz] = [ay * dz - az * dy, az * dx - ax * dz, ax * dy - ay * dx];
          const o = n * 16;
          const long = style === "metal" ? length + 0.03 : 1;
          const h = top + lift + (style === "clay" ? 0.02 : style === "metal" ? -0.012 : 0) + (style === "shingle" ? seed * 0.006 : 0);
          array[o] = px * grow; array[o + 1] = py * grow; array[o + 2] = pz * grow; array[o + 3] = 0;
          array[o + 4] = ax * grow; array[o + 5] = ay * grow; array[o + 6] = az * grow; array[o + 7] = 0;
          array[o + 8] = dx * grow * long; array[o + 9] = dy * grow * long; array[o + 10] = dz * grow * long; array[o + 11] = 0;
          array[o + 12] = ox + sx * a + ux * t + nx * h; array[o + 13] = oy + uy * t + ny * h; array[o + 14] = oz + sz * a + uz * t + nz * h; array[o + 15] = 1;
          side[n * 2] = k;
          side[n * 2 + 1] = lift > 0.05 ? 2 : end;
          n++;
        }
      }
    };

    COVERS.forEach((c, k) => {
      const base = c.eave + ROOF_THICK;
      for (const [lo, hi] of slopesOf(s, c)) {
        const length = Math.hypot(hi.z - lo.z, hi.y - lo.y);
        if (length < 0.05) continue;
        const [uy, uz] = [(hi.y - lo.y) / length, (hi.z - lo.z) / length];
        const half = (c.x1 - c.x0) / 2;
        const limit = c.leftIsFree && s.hip > 0.02 ? (t: number) => half - inset(s, c, lo.y + uy * Math.max(0, t)) : undefined;
        slope(k, 0, length, c.x0, c.x1, 0, base + lo.y, lo.z, 0, uy, uz, 1, 0, limit);
      }
      const lean = s.hip * c.half;
      const h = heightOf(s, c);
      if (lean > 0.08) {
        const length = Math.hypot(lean, h);
        const limit = (t: number) => c.half * (1 - Math.max(0, t) / length);
        slope(k, 1, length, c.z - c.half, c.z + c.half, c.x1, base, 0, -lean / length, h / length, 0, 0, 1, limit);
        if (c.leftIsFree) slope(k, 1, length, c.z - c.half, c.z + c.half, c.x0, base, 0, lean / length, h / length, 0, 0, 1, limit);
      }
    });
    slot.mesh.count = n;
    slot.mesh.instanceMatrix.needsUpdate = true;
    slot.side.needsUpdate = true;
  }

  private layDeck(s: RoofState) {
    const pos = this.deckPosition.array as Float32Array;
    const nor = this.deckNormal.array as Float32Array;
    const uvs = this.deckUv.array as Float32Array;
    pos.fill(0);
    let slab = 0;
    type P = [number, number, number];
    const faces = [[0, 1, 2, 3], [7, 6, 5, 4], [0, 4, 5, 1], [1, 5, 6, 2], [2, 6, 7, 3], [3, 7, 4, 0]];
    /** Four corners seen from above, counter-clockwise. */
    const add = (a: P, b: P, c: P, d: P) => {
      const low = (p: P): P => [p[0], p[1] - ROOF_THICK, p[2]];
      const v = [a, b, c, d, low(a), low(b), low(c), low(d)];
      faces.forEach((f, j) => {
        const [p, q, r, t] = f.map((i) => v[i]);
        // Two diagonals give the direction even when one edge has no length.
        const e = [r[0] - p[0], r[1] - p[1], r[2] - p[2]];
        const g = [t[0] - q[0], t[1] - q[1], t[2] - q[2]];
        const n = [e[1] * g[2] - e[2] * g[1], e[2] * g[0] - e[0] * g[2], e[0] * g[1] - e[1] * g[0]];
        const l = Math.hypot(n[0], n[1], n[2]) || 1;
        [p, q, r, t].forEach((w, m) => {
          const o = ((slab * 6 + j) * 4 + m) * 3;
          uvs[(o / 3) * 2] = w[0] / 1.1;
          uvs[(o / 3) * 2 + 1] = (w[2] + w[1] * 0.5) / 1.1;
          for (let x = 0; x < 3; x++) {
            pos[o + x] = w[x];
            nor[o + x] = n[x] / l;
          }
        });
      });
      slab++;
    };
    for (const c of COVERS) {
      const p = points(s, c);
      const y = (i: number) => c.eave + ROOF_THICK + p[i].y;
      const left = (i: number) => c.x0 + (c.leftIsFree ? inset(s, c, p[i].y) : 0);
      const right = (i: number) => c.x1 - inset(s, c, p[i].y);
      for (let i = 0; i < 4; i++) add([left(i + 1), y(i + 1), p[i + 1].z], [right(i + 1), y(i + 1), p[i + 1].z], [right(i), y(i), p[i].z], [left(i), y(i), p[i].z]);
      if (s.hip > 0.02)
        for (let i = 0; i < 4; i++) {
          const foot = c.eave + ROOF_THICK;
          add([right(i), y(i), p[i].z], [right(i + 1), y(i + 1), p[i + 1].z], [c.x1, foot, p[i + 1].z], [c.x1, foot, p[i].z]);
          if (c.leftIsFree) add([c.x0, foot, p[i].z], [c.x0, foot, p[i + 1].z], [left(i + 1), y(i + 1), p[i + 1].z], [left(i), y(i), p[i].z]);
        }
    }
    this.deckPosition.needsUpdate = true;
    this.deckNormal.needsUpdate = true;
    this.deckUv.needsUpdate = true;
  }

  private layRafters(s: RoofState, clock: number) {
    const { mesh, side } = this.rafters;
    let n = 0;
    COVERS.forEach((c, k) => {
      const p = points(s, c);
      for (let x = c.x0 + 0.06; x < c.x1 - 0.02; x += 0.61)
        for (let i = 0; i < 4; i++) {
          const [a, b] = [p[i], p[i + 1]];
          const length = Math.hypot(b.z - a.z, b.y - a.y);
          const arrive = Math.min(Math.max((clock - WHEN.rafters - ((x + 6) / 17) * 0.6 - (i % 2) * 0.05) / 0.4, 0), 1);
          const drop = (1 - arrive) ** 3 * 2;
          const tilt = Math.atan2(-(b.y - a.y), b.z - a.z);
          const thick = arrive > 0 ? 0.045 : 0;
          // Hangs just under the boards. Its top edge is trimmed by the roof itself.
          const drop2 = 0.074 / Math.max(0.3, Math.cos(tilt));
          this.m.makeRotationX(tilt).scale(this.scale.set(thick, 0.14, length + 0.02)).setPosition(x, c.eave + (a.y + b.y) / 2 - drop2 + drop, (a.z + b.z) / 2);
          this.m.toArray(mesh.instanceMatrix.array as Float32Array, n * 16);
          side.array[n * 2] = k;
          side.array[n * 2 + 1] = 0;
          n++;
        }
    });
    this.counts.rafters = Math.round(n / 2);
    mesh.count = n;
    mesh.instanceMatrix.needsUpdate = true;
    side.needsUpdate = true;
  }
  private readonly scale = new THREE.Vector3();

  private layRidge(s: RoofState, style: CoveringStyle, motion: Motion) {
    const { mesh, side } = this.ridge;
    let n = 0;
    const tone = new THREE.Color({ shingle: "#5E5853", metal: "#36434A", clay: "#A85B3B" }[style]);
    const x = new THREE.Vector3();
    const y = new THREE.Vector3();
    const z = new THREE.Vector3();
    const show = motion.clock > WHEN.tiles + 0.8 ? Math.min(1, (motion.clock - WHEN.tiles - 0.8) / 0.3) : 0;
    const run = (a: THREE.Vector3, b: THREE.Vector3, k: number) => {
      const length = a.distanceTo(b);
      if (length < 0.3 || !show) return;
      const count = Math.max(1, Math.round(length / 0.39));
      x.subVectors(b, a).normalize();
      z.crossVectors(x, y.set(0, 1, 0)).normalize();
      y.crossVectors(z, x);
      for (let i = 0; i < count && n < mesh.instanceMatrix.count; i++) {
        const t = (i + 0.5) / count;
        this.m.makeBasis(x, y, z).scale(this.scale.set((length / count / 0.39) * show, show, show));
        this.m.setPosition(a.x + (b.x - a.x) * t, a.y + (b.y - a.y) * t + 0.035 + motion.stir * 0.03 * Math.max(0, Math.sin(motion.phase + i)), a.z + (b.z - a.z) * t);
        mesh.setMatrixAt(n, this.m);
        mesh.setColorAt(n, tone);
        side.setXY(n, k, 2);
        n++;
      }
    };
    COVERS.forEach((c, k) => {
      const p = points(s, c);
      const top = c.eave + ROOF_THICK;
      p.forEach((q, i) => {
        const before = i ? p[i - 1].y : -1;
        const after = i < 4 ? p[i + 1].y : -1;
        if (q.y <= before + 0.02 || q.y <= after + 0.02 || q.y < 0.15) return;
        const edge = i === 0 ? 0.06 : i === 4 ? -0.06 : 0;
        run(new THREE.Vector3(c.x0 + (c.leftIsFree ? inset(s, c, q.y) : 0), top + q.y, q.z + edge), new THREE.Vector3(c.x1 - inset(s, c, q.y), top + q.y, q.z + edge), k);
      });
      if (s.hip > 0.15) {
        const h = heightOf(s, c);
        const mid = c.z;
        for (const end of c.leftIsFree ? [0, 1] : [1])
          for (const f of [0, 4]) {
            const foot = new THREE.Vector3(end ? c.x1 : c.x0, top, p[f].z);
            const head = new THREE.Vector3(end ? c.x1 - inset(s, c, h) : c.x0 + inset(s, c, h), top + h, mid);
            run(foot.lerp(head, 0.02), head, k);
          }
      }
    });
    mesh.count = n;
    mesh.instanceMatrix.needsUpdate = true;
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
    side.needsUpdate = true;
  }

  /** Where the skylights sit on the front slope. */
  static skylight(s: RoofState, x: number) {
    const c: Cover = COVERS[0];
    const e = 0.05;
    const y = under(s, c, x, SKY_Z) + ROOF_THICK;
    const slope = (under(s, c, x, SKY_Z + e) - under(s, c, x, SKY_Z - e)) / (2 * e);
    return { y, tilt: Math.atan(-slope) };
  }

  /** The middle of the ridge, where the handle sits. */
  static handle(s: RoofState) {
    const c = COVERS[0];
    const p = points(s, c)[peak(s)];
    return new THREE.Vector3(0, c.eave + ROOF_THICK + p.y + 0.06, p.z);
  }
}
