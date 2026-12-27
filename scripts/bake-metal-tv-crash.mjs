/**
 * Simulates the tower crash for the Metal TV template once and writes every pose to
 * public/templates/metal-tv/crash.json, so that the page can play it in both directions.
 *
 *   node scripts/bake-metal-tv-crash.mjs
 *
 * Uses @dimforge/rapier3d-compat, which other packages of this project already install.
 */
import { gzipSync } from "node:zlib";
import { writeFileSync } from "node:fs";
import RAPIER from "@dimforge/rapier3d-compat";

const OUT = "public/templates/metal-tv/crash.json";
/** Half sizes, in metres. Order matters: the page draws the kinds in this order. */
export const KINDS = [
  { name: "brick", half: [0.5, 0.23, 0.24] },
  { name: "slab", half: [0.42, 0.14, 1.72] },
  { name: "merlon", half: [0.34, 0.32, 0.24] },
];
const RING = 9, LAYERS = 17, RADIUS = 1.5;
const HZ = 60, SETTLE = 90, SECONDS = 6.5;
const HIT = Number(process.env.HIT ?? 1.05);
/** Slows the ball after the hit, so that it comes to rest in the picture. */
const BRAKE = Number(process.env.BRAKE ?? 1.8);

await RAPIER.init();
const world = new RAPIER.World({ x: 0, y: -9.81, z: 0 });
world.timestep = 1 / HZ;
world.numSolverIterations = 16;
world.createCollider(RAPIER.ColliderDesc.cuboid(60, 1, 60).setTranslation(0, -1, 0).setFriction(0.9));

const bodies = [];
const yaw = (a) => ({ x: 0, y: Math.sin(a / 2), z: 0, w: Math.cos(a / 2) });
const add = (kind, x, y, z, a) => {
  const [hx, hy, hz] = KINDS[kind].half;
  const body = world.createRigidBody(RAPIER.RigidBodyDesc.dynamic().setTranslation(x, y, z).setRotation(yaw(a)).setLinearDamping(0.05).setAngularDamping(0.25));
  world.createCollider(RAPIER.ColliderDesc.cuboid(hx, hy, hz).setDensity(1).setFriction(0.75).setRestitution(0.12), body);
  bodies.push({ kind, body });
};

const brickH = KINDS[0].half[1] * 2;
for (let layer = 0; layer < LAYERS; layer++)
  for (let i = 0; i < RING; i++) {
    const a = ((i + (layer % 2) / 2) / RING) * Math.PI * 2;
    add(0, Math.sin(a) * RADIUS, brickH * (layer + 0.5), Math.cos(a) * RADIUS, a);
  }
const deck = brickH * LAYERS;
for (let i = 0; i < 4; i++) add(1, (i - 1.5) * 0.86, deck + 0.14, 0, 0);
for (let i = 0; i < 8; i++) {
  const a = ((i + 0.5) / 8) * Math.PI * 2;
  add(2, Math.sin(a) * 1.42, deck + 0.28 + 0.32, Math.cos(a) * 1.42, a);
}

// The robot: a television on legs.
const robot = world.createRigidBody(RAPIER.RigidBodyDesc.dynamic().setTranslation(0, deck + 0.28 + 0.62, 0).setAngularDamping(0.4));
const part = (hx, hy, hz, y, density) => world.createCollider(RAPIER.ColliderDesc.cuboid(hx, hy, hz).setTranslation(0, y, 0).setDensity(density).setFriction(0.8).setRestitution(0.35), robot);
part(0.5, 0.38, 0.3, 0.3, 0.5);
part(0.24, 0.27, 0.18, -0.35, 1.4);

