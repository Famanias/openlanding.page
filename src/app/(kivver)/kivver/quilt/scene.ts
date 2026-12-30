import {
  BackSide, BufferAttribute, BufferGeometry, Color, DirectionalLight, DoubleSide, Float32BufferAttribute, Fog, Group, HemisphereLight, InstancedMesh, Matrix4, Mesh, MeshBasicMaterial, MeshStandardMaterial,
  NeutralToneMapping, PCFShadowMap, PerspectiveCamera, PlaneGeometry, PMREMGenerator, Quaternion, Scene, SphereGeometry, Vector2, Vector3, WebGLRenderer,
} from "three";
import { HOMES, PLOT } from "../homes";
import { centre, Cloth, LEFT, PATCHES, TOP, type Pull } from "./cloth";
import { DYE, fabric, weaveFabrics } from "./fabrics";
import { finisher } from "./finish";
import { roofline } from "./house";
import { drawLabel } from "./label";
import { sewn, MOST, type Shared } from "./material";
import { sewNotions } from "./notions";
import { furnish } from "./room";
import { ball, cord, cushion, forgetShapes, poseMatrix, Sewer, turned } from "./sewer";
import { pieceTop } from "./top";

export type Out = { home: number; k: number; turn: number };
export type View = {
  eye: Vector3; look: Vector3; fov: number;
  /** Moves the picture inside the frame, as a part of its size. */
  shift: [number, number];
  /** Where a patch in the hand is held: part of the screen from the middle, how far away, and how large. */
  hold: { x: number; y: number; away: number; size: number };
};
export type Frame = View & {
  dt: number;
  /** Seconds the train has been running. */
  train: number;
  hills: number; puff: Float32Array; pins: Float32Array;
  out: [Out | null, Out | null];
  sew: number; room: number; haze: number; lamp: number;
  /** Where the lens is sharp (1 is the point looked at), and how much it blurs elsewhere. */
  focus: number; blur: number;
  /** Washes out what is behind the patch in the hand. */
  wash: number;
  pull: Pull | null; press: { x: number; z: number; k: number } | null;
  sway: [number, number];
};

const WALL = new Color(DYE.nile);
const patchOf = (i: number) => (i < HOMES.length ? HOMES[i].at[1] * PATCHES + HOMES[i].at[0] : PLOT[1] * PATCHES + PLOT[0]);
const ease = (v: number) => { const t = Math.min(1, Math.max(0, v)); return t * t * (3 - 2 * t); };

/** Turns the quilt's up into the direction the cloth faces, the same way as the shader. */
function stand(at: Vector3, n: Vector3, out: Matrix4) {
  const k = 1 / (1 + Math.max(n.y, -0.98));
  return out.set(1 - n.x * n.x * k, n.x, -n.x * n.z * k, at.x, -n.x, n.y, -n.z, at.y, -n.x * n.z * k, n.z, 1 - n.z * n.z * k, at.z, 0, 0, 0, 1);
}

