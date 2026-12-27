import { dice, unit, type Kit, type V3 } from "./kit";
import { MAIN, WING } from "./plan";
import { FRAME, WHEN } from "./shell";

type Roll = () => number;

/** Paths, beds, hedges and trees. Leaves are small cards with real leaves on them; trunks and branches are solid. */
export function buildGarden(kit: Kit) {
  kit.room(0);
  paths(kit);
  beds(kit);
  hedge(kit, [-11.6, -9], [-11.6, 2.4], 1.5, 0.75);
  hedge(kit, [-11.2, -9.4], [14.6, -9.4], 1.7, 0.8);
  hedge(kit, [15.4, -9], [15.4, 2.6], 1.35, 0.75);
  tree(kit, -9.2, -5.6, 8.6, 2.7, 1);
  tree(kit, 13.4, -6.2, 7.4, 2.5, 2);
  tree(kit, 15.6, 5.4, 5.2, 1.75, 3);
  tree(kit, -12.8, 3.2, 5.4, 1.8, 4);
  tree(kit, 2.8, -13.6, 9.4, 3, 5);
  tree(kit, -5.5, -14.5, 8.2, 2.7, 6);
  terrace(kit);
  for (const [x, z] of [[-1.85, 6.4], [1.5, 7.9], [-1.85, 9.4], [1.5, 10.9]]) bollard(kit, x, z);
}

const grow = (kit: Kit, k: number) => kit.arrive(WHEN.garden + k, 0, 0, 0);

function paths(kit: Kit) {
  const roll = dice(12);
  // Big slabs from the porch to the street, laid in rows with grass in the joints.
  for (let r = 0; r < 15; r++) {
    const z = 5.66 + r * 0.72;
    grow(kit, 0.05 + r * 0.03);
    const split = r % 2 ? 0.62 : 0.38;
    const [x0, x1] = [-1.25, 0.9];
    const mid = x0 + (x1 - x0) * split;
    for (const [a, b] of [[x0, mid - 0.03], [mid + 0.03, x1]]) kit.look({ color: "#FFFFFF", rough: 0.88 }).shade(0.9 + roll() * 0.12).box("paving", [a, -0.05, z], [b, 0.035 + roll() * 0.006, z + 0.66], { bevel: 0.012, shift: roll() * 7 });
  }
}

function beds(kit: Kit) {
  const roll = dice(31);
  const soil = (x0: number, z0: number, x1: number, z1: number) => {
    grow(kit, 0);
    kit.look({ color: "#4A3A2C", rough: 1 }).box("bark", [x0, -0.05, z0], [x1, 0.03, z1], { bevel: 0.02, grain: 0 });
    kit.look({ color: "#8E8C86", rough: 0.9 });
    const edge = 0.05;
    kit.box("stone", [x0 - edge, -0.05, z1], [x1 + edge, 0.055, z1 + edge], { bevel: 0.008 }).box("stone", [x0 - edge, -0.05, z0], [x0, 0.055, z1], { bevel: 0.008 }).box("stone", [x1, -0.05, z0], [x1 + edge, 0.055, z1], { bevel: 0.008 });
  };
  const f = MAIN.z1 + 0.06;
  soil(-5.4, f, -1.75, f + 1.05);
  soil(1.45, f, 5.4, f + 1.05);
  soil(5.75, WING.z1 + 0.06, 9.9, WING.z1 + 0.9);
  const row = (x0: number, x1: number, z: number, step: number, kind: string, size: number, start: number) => {
    let k = 0;
    for (let x = x0; x <= x1; x += step * (0.85 + roll() * 0.3)) clump(kit, kind, x, 0.02, z + (roll() - 0.5) * 0.14, size * (0.85 + roll() * 0.3), roll, start + k++ * 0.03);
  };
  // Low flowers in front, taller plants against the wall, balls of box at the corners.
  row(-5.1, -2.1, f + 0.82, 0.34, "lavender", 0.62, 0.2);
  row(-4.9, -2.2, f + 0.4, 0.62, "hydrangea", 0.95, 0.15);
  row(1.8, 5.1, f + 0.82, 0.34, "lavender", 0.62, 0.25);
  row(2.0, 5.0, f + 0.4, 0.62, "grasses", 1.05, 0.2);
  row(6.1, 9.6, WING.z1 + 0.5, 0.5, "hydrangea", 0.85, 0.3);
  for (const [x, z, r] of [[-1.98, f + 0.42, 0.34], [1.72, f + 0.42, 0.34], [-5.62, f + 1.35, 0.42], [5.62, f + 1.4, 0.46], [10.2, WING.z1 + 0.75, 0.4]]) ball(kit, x, z, r, roll);
  // Grasses by the street.
  for (const [x, z] of [[2.1, 11.5], [2.7, 11.9], [2.5, 10.9], [-3.1, 8.2], [-2.7, 7.7]]) clump(kit, "grasses", x, 0, z, 1.15, roll, 0.4);
}

