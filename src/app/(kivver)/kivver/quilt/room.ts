import { BufferGeometry, CanvasTexture, Color, Float32BufferAttribute, Group, InstancedMesh, Matrix4, Mesh, MeshBasicMaterial, MeshStandardMaterial, PlaneGeometry, RepeatWrapping, SRGBColorSpace, SphereGeometry, Vector3, type Material } from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { DYE } from "./fabrics";
import { ball, cord, cushion, poseMatrix, turned, type Pose } from "./sewer";

const FLOOR = -3.5;
const BACK = -10.4;
const SIDE = -11.5;

function boards(size: number) {
  const c = document.createElement("canvas");
  c.width = c.height = size;
  const g = c.getContext("2d")!;
  const tones = ["#C98F5C", "#BF834F", "#D29A68", "#C58A56"];
  for (let i = 0; i < 6; i++) {
    const x = (i / 6) * size;
    g.fillStyle = tones[i % 4];
    g.fillRect(x, 0, size / 6 + 1, size);
    for (let n = 0; n < 26; n++) {
      g.strokeStyle = `rgba(92,48,24,${0.05 + ((n * 37 + i * 11) % 10) / 90})`;
      g.lineWidth = 1 + ((n * 13) % 3);
      const at = x + ((n * 53 + i * 29) % 100) / 100 * (size / 6);
      g.beginPath();
      g.moveTo(at, 0);
      g.bezierCurveTo(at + 5, size * 0.3, at - 6, size * 0.6, at, size);
      g.stroke();
    }
    g.fillStyle = "rgba(58,26,18,.6)";
    g.fillRect(x, 0, 2.5, size);
    g.fillRect(x, ((i * 0.37 + 0.13) % 1) * size, size / 6, 2.5);
  }
  const t = new CanvasTexture(c);
  t.colorSpace = SRGBColorSpace;
  t.wrapS = t.wrapT = RepeatWrapping;
  return t;
}

