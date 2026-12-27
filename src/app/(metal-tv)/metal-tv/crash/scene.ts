import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { buildRobot, type Mood } from "./robot";
import { samplePoses, type Track } from "./track";

export const COLORS = { tv: "#F5820B", glow: "#FFC23D", iron: "#23282D", steel: "#AEB8C0", rust: "#A33F00", white: "#FFFFFF" };

/** Half sizes of the pieces, in the order of the recording. */
const HALVES = [
  [0.5, 0.23, 0.24],
  [0.42, 0.14, 1.72],
  [0.34, 0.32, 0.24],
] as const;
const BALL_RADIUS = 1.25;

export type View = {
  /** Seconds into the crash. */
  t: number;
  eye: [number, number, number];
  look: [number, number, number];
  fov: number;
  /** Where the picture sits in the canvas, in CSS pixels. Pieces that fly past the glass leave it. */
  frame?: { x: number; y: number; w: number; h: number };
  mood?: Mood;
};

export type CrashScene = {
  render: (view: View) => void;
  /** Gives up sharpness, soft shadows and fresh reflections, in that order, on slow computers. */
  simplify: (level: number) => void;
  /** Milliseconds until the graphics card has really finished drawing this. */
  time: (view: View) => number;
  resize: (w: number, h: number, dpr: number) => void;
  dispose: () => void;
};

/** The room that the metal reflects: a glowing orange studio with white lamps. */
function studio(renderer: THREE.WebGLRenderer): THREE.Texture {
  const room = new THREE.Scene();
  const wall = (color: string, power: number) => new THREE.MeshBasicMaterial({ color: new THREE.Color(color).multiplyScalar(power), side: THREE.DoubleSide });
  room.add(new THREE.Mesh(new THREE.SphereGeometry(20, 24, 16), wall(COLORS.tv, 0.75)));
  const lamp = (w: number, h: number, at: [number, number, number], color: string, power: number) => {
    const mesh = new THREE.Mesh(new THREE.PlaneGeometry(w, h), wall(color, power));
    mesh.position.set(...at);
    mesh.lookAt(0, 0, 0);
    room.add(mesh);
  };
  lamp(12, 6, [0, 14, 3], COLORS.white, 7);
  lamp(5, 12, [-14, 4, 5], COLORS.white, 5);
  lamp(3, 10, [14, 3, 7], COLORS.glow, 6);
  lamp(14, 8, [0, 4, -15], COLORS.glow, 4);
  lamp(30, 30, [0, -12, 0], COLORS.rust, 0.5);
  const maker = new THREE.PMREMGenerator(renderer);
  const texture = maker.fromScene(room, 0.02).texture;
  maker.dispose();
  return texture;
}

/** The glowing screen on the horizon, in the shape of the one in the logo. */
function sun(): THREE.Mesh {
  const shape = new THREE.Shape();
  for (let i = 0; i <= 96; i++) {
    const a = (i / 96) * Math.PI * 2;
    const power = (v: number) => Math.sign(v) * Math.abs(v) ** 0.42;
    shape[i ? "lineTo" : "moveTo"](power(Math.cos(a)) * 13, power(Math.sin(a)) * 9);
  }
  return new THREE.Mesh(new THREE.ShapeGeometry(shape), new THREE.MeshBasicMaterial({ color: COLORS.glow, toneMapped: false }));
}