/** A plant from crossed cards. The shading points up and out, so it reads as one round thing. */
function clump(kit: Kit, kind: string, x: number, y: number, z: number, size: number, roll: Roll, start: number) {
  grow(kit, start);
  kit.look({ color: "#FFFFFF", rough: 0.9 }).shade(0.85 + roll() * 0.25);
  const turn = roll() * Math.PI;
  kit.put(x, y, z, turn, () => {
    for (let i = 0; i < 4; i++) {
      const t = (i / 4) * Math.PI;
      const [c, s] = [(Math.cos(t) * size) / 2, (Math.sin(t) * size) / 2];
      const lift = -0.02 * size;
      kit.flat(kind, [[-c, lift, -s], [c, lift, s], [c, size + lift, s], [-c, size + lift, -s]], [[0, 0], [1, 0], [1, 1], [0, 1]], [-s * 0.6, 1, c * 0.6]);
    }
  });
  kit.contact(x - size * 0.16, z - size * 0.16, x + size * 0.16, z + size * 0.16, y + 0.035, size * 0.2);
}

function card(kit: Kit, material: string, c: V3, size: number, n: V3, roll: Roll, loose = 0) {
  // Any direction in space, but shaded as part of the round crown.
  const a: V3 = unit([roll() - 0.5, roll() - 0.5, roll() - 0.5]);
  const u = unit([a[1] * n[2] - a[2] * n[1], a[2] * n[0] - a[0] * n[2], a[0] * n[1] - a[1] * n[0]]);
  const tilt = (roll() - 0.5) * (1.1 + loose * 2.6);
  const v0: V3 = [n[1] * u[2] - n[2] * u[1], n[2] * u[0] - n[0] * u[2], n[0] * u[1] - n[1] * u[0]];
  const v = unit([v0[0] + n[0] * tilt, v0[1] + n[1] * tilt, v0[2] + n[2] * tilt]);
  const h = size / 2;
  const p = (i: number, j: number): V3 => [c[0] + u[0] * h * i + v[0] * h * j, c[1] + u[1] * h * i + v[1] * h * j, c[2] + u[2] * h * i + v[2] * h * j];
  kit.flat(material, [p(-1, -1), p(1, -1), p(1, 1), p(-1, 1)], [[0, 0], [1, 0], [1, 1], [0, 1]], n);
}

function ball(kit: Kit, x: number, z: number, r: number, roll: Roll) {
  grow(kit, 0.25);
  kit.put(x, 0, z, 0, () => {
    kit.look({ color: "#1E3320", rough: 1 }).soft("solid", [-r * 0.78, 0.02, -r * 0.78], [r * 0.78, r * 1.72, r * 0.78], 2, 5);
    const c: V3 = [0, r * 0.95, 0];
    for (let i = 0; i < 90; i++) {
      const y = 1 - ((i + 0.5) / 90) * 1.85;
      const t = i * 2.39996;
      const s = Math.sqrt(Math.max(0, 1 - y * y));
      const n: V3 = [Math.cos(t) * s, y, Math.sin(t) * s];
      kit.look({ color: "#FFFFFF", rough: 0.85 }).shade(1.15 + roll() * 0.5 + y * 0.2);
      card(kit, "shrub", [c[0] + n[0] * r * 0.8, c[1] + n[1] * r * 0.8, c[2] + n[2] * r * 0.8], r * 0.62, n, roll);
    }
  });
  kit.contact(x - r * 0.6, z - r * 0.6, x + r * 0.6, z + r * 0.6, 0.012, r * 0.8);
}

