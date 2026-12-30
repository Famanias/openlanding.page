import { Matrix4 } from "three";
import type { Home } from "../homes";
import { ball, cord, cushion, plush, poseMatrix, Sewer, smoothOutline, stitch, strand, turned, type Stuff } from "./sewer";

type Look = { w: number; d: number; h: number; pitch: number; walls: string; roof: [string, string]; trim: string; door: string; front?: boolean; porch: "full" | "half" | "none"; wing?: number; chimney: number; rows: number };

const THREAD = "#F4EBDA";
const GLASS: Stuff = { colour: "#FFD98A", rough: 1.72 };

/** Small homes are small, the larger ones have an upper floor or a wing. */
const LOOKS: Look[] = [
  { w: 0.44, d: 0.32, h: 0.31, pitch: 0.17, walls: "sprig", roof: ["#BC3446", "#9F2B3D"], trim: "#2F3F97", door: "#F2833C", porch: "full", chimney: 0.13, rows: 6 },
  { w: 0.32, d: 0.4, h: 0.3, pitch: 0.19, walls: "butter", roof: ["#4F78B5", "#41669E"], trim: "#F6EFE2", door: "#CF2B3F", front: true, porch: "full", chimney: -0.08, rows: 5 },
  { w: 0.48, d: 0.3, h: 0.36, pitch: 0.16, walls: "pinkcheck", roof: ["#4B1A45", "#612A5A"], trim: "#F6EFE2", door: "#2C6A49", porch: "half", chimney: -0.17, rows: 5 },
  { w: 0.44, d: 0.32, h: 0.4, pitch: 0.17, walls: "skycheck", roof: ["#D9688B", "#C25577"], trim: "#CF2B3F", door: "#F8D66A", porch: "full", wing: 0.2, chimney: 0.14, rows: 5 },
  { w: 0.34, d: 0.38, h: 0.31, pitch: 0.2, walls: "lavender", roof: ["#2C6A49", "#235A3D"], trim: "#F8D66A", door: "#CF2B3F", front: true, porch: "full", chimney: 0.08, rows: 6 },
  { w: 0.5, d: 0.3, h: 0.38, pitch: 0.15, walls: "nile", roof: ["#DE8A54", "#C97743"], trim: "#4B1A45", door: "#4B1A45", porch: "half", wing: -0.2, chimney: 0.16, rows: 5 },
  { w: 0.4, d: 0.32, h: 0.4, pitch: 0.2, walls: "cherry", roof: ["#3F4C8C", "#353F78"], trim: "#F6EFE2", door: "#F8D66A", porch: "half", chimney: -0.13, rows: 6 },
  { w: 0.46, d: 0.32, h: 0.31, pitch: 0.17, walls: "muslin", roof: ["#6F9F69", "#5E8C59"], trim: "#E4577F", door: "#2F3F97", porch: "full", chimney: -0.14, rows: 6 },
];
export const roofline = (i: number) => LOOKS[i % LOOKS.length].h + LOOKS[i % LOOKS.length].pitch;

/** Satin stitch: threads laid side by side round an opening. */
function satin(s: Sewer, x: number, y: number, z: number, w: number, h: number, colour: string, fine: number) {
  const step = 0.0095 / fine;
  const r = step * 0.62;
  const len = 0.017;
  const thread = (px: number, py: number, across: boolean) =>
    s.add(stitch(), { colour, rough: 0.55 }, { at: [px, py, z], turn: [0, 0, across ? 0 : Math.PI / 2], size: [len, r * 2, 0.01] });
  for (let i = 0; i <= w / step; i++) for (const e of [-1, 1]) thread(x - w / 2 + i * step, y + (e * h) / 2, false);
  for (let i = 1; i < h / step; i++) for (const e of [-1, 1]) thread(x + (e * w) / 2, y - h / 2 + i * step, true);
}