/** What the landscape turns out to lie in: a made bed, in a room that is ready for somebody. */
export function furnish(small: boolean) {
  const room = new Group();
  const bed = new Group();
  const materials: Material[] = [];
  const geometries: BufferGeometry[] = [];
  const paint = (color: string, roughness = 0.7) => {
    const m = new MeshStandardMaterial({ color, roughness });
    materials.push(m);
    return m;
  };
  const build = (to: Group, material: Material, parts: [BufferGeometry, Pose | Matrix4][], shadow = true) => {
    const merged = mergeGeometries(parts.map(([g, p]) => {
      const c = (g.index ? g.toNonIndexed() : g.clone()).applyMatrix4(p instanceof Matrix4 ? p : poseMatrix(p));
      for (const name of Object.keys(c.attributes)) if (!["position", "normal", "uv"].includes(name)) c.deleteAttribute(name);
      return c;
    }))!;
    geometries.push(merged);
    const mesh = new Mesh(merged, material);
    mesh.castShadow = shadow && to === bed;
    mesh.receiveShadow = shadow;
    to.add(mesh);
    return mesh;
  };

  /* the bed */
  const linen = paint("#FFFDF7", 0.95);
  const wood = paint("#A8643A", 0.42);
  build(bed, linen, [
    [cushion(9.15, 1.5, 14.6, 0.02, 0.5, 10), { at: [0, -0.86, -1.7] }],
    // The sheet, turned down over the top of the quilt.
    [cushion(9.5, 0.17, 1.15, 0.5, 0.5, 14), { at: [0, 0.05, -5.75] }],
  ]);
  const pillow = (x0: number, z: number, y: number, turn: number, w = 3.9): [BufferGeometry, Pose][] => {
    const g = new SphereGeometry(1, 56, 34);
    const p = g.getAttribute("position");
    for (let i = 0; i < p.count; i++) {
      // A flat bag with four corners: thick in the middle, thin towards the seam.
      const a = Math.atan2(p.getZ(i), p.getX(i)), r = Math.hypot(p.getX(i), p.getZ(i)), c = Math.cos(a), s = Math.sin(a);
      const box = 1 / Math.pow(Math.pow(Math.abs(c), 4.5) + Math.pow(Math.abs(s), 4.5), 1 / 4.5);
      const x = c * r * box, zz = s * r * box;
      const dent = 0.05 * Math.sin(x * 5 + z) * Math.cos(zz * 4 + x0) + 0.16 * Math.exp(-(x * x + zz * zz) * 3);
      p.setXYZ(i, x * (w / 2 - 0.02), p.getY(i) * (0.62 - dent) * Math.pow(Math.max(0, 1 - Math.pow(Math.abs(x), 5)) * Math.max(0, 1 - Math.pow(Math.abs(zz), 5)), 0.22), zz * 1.2);
    }
    g.computeVertexNormals();
    const e: [number, number, number][] = [];
    for (let i = 0; i < 40; i++) {
      const a = (i / 40) * Math.PI * 2, c = Math.cos(a), s = Math.sin(a);
      e.push([Math.sign(c) * Math.pow(Math.abs(c), 0.444) * (w / 2 - 0.02), 0, Math.sign(s) * Math.pow(Math.abs(s), 0.444) * 1.2]);
    }
    return [[g, { at: [x0, y, z], turn: [turn, 0, 0] }], [cord(e, 0.05, 7, true, 2), { at: [x0, y, z], turn: [turn, 0, 0] }]];
  };
  build(bed, linen, [...pillow(-2.25, -7.35, 0.62, 0.34), ...pillow(2.25, -7.35, 0.62, 0.34)]);
  const pinkCase = paint("#F7B9CB", 0.95);
  build(bed, pinkCase, pillow(0.1, -6.75, 0.98, 0.52, 3.1));
  const post: [number, number][] = [[0, -3.5], [0.16, -3.5], [0.2, -3.3], [0.14, -3.1], [0.24, -2.7], [0.24, -1.2], [0.16, -1.05], [0.25, -0.9], [0.17, -0.7], [0.22, 0.6], [0.16, 0.8], [0.26, 0.95], [0.16, 1.1], [0.2, 2.2], [0.13, 2.35], [0.24, 2.5], [0.13, 2.65], [0.33, 2.95], [0.33, 3.12], [0.2, 3.38], [0, 3.42]];
  const spindle: [number, number][] = [[0.06, 0], [0.1, 0.3], [0.06, 0.5], [0.12, 0.95], [0.06, 1.4], [0.1, 1.6], [0.06, 1.95]];
  build(bed, wood, [
    ...[-4.85, 4.85].map((x) => [turned(post, 20), { at: [x, 0, -9.2] }] as [BufferGeometry, Pose]),
    ...Array.from({ length: 13 }, (_, i) => [turned(spindle, 12), { at: [-4.2 + i * 0.7, 0.2, -9.2] }] as [BufferGeometry, Pose]),
    [cushion(9.6, 0.34, 0.26, 0.1, 0.5, 6), { at: [0, 2.25, -9.2] }], [cushion(9.6, 0.4, 0.26, 0.1, 0.5, 6), { at: [0, 0.1, -9.2] }],
    [cushion(0.26, 0.6, 14.6, 0.05, 0.3, 4), { at: [-4.72, -1.75, -1.8] }], [cushion(0.26, 0.6, 14.6, 0.05, 0.3, 4), { at: [4.72, -1.75, -1.8] }], [cushion(9.4, 0.6, 0.26, 0.05, 0.3, 4), { at: [0, -1.75, 5.4] }],
    ...[-4.5, 4.5].map((x) => [turned([[0, 0], [0.18, 0], [0.24, 0.3], [0.15, 0.5], [0.25, 0.8], [0.25, 1.8]], 16), { at: [x, FLOOR, 5.2] }] as [BufferGeometry, Pose]),
  ]);

  /* the room */
  const wall = paint(DYE.nile, 0.95);
  const cream = paint("#F6FBF3", 0.6);
  const floorMap = boards(small ? 512 : 1024);
  floorMap.repeat.set(5, 4);
  floorMap.anisotropy = 8;
  const floor = new MeshStandardMaterial({ map: floorMap, roughness: 0.5 });
  materials.push(floor);
  build(room, floor, [[new PlaneGeometry(60, 48), { at: [16, FLOOR, 12], turn: [-Math.PI / 2, 0, 0] }]]);
  const w = { z: -1.6, y: 4.2, wide: 6.4, high: 6.6 };
  build(room, wall, [
    [new PlaneGeometry(60, 26), { at: [16, 9, BACK] }],
    [new PlaneGeometry(40, 26), { at: [SIDE, 9, w.z + w.wide / 2 + 20], turn: [0, Math.PI / 2, 0] }],
    [new PlaneGeometry(BACK * -1 + w.z - w.wide / 2 + 0.02, 26), { at: [SIDE, 9, (BACK + w.z - w.wide / 2) / 2], turn: [0, Math.PI / 2, 0] }],
    [new PlaneGeometry(w.wide, 14), { at: [SIDE, w.y + w.high / 2 + 7, w.z], turn: [0, Math.PI / 2, 0] }],
    [new PlaneGeometry(w.wide, 5), { at: [SIDE, w.y - w.high / 2 - 2.5, w.z], turn: [0, Math.PI / 2, 0] }],
  ]);
  const battens: [BufferGeometry, Pose][] = [];
  for (let x = SIDE + 0.4; x < 40; x += 0.8) battens.push([cushion(0.76, 4.6, 0.12, 0.12, 0.2, 2), { at: [x, FLOOR + 2.5, BACK + 0.05] }]);
  for (let z = BACK + 0.4; z < 30; z += 0.8) battens.push([cushion(0.12, w.z - w.wide / 2 < z && z < w.z + w.wide / 2 ? 3.9 : 4.6, 0.76, 0.12, 0.2, 2), { at: [SIDE + 0.05, FLOOR + (w.z - w.wide / 2 < z && z < w.z + w.wide / 2 ? 2.15 : 2.5), z] }]);
  build(room, cream, [
    ...battens,
    [cushion(60, 0.24, 0.3, 0.05, 0.5, 3), { at: [16, FLOOR + 4.9, BACK + 0.12] }], [cushion(60, 0.7, 0.2, 0.05, 0.5, 3), { at: [16, FLOOR + 0.35, BACK + 0.16] }],
    [cushion(0.2, 0.7, 46, 0.02, 0.2, 3), { at: [SIDE + 0.16, FLOOR + 0.35, 12] }],
    [cushion(0.3, 0.24, 30, 0.02, 0.2, 3), { at: [SIDE + 0.12, FLOOR + 4.9, w.z + w.wide / 2 + 15.2] }], [cushion(0.3, 0.24, 5.2, 0.02, 0.2, 3), { at: [SIDE + 0.12, FLOOR + 4.9, BACK + 2.6] }],
    // window
    ...[-1, 1].map((e) => [cushion(0.45, w.high + 0.9, 0.42, 0.05, 0.2, 3), { at: [SIDE + 0.08, w.y, w.z + e * (w.wide / 2 + 0.1)] }] as [BufferGeometry, Pose]),
    ...[-1, 1].map((e) => [cushion(e < 0 ? 1 : 0.5, 0.42, w.wide + 1, 0.05, 0.2, 3), { at: [SIDE + 0.15, w.y + e * (w.high / 2 + 0.1), w.z] }] as [BufferGeometry, Pose]),
    [cushion(0.2, 0.24, w.wide, 0.05, 0.2, 3), { at: [SIDE, w.y, w.z] }],
    ...[-1, 0, 1].map((e) => [cushion(0.16, w.high, 0.14, 0.05, 0.2, 3), { at: [SIDE, w.y, w.z + e * 1.6] }] as [BufferGeometry, Pose]),
  ]);
  const sky = new MeshBasicMaterial({ color: "#F4FFFA", fog: false });
  materials.push(sky);
  const glow = build(room, sky, [[new PlaneGeometry(w.wide + 1, w.high + 1), { at: [SIDE - 0.7, w.y, w.z], turn: [0, Math.PI / 2, 0] }]], false);
  glow.castShadow = false;

  /* curtains: cloth in folds */
  const curtain = (z0: number, z1: number, gather: number) => {
    const g = new PlaneGeometry(1, 1, small ? 40 : 80, 24);
    const p = g.getAttribute("position");
    for (let i = 0; i < p.count; i++) {
      const u = p.getX(i) + 0.5, v = 0.5 - p.getY(i);
      const tie = Math.exp(-((v - 0.62) ** 2) / 0.02) * 0.45;
      const mid = z0 + (z1 - z0) * (gather > 0 ? 0 : 1);
      let z = z0 + (z1 - z0) * u;
      z += (mid - z) * tie;
      p.setXYZ(i, SIDE + 0.62 + Math.sin(u * 44) * 0.13 * (0.5 + v * 0.7) + Math.sin(u * 17 + 1) * 0.06, w.y + w.high / 2 + 0.7 - v * (w.high + 1.5), z);
    }
    g.computeVertexNormals();
    return g;
  };
  const net = new MeshStandardMaterial({ color: "#FBE0E6", roughness: 1, side: 2, emissive: new Color("#F4A3BC"), emissiveIntensity: 0.22 });
  materials.push(net);
  build(room, net, [[curtain(w.z - w.wide / 2 - 0.9, w.z - w.wide / 2 + 1.5, 1), {}], [curtain(w.z + w.wide / 2 - 1.5, w.z + w.wide / 2 + 0.9, -1), {}]]);
  build(room, wood, [
    [turned([[0, -4.4], [0.09, -4.4], [0.09, 4.4], [0, 4.4]], 10), { at: [SIDE + 0.62, w.y + w.high / 2 + 0.74, w.z], turn: [Math.PI / 2, 0, 0] }],
    ...[-1, 1].map((e) => [ball(12), { at: [SIDE + 0.62, w.y + w.high / 2 + 0.74, w.z + e * 4.5], size: 0.2 }] as [BufferGeometry, Pose]),
    /* night table */
    [cushion(3, 0.2, 2.6, 0.05, 0.5, 5), { at: [7.1, -0.1, -8.4] }], [cushion(2.6, 0.9, 2.2, 0.03, 0.2, 4), { at: [7.1, -0.65, -8.4] }],
    ...[[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([x, z]) => [turned([[0, 0], [0.09, 0], [0.13, 1.2], [0.1, 1.4], [0.17, 1.6], [0.17, 2.6]], 10), { at: [7.1 + x * 1.15, FLOOR, -8.4 + z * 0.95] }] as [BufferGeometry, Pose]),
    /* picture frame */
    ...[-1, 1].map((e) => [cushion(3.5, 0.24, 0.2, 0.05, 0.2, 3), { at: [0, 6.2 + e * 1.6, BACK + 0.12] }] as [BufferGeometry, Pose]), ...[-1, 1].map((e) => [cushion(0.24, 3.4, 0.2, 0.05, 0.2, 3), { at: [e * 1.62, 6.2, BACK + 0.12] }] as [BufferGeometry, Pose]),
    /* a walking stick, leaning by the bed */
    [cord([[6.05, FLOOR, 1.9], [5.55, -1.4, 1.5], [5.12, 0.62, 1.15], [5.06, 1.0, 1.1], [5.22, 1.24, 1.2], [5.48, 1.12, 1.36], [5.54, 0.86, 1.42]], 0.085, 10, false, 8), {}],
  ]);
  const brass = paint("#E9B94F", 0.25);
  build(room, brass, [[ball(12), { at: [7.1, -0.62, -7.24], size: 0.1 }], [turned([[0, 0], [0.62, 0], [0.6, 0.12], [0.18, 0.26], [0.13, 0.7], [0.3, 1.0], [0.13, 1.3], [0.09, 1.9], [0, 1.9]], 24), { at: [7.6, 0, -8.7] }]]);
  const shade = new MeshStandardMaterial({ color: "#F8D66A", roughness: 0.9, side: 2, emissive: new Color("#F8B84A"), emissiveIntensity: 0.65 });
  materials.push(shade);
  const pleats: number[] = [], pn: number[] = [], pu: number[] = [];
  for (let i = 0; i < 48; i++) {
    const p = (k: number, top: boolean) => { const a = (k / 48) * Math.PI * 2, r = (top ? 0.62 : 1.12) * (k % 2 ? 1.035 : 1); return new Vector3(Math.cos(a) * r, top ? 1.25 : 0, Math.sin(a) * r); };
    const v = [p(i, false), p(i + 1, false), p(i + 1, true), p(i, true)];
    const n = v[1].clone().sub(v[0]).cross(v[3].clone().sub(v[0])).normalize().negate();
    for (const j of [0, 2, 1, 0, 3, 2]) { pleats.push(...v[j].toArray()); pn.push(...n.toArray()); pu.push(0, 0); }
  }
  const lampshade = new BufferGeometry();
  lampshade.setAttribute("position", new Float32BufferAttribute(pleats, 3));
  lampshade.setAttribute("normal", new Float32BufferAttribute(pn, 3));
  lampshade.setAttribute("uv", new Float32BufferAttribute(pu, 2));
  build(room, shade, [[lampshade, { at: [7.6, 1.6, -8.7] }]]);
  /* a star block in the frame, a book and a glass of water */
  const star = (points: [number, number][], z: number) => { const g = new BufferGeometry(); g.setAttribute("position", new Float32BufferAttribute(points.flatMap(([x, y]) => [x, y, z]), 3)); g.setAttribute("normal", new Float32BufferAttribute(points.flatMap(() => [0, 0, 1]), 3)); g.setAttribute("uv", new Float32BufferAttribute(points.flatMap(() => [0, 0]), 2)); return g; };
  build(room, paint("#FBF6EA", 0.95), [[new PlaneGeometry(3.1, 3.1), { at: [0, 6.2, BACK + 0.1] }]]);
  const rays = (a: number): [BufferGeometry, Pose][] => Array.from({ length: 8 }, (_, i) => [star([[0, 0], [Math.cos(0) * 0.62, Math.sin(0) * 0.62], [Math.cos(Math.PI / 8) * 1.28, Math.sin(Math.PI / 8) * 1.28], [0, 0], [Math.cos(Math.PI / 8) * 1.28, Math.sin(Math.PI / 8) * 1.28], [Math.cos(Math.PI / 4) * 0.62, Math.sin(Math.PI / 4) * 0.62]].slice(a ? 3 : 0, a ? 6 : 3) as [number, number][], 0), { at: [0, 6.2, BACK + 0.13], turn: [0, 0, (i * Math.PI) / 4] }]);
  const cherry = paint(DYE.cherry, 0.9), indigo = paint(DYE.indigo, 0.9);
  build(room, cherry, [...rays(0), [cushion(1.1, 0.24, 1.5, 0.05, 0.1, 4), { at: [6.4, 0.13, -8.1], turn: [0, 0.4, 0] }]]);
  build(room, indigo, [...rays(1), [cushion(0.95, 0.2, 1.35, 0.05, 0.1, 4), { at: [6.42, 0.35, -8.1], turn: [0, 0.15, 0] }]]);

  /* slippers */
  const slipper = (x: number, z: number, t: number): [BufferGeometry, Pose | Matrix4][] => {
    const m = poseMatrix({ at: [x, FLOOR + 0.12, z], turn: [0, t, 0] });
    const g = new SphereGeometry(1, 40, 28);
    const p = g.getAttribute("position");
    for (let i = 0; i < p.count; i++) { const zz = p.getZ(i); const up = Math.max(0, p.getY(i)); p.setXYZ(i, p.getX(i) * 0.4 * (1 - 0.12 * Math.abs(zz)), up * (0.1 + 0.32 * Math.min(1, Math.max(0, (zz + 0.12) / 0.3))), zz * 0.95); }
    g.computeVertexNormals();
    return [[g, m]];
  };
  build(room, paint(DYE.rose, 1), [...slipper(6.9, 0.9, -1.2), ...slipper(7.2, 2.1, -1.4)]);
  build(room, linen, [[-1.2, 6.9, 0.9], [-1.4, 7.2, 2.1]].flatMap(([t, x, z]): [BufferGeometry, Pose][] => [
    [ball(14), { at: [x - Math.sin(t) * 0.3, FLOOR + 0.2, z - Math.cos(t) * 0.3], turn: [0, t, 0], size: [0.3, 0.1, 0.44] }],
    [ball(10), { at: [x + Math.sin(t) * 0.42, FLOOR + 0.56, z + Math.cos(t) * 0.42], size: 0.13 }],
  ]));

  /* a rug of braided rags, wound from the middle out */
  const lump = ball(6);
  const rug = new MeshStandardMaterial({ roughness: 1 });
  materials.push(rug);
  const at: { x: number; z: number; turn: number; tone: string }[] = [];
  const tones = [DYE.cherry, DYE.muslin, DYE.indigo, DYE.butter, DYE.leaf, DYE.rose, DYE.sky];
  for (let r = 0; r < (small ? 11 : 17); r++) {
    const a = 1.3 + r * 0.27, b = 0.2 + r * 0.27;
    const length = Math.PI * (3 * (a + b) - Math.sqrt((3 * a + b) * (a + 3 * b)));
    const n = Math.round(length / 0.24);
    for (let i = 0; i < n; i++) { const t = (i / n) * Math.PI * 2; at.push({ x: Math.cos(t) * a, z: Math.sin(t) * b, turn: Math.atan2(-Math.cos(t) * b, -Math.sin(t) * a) + (i % 2 ? 0.55 : -0.55), tone: r % 3 === 2 ? DYE.muslin : tones[Math.floor(r / 3) % 7 + 0] === DYE.muslin ? DYE.rose : i % 2 ? tones[Math.floor(r / 3) % 7] : tones[(Math.floor(r / 3) + (r % 3 ? 0 : 3)) % 7] }); }
  }
  const lumps = new InstancedMesh(lump, rug, at.length);
  const tint = new Color();
  at.forEach((l, i) => {
    lumps.setMatrixAt(i, poseMatrix({ at: [10.6 + l.x, FLOOR + 0.05, 1.4 + l.z], turn: [0, l.turn, 0], size: [0.2, 0.1, 0.12] }));
    lumps.setColorAt(i, tint.set(l.tone));
  });
  lumps.receiveShadow = true;
  room.add(lumps);

  return {
    room,
    bed,
    dispose() {
      geometries.forEach((g) => g.dispose());
      materials.forEach((m) => m.dispose());
      floorMap.dispose();
      lumps.dispose();
    },
  };
}