function hedge(kit: Kit, from: [number, number], to: [number, number], h: number, w: number) {
  const roll = dice(Math.round(from[0] * 10 + to[1]));
  const length = Math.hypot(to[0] - from[0], to[1] - from[1]);
  const [dx, dz] = [(to[0] - from[0]) / length, (to[1] - from[1]) / length];
  const steps = Math.round(length / 1.2);
  for (let s = 0; s < steps; s++) {
    const [a, b] = [(s / steps) * length, ((s + 1) / steps) * length];
    const m = (a + b) / 2;
    grow(kit, 0.1 + (s / steps) * 0.4);
    kit.put(from[0] + dx * m, 0, from[1] + dz * m, Math.atan2(dx, dz), () => {
      const half = (b - a) / 2;
      kit.look({ color: "#1B2E1D", rough: 1 }).box("solid", [-w / 2 + 0.1, 0, -half], [w / 2 - 0.1, h - 0.12, half]);
      for (let i = 0; i < 74; i++) {
        const k = roll();
        const y = 0.08 + roll() * (h - 0.16);
        const side = k < 0.4 ? 1 : k < 0.8 ? -1 : 0;
        const n: V3 = side ? [side, 0.25, 0] : [(roll() - 0.5) * 0.7, 1, 0];
        const c: V3 = side ? [side * (w / 2 - 0.05), y, (roll() - 0.5) * 2 * half] : [(roll() - 0.5) * w * 0.85, h - 0.05, (roll() - 0.5) * 2 * half];
        kit.look({ color: "#FFFFFF", rough: 0.9 }).shade(0.95 + (c[1] / h) * 0.6 + roll() * 0.3);
        card(kit, "shrub", c, 0.42 + roll() * 0.16, unit(n), roll);
      }
    });
  }
}

function tree(kit: Kit, x: number, z: number, h: number, spread: number, seed: number) {
  const roll = dice(seed * 41);
  const tips: V3[] = [];
  const crown: V3 = [0, h * 0.63, 0];
  grow(kit, 0.1 + seed * 0.05);
  const branch = (from: V3, dir: V3, length: number, r: number, depth: number) => {
    let p = from;
    let d = dir;
    const parts = 3;
    for (let i = 0; i < parts; i++) {
      const next: V3 = [p[0] + (d[0] * length) / parts, p[1] + (d[1] * length) / parts, p[2] + (d[2] * length) / parts];
      const r1 = r * (1 - ((i + 1) / parts) * 0.42);
      kit.look({ color: "#B7AEA2", rough: 1 }).bar("bark", p, next, r * (1 - (i / parts) * 0.42), r1, depth === 0 ? 12 : depth === 1 ? 8 : 5);
      p = next;
      d = unit([d[0] + (roll() - 0.5) * 0.28, d[1] + (roll() - 0.35) * 0.2, d[2] + (roll() - 0.5) * 0.28]);
      if (depth >= 1) tips.push(p);
    }
    if (depth >= 3) return;
    const count = depth === 0 ? 6 : 3;
    for (let i = 0; i < count; i++) {
      const t = (i / count) * Math.PI * 2 + roll() * 1.2;
      const out = depth === 0 ? 0.75 + roll() * 0.35 : 0.65;
      const nd = unit([d[0] + Math.cos(t) * out, d[1] * (depth === 0 ? 0.75 : 0.7), d[2] + Math.sin(t) * out]);
      const start = depth === 0 ? ([p[0], p[1] - i * 0.05 * h, p[2]] as V3) : p;
      branch(start, nd, length * (depth === 0 ? 0.5 : 0.56), r * 0.5, depth + 1);
    }
  };
  kit.put(x, -0.05, z, roll() * 6, () => {
    branch([0, 0, 0], unit([(roll() - 0.5) * 0.1, 1, (roll() - 0.5) * 0.1]), h * 0.4, h * 0.026, 0);
    // Leaves gather around the twigs and fill the crown.
    const n = Math.round(1700 * (spread / 2.6) ** 1.8);
    for (let i = 0; i < n; i++) {
      const y = 1 - ((i + 0.5) / n) * 1.8;
      const t = i * 2.39996;
      const s = Math.sqrt(Math.max(0, 1 - y * y));
      const tip = tips[Math.floor(roll() * tips.length)];
      const deep = 0.45 + 0.55 * Math.sqrt(roll());
      const lump = 1 + Math.sin(t * 3 + seed) * 0.07 + Math.sin(y * 7 + t * 2) * 0.06;
      const shell: V3 = [crown[0] + Math.cos(t) * s * spread * deep * lump, crown[1] + y * h * 0.37 * deep * lump, crown[2] + Math.sin(t) * s * spread * deep * lump];
      const k = tip[1] > h * 0.95 ? 0 : roll() * 0.4;
      const c: V3 = [shell[0] + (tip[0] - shell[0]) * k, shell[1] + (tip[1] - shell[1]) * k, shell[2] + (tip[2] - shell[2]) * k];
      const d = unit([c[0] - crown[0], (c[1] - crown[1]) * 1.1 + 0.25 * h * 0.1, c[2] - crown[2]]);
      const depth = Math.min(1, Math.hypot(c[0] - crown[0], c[1] - crown[1], c[2] - crown[2]) / spread);
      kit.look({ color: seed % 2 ? "#E8F0D8" : "#FFFFFF", rough: 0.85 }).shade(0.42 + depth * 0.4 + d[1] * 0.12 + roll() * 0.16);
      card(kit, "leaves", c, 0.34 + roll() * 0.24, d, roll, 1);
    }
  });
  kit.contact(x - 0.15, z - 0.15, x + 0.15, z + 0.15, 0.012, 0.6);
}