function windowAt(s: Sewer, x: number, y: number, z: number, w: number, h: number, trim: string, fine: number, shutters = true) {
  s.add(cushion(w, h, 0.012, 0.25, 0.2, 3), GLASS, { at: [x, y, z + 0.003] });
  satin(s, x, y, z + 0.006, w, h, trim, fine);
  s.add(strand([x, y - h / 2, z + 0.011], [x, y + h / 2, z + 0.011], 0.0034), { colour: THREAD, rough: 0.6 });
  s.add(strand([x - w / 2, y, z + 0.012], [x + w / 2, y, z + 0.012], 0.0034), { colour: THREAD, rough: 0.6 });
  if (shutters)
    for (const e of [-1, 1]) {
      s.add(cushion(0.03, h + 0.012, 0.012, 0.3, 0.3, 3), { fabric: "felt", colour: trim }, { at: [x + e * (w / 2 + 0.028), y, z + 0.004] });
      for (const t of [-0.25, 0.25]) for (const c of [-1, 1]) s.add(strand([x + e * (w / 2 + 0.028) - 0.007, y + t * h - c * 0.007, z + 0.013], [x + e * (w / 2 + 0.028) + 0.007, y + t * h + c * 0.007, z + 0.013], 0.0021, 4), { colour: THREAD, rough: 0.6 });
    }
}

export function button(s: Sewer, m: Matrix4, r: number, colour: string, thread = THREAD) {
  const lay = (at: [number, number, number], size: [number, number, number] | number = 1, turn: [number, number, number] = [0, 0, 0]) => m.clone().multiply(poseMatrix({ at, size, turn }));
  s.add(turned([[0, 0], [1, 0], [1.04, 0.12], [1, 0.26], [0.86, 0.3], [0.76, 0.22], [0.7, 0.16], [0, 0.15]], 24), { colour, rough: 0.24 }, lay([0, 0, 0], r));
  for (const [x, z] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) s.add(ball(8), { colour: "#2A1226", rough: 0.9 }, lay([x * r * 0.24, r * 0.135, z * r * 0.24], [r * 0.11, r * 0.035, r * 0.11]));
  for (const e of [-1, 1]) s.add(strand([-0.27 * r, r * 0.2, e * 0.27 * r], [0.27 * r, r * 0.2, -e * 0.27 * r], r * 0.075), { colour: thread, rough: 0.6 }, m);
}

const SCALLOP = smoothOutline([[-0.5, 0.5], [0, 0.52], [0.5, 0.5], [0.5, 0], [0.36, -0.36], [0, -0.5], [-0.36, -0.36], [-0.5, 0]], 2);

/** One slope of a roof: a stuffed pad with rows of felt scallops, laid from the eave up. */
function slope(s: Sewer, m: Matrix4, w: number, run: number, tones: [string, string], rows: number) {
  const lay = (at: [number, number, number], turn: [number, number, number] = [0, 0, 0], size: [number, number, number] | number = 1) => m.clone().multiply(poseMatrix({ at, turn, size }));
  s.add(cushion(w, 0.026, run, 0.2, 0.3, 6), { fabric: "felt", colour: tones[1], shade: 0.85 }, lay([0, 0, 0]));
  const n = Math.round(w / 0.062);
  const step = w / n;
  for (let r = 0; r < rows; r++)
    for (let i = 0; i <= n; i++) {
      const odd = r % 2;
      if (odd && i === n) continue;
      const half = !odd && (i === 0 || i === n);
      const x = -w / 2 + (i + (odd ? 0.5 : 0)) * step;
      const z = run / 2 - (r + 0.42) * (run / rows);
      const wide = half ? 0.62 : 0.97;
      s.add(plush("scallop", SCALLOP, 0.09, 0.4, 0.3, false), { fabric: "felt", colour: tones[(i * 3 + r * 5) % 4 === 0 ? 1 : 0], shade: 0.93 + ((i * 7 + r * 3) % 5) * 0.025 },
        lay([x + (half ? (i ? -1 : 1) * step * 0.19 : 0), 0.017 + 0.003, z], [-Math.PI / 2 + 0.13, 0, 0], [step * wide, (run / rows) * 1.55, 0.09]));
    }
}