export async function createScene(canvas: HTMLCanvasElement, o: { small: boolean; fonts: { display: string; text: string } }) {
  const renderer = new WebGLRenderer({ canvas, antialias: true, powerPreference: "high-performance" });
  renderer.toneMapping = NeutralToneMapping;
  renderer.toneMappingExposure = 1.02;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = PCFShadowMap;
  renderer.shadowMap.autoUpdate = false;
  const scene = new Scene();
  scene.background = WALL.clone();
  const fog = new Fog(WALL.clone(), 5, 14);
  scene.fog = fog;
  const camera = new PerspectiveCamera(35, 1, 0.1, 90);
  const breathe = () => new Promise<void>((done) => setTimeout(done, 0));

  /* light: morning, from a window on the left */
  const sun = new DirectionalLight("#FFEFD2", 3.3);
  const TO_SUN = new Vector3(-0.72, 0.62, 0.42).normalize();
  sun.castShadow = true;
  sun.shadow.mapSize.set(o.small ? 1024 : 2048, o.small ? 1024 : 2048);
  sun.shadow.bias = -0.0006;
  sun.shadow.normalBias = 0.012;
  sun.shadow.radius = 3.5;
  scene.add(sun, sun.target);
  const fill = new HemisphereLight("#E3F2EE", "#D9A3A8", 1.25);
  scene.add(fill);
  // The window the light comes through. Wide open until the room can be seen.
  const frame = new Group();
  const blind = new MeshBasicMaterial({ colorWrite: false, depthWrite: false, side: DoubleSide });
  const slat = new PlaneGeometry(1, 1);
  const slats: [number, number, number, number][] = [[-30, 0, 46, 90], [30, 0, 46, 90], [0, 32, 100, 50], [0, -32, 100, 50], [0, -0.4, 14, 0.42], [-2.4, 0, 0.36, 14], [2.4, 0, 0.36, 14]];
  slats.forEach(([x, y, w, h]) => { const m = new Mesh(slat, blind); m.position.set(x, y, 0); m.scale.set(w, h, 1); m.castShadow = true; m.frustumCulled = false; frame.add(m); });
  scene.add(frame);
  // A small bright room to mirror in buttons, pins and the needle.
  const studio = new Scene();
  const dome = new Mesh(new SphereGeometry(10, 24, 12), new MeshBasicMaterial({ color: "#5F9C81", side: BackSide }));
  const pane = new Mesh(new PlaneGeometry(9, 9), new MeshBasicMaterial({ color: new Color(9, 8.6, 7.6), side: DoubleSide }));
  pane.position.set(-7, 5, 3);
  pane.lookAt(0, 0, 0);
  const lower = new Mesh(new PlaneGeometry(20, 20), new MeshBasicMaterial({ color: "#B4486A", side: DoubleSide }));
  lower.rotation.x = Math.PI / 2;
  lower.position.y = -4;
  studio.add(dome, pane, lower);
  const pmrem = new PMREMGenerator(renderer);
  const mirror = pmrem.fromScene(studio, 0.02);
  [dome, pane, lower].forEach((m) => { m.geometry.dispose(); (m.material as MeshBasicMaterial).dispose(); });
  pmrem.dispose();
  scene.environment = mirror.texture;
  scene.environmentIntensity = 0.34;

  /* the quilt and everything on it */
  const cloth = new Cloth();
  const fabrics = weaveFabrics(o.small ? 256 : 512, Math.min(o.small ? 4 : 8, renderer.capabilities.getMaxAnisotropy()));
  await breathe();
  const shared: Shared = {
    uCloth: { value: cloth.position }, uClothN: { value: cloth.normal }, uGrid: { value: [cloth.grid.x, cloth.grid.z, cloth.grid.step, cloth.grid.n] }, uFabrics: { value: fabrics },
    uPuff: { value: new Float32Array(MOST).fill(1) }, uOut: { value: new Float32Array([-9, -9]) }, uOutAt: { value: [new Vector2(), new Vector2()] }, uOutMat: { value: [new Matrix4(), new Matrix4()] }, uOutK: { value: new Float32Array(2) },
    uTime: { value: 0 }, uLamp: { value: 0.5 }, uNear: { value: 1 }, uFelt: { value: fabric("felt") },
  };
  const top = pieceTop(o.small ? 0.66 : 1);
  await breathe();
  const quilted = sewn(shared, { stitched: true });
  const loose = sewn(shared);
  const wrap = (geometry: BufferGeometry, m: typeof quilted, cast = true) => {
    const mesh = new Mesh(geometry, m.material);
    mesh.customDepthMaterial = m.depth;
    mesh.frustumCulled = false;
    mesh.castShadow = cast;
    mesh.receiveShadow = true;
    scene.add(mesh);
    return mesh;
  };
  wrap(top.geometry, quilted);
  const notions = sewNotions(o.small ? 0.6 : 1);
  await breathe();
  wrap(notions, loose);
  // The layer under the patches, which shows where one is missing.
  const under = new Sewer();
  const n = 72;
  for (let j = 0; j < n; j++) under.ribbon(Array.from({ length: n + 1 }, (_, i) => [LEFT + 0.03 + (i / n) * (PATCHES - 0.06), TOP + 0.03 + ((j + 0.5) / n) * (PATCHES - 0.06)]), (PATCHES - 0.05) / n, { fabric: "muslin", colour: "#F7DCE2", scale: 1.7 }, { lift: -0.03, arch: 0 });
  const lining = under.finish();
  wrap(lining, loose, false);

  /* tacking stitches round one patch: they come undone, or are sewn as you scroll */
  const RUN = 40;
  const inset = 0.445;
  const round = (t: number): [number, number] => {
    const s = (((t % 1) + 1) % 1) * 4, side = Math.floor(s), f = (s - side) * 2 - 1;
    return side === 0 ? [f * inset, inset] : side === 1 ? [inset, -f * inset] : side === 2 ? [-f * inset, -inset] : [-inset, f * inset];
  };
  const tacks = (tone: string) => {
    const s = new Sewer();
    const each: number[] = [];
    let count = 0;
    for (let i = 0; i < RUN; i++) {
      const [ax, az] = round((i + 0.18) / RUN), [bx, bz] = round((i + 0.82) / RUN);
      const g = cord([[ax, 0.012, az], [ax + (bx - ax) * 0.2, 0.033, az + (bz - az) * 0.2], [ax + (bx - ax) * 0.8, 0.033, az + (bz - az) * 0.8], [bx, 0.012, bz]], 0.0095, 7, false, 3);
      s.add(g, { colour: tone, rough: 0.5 });
      count += g.index!.count;
      each.push(count);
      g.dispose();
    }
    const geometry = s.finish();
    // Each vertex gets its own place on the cloth, so the thread follows the folds.
    const p = geometry.getAttribute("position") as BufferAttribute;
    const rest = geometry.getAttribute("aRest") as BufferAttribute;
    const offsets = new Float32Array(p.count * 2);
    for (let i = 0; i < p.count; i++) { offsets[i * 2] = p.getX(i); offsets[i * 2 + 1] = p.getZ(i); p.setX(i, 0); p.setZ(i, 0); }
    const mesh = wrap(geometry, loose);
    let lies = "";
    return {
      mesh,
      show(home: number, k: number) {
        mesh.visible = k > 0.001;
        if (!mesh.visible) return;
        geometry.setDrawRange(0, k >= 1 ? count : (each[Math.floor(k * RUN) - 1] ?? 0));
        if (lies === String(home)) return;
        lies = String(home);
        const [x, z] = centre(home < HOMES.length ? HOMES[home].at : PLOT);
        for (let i = 0; i < rest.count; i++) rest.setXY(i, x + offsets[i * 2], z + offsets[i * 2 + 1]);
        rest.needsUpdate = true;
      },
    };
  };
  const undone = [tacks(DYE.cherry), tacks(DYE.cherry)];
  const newSeam = tacks(DYE.cherry);

  /* the backs of the patches in the hand, with the record sewn on */
  const solid: MeshStandardMaterial[] = [];
  const paint = (p: ConstructorParameters<typeof MeshStandardMaterial>[0]) => { const m = new MeshStandardMaterial(p); solid.push(m); return m; };
  const muslin = paint({ color: "#F5A9BF", roughness: 0.95 });
  const thread = paint({ color: DYE.cherry, roughness: 0.55 });
  const own: BufferGeometry[] = [];
  const keep = <T extends BufferGeometry>(g: T) => { own.push(g); return g; };
  const square = (r: number, at: number) => Array.from({ length: 48 }, (_, i) => {
    const t = (i / 48) * Math.PI * 2, c = Math.cos(t), s = Math.sin(t);
    const k = r / Math.pow(Math.pow(Math.abs(c), 16) + Math.pow(Math.abs(s), 16), 1 / 16);
    return [c * k, at, s * k] as [number, number, number];
  });
  const hem = keep(cord(square(0.456, -0.012), 0.0095, 8, true, 3));
  const labelShape = keep(new PlaneGeometry(0.76, 0.638, 30, 24));
  {
    const p = labelShape.getAttribute("position");
    for (let i = 0; i < p.count; i++) { const u = p.getX(i) / 0.38, v = p.getY(i) / 0.319; p.setZ(i, 0.012 * Math.sqrt(Math.max(0, 1 - Math.pow(Math.abs(u), 10))) * Math.sqrt(Math.max(0, 1 - Math.pow(Math.abs(v), 10))) + 0.0025 * Math.sin(u * 5 + v * 3)); }
    labelShape.computeVertexNormals();
  }
  const backs = [0, 1].map(() => {
    const group = new Group();
    const label = drawLabel(o.fonts.display, o.fonts.text);
    const card = new Mesh(cushion(0.905, 0.034, 0.905, 0.5, 0.1, 12), muslin);
    card.position.y = -0.016;
    const paper = paint({ map: label.map, bumpMap: label.bumpMap, bumpScale: 1.4, roughness: 0.9 });
    const patch = new Mesh(labelShape, paper);
    patch.position.set(0, -0.052, 0);
    // Faces down, and reads the right way up when the patch is turned over sideways.
    patch.quaternion.setFromRotationMatrix(new Matrix4().makeBasis(new Vector3(-1, 0, 0), new Vector3(0, 0, -1), new Vector3(0, -1, 0)));
    const parts: Mesh[] = [card, patch, new Mesh(hem, thread)];
    const around: [number, number, number, number][] = [];
    for (let i = 0; i < 17; i++) for (const e of [-1, 1]) around.push([-0.37 + i * 0.04625, e * 0.319, 0, 1]);
    for (let i = 0; i < 14; i++) for (const e of [-1, 1]) around.push([e * 0.38, -0.3 + i * 0.0462, 1, 0]);
    const stitches = new InstancedMesh(ball(8), thread, around.length);
    around.forEach(([x, z, ax, az], i) => stitches.setMatrixAt(i, poseMatrix({ at: [x, -0.056, z], turn: [0, 0.5, 0], size: [ax ? 0.0185 : 0.006, 0.0055, az ? 0.0185 : 0.006] })));
    parts.push(stitches);
    // Ends of the thread that held it.
    const ends = new InstancedMesh(keep(cord([[0, 0, 0], [0.02, 0.008, 0.006], [0.045, -0.004, -0.004], [0.066, -0.022, 0.01]], 0.0052, 5, false, 3)), thread, 28);
    for (let i = 0; i < 28; i++) { const [x, z] = round((i + 0.4) / 28); ends.setMatrixAt(i, poseMatrix({ at: [x * 1.03, -0.01, z * 1.03], turn: [0, Math.atan2(-z, x) + Math.sin(i * 7) * 0.7, Math.sin(i * 3) * 0.6] })); }
    parts.push(ends);
    parts.forEach((m) => { m.castShadow = true; m.receiveShadow = true; m.frustumCulled = false; group.add(m); });
    group.matrixAutoUpdate = false;
    group.visible = false;
    scene.add(group);
    return { group, label, home: -1, stitches, ends };
  });

  /* pins for the homes that fit */
  const metal = paint({ color: "#E9EDF2", roughness: 0.16, metalness: 1, envMapIntensity: 2.6 });
  const glass = paint({ color: DYE.cherry, roughness: 0.08, envMapIntensity: 2.4 });
  const shaft = new InstancedMesh(turned([[0, 0], [0.0062, 0.08], [0.0068, 0.6], [0, 0.6]], 8), metal, HOMES.length);
  const head = new InstancedMesh(ball(18), glass, HOMES.length);
  for (const m of [shaft, head]) { m.frustumCulled = false; m.castShadow = true; scene.add(m); }

  /* the needle and its thread */
  const needle = new Group();
  const eye = keep(cord([[0, 0.97, 0], [0.02, 1.01, 0], [0.019, 1.1, 0], [0, 1.15, 0], [-0.019, 1.1, 0], [-0.02, 1.01, 0]], 0.0095, 7, true, 6));
  needle.add(new Mesh(turned([[0, 0], [0.009, 0.05], [0.019, 0.2], [0.022, 0.8], [0.02, 0.985], [0, 0.99]], 16), metal), new Mesh(eye, metal));
  needle.children.forEach((c) => { c.castShadow = true; });
  scene.add(needle);
  const LINE = 56;
  const line = keep(new BufferGeometry());
  line.setAttribute("position", new Float32BufferAttribute(new Float32Array((LINE + 1) * 7 * 3), 3));
  line.setAttribute("normal", new Float32BufferAttribute(new Float32Array((LINE + 1) * 7 * 3), 3));
  line.setIndex(Array.from({ length: LINE * 6 }, (_, q) => { const i = Math.floor(q / 6), j = q % 6, a = i * 7 + j; return [a, a + 1, a + 7, a + 1, a + 8, a + 7]; }).flat());
  const tail = new Mesh(line, thread);
  tail.frustumCulled = false;
  tail.castShadow = true;
  scene.add(tail);

  /* the slider of the zipper runs like a train */
  const train = new Group();
  const brass = paint({ color: "#E9B94F", roughness: 0.22, metalness: 0.9, envMapIntensity: 2 });
  train.add(new Mesh(cushion(0.2, 0.05, 0.13, 0.25, 0.7, 6), brass), new Mesh(cushion(0.08, 0.05, 0.05, 0.2, 0.6, 4), brass), new Mesh(keep(cord([[0.02, 0.03, 0], [0.12, 0.08, 0.05], [0.3, 0.05, 0.07], [0.42, 0.02, 0], [0.3, 0.05, -0.07], [0.12, 0.08, -0.05]], 0.017, 8, true, 6)), brass));
  train.children[1].position.set(0, 0.045, 0);
  train.children.forEach((c) => { c.receiveShadow = true; });
  scene.add(train);

  const home = furnish(o.small);
  scene.add(home.room, home.bed);
  await breathe();

  let lens: ReturnType<typeof finisher> | null = null;
  let width = 1, height = 1, level = 0, focus = "", shadowStale = true;
  const pixel = () => Math.min(window.devicePixelRatio || 1, [2, 1.5, 1.15, 0.85][level]);
  const resize = (w: number, h: number) => {
    width = Math.max(1, w);
    height = Math.max(1, h);
    renderer.setPixelRatio(pixel());
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
  };

  const a = new Vector3(), b = new Vector3(), c = new Vector3(), up = new Vector3(0, 1, 0), m1 = new Matrix4(), m2 = new Matrix4(), q1 = new Quaternion(), q2 = new Quaternion(), q3 = new Quaternion(), p1 = new Vector3(), p2 = new Vector3(), s1 = new Vector3();
  const X = new Vector3(1, 0, 0), Y = new Vector3(0, 1, 0);
  const plate = new Vector3();

  const aim = (v: View) => {
    camera.position.copy(v.eye);
    camera.up.set(0, 1, 0);
    camera.lookAt(v.look);
    camera.fov = v.fov;
    camera.setViewOffset(width, height, -v.shift[0] * width, v.shift[1] * height, width, height);
    camera.updateProjectionMatrix();
    camera.updateMatrixWorld();
  };

  /** From its place on the quilt into the hand, and round. */
  const hold = (slot: number, out: Out | null, f: Frame) => {
    const back = backs[slot];
    const on = out && out.k > 0.0001;
    back.group.visible = Boolean(on && out.k > 0.02);
    shared.uOutK.value[slot] = on ? ease(out.k / 0.22) : 0;
    shared.uOut.value[slot] = on ? patchOf(out.home) : -9;
    undone[slot].show(out?.home ?? 0, on && out.k < 0.2 ? Math.max(0, 1 - out.k / 0.12) * 0.999 : 0);
    if (!on) return;
    if (back.home !== out.home) { back.home = out.home; back.label.sew(HOMES[out.home]); }
    const [x, z] = centre(HOMES[out.home].at);
    shared.uOutAt.value[slot].set(x, z);
    stand(cloth.at(x, z, a), cloth.up_(x, z, b), m1).decompose(p1, q1, s1);
    const k = ease((out.k - 0.06) / 0.94);
    // Leaning towards the reader when the house is in front, upright when the record is.
    const side = Math.abs(Math.atan2(Math.sin(out.turn), Math.cos(out.turn))) / Math.PI;
    const lean = 0.15 + (Math.PI / 2 - 0.15) * ease(side * 1.25 - 0.12);
    q2.copy(camera.quaternion).multiply(q3.setFromAxisAngle(X, f.sway[1] * 0.16)).multiply(q3.setFromAxisAngle(Y, out.turn + f.sway[0] * 0.22)).multiply(q3.setFromAxisAngle(X, lean));
    const tall = Math.tan((f.fov * Math.PI) / 360) * f.hold.away;
    p2.set(f.hold.x * tall * camera.aspect, f.hold.y * tall - 0.17 * f.hold.size * (1 - ease(side * 1.4)), -f.hold.away).applyMatrix4(camera.matrixWorld);
    p1.lerp(p2, k);
    p1.y += Math.sin(k * Math.PI) * 0.35;
    q1.slerp(q2, ease(k * 1.15 - 0.1));
    shared.uOutMat.value[slot].compose(p1, q1, s1.setScalar(1 + (f.hold.size - 1) * k));
    back.group.matrix.copy(shared.uOutMat.value[slot]);
    back.group.matrixWorldNeedsUpdate = true;
  };

  const drawThread = (points: Vector3[]) => {
    const pos = line.getAttribute("position") as BufferAttribute, nor = line.getAttribute("normal") as BufferAttribute;
    const at = (t: number, v: Vector3) => {
      const s = t * (points.length - 1), i = Math.min(points.length - 2, Math.floor(s)), f = s - i;
      const p0 = points[Math.max(0, i - 1)], pa = points[i], pb = points[i + 1], p3 = points[Math.min(points.length - 1, i + 2)];
      for (const d of ["x", "y", "z"] as const) v[d] = 0.5 * (2 * pa[d] + (pb[d] - p0[d]) * f + (2 * p0[d] - 5 * pa[d] + 4 * pb[d] - p3[d]) * f * f + (3 * pa[d] - p0[d] - 3 * pb[d] + p3[d]) * f ** 3);
      return v;
    };
    for (let i = 0; i <= LINE; i++) {
      at(i / LINE, a);
      at(Math.min(1, (i + 0.5) / LINE), b).sub(at(Math.max(0, (i - 0.5) / LINE), c)).normalize();
      p1.crossVectors(b, Math.abs(b.y) > 0.9 ? X : Y).normalize();
      p2.crossVectors(b, p1);
      for (let j = 0; j < 7; j++) {
        const t = (j / 6) * Math.PI * 2;
        c.copy(p1).multiplyScalar(Math.cos(t)).addScaledVector(p2, Math.sin(t));
        nor.setXYZ(i * 7 + j, c.x, c.y, c.z);
        pos.setXYZ(i * 7 + j, a.x + c.x * 0.0095, a.y + c.y * 0.0095, a.z + c.z * 0.0095);
      }
    }
    pos.needsUpdate = nor.needsUpdate = true;
  };

  const compose = (f: Frame) => {
    const clothMoved = cloth.update(f.dt, f.hills, f.pull, f.press);
    aim(f);
    let puffMoved = false;
    for (let i = 0; i < MOST; i++) { const v = f.puff[i] ?? 0; if (Math.abs(shared.uPuff.value[i] - v) > 0.0004) { shared.uPuff.value[i] = v; puffMoved = true; } }
    shared.uLamp.value = 0.32 + f.lamp;
    hold(0, f.out[0], f);
    hold(1, f.out[1], f);

    /* pins */
    HOMES.forEach((h, i) => {
      const [x, z] = centre(h.at);
      const k = f.pins[i];
      const gone = Math.max(...f.out.map((v) => (v?.home === i ? v.k * 6 : 0)));
      const size = Math.max(0.0001, Math.min(1, k) * Math.max(0, 1 - gone));
      stand(cloth.at(x + 0.34, z - 0.33, a), cloth.up_(x + 0.34, z - 0.33, b), m1).multiply(poseMatrix({ turn: [0.12, 0, -0.16], at: [0, 0.03 + (1 - Math.min(1, k)) * 0.5, 0] }, m2));
      shaft.setMatrixAt(i, m2.copy(m1).scale(s1.set(size, 1.12 * size, size)));
      head.setMatrixAt(i, m2.copy(m1).multiply(poseMatrix({ at: [0, 0.67 * size, 0], size: 0.052 * size })));
    });
    shaft.instanceMatrix.needsUpdate = head.instanceMatrix.needsUpdate = true;

    /* the train, back and forth along the zipper */
    const t = (Math.sin(f.train * 0.13 + 0.4) * 0.5 + 0.5) * 8.4 - 4.2;
    stand(cloth.at(t, TOP + 8, a), cloth.up_(t, TOP + 8, b), m1).multiply(poseMatrix({ at: [0, 0.075, 0] }));
    m1.decompose(train.position, train.quaternion, train.scale);

    /* sewing */
    const sewing = f.sew > 0.001 && f.sew < 0.999 && f.room < 0.4;
    newSeam.show(HOMES.length, f.sew);
    needle.visible = tail.visible = sewing;
    if (sewing) {
      const [cx, cz] = centre(PLOT);
      const step = f.sew * RUN, i = Math.floor(step), part = step - i;
      const [x, z] = round((i + 0.82 + part) / RUN), [x2, z2] = round((i + 1.3 + part) / RUN), [x0, z0] = round((i + 0.18) / RUN);
      cloth.at(cx + x, cz + z, a);
      cloth.at(cx + x2, cz + z2, b);
      const way = c.copy(b).sub(a).setY(0).normalize();
      // In and out: the tip dips under the cloth and comes up a stitch further on.
      const wave = Math.sin(part * Math.PI * 2);
      const pitch = 0.55 - wave * 0.34;
      p1.copy(way).multiplyScalar(Math.cos(pitch)).addScaledVector(up, -Math.sin(pitch)).normalize();
      needle.quaternion.setFromUnitVectors(s1.set(0, -1, 0), p1);
      needle.position.copy(a).addScaledVector(way, 0.05).addScaledVector(up, 0.02 + wave * 0.055);
      needle.scale.setScalar(0.62);
      const hole = needle.position.clone().addScaledVector(p1, -0.62 * 1.08);
      const last = cloth.at(cx + x0, cz + z0, new Vector3()).addScaledVector(up, 0.035);
      const slack = 0.16 + 0.12 * (1 - part);
      const sideways = new Vector3(way.z, 0, -way.x);
      drawThread([last, last.clone().addScaledVector(up, 0.1).addScaledVector(sideways, -0.1), hole.clone().addScaledVector(way, -0.24).addScaledVector(up, slack * 0.7).addScaledVector(sideways, -0.16), hole.clone().addScaledVector(way, -0.08).addScaledVector(up, 0.1), hole, hole.clone().addScaledVector(way, -0.14).addScaledVector(up, -0.07).addScaledVector(sideways, 0.05), hole.clone().addScaledVector(way, -0.36).addScaledVector(up, -0.12).addScaledVector(sideways, 0.12)]);
    }

    /* haze: up close the room is only a colour, like a sky */
    home.room.visible = f.room > 0.001;
    fill.intensity = 1.25 + f.room * 1.15;
    frame.visible = f.room > 0.02;
    frame.position.set(1.2, 0, -0.6).addScaledVector(TO_SUN, 16);
    frame.lookAt(1.2, 0, -0.6);
    frame.scale.setScalar(1 + (1 - ease(f.room)) * 3.2);
    fog.near = 3.2 + (1 - f.haze) * 50 - f.wash * 0.4;
    fog.far = 10.6 + (1 - f.haze) * 90 - f.wash * 4.3;

    /* one shadow map, laid round what the camera sees */
    const near = f.eye.distanceTo(f.look);
    const reach = Math.min(16, Math.max(2.9, near * 0.86));
    const cx = f.look.x, cz = f.look.z;
    const spot = `${cx.toFixed(2)},${cz.toFixed(2)},${reach.toFixed(2)}`;
    if (spot !== focus) {
      focus = spot;
      shadowStale = true;
      sun.target.position.set(cx, 0, cz);
      sun.position.copy(sun.target.position).addScaledVector(TO_SUN, 26);
      const cam = sun.shadow.camera;
      cam.left = cam.bottom = -reach;
      cam.right = cam.top = reach;
      cam.near = 1;
      cam.far = 60;
      cam.updateProjectionMatrix();
    }
    const busy = f.out.some((v) => v && v.k > 0) || sewing;
    if (clothMoved || puffMoved || busy || shadowStale) renderer.shadowMap.needsUpdate = true;
    shadowStale = false;
  };

  const picture = (f: Frame) => {
    if (level > 1) return renderer.render(scene, camera);
    lens ??= finisher(renderer);
    // Sharp where the eye is: on the patch in the hand, or on the middle of the scene.
    const held = Math.max(0, ...f.out.map((v) => v?.k ?? 0));
    const at = f.eye.distanceTo(f.look) * f.focus;
    lens.draw(scene, camera, { at: at + (f.hold.away - at) * ease(held), strength: f.blur + 0.022 * ease(held), deep: 0.35 + (1 - ease(held)) * at * 0.1, haze: [fog.near, fog.far] });
  };

  return {
    cloth,
    camera,
    pieces: top.pieces,
    get level() { return level; },
    setLevel(l: number) {
      level = Math.min(3, Math.max(0, l));
      if (level > 1 && lens) {
        lens.dispose();
        lens = null;
      }
      const size = [2048, 2048, 1024, 1024][level] / (o.small ? 2 : 1);
      if (sun.shadow.mapSize.x !== size) {
        sun.shadow.mapSize.set(size, size);
        sun.shadow.map?.dispose();
        sun.shadow.map = null;
      }
      shadowStale = true;
      focus = "";
      resize(width, height);
    },
    resize,
    async compile() {
      home.room.visible = true;
      backs.forEach((v) => { v.group.visible = true; });
      await renderer.compileAsync(scene, camera);
    },
    /** Draws one frame and waits for it. Returns milliseconds. */
    time(f: Frame) {
      const gl = renderer.getContext();
      const px = new Uint8Array(4);
      const start = performance.now();
      compose(f);
      picture(f);
      gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px);
      return performance.now() - start;
    },
    render(f: Frame) {
      compose(f);
      picture(f);
    },
    /** Where a home stands on the screen, in pixels, and how far away it is. */
    spot(i: number, lift = 1) {
      const [x, z] = centre(i < HOMES.length ? HOMES[i].at : PLOT);
      cloth.at(x, z, plate);
      plate.y += 0.05 + roofline(i) * lift;
      const away = plate.distanceTo(camera.position);
      plate.project(camera);
      return { x: (plate.x * 0.5 + 0.5) * width, y: (0.5 - plate.y * 0.5) * height, away };
    },
    /** The point of the quilt under a point of the screen. */
    under(px: number, py: number) {
      a.set((px / width) * 2 - 1, 1 - (py / height) * 2, 0.5).unproject(camera).sub(camera.position).normalize();
      return cloth.hit(camera.position, a);
    },
    stats: () => ({ ...renderer.info.render, top: top.geometry.getAttribute("position").count, notions: notions.getAttribute("position").count }),
    dispose() {
      home.dispose();
      lens?.dispose();
      slat.dispose();
      blind.dispose();
      backs.forEach((v) => { v.label.dispose(); v.stitches.dispose(); v.ends.dispose(); });
      [top.geometry, notions, lining, ...own, ...undone.map((u) => u.mesh.geometry), newSeam.mesh.geometry].forEach((g) => g.dispose());
      [quilted, loose].forEach((m) => { m.material.dispose(); m.depth.dispose(); });
      solid.forEach((m) => m.dispose());
      shaft.dispose();
      head.dispose();
      fabrics.dispose();
      mirror.dispose();
      cloth.dispose();
      forgetShapes();
      renderer.dispose();
    },
  };
}
export type QuiltScene = Awaited<ReturnType<typeof createScene>>;
