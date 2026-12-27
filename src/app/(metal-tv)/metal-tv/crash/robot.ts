import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";

export type Mood = "calm" | "proud" | "alarmed" | "dizzy";

/** Two eyes and sometimes a mouth, drawn on the television's screen. */
function drawFace(ctx: CanvasRenderingContext2D, mood: Mood) {
  const { width: w, height: h } = ctx.canvas;
  const shine = ctx.createRadialGradient(w / 2, h * 0.42, 10, w / 2, h / 2, w * 0.62);
  shine.addColorStop(0, "#FFC23D");
  shine.addColorStop(1, "#F5820B");
  ctx.fillStyle = shine;
  ctx.fillRect(0, 0, w, h);
  ctx.strokeStyle = ctx.fillStyle = "#23282D";
  ctx.lineWidth = 20;
  ctx.lineCap = ctx.lineJoin = "round";
  const line = (...points: number[]) => {
    ctx.beginPath();
    for (let i = 0; i < points.length; i += 2) ctx.lineTo(points[i], points[i + 1]);
    ctx.stroke();
  };
  for (const x of [w * 0.29, w * 0.71]) {
    const y = h * 0.42;
    if (mood === "calm") {
      line(x, y - 14, x, y + 14);
    } else if (mood === "proud") {
      line(x - 26, y + 14, x, y - 16, x + 26, y + 14);
    } else if (mood === "alarmed") {
      ctx.beginPath();
      ctx.arc(x, y, 27, 0, Math.PI * 2);
      ctx.lineWidth = 14;
      ctx.stroke();
      ctx.lineWidth = 20;
    } else {
      line(x - 22, y - 22, x + 22, y + 22);
      line(x - 22, y + 22, x + 22, y - 22);
    }
  }
  ctx.beginPath();
  if (mood === "alarmed") ctx.ellipse(w / 2, h * 0.76, 20, 26, 0, 0, Math.PI * 2);
  else if (mood === "dizzy") {
    for (let i = 0; i <= 24; i++) ctx.lineTo(w / 2 - 44 + (i / 24) * 88, h * 0.76 + Math.sin(i * 0.8) * 9);
    ctx.lineWidth = 14;
  } else ctx.arc(w / 2, h * 0.66, mood === "proud" ? 34 : 22, 0.15 * Math.PI, 0.85 * Math.PI);
  if (mood === "alarmed") ctx.fill();
  else ctx.stroke();
}

/** The hero of the game: the television from the logo, with its gear on the back. */
export function buildRobot(): { group: THREE.Group; setMood: (mood: Mood) => void; dispose: () => void } {
  const group = new THREE.Group();
  const metal = new THREE.MeshStandardMaterial({ color: "#3A4249", metalness: 0.75, roughness: 0.35 });
  const steel = new THREE.MeshStandardMaterial({ color: "#AEB8C0", metalness: 0.95, roughness: 0.25 });
  const put = (geometry: THREE.BufferGeometry, material: THREE.Material, x: number, y: number, z: number, into: THREE.Object3D = group) => {
    const mesh = new THREE.Mesh(geometry, material);
    mesh.position.set(x, y, z);
    mesh.castShadow = true;
    into.add(mesh);
    return mesh;
  };
  put(new RoundedBoxGeometry(1, 0.76, 0.56, 5, 0.15), metal, 0, 0.3, 0);
  put(new RoundedBoxGeometry(0.44, 0.3, 0.32, 3, 0.07), metal, 0, -0.2, 0);
  for (const side of [-1, 1]) {
    put(new THREE.CapsuleGeometry(0.055, 0.14, 4, 10), steel, side * 0.12, -0.43, 0);
    put(new RoundedBoxGeometry(0.19, 0.1, 0.28, 3, 0.04), metal, side * 0.12, -0.57, 0.04);
    const arm = put(new THREE.CapsuleGeometry(0.05, 0.2, 4, 10), steel, side * 0.31, -0.2, 0.02);
    arm.rotation.z = side * 0.5;
    put(new THREE.SphereGeometry(0.08, 16, 12), metal, side * 0.39, -0.34, 0.03);
    const wire = put(new THREE.CylinderGeometry(0.014, 0.014, 0.3, 8), steel, side * 0.13, 0.8, 0);
    wire.rotation.z = side * -0.4;
    put(new THREE.SphereGeometry(0.045, 12, 10), steel, side * 0.19, 0.95, 0);
  }
  const gear = new THREE.Shape();
  for (let i = 0; i < 14 * 4; i++) {
    const a = ((i + 0.5) / 56) * Math.PI * 2;
    const r = i % 4 < 2 ? 0.44 : 0.36;
    gear[i ? "lineTo" : "moveTo"](Math.cos(a) * r, Math.sin(a) * r);
  }
  put(new THREE.ExtrudeGeometry(gear, { depth: 0.08, bevelSize: 0.012, bevelThickness: 0.012, bevelSegments: 2 }), steel, 0, 0.3, -0.4);

  const canvas = document.createElement("canvas");
  canvas.width = 384;
  canvas.height = 272;
  const ctx = canvas.getContext("2d")!;
  const face = new THREE.CanvasTexture(canvas);
  face.colorSpace = THREE.SRGBColorSpace;
  face.anisotropy = 8;
  const screen = new THREE.Shape();
  for (let i = 0; i < 64; i++) {
    const a = (i / 64) * Math.PI * 2;
    const power = (v: number) => Math.sign(v) * Math.abs(v) ** 0.45;
    screen[i ? "lineTo" : "moveTo"](power(Math.cos(a)) * 0.4, power(Math.sin(a)) * 0.285);
  }
  const plate = new THREE.ShapeGeometry(screen);
  const uv = plate.attributes.uv;
  for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) / 0.8 + 0.5, uv.getY(i) / 0.57 + 0.5);
  put(plate, new THREE.MeshBasicMaterial({ map: face, toneMapped: false }), 0, 0.3, 0.286).castShadow = false;

  let current: Mood | null = null;
  return {
    group,
    setMood(mood) {
      if (mood === current) return;
      current = mood;
      drawFace(ctx, mood);
      face.needsUpdate = true;
    },
    dispose: () => face.dispose(),
  };
}