/** A stuffed house, sewn from about four hundred parts. Its front looks down the quilt. */
export function sewHouse(s: Sewer, home: Home, i: number, fine: number) {
  const k = LOOKS[i % LOOKS.length];
  const { w, d, h, pitch, trim } = k;
  const z0 = -0.1;
  const front = z0 + d / 2;
  s.ground = 0.42;
  const wall: Stuff = { fabric: k.walls, scale: 2.2 };
  const pipe: Stuff = { fabric: "felt", colour: trim };

  const body = (cx: number, cz: number, bw: number, bh: number, bd: number) => {
    s.add(cushion(bw, bh, bd, 0.045, 0.1, 8), wall, { at: [cx, bh / 2, cz] });
    for (const ex of [-1, 1]) for (const ez of [-1, 1]) s.add(strand([cx + (ex * bw) / 2, 0.004, cz + (ez * bd) / 2], [cx + (ex * bw) / 2, bh, cz + (ez * bd) / 2], 0.0072, 7), pipe);
    const y = 0.012;
    s.add(cord([[cx - bw / 2, y, cz - bd / 2], [cx, y, cz - bd / 2 - 0.004], [cx + bw / 2, y, cz - bd / 2], [cx + bw / 2 + 0.004, y, cz], [cx + bw / 2, y, cz + bd / 2], [cx, y, cz + bd / 2 + 0.004], [cx - bw / 2, y, cz + bd / 2], [cx - bw / 2 - 0.004, y, cz]], 0.009, 7, true), pipe);
  };
  const roof = (cx: number, cz: number, rw: number, rh: number, rd: number, rise: number, along: boolean) => {
    // `along`: the ridge runs left to right. Otherwise the gable faces the front.
    const turn = new Matrix4().multiplyMatrices(poseMatrix({ at: [cx, rh, cz] }), poseMatrix({ turn: [0, along ? 0 : Math.PI / 2, 0] }));
    const len = (along ? rw : rd) + 0.07;
    const half = (along ? rd : rw) / 2;
    const eave = 0.028;
    const a = Math.atan2(rise, half);
    const run = Math.hypot(rise, half) + eave;
    for (const e of [1, -1]) {
      const mid = run / 2 - eave;
      const m = turn.clone().multiply(poseMatrix({ turn: [0, e > 0 ? 0 : Math.PI, 0] })).multiply(poseMatrix({ at: [0, rise - Math.sin(a) * (run / 2) + 0.008, Math.cos(a) * (mid + eave)], turn: [a, 0, 0] }));
      slope(s, m, len, run, k.roof, k.rows);
    }
    s.add(cord([[-len / 2, rise + 0.017, 0], [0, rise + 0.013, 0], [len / 2, rise + 0.017, 0]], 0.014, 8, false, 6), { fabric: "felt", colour: k.roof[1] }, turn);
    for (let x = -len / 2 + 0.02; x < len / 2; x += 0.028) s.add(cord([[x, rise + 0.004, -0.017], [x + 0.004, rise + 0.033, 0], [x + 0.008, rise + 0.004, 0.017]], 0.0026, 4, false, 2), { colour: THREAD, rough: 0.6 }, turn);
    for (const e of [-1, 1]) {
      const m = turn.clone().multiply(poseMatrix({ at: [e * (len / 2 - 0.036), 0, 0], turn: [0, (e * Math.PI) / 2, 0] }));
      s.add(plush(`gable${half},${rise}`, [[-half, -0.004], [half, -0.004], [0, rise - 0.004]], 0.016, 0.07, 0.05), { ...wall, shade: 0.96 }, m);
      if (rise > 0.13) button(s, m.clone().multiply(poseMatrix({ at: [0, rise * 0.4, 0.015], turn: [Math.PI / 2, 0, 0] })), 0.027, "#FBF6EA", trim);
    }
  };

  body(0, z0, w, h, d);
  roof(0, z0, w, h, d, pitch, !k.front);
  const two = h > 0.35;
  if (k.wing) {
    const side = Math.sign(k.wing), ww = 0.19, wh = h * 0.62, wd = d * 0.8;
    const cx = side * (w / 2 + ww / 2 - 0.02);
    body(cx, z0 - 0.01, ww, wh, wd);
    roof(cx, z0 - 0.01, ww, wh, wd, 0.1, true);
    windowAt(s, cx + side * 0.012, wh * 0.52, z0 - 0.01 + wd / 2 + 0.006, 0.07, 0.085, trim, fine, false);
  }

  /* the front */
  const y1 = two ? h * 0.29 : h * 0.38;
  const doorX = k.front ? -w * 0.2 : 0;
  s.add(cushion(0.084, 0.15, 0.016, 0.2, 0.2, 4), { fabric: "felt", colour: k.door }, { at: [doorX, 0.09, front + 0.009] });
  s.add(cord([[doorX - 0.047, 0.012, front + 0.014], [doorX - 0.047, 0.13, front + 0.014], [doorX - 0.026, 0.172, front + 0.014], [doorX, 0.18, front + 0.014], [doorX + 0.026, 0.172, front + 0.014], [doorX + 0.047, 0.13, front + 0.014], [doorX + 0.047, 0.012, front + 0.014]], 0.0062, 6), pipe);
  s.add(ball(8), { colour: "#F1C24B", rough: 0.2 }, { at: [doorX + 0.027, 0.086, front + 0.021], size: 0.0085 });
  s.add(cushion(0.04, 0.035, 0.006, 0.2, 0.2, 2), GLASS, { at: [doorX, 0.13, front + 0.018] });
  const places = k.front ? [w * 0.22] : w > 0.42 ? [-w * 0.32, w * 0.32] : [-w * 0.31, w * 0.31];
  for (const x of places) windowAt(s, x, y1 + 0.01, front + 0.006, 0.07, 0.095, trim, fine, !k.front);
  if (two) for (const x of [-w * 0.32, 0, w * 0.32]) windowAt(s, x, h * 0.74, front + 0.006, 0.064, 0.085, trim, fine, x !== 0);
  /* sides and back */
  for (const e of [-1, 1]) {
    const save = s.base.clone();
    if (!(k.wing && Math.sign(k.wing) === e))
      for (const dz of [-0.07, 0.07]) {
        s.base = save.clone().multiply(poseMatrix({ at: [(e * w) / 2, 0, z0 + dz], turn: [0, (e * Math.PI) / 2, 0] }));
        windowAt(s, 0, two ? h * 0.7 : h * 0.52, 0.006, 0.058, 0.08, trim, fine * 0.8, false);
      }
    s.base = save.clone().multiply(poseMatrix({ at: [e * w * 0.24, 0, z0 - d / 2], turn: [0, Math.PI, 0] }));
    windowAt(s, 0, h * 0.55, 0.006, 0.064, 0.09, trim, fine * 0.7, false);
    s.base = save;
  }
  /* flower box with French knots */
  if (!k.front)
    for (const x of places) {
      const by = y1 - 0.052;
      s.add(cushion(0.092, 0.022, 0.026, 0.25, 0.3, 3), { fabric: "felt", colour: "#8A5638" }, { at: [x, by, front + 0.016] });
      for (let n = 0; n < 7; n++) s.add(ball(6), { colour: ["#E4577F", "#F8D66A", "#CF2B3F", "#FBF6EA"][(n + i) % 4], rough: 0.7 }, { at: [x - 0.038 + n * 0.0127, by + 0.015 + (n % 2) * 0.006, front + 0.018 + (n % 3) * 0.004], size: 0.0088 });
    }
  /* chimney, with cotton for smoke */
  const chx = k.front ? k.chimney : k.chimney;
  const chz = z0 - (k.front ? d * 0.18 : d * 0.12);
  const top = h + pitch + 0.075;
  s.add(cushion(0.06, top - h, 0.056, 0.1, 0.2, 4), { fabric: "cherrydot", scale: 2 }, { at: [chx, (top + h) / 2, chz] });
  s.add(cushion(0.076, 0.02, 0.072, 0.2, 0.3, 3), { fabric: "felt", colour: "#F6EFE2" }, { at: [chx, top, chz] });
  [[0, 0.03, 0, 0.022], [0.016, 0.066, 0.004, 0.027], [0.004, 0.108, 0, 0.032], [0.034, 0.142, -0.005, 0.026], [0.066, 0.162, 0, 0.019]].forEach(([x, y, z, r]) => s.add(ball(9), { fabric: "felt", scale: 3 }, { at: [chx + x, top + y, chz + z], size: [r * 1.12, r, r] }));

  /* porch: spools hold up the roof */
  if (k.porch !== "none") {
    const pw = k.porch === "full" ? w * 0.98 : 0.2;
    const px = k.porch === "full" ? 0 : doorX;
    const pd = 0.115;
    s.add(cushion(pw, 0.026, pd, 0.1, 0.3, 4), { fabric: "felt", colour: "#C98F5C" }, { at: [px, 0.014, front + pd / 2] });
    const ph = 0.185;
    const posts = k.porch === "full" ? (w > 0.4 ? [-1, -0.36, 0.36, 1] : [-1, 0.16, 1]) : [-1, 1];
    for (const e of posts) {
      const x = px + e * (pw / 2 - 0.018);
      s.add(turned([[0, 0], [0.016, 0], [0.016, 0.01], [0.0085, 0.018], [0.0085, 0.066], [0.016, 0.074], [0.016, 0.086], [0.0085, 0.094], [0.0085, 0.142], [0.016, 0.15], [0.016, 0.162], [0, 0.162]], 12), { colour: "#E8BC85", rough: 0.5 }, { at: [x, 0.027, front + pd - 0.018] });
      for (let r = 0; r < 5; r++) for (const y of [0.05, 0.126]) s.add(turned([[0.0105, -0.0042], [0.0125, 0], [0.0105, 0.0042]], 12), { colour: trim === "#F6EFE2" ? k.door : trim, rough: 0.5 }, { at: [x, 0.027 + y - 0.016 + r * 0.0078, front + pd - 0.018] });
    }
    s.add(cushion(pw + 0.03, 0.018, pd + 0.02, 0.2, 0.3, 5), { fabric: "felt", colour: k.roof[0] }, { at: [px, ph + 0.02, front + pd / 2 + 0.004], turn: [0.24, 0, 0] });
    const n = Math.round((pw + 0.04) / 0.036);
    for (let j = 0; j < n; j++) s.add(plush("scallop", SCALLOP, 0.09, 0.4, 0.3, false), { fabric: j % 2 ? "muslin" : "felt", colour: j % 2 ? undefined : k.door }, { at: [px - (pw + 0.04) / 2 + (j + 0.5) * ((pw + 0.04) / n), ph - 0.008, front + pd + 0.016], size: [(pw + 0.04) / n, 0.042, 0.06] });
    if (home.needs.includes("night")) {
      const lx = doorX + 0.068;
      s.add(strand([lx, ph + 0.006, front + 0.07], [lx, ph - 0.022, front + 0.07], 0.002, 4), { colour: "#4B1A45", rough: 0.5 });
      s.add(ball(10), { colour: "#FFC95A", rough: 4.2 }, { at: [lx, ph - 0.036, front + 0.07], size: 0.0165 });
    }
    /* step, or a ribbon ramp */
    const edge = front + pd;
    if (home.needs.includes("steps")) {
      s.add(cushion(0.1, 0.008, 0.2, 0.05, 0.2, 5), { fabric: "felt", colour: "#F8D66A" }, { at: [doorX, 0.0145, edge + 0.092], turn: [0.125, 0, 0] });
      for (const e of [-1, 1]) {
        s.add(cord([[doorX + e * 0.052, 0.074, edge - 0.004], [doorX + e * 0.052, 0.066, edge + 0.09], [doorX + e * 0.052, 0.052, edge + 0.18]], 0.0042, 6), { colour: "#CF2B3F", rough: 0.5 });
        for (const t of [0, 0.5, 1]) s.add(strand([doorX + e * 0.052, 0.004, edge + t * 0.18], [doorX + e * 0.052, 0.073 - t * 0.021, edge + t * 0.18], 0.0034), { colour: "#CF2B3F", rough: 0.5 });
      }
    } else {
      s.add(cushion(0.11, 0.018, 0.045, 0.2, 0.3, 3), { fabric: "felt", colour: "#F6EFE2" }, { at: [doorX, 0.009, edge + 0.022] });
      s.add(cushion(0.11, 0.01, 0.045, 0.2, 0.3, 3), { fabric: "felt", colour: "#F6EFE2" }, { at: [doorX, 0.005, edge + 0.06] });
    }
    if (home.needs.includes("short")) {
      const x = px + (k.porch === "full" ? pw * 0.3 : 0.145), z = edge + (k.porch === "full" ? -0.045 : 0.0), y = k.porch === "full" ? 0.027 : 0;
      s.add(cushion(0.07, 0.05, 0.026, 0.18, 0.3, 5), { fabric: "tangerine", scale: 3 }, { at: [x, y + 0.027, z] });
      for (const e of [-0.02, 0.02]) s.add(cushion(0.007, 0.053, 0.031, 0.18, 0.3, 3), { fabric: "felt", colour: "#8A5638" }, { at: [x + e, y + 0.027, z] });
      s.add(cord([[x - 0.014, y + 0.052, z], [x - 0.011, y + 0.066, z], [x + 0.011, y + 0.066, z], [x + 0.014, y + 0.052, z]], 0.0032, 5), { colour: "#8A5638", rough: 0.6 });
    }
  }
  s.ground = 0;
}
