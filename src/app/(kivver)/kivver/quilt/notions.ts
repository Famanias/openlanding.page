import { BufferGeometry, Float32BufferAttribute, Matrix4, Vector3 } from "three";
import { HOMES, PLOT } from "../homes";
import { BED, centre, FOOT, LEFT, PATCHES, RIGHT, TOP } from "./cloth";
import { button, sewHouse } from "./house";
import { ball, cord, cushion, plush, poseMatrix, Sewer, smoothOutline, strand, turned } from "./sewer";
import { blockAt } from "./top";

const chance = (seed: number) => () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;

/** A pom-pom: short ends of yarn, all from one middle. */
function pompom(s: Sewer, at: [number, number, number], r: number, colours: string[], ends: number, random: () => number, squash = 1) {
  colours.forEach((colour, c) => {
    const pos: number[] = [], nor: number[] = [], idx: number[] = [];
    const n = Math.round(ends / colours.length);
    const d = new Vector3(), a = new Vector3(), b = new Vector3(), v = new Vector3(), m = new Vector3();
    for (let i = 0; i < n; i++) {
      const y = 1 - (2 * (i + 0.5)) / n, t = i * 2.39996 + c * 1.1 + random() * 0.4;
      d.set(Math.sqrt(1 - y * y) * Math.cos(t), y * squash, Math.sqrt(1 - y * y) * Math.sin(t)).normalize();
      a.set(random() - 0.5, random() - 0.5, random() - 0.5).cross(d).normalize();
      b.crossVectors(d, a);
      const long = r * (0.9 + random() * 0.16), w = r * 0.075;
      // Three-sided yarn, thicker at the end where it was cut.
      const from = pos.length / 3;
      for (const [along, wide] of [[r * 0.42, 0.55], [long, 1]])
        for (let k = 0; k < 3; k++) {
          const side = m.copy(a).multiplyScalar(Math.cos(k * 2.094)).addScaledVector(b, Math.sin(k * 2.094));
          v.copy(d).multiplyScalar(along).addScaledVector(side, w * wide);
          pos.push(v.x, v.y, v.z);
          side.addScaledVector(d, wide * 1.5).normalize();
          nor.push(side.x, side.y, side.z);
        }
      for (let k = 0; k < 3; k++) { const p = from + k, q = from + ((k + 1) % 3); idx.push(p, q, q + 3, p, q + 3, p + 3); }
      idx.push(from + 3, from + 4, from + 5);
    }
    const g = new BufferGeometry();
    g.setAttribute("position", new Float32BufferAttribute(pos, 3));
    g.setAttribute("normal", new Float32BufferAttribute(nor, 3));
    g.setIndex(idx);
    s.add(g, { fabric: "felt", colour, shade: 0.98 }, { at });
    s.add(ball(8), { fabric: "felt", colour, shade: 0.5 }, { at, size: r * 0.62 });
    g.dispose();
  });
}

const HORSE = smoothOutline([
  [-0.5, 0.2], [-0.44, 0.3], [-0.2, 0.31], [0.06, 0.28], [0.2, 0.33], [0.32, 0.47], [0.36, 0.56], [0.41, 0.52], [0.52, 0.42], [0.58, 0.35], [0.54, 0.31], [0.44, 0.35], [0.38, 0.3], [0.32, 0.17],
  [0.27, 0.07], [0.27, -0.12], [0.25, -0.36], [0.17, -0.36], [0.18, -0.12], [0.13, 0.02], [-0.16, 0.0], [-0.26, -0.03], [-0.29, -0.14], [-0.27, -0.36], [-0.35, -0.36], [-0.39, -0.12], [-0.42, 0.02], [-0.48, 0.09],
], 3);
const BIRD = smoothOutline([[-0.62, -0.02], [-0.3, 0.12], [0, 0.26], [0.12, 0.42], [0.14, 0.62], [0.28, 0.46], [0.4, 0.32], [0.38, 0.12], [0.26, -0.1], [0.04, -0.22], [-0.22, -0.16], [-0.6, -0.16]], 3);