// Let the tower settle before anything happens, then send the ball in from behind.
for (let i = 0; i < SETTLE; i++) world.step();
const R = 1.25;
const aim = { x: Number(process.env.AX ?? 0.3), y: Number(process.env.AY ?? 3.8), z: 0 };
const v = { x: Number(process.env.VX ?? 9), y: Number(process.env.VY ?? 2.2), z: Number(process.env.VZ ?? 15) };
const start = { x: aim.x - v.x * HIT, y: aim.y - v.y * HIT + 0.5 * 9.81 * HIT * HIT, z: aim.z - v.z * HIT };
// Launch speed chosen so that gravity bends the path through the aim point.
const launch = { x: v.x, y: (aim.y - start.y + 0.5 * 9.81 * HIT * HIT) / HIT, z: v.z };
const ball = world.createRigidBody(RAPIER.RigidBodyDesc.dynamic().setTranslation(start.x, start.y, start.z).setLinvel(launch.x, launch.y, launch.z).setCcdEnabled(true).setAngularDamping(0.5).setLinearDamping(0.02));
world.createCollider(RAPIER.ColliderDesc.ball(R).setDensity(Number(process.env.BD ?? 2.2)).setFriction(0.8).setRestitution(0.3), ball);

const all = [...bodies.map((b) => b.body), robot, ball];
/** Dense while things fly, sparse while they settle. */
const times = [];
for (let f = 0; f <= SECONDS * HZ; f++) {
  const t = f / HZ;
  if (t < 0.6 ? f % 6 === 0 : t < 3.4 ? f % 2 === 0 : f % 6 === 0) times.push(f);
}
const frames = new Map();
for (let f = 0; f <= SECONDS * HZ; f++) {
  // Brakes, so that the last frame is a real standstill and not one cut short.
  if (f === Math.round(HIT * HZ) + 24) ball.setLinearDamping(BRAKE);
  if (f / HZ > 4.2) for (const b of all) { b.setLinearDamping(2); b.setAngularDamping(2.4); }
  if (times.includes(f)) frames.set(f, all.map((b) => ({ p: b.translation(), q: b.rotation() })));
  world.step();
}

const P = 32767 / 40;
const count = all.length, n = times.length;
const header = new Int16Array(4 + KINDS.length + n);
header.set([count, n, HZ, KINDS.length], 0);
header.set(KINDS.map((_, k) => bodies.filter((b) => b.kind === k).length), 4);
header.set(times, 4 + KINDS.length);
// One track per number and body, stored as differences, which compresses to a third.
const data = new Int16Array(count * 7 * n);
let at = 0;
for (let b = 0; b < count; b++) {
  let last = null;
  const quats = times.map((f) => {
    const { q } = frames.get(f)[b];
    let v4 = [q.x, q.y, q.z, q.w];
    if (last && v4.reduce((s, x, i) => s + x * last[i], 0) < 0) v4 = v4.map((x) => -x);
    last = v4;
    return v4;
  });
  for (let c = 0; c < 7; c++) {
    let prev = 0;
    for (let k = 0; k < n; k++) {
      const p = frames.get(times[k])[b].p;
      const value = Math.round(c < 3 ? [p.x, p.y, p.z][c] * P : quats[k][c - 3] * 8191);
      data[at++] = value - prev;
      prev = value;
    }
  }
}
const raw = Buffer.concat([Buffer.from(header.buffer), Buffer.from(data.buffer)]);
const gz = gzipSync(raw, { level: 9 });
// JSON, so that the standalone export embeds it like any other file.
writeFileSync(process.env.OUT ?? OUT, JSON.stringify({ gzip: gz.toString("base64") }));
const end = frames.get(times[n - 1]);
const say = (o) => [o.p.x, o.p.y, o.p.z].map((x) => x.toFixed(2)).join(" ");
const moving = all.filter((b) => Math.hypot(b.linvel().x, b.linvel().y, b.linvel().z) > 0.03).length;
const drift = Math.max(...frames.get(times[0]).slice(0, 153).map((o, i) => Math.abs(o.p.y - brickH * (Math.floor(i / RING) + 0.5))));
console.log({ count, n, raw: raw.length, gz: gz.length, robot: say(end[count - 2]), ball: say(end[count - 1]), moving, drift });