function terrace(kit: Kit) {
  const roll = dice(8);
  const x0 = WING.x1 + 0.06;
  for (let i = 0; i < 4; i++)
    for (let j = 0; j < 6; j++) {
      grow(kit, 0.05 + i * 0.05);
      kit.look({ color: "#FFFFFF", rough: 0.88 }).shade(0.9 + roll() * 0.12).box("paving", [x0 + i * 0.8, -0.05, -2.9 + j * 0.8], [x0 + i * 0.8 + 0.775, 0.06, -2.9 + j * 0.8 + 0.775], { bevel: 0.01, shift: roll() * 7 });
    }
  kit.look({ color: "#FFFFFF", rough: 0.85 }).box("paving", [x0, 0.05, -2.2], [x0 + 0.5, 0.2, 1.2], { bevel: 0.012 });
  // Terrace at the back of the living room.
  for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) kit.look({ color: "#FFFFFF", rough: 0.88 }).shade(0.9 + roll() * 0.12).box("paving", [-5 + i * 0.8, -0.05, -6.3 + j * 0.8], [-5 + i * 0.8 + 0.775, 0.06, -6.3 + j * 0.8 + 0.775], { bevel: 0.01, shift: roll() * 7 });
  grow(kit, 0.4);
  kit.put(x0 + 1.75, 0.06, -0.5, 0.25, () => {
    kit.look({ color: "#E0B27E", rough: 0.7 });
    for (let i = 0; i < 6; i++) kit.box("timber", [-0.42 + i * 0.142, 0.7, -0.8], [-0.42 + i * 0.142 + 0.13, 0.735, 0.8], { bevel: 0.006, grain: 2, shift: i });
    for (const s of [-1, 1]) for (const t of [-1, 1]) kit.box("timber", [s * 0.36 - 0.03, 0, t * 0.7 - 0.03], [s * 0.36 + 0.03, 0.7, t * 0.7 + 0.03], { bevel: 0.006 });
    for (const s of [-1, 1]) {
      for (let i = 0; i < 3; i++) kit.box("timber", [s * 0.78 - 0.16 + i * 0.11, 0.42, -0.75], [s * 0.78 - 0.06 + i * 0.11, 0.45, 0.75], { bevel: 0.006, grain: 2, shift: i + 4 });
      for (const t of [-1, 1]) kit.box("timber", [s * 0.78 - 0.14, 0, t * 0.62 - 0.025], [s * 0.78 + 0.14, 0.42, t * 0.62 + 0.025], { bevel: 0.006 });
    }
    kit.look({ color: "#D6156A", rough: 0.6 }).turned("solid", 0, 0.735, 0.1, [[0, 0], [0.05, 0], [0.075, 0.06], [0.055, 0.16], [0.045, 0.16], [0.04, 0.1]], 20);
    kit.contact(-0.9, -0.8, 0.9, 0.8, 0.004, 0.3);
  });
}

function bollard(kit: Kit, x: number, z: number) {
  grow(kit, 0.5);
  kit.look({ color: FRAME, rough: 0.5, metal: 0.4 }).turned("solid", x, 0, z, [[0, 0], [0.045, 0], [0.045, 0.42], [0, 0.42]], 16).turned("solid", x, 0.5, z, [[0, 0], [0.055, 0], [0.055, 0.03], [0, 0.03]], 16);
  kit.look({ color: "#FFE2B0", rough: 0.5, glow: 1 }).turned("solid", x, 0.42, z, [[0.036, 0], [0.036, 0.08]], 16);
}