function horse(s: Sewer, x: number, z: number, turn: number, colour: string, mane: string) {
  const m = poseMatrix({ at: [x, 0.093, z], turn: [0, turn, 0], size: 0.25 });
  s.add(plush("horse", HORSE, 0.1, 0.09, 0.13), { fabric: "felt", colour }, m);
  for (let i = 0; i < 7; i++) s.add(ball(6), { fabric: "felt", colour: mane }, m.clone().multiply(poseMatrix({ at: [0.33 - i * 0.03, 0.53 - i * 0.036, 0], size: [0.034, 0.04, 0.05] })));
  s.add(cord([[-0.49, 0.22, 0], [-0.58, 0.14, 0.02], [-0.57, -0.02, 0.03], [-0.6, -0.12, 0.02]], 0.028, 6), { fabric: "felt", colour: mane }, m);
  for (const e of [-1, 1]) s.add(ball(6), { colour: "#1E0E1C", rough: 0.15 }, m.clone().multiply(poseMatrix({ at: [0.42, 0.44, e * 0.075], size: 0.016 })));
}
function sheep(s: Sewer, x: number, z: number, turn: number, random: () => number) {
  const save = s.base.clone();
  s.base = save.clone().multiply(poseMatrix({ at: [x, 0, z], turn: [0, turn, 0] }));
  pompom(s, [0, 0.062, 0], 0.045, ["#FFFDF6"], 90, random, 0.9);
  s.add(cushion(0.03, 0.034, 0.032, 0.3, 0.5, 4), { fabric: "felt", colour: "#3A2233" }, { at: [0.047, 0.076, 0], turn: [0, 0, -0.3] });
  for (const [lx, lz] of [[-0.02, -0.016], [0.02, -0.016], [-0.02, 0.016], [0.02, 0.016]]) s.add(strand([lx, 0.002, lz], [lx, 0.04, lz], 0.0052), { colour: "#3A2233", rough: 0.7 });
  s.base = save;
}
/** A cone of felt with a pinked hem. */
function fir(s: Sewer, x: number, z: number, size: number, tone: string) {
  for (let t = 0; t < 4; t++) {
    const r = (0.1 - t * 0.02) * size, y = (0.045 + t * 0.052) * size, h = 0.085 * size;
    const pos: number[] = [], nor: number[] = [], uv: number[] = [];
    const n = 22;
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2, b = ((i + 1) / n) * Math.PI * 2, c = (a + b) / 2;
      const p = [[0, h, 0], [Math.sin(b) * r * 0.9, 0.004, Math.cos(b) * r * 0.9], [Math.sin(c) * r * 1.08, -0.008, Math.cos(c) * r * 1.08], [Math.sin(a) * r * 0.9, 0.004, Math.cos(a) * r * 0.9]];
      for (const j of [0, 2, 1, 0, 3, 2]) {
        pos.push(...p[j]);
        const l = Math.hypot(h, r) || 1, d = j === 0 ? c : j === 1 ? b : j === 2 ? c : a;
        nor.push((Math.sin(d) * h) / l, r / l, (Math.cos(d) * h) / l);
        uv.push(0, 0);
      }
    }
    const g = new BufferGeometry();
    g.setAttribute("position", new Float32BufferAttribute(pos, 3));
    g.setAttribute("normal", new Float32BufferAttribute(nor, 3));
    g.setAttribute("uv", new Float32BufferAttribute(uv, 2));
    s.add(g, { fabric: "felt", colour: tone, shade: 0.82 + t * 0.07 }, { at: [x, y, z], turn: [0, t * 0.4, 0] });
    g.dispose();
  }
  s.add(turned([[0.012, 0], [0.012, 0.06]], 8), { colour: "#A9714A", rough: 0.6 }, { at: [x, 0, z], size: size });
  s.add(ball(6), { colour: "#F8D66A", rough: 0.25 }, { at: [x, 0.292 * size, z], size: 0.0105 });
}
function spool(s: Sewer, x: number, z: number, turn: number, colour: string) {
  const m = poseMatrix({ at: [x, 0.05, z], turn: [Math.PI / 2, 0, turn] });
  s.add(turned([[0, -0.062], [0.05, -0.062], [0.05, -0.05], [0.026, -0.044]], 18), { colour: "#E8BC85", rough: 0.45 }, m);
  s.add(turned([[0.026, 0.044], [0.05, 0.05], [0.05, 0.062], [0, 0.062]], 18), { colour: "#E8BC85", rough: 0.45 }, m);
  const rings: [number, number][] = [];
  for (let i = 0; i <= 24; i++) rings.push([0.041 + (i % 2) * 0.0026, -0.046 + (i / 24) * 0.092]);
  s.add(turned(rings, 18), { colour, rough: 0.5 }, m);
}
function fence(s: Sewer, points: [number, number][]) {
  points.forEach(([x, z], i) => {
    s.add(strand([x, -0.01, z], [x, 0.085, z], 0.0062, 6), { colour: "#F6EFE2", rough: 0.6 });
    const next = points[i + 1];
    if (next) for (const y of [0.034, 0.068]) s.add(cord([[x, y, z], [(x + next[0]) / 2, y - 0.004, (z + next[1]) / 2], [next[0], y, next[1]]], 0.0042, 5, false, 2), { colour: "#F6EFE2", rough: 0.6 });
  });
}