export function createCrashScene(canvas: HTMLCanvasElement, track: Track, options: { shadow?: number; mirror?: number } = {}): CrashScene {
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: "high-performance" });
  renderer.setClearColor(0x000000, 0);
  renderer.autoClear = false;
  // Direct3D notes about rounding would fill the console, and the check costs time at the start.
  renderer.debug.checkShaderErrors = false;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 0.95;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;

  const scene = new THREE.Scene();
  scene.environment = studio(renderer);
  const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 200);

  const light = new THREE.DirectionalLight(COLORS.white, 2.6);
  light.position.set(-9, 17, 9);
  light.target.position.set(0, 2, 2);
  light.castShadow = true;
  light.shadow.mapSize.setScalar(options.shadow ?? 2048);
  light.shadow.radius = 5;
  light.shadow.bias = -0.0004;
  light.shadow.normalBias = 0.03;
  Object.assign(light.shadow.camera, { left: -13, right: 13, top: 13, bottom: -13, near: 1, far: 45 });
  scene.add(light, light.target);

  // Everything behind the glass that never moves.
  const backdrop = new THREE.Group();
  const sky = new THREE.Mesh(new THREE.PlaneGeometry(400, 400), new THREE.MeshBasicMaterial({ color: COLORS.tv, toneMapped: false }));
  sky.position.z = -60;
  const glow = sun();
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(300, 300), new THREE.ShadowMaterial({ color: COLORS.rust, opacity: 0.72 }));
  floor.rotation.x = -Math.PI / 2;
  floor.receiveShadow = true;
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(400, 300), new THREE.MeshBasicMaterial({ color: COLORS.tv, toneMapped: false }));
  ground.rotation.x = -Math.PI / 2;
  ground.position.y = -0.02;
  backdrop.add(sky, glow, ground, floor);
  scene.add(backdrop);

  const glass = new THREE.Plane(new THREE.Vector3(0, 0, 1), 0);
  const pieces = new THREE.Group();
  const iron = new THREE.MeshStandardMaterial({ color: COLORS.white, metalness: 0.82, roughness: 0.38, envMapIntensity: 1.2 });
  const tones = [COLORS.iron, COLORS.iron, "#3A4249", "#3A4249", "#59636C", COLORS.steel, COLORS.glow];
  const meshes = track.kinds.map((amount, kind) => {
    const [x, y, z] = HALVES[kind];
    const mesh = new THREE.InstancedMesh(new RoundedBoxGeometry(x * 2, y * 2, z * 2, 3, 0.045), iron, amount);
    for (let i = 0; i < amount; i++) {
      const pick = Math.abs(Math.sin((i + 1) * 127.1 + kind * 311.7) * 43758.5453) % 1;
      mesh.setColorAt(i, new THREE.Color(tones[kind === 1 ? 2 : Math.floor(pick ** 1.5 * tones.length)]));
    }
    mesh.castShadow = mesh.receiveShadow = true;
    mesh.frustumCulled = false;
    pieces.add(mesh);
    return mesh;
  });

  const robot = buildRobot();
  const mirrorTarget = new THREE.WebGLCubeRenderTarget(options.mirror ?? 256, { type: THREE.HalfFloatType, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter });
  const mirror = new THREE.CubeCamera(0.2, 120, mirrorTarget);
  const chrome = new THREE.MeshStandardMaterial({ color: "#E9EEF2", metalness: 1, roughness: 0.03, envMap: mirrorTarget.texture });
  const ball = new THREE.Mesh(new THREE.SphereGeometry(BALL_RADIUS, 64, 48), chrome);
  ball.castShadow = true;
  // A machined groove, so that you can see it roll.
  const groove = new THREE.Mesh(new THREE.TorusGeometry(BALL_RADIUS, 0.035, 12, 96), new THREE.MeshStandardMaterial({ color: COLORS.iron, metalness: 0.6, roughness: 0.5 }));
  ball.add(groove);
  pieces.add(robot.group, ball);
  scene.add(pieces, mirror);

  // What the ball sees besides the tower: the lamps of the studio.
  const lamps = new THREE.Group();
  const lamp = (w: number, h: number, at: [number, number, number], power: number) => {
    const mesh = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(COLORS.white).multiplyScalar(power), side: THREE.DoubleSide }));
    mesh.position.set(...at);
    mesh.lookAt(0, 0, 4);
    lamps.add(mesh);
  };
  lamp(16, 7, [0, 26, 12], 3);
  lamp(7, 16, [-24, 10, 16], 2.4);
  const dome = new THREE.SphereGeometry(90, 32, 32);
  const tint = new Float32Array(dome.attributes.position.count * 3);
  const stops = [COLORS.iron, COLORS.rust, COLORS.tv, COLORS.glow, COLORS.white].map((c) => new THREE.Color(c));
  for (let i = 0; i < tint.length / 3; i++) {
    const height = dome.attributes.position.getY(i) / 90;
    const at = height < 0 ? 0.6 + height * 2 : 2 + height * 2.2;
    const low = Math.min(Math.max(Math.floor(at), 0), 3);
    stops[low].clone().lerp(stops[low + 1], Math.min(Math.max(at - low, 0), 1)).toArray(tint, i * 3);
  }
  dome.setAttribute("color", new THREE.BufferAttribute(tint, 3));
  lamps.add(new THREE.Mesh(dome, new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.BackSide })));
  lamps.visible = false;
  scene.add(lamps);

  const poses = new Float32Array(track.count * 7);
  const matrix = new THREE.Matrix4();
  const position = new THREE.Vector3();
  const turn = new THREE.Quaternion();
  const one = new THREE.Vector3(1, 1, 1);
  const size = new THREE.Vector2(1, 1);
  let posed = -1;
  let sharpness = 1;
  let ratio = 1;
  let mirrorEvery = 1;
  let turns = 0;

  const pose = (t: number) => {
    if (Math.abs(t - posed) < 1e-4) return;
    posed = t;
    samplePoses(track, t, poses);
    let piece = 0;
    const read = () => {
      const i = piece++ * 7;
      position.set(poses[i], poses[i + 1], poses[i + 2]);
      turn.set(poses[i + 3], poses[i + 4], poses[i + 5], poses[i + 6]);
    };
    for (const mesh of meshes) {
      for (let i = 0; i < mesh.count; i++) {
        read();
        mesh.setMatrixAt(i, matrix.compose(position, turn, one));
      }
      mesh.instanceMatrix.needsUpdate = true;
    }
    for (const object of [robot.group, ball]) {
      read();
      object.position.copy(position);
      object.quaternion.copy(turn);
    }
    if (turns++ % mirrorEvery) return;
    mirror.position.copy(ball.position);
    ball.visible = backdrop.visible = false;
    lamps.visible = true;
    renderer.autoClear = true;
    mirror.update(renderer, scene);
    renderer.autoClear = false;
    lamps.visible = false;
    ball.visible = backdrop.visible = true;
  };

  const render = ({ t, eye, look, fov, frame, mood }: View) => {
    robot.setMood(mood ?? "calm");
    const f = frame ?? { x: 0, y: 0, w: size.x, h: size.y };
    camera.position.set(...eye);
    camera.lookAt(...look);
    camera.fov = fov;
    camera.aspect = f.w / f.h;
    camera.setViewOffset(f.w, f.h, -f.x, -f.y, size.x, size.y);
    camera.updateMatrixWorld();
    // The sun stays right behind the tower wherever the camera goes.
    glow.position.set(eye[0] * -1.1, 9.5, -40);
    renderer.setScissorTest(false);
    pose(t);
    renderer.clear();
    renderer.setScissorTest(true);
    renderer.setScissor(f.x, size.y - f.y - f.h, f.w, f.h);
    renderer.render(scene, camera);
    if (!frame) return;

    // Once more without the window, but only what has come through the glass.
    backdrop.visible = false;
    glass.normal.set(eye[0] - look[0], 0, eye[2] - look[2]).normalize();
    glass.constant = -3.4;
    renderer.clippingPlanes = [glass];
    renderer.setScissorTest(false);
    renderer.render(scene, camera);
    renderer.clippingPlanes = [];
    backdrop.visible = true;
  };

  return {
    render,
    time(view) {
      const gl = renderer.getContext();
      const pixel = new Uint8Array(4);
      const began = performance.now();
      render(view);
      gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, pixel);
      return performance.now() - began;
    },
    simplify(level) {
      sharpness = [1, 0.7, 0.5, 0.34][level];
      mirrorEvery = [1, 3, 8, 24][level];
      const shadow = level > 1 ? 512 : (options.shadow ?? 2048);
      if (light.shadow.mapSize.x !== shadow) {
        light.shadow.map?.dispose();
        light.shadow.map = null;
        light.shadow.mapSize.setScalar(shadow);
      }
      renderer.setPixelRatio(ratio * sharpness);
    },
    resize(w, h, dpr) {
      size.set(w, h);
      ratio = dpr;
      renderer.setPixelRatio(ratio * sharpness);
      renderer.setSize(w, h, false);
    },
    dispose() {
      scene.traverse((object) => {
        if (!(object instanceof THREE.Mesh)) return;
        object.geometry.dispose();
        for (const material of [object.material].flat()) material.dispose();
      });
      robot.dispose();
      mirrorTarget.dispose();
      scene.environment?.dispose();
      renderer.dispose();
    },
  };
}