const onTop = (x: number, z: number) => Math.abs(x) < BED.half - 0.1 && z < BED.foot - 0.1;

/** Everything that stands on the quilt, in one mesh. */
export function sewNotions(fine: number) {
  const s = new Sewer();
  const random = chance(41);

  HOMES.forEach((home, i) => {
    const [x, z] = centre(home.at);
    s.place = { x, z, home: i, patch: home.at[1] * PATCHES + home.at[0] };
    s.base = poseMatrix({ at: [0, 0.034, 0] });
    sewHouse(s, home, i, fine);
    // A tree or two in the yard. They are part of the patch and leave with it.
    const greens = [["#58A35C", "#7CC078"], ["#2C6A49", "#438A5E"], ["#F2833C", "#F8D66A"], ["#E4577F", "#F4A3BC"]][i % 4];
    const memory = home.needs.includes("memory");
    const tx = i % 2 ? -0.33 : 0.33;
    s.ground = 0.25;
    s.add(turned([[0.011, 0], [0.009, 0.1]], 8), { colour: "#A9714A", rough: 0.6 }, { at: [tx, 0, 0.21] });
    pompom(s, [tx, 0.145, 0.21], 0.075, greens, 260 * fine, random);
    if (!home.needs.includes("steps") || i % 3 === 0) pompom(s, [-tx * 1.02, 0.036, 0.1], 0.042, ["#4F9A55", "#E4577F"], 120 * fine, random, 0.85);
    if (memory) {
      // The path goes round the tree and comes back.
      const ring: [number, number, number][] = Array.from({ length: 16 }, (_, k) => [tx * 0.94 + Math.cos((k / 16) * 6.283) * 0.105, 0.007, 0.235 + Math.sin((k / 16) * 6.283) * 0.105]);
      s.add(cord(ring, 0.0125, 6, true, 2), { fabric: "felt", colour: "#F8D66A" });
    }
    s.ground = 0;
    if (i % 4 === 0) s.add(plush("bird", BIRD, 0.14, 0.1, 0.2), { fabric: "felt", colour: "#D3202F" }, { at: [0.12, 0.505, -0.1], size: 0.075, turn: [0, 0.5, 0] });
  });

  /* the new home, on the empty patch */
  {
    const [x, z] = centre(PLOT);
    s.place = { x, z, home: HOMES.length, patch: PLOT[1] * PATCHES + PLOT[0] };
    s.base = poseMatrix({ at: [0, 0.034, 0] });
    sewHouse(s, { ...HOMES[0], needs: ["steps", "night"] }, 7, fine);
    s.add(turned([[0.011, 0], [0.009, 0.1]], 8), { colour: "#A9714A", rough: 0.6 }, { at: [-0.33, 0, 0.2] });
    pompom(s, [-0.33, 0.145, 0.2], 0.075, ["#E4577F", "#F4A3BC"], 260 * fine, random);
  }
  s.base = new Matrix4();

  /* the fields between them */
  for (let row = 0; row < PATCHES; row++)
    for (let col = 0; col < PATCHES; col++) {
      const [x, z] = centre([col, row]);
      const [name, cloths] = blockAt(col, row);
      if (name === "yard" || !onTop(x, z)) continue;
      const put = (dx: number, dz: number) => { s.place = { x: x + dx, z: z + dz, home: -1, patch: row * PATCHES + col }; };
      const pick = Math.floor(random() * 100);
      s.ground = 0.25;
      if (name === "pasture") {
        if (pick < 62) {
          const line = Array.from({ length: 7 }, (_, i) => [-0.4 + i * 0.133, 0.4] as [number, number]);
          line.forEach(([dx, dz], i) => { put(dx, dz); if (i < 6) fence(s, [[0, 0], [0.133, 0]]); else fence(s, [[0, 0]]); });
          put(-0.14, 0.05);
          horse(s, 0, 0, -0.3 + random() * 0.6, ["#8A4B2A", "#5B3324", "#C98F5C"][pick % 3], "#2A1226");
          if (pick % 2) { put(0.2, -0.16); horse(s, 0, 0, 2.7 + random() * 0.6, ["#C98F5C", "#8A4B2A"][pick % 2], "#F6EFE2"); }
        } else for (let i = 0; i < 4; i++) { put(-0.28 + (i % 2) * 0.42 + random() * 0.15, -0.22 + Math.floor(i / 2) * 0.36 + random() * 0.12); sheep(s, 0, 0, random() * 6.28, random); }
      } else if (name === "furrows" || name === "rows") {
        if (pick < 45) for (let i = 0; i < 2; i++) { put(-0.2 + i * 0.4, -0.12 + random() * 0.3); spool(s, 0, 0, random() * 3, ["#CF2B3F", "#F2833C", "#E4577F", "#2F3F97"][Math.floor(random() * 4)]); }
        else for (let i = 0; i < 6; i++) { put(-0.38 + i * 0.15, cloths[0] === "moss" ? 0.33 : -0.32); pompom(s, [0, 0.032, 0], 0.036, [["#58A35C", "#7CC078"], ["#E4577F", "#58A35C"]][pick % 2], 90 * fine, random); }
      } else if (pick < 34) {
        const n = 2 + (pick % 3);
        for (let i = 0; i < n; i++) { put(-0.28 + (i % 2) * 0.5 + random() * 0.1, -0.3 + i * 0.2 + random() * 0.08); fir(s, 0, 0, 0.95 + random() * 0.55, ["#2C6A49", "#3B8058", "#235A3D"][i % 3]); }
      } else if (pick < 66) {
        const n = 1 + (pick % 3);
        for (let i = 0; i < n; i++) {
          put(-0.26 + ((i * 0.31 + random() * 0.3) % 0.6), -0.26 + ((i * 0.43 + random() * 0.2) % 0.6));
          const r = 0.07 + random() * 0.035;
          s.add(turned([[0.011, 0], [0.009, 0.1]], 8), { colour: "#A9714A", rough: 0.6 });
          pompom(s, [0, 0.07 + r, 0], r, [["#58A35C", "#7CC078"], ["#2C6A49", "#438A5E"], ["#F2833C", "#F8D66A"], ["#E4577F", "#F4A3BC"], ["#8CC977", "#58A35C"]][Math.floor(random() * 5)], 280 * fine, random);
        }
      }
      s.ground = 0;
    }

  /* buttons where the strips cross */
  const tones = ["#FBF6EA", "#F8D66A", "#2F3F97", "#E4577F", "#7FB0EA", "#F2833C"];
  for (let row = 1; row < PATCHES; row++)
    for (let col = 1; col < PATCHES; col++) {
      const x = LEFT + col, z = TOP + row;
      if (!onTop(x, z) || (col * 7 + row * 5) % 3 || row === 1 || row === 8) continue;
      s.place = { x, z, home: -1, patch: -1 };
      button(s, poseMatrix({ at: [0, 0.03, 0], turn: [0, col, 0] }), 0.047, tones[(col + row * 2) % tones.length], "#CF2B3F");
    }

  /* the Ohio: a satin ribbon with ric-rac along its banks */
  s.place = { x: 0, z: 0, home: -1, patch: -1 };
  const river = Array.from({ length: 150 }, (_, i) => { const x = LEFT + (i / 149) * PATCHES; return [x, TOP + 1.02 + Math.sin(x * 0.9) * 0.26 + Math.sin(x * 2.1 + 1) * 0.08] as [number, number]; });
  s.ribbon(river, 0.46, { colour: "#4C86D8", rough: 0.3 }, { lift: 0.085, arch: 0.02 });
  for (const e of [-1, 1]) s.ribbon(river.flatMap(([x, z], i) => { const n = river[i + 1]; return n ? [[x, z], [(x + n[0]) / 2, (z + n[1]) / 2]] as [number, number][] : [[x, z] as [number, number]]; }), 0.05, { fabric: "felt", colour: "#FBF6EA" }, { lift: 0.098, edge: (t) => e * 0.245 + Math.sin(t * 70) * 0.022, arch: 0.006 });

  /* a road of bias tape from the river to the mountains */
  const road = Array.from({ length: 170 }, (_, i) => [LEFT + 6, -4.2 + (i / 169) * 9.6] as [number, number]);
  s.ribbon(road, 0.075, { fabric: "felt", colour: "#F8D66A" }, { lift: 0.034, arch: 0.012 });

  /* the zipper is the railway */
  const line = Array.from({ length: 200 }, (_, i) => [LEFT + 0.1 + (i / 199) * (PATCHES - 0.2), TOP + 8] as [number, number]);
  s.ribbon(line, 0.2, { fabric: "felt", colour: "#4B1A45" }, { lift: 0.036, arch: 0.008 });
  for (let i = 0; i < 300; i++) {
    const x = LEFT + 0.12 + (i / 299) * (PATCHES - 0.24);
    s.place = { x, z: TOP + 8 + (i % 2 ? 0.012 : -0.012), home: -1, patch: -1 };
    s.add(cushion(0.026, 0.022, 0.05, 0.12, 0.4, 2), { colour: "#E9B94F", rough: 0.28 }, { at: [0, 0.05, 0] });
  }

  /* the binding along the edge */
  const hem = (points: [number, number][]) => s.ribbon(points, 0.13, { fabric: "cherry", scale: 1.6 }, { lift: 0.005, arch: 0.05 });
  s.place = { x: 0, z: 0, home: -1, patch: -1 };
  const along = (a: [number, number], b: [number, number]) => Array.from({ length: 160 }, (_, i) => [a[0] + ((b[0] - a[0]) * i) / 159, a[1] + ((b[1] - a[1]) * i) / 159] as [number, number]);
  const g = 0.02;
  hem(along([LEFT + g, TOP], [LEFT + g, FOOT]));
  hem(along([RIGHT - g, TOP], [RIGHT - g, FOOT]));
  hem(along([LEFT, FOOT - g], [RIGHT, FOOT - g]));
  hem(along([LEFT, TOP + g], [RIGHT, TOP + g]));
  return s.finish();
}
