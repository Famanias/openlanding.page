import { dice, type Kit, type V3 } from "./kit";
import { FC, FF, GC, GF, ROOM } from "./plan";
import { FRAME, WHEN } from "./shell";

const BRASS = { color: "#D9C08A", rough: 0.28, metal: 0.95 };
const STEEL = { color: "#C9CDCE", rough: 0.24, metal: 0.95 };
const GLOW = { color: "#FFDDB0", rough: 0.6, glow: 0.42 };
const CLOTH = { color: "#F3EEE4", rough: 0.95 };

/** Lamps light their own room. The strength is roughly candela, the colour is the same for all. */
export type Lamp = { room: number; at: V3; power: number };

export function buildRooms(kit: Kit): Lamp[] {
  const lamps: Lamp[] = [];
  const lamp = (room: number, x: number, y: number, z: number, power: number) => lamps.push({ room, at: [x, y, z], power });
  const when = (k: number) => kit.arrive(WHEN.furniture + k, 0, 0.5, 0);
  living(kit, when, lamp);
  hall(kit, when, lamp);
  dining(kit, when, lamp);
  kitchen(kit, when, lamp);
  landing(kit, when, lamp);
  bedroom(kit, when, lamp);
  study(kit, when, lamp);
  bath(kit, when, lamp);
  return lamps;
}
type When = (k: number) => void;
type AddLamp = (room: number, x: number, y: number, z: number, power: number) => void;

function living(kit: Kit, when: When, lamp: AddLamp) {
  kit.room(ROOM.living);
  when(0);
  // Chimney breast with an open fire.
  const x = -5.2;
  const face = x + 0.42;
  const wall = { color: "#F1EFE8", rough: 0.92 };
  kit.look(wall);
  kit.box("solid", [x, GF, -0.92], [face, GC, -0.5]).box("solid", [x, GF, 0.5], [face, GC, 0.92]).box("solid", [x, GF + 0.86, -0.5], [face, GC, 0.5]);
  kit.look({ color: "#2A2624", rough: 0.95 }).box("solid", [x, GF, -0.5], [x + 0.06, GF + 0.86, 0.5]);
  kit.box("solid", [x + 0.06, GF + 0.8, -0.5], [face - 0.02, GF + 0.86, 0.5]).box("solid", [x + 0.06, GF, -0.5], [face - 0.02, GF + 0.8, -0.44]).box("solid", [x + 0.06, GF, 0.44], [face - 0.02, GF + 0.8, 0.5]);
  kit.look({ color: "#DDDAD2", rough: 0.5 });
  kit.box("stone", [face - 0.01, GF, -0.62], [face + 0.03, GF + 0.98, -0.45], { bevel: 0.006 }).box("stone", [face - 0.01, GF, 0.45], [face + 0.03, GF + 0.98, 0.62], { bevel: 0.006 }).box("stone", [face - 0.01, GF + 0.82, -0.45], [face + 0.03, GF + 0.98, 0.45], { bevel: 0.006 });
  kit.box("stone", [x + 0.06, GF, -0.8], [face + 0.42, GF + 0.045, 0.8], { bevel: 0.008 });
  kit.look({ color: "#FFFFFF", rough: 0.5 }).box("walnut", [face - 0.01, GF + 1.12, -0.95], [face + 0.2, GF + 1.18, 0.95], { bevel: 0.008, grain: 2 });
  const roll = dice(3);
  kit.look({ color: "#6B4C35", rough: 0.95 });
  for (let i = 0; i < 6; i++) kit.bar("bark", [x + 0.16 + (i % 3) * 0.07, GF + 0.12 + Math.floor(i / 3) * 0.09, -0.27 + roll() * 0.06], [x + 0.2 + ((i + 1) % 3) * 0.06, GF + 0.13 + Math.floor(i / 3) * 0.1, 0.25 + roll() * 0.05], 0.042, 0.036, 9);
  // Flames: a few leaning tongues. Their glow follows the evening.
  for (let i = 0; i < 9; i++) {
    const z = -0.2 + (i / 8) * 0.4;
    const h = 0.16 + roll() * 0.2;
    kit.look({ color: i % 3 ? "#FF6A14" : "#FFB03A", rough: 1, glow: 0.55 }).turned("solid", x + 0.22 + roll() * 0.06, GF + 0.2, z, [[0, 0], [0.032, 0.04], [0.026, h * 0.5], [0, h]], 7);
  }
  lamp(ROOM.living, x + 0.55, GF + 0.42, 0, 1.6);
  frame(kit, "art1", [face + 0.012, GF + 1.33, -0.48], [face + 0.012, GF + 2.45, 0.48], 0);
  vase(kit, face + 0.09, GF + 1.18, -0.72, "#2F4A40", 0.2);
  candle(kit, face + 0.09, GF + 1.18, 0.7, 0.16);
  candle(kit, face + 0.1, GF + 1.18, 0.82, 0.1);

  when(0.12);
  rug(kit, "rug", -4.45, -1.65, -2.25, 1.65, GF);
  sofa(kit, -2.62, 0, -Math.PI / 2, 2.35, "#8C9A86");
  coffeeTable(kit, -3.72, 0);
  when(0.2);
  armchair(kit, -4.35, -2.35, Math.PI * 0.28, "#C9A79B");
  floorLamp(kit, -4.85, -3.1);
  lamp(ROOM.living, -4.85, GF + 1.55, -3.1, 5);
  sideTable(kit, -2.6, 1.55);
  tableLamp(kit, -2.6, GF + 0.52, 1.55);
  lamp(ROOM.living, -2.6, GF + 0.95, 1.55, 5);
  plant(kit, -4.75, GF, 3.1, 1.75, 11);
  bookcase(kit, -1.32, -1.95, 1.0, GF, 2.15, 21);
  curtains(kit, -4.6, -2.2, 3.6, GF + 0.02, GF + 2.36, -1);
  curtains(kit, -4.5, -2.3, -3.6, GF + 0.02, GF + 2.36, 1);
}

function hall(kit: Kit, when: When, lamp: AddLamp) {
  kit.room(ROOM.hall);
  when(0.05);
  rug(kit, "linen", -0.85, 0.2, -0.05, 3.1, GF, "#6F7F78");
  // A narrow table with a round mirror over it.
  kit.look({ color: "#FFFFFF", rough: 0.5 });
  kit.box("walnut", [-1.2, GF + 0.8, -1.35], [-0.9, GF + 0.84, 0.0], { bevel: 0.008, grain: 2 });
  kit.look({ color: FRAME, rough: 0.4, metal: 0.4 });
  for (const z of [-1.3, -0.05]) for (const x of [-1.17, -0.93]) kit.box("solid", [x - 0.012, GF, z - 0.012], [x + 0.012, GF + 0.8, z + 0.012]);
  kit.contact(-1.19, -1.32, -0.92, -0.03, GF + 0.002, 0.12);
  kit.look(BRASS).sheet("solid", 28, 6, (u, v) => ring(-1.195, GF + 1.5, -0.68, 0.36, 0.014, u, v));
  kit.look({ color: "#DCE6E8", rough: 0.04, metal: 1 }).flat("solid", disc(-1.192, GF + 1.5, -0.68, 0.352, 28), undefined, [1, 0, 0]);
  vase(kit, -1.05, GF + 0.84, -1.12, "#E8E2D4", 0.26, true);
  tableLamp(kit, -1.05, GF + 0.84, -0.2, 0.75);
  lamp(ROOM.hall, -0.95, GF + 1.2, -0.2, 3);
  ceilingLamp(kit, -0.4, GC, 1.9);
  lamp(ROOM.hall, -0.4, GC - 0.35, 1.9, 4);
  ceilingLamp(kit, 0, GC, -2.9);
  lamp(ROOM.hall, 0, GC - 0.35, -2.9, 3);
  // Coats by the door.
  kit.look({ color: "#FFFFFF", rough: 0.5 }).box("walnut", [-1.2, GF + 1.62, 3.2], [-1.17, GF + 1.72, 3.55], { bevel: 0.006, grain: 2 });
  kit.look({ color: "#33504A", rough: 0.95 }).soft("linen", [-1.19, GF + 0.72, 3.27], [-1.03, GF + 1.64, 3.52], 3);
}

function dining(kit: Kit, when: When, lamp: AddLamp) {
  kit.room(ROOM.dining);
  when(0.1);
  const [x, z] = [3.3, 0.35];
  kit.look({ color: "#FFFFFF", rough: 0.42 });
  kit.box("walnut", [x - 0.48, GF + 0.71, z - 1.15], [x + 0.48, GF + 0.75, z + 1.15], { bevel: 0.012, grain: 2 });
  kit.box("walnut", [x - 0.06, GF + 0.62, z - 0.95], [x + 0.06, GF + 0.71, z + 0.95], { grain: 2 });
  for (const s of [-1, 1]) for (const t of [-1, 1]) kit.bar("walnut", [x + s * 0.16, GF + 0.68, z + t * 0.86], [x + s * 0.4, GF, z + t * 1.0], 0.034, 0.022, 12);
  kit.contact(x - 0.42, z - 1.05, x + 0.42, z + 1.05, GF + 0.002, 0.3);
  for (const s of [-1, 1]) for (const k of [-0.72, 0, 0.72]) chair(kit, x + s * 0.72, z + k, s > 0 ? -Math.PI / 2 : Math.PI / 2);
  // Laid for six.
  for (const s of [-1, 1])
    for (const k of [-0.72, 0, 0.72]) {
      kit.look({ color: "#F4F3EF", rough: 0.25 }).turned("solid", x + s * 0.3, GF + 0.75, z + k, [[0, 0.004], [0.08, 0.004], [0.13, 0.016], [0.131, 0.02], [0.08, 0.01], [0, 0.009]], 24);
      kit.look({ color: "#7E9A92", rough: 0.3 }).turned("solid", x + s * 0.13, GF + 0.75, z + k + 0.17, [[0, 0], [0.03, 0], [0.036, 0.095], [0.032, 0.095], [0.027, 0.006], [0, 0.006]], 14);
    }
  vase(kit, x, GF + 0.75, z, "#E9E4D8", 0.22, true);
  for (const k of [-0.6, 0.6]) {
    pendant(kit, x, GF + 1.62, z + k, GC, "#3D5A50");
    lamp(ROOM.dining, x, GF + 1.5, z + k, 4.5);
  }
  when(0.18);
  sideboard(kit, 1.42, -1.75, -0.2);
  frame(kit, "art2", [1.434, GF + 1.2, -1.6], [1.434, GF + 2.02, -0.42], 0);
  vase(kit, 1.65, GF + 0.8, -1.5, "#D6156A", 0.16);
  tableLamp(kit, 1.65, GF + 0.8, -0.45, 0.85);
  lamp(ROOM.dining, 1.8, GF + 1.2, -0.45, 2.5);
  plant(kit, 4.75, GF, -3.15, 1.9, 5);
  curtains(kit, 2.1, 4.5, 3.6, GF + 0.02, GF + 2.36, -1);
}

function kitchen(kit: Kit, when: When, lamp: AddLamp) {
  kit.room(ROOM.kitchen);
  when(0.15);
  const green = "#40594F";
  // Tall units with the oven, and the run under the back window.
  cupboards(kit, 5.42, 6.72, -3.1, 0.62, 0.1, 2.3, 2, green, 1);
  kit.look({ color: "#15191A", rough: 0.18, metal: 0.3 }).box("solid", [6.12, GF + 0.95, -2.475], [6.68, GF + 1.5, -2.455], { bevel: 0.006 });
  kit.look(STEEL).bar("solid", [6.17, GF + 1.42, -2.42], [6.63, GF + 1.42, -2.42], 0.009).box("solid", [6.12, GF + 1.5, -2.475], [6.68, GF + 1.58, -2.455]);
  cupboards(kit, 6.74, 9.78, -3.1, 0.6, 0.1, 0.86, 5, green, 1);
  cupboards(kit, 6.0, 9.5, 1.9, 0.6, 0.1, 0.86, 6, green, -1);
  kit.look({ color: "#F0EFEB", rough: 0.22 });
  const top = GF + 0.86;
  kit.box("stone", [6.73, top, -3.1], [7.62, top + 0.035, -2.46], { bevel: 0.006 }).box("stone", [8.38, top, -3.1], [9.8, top + 0.035, -2.46], { bevel: 0.006 }).box("stone", [7.62, top, -2.62], [8.38, top + 0.035, -2.46], { bevel: 0.006 }).box("stone", [7.62, top, -3.1], [8.38, top + 0.035, -2.96], { bevel: 0.006 });
  kit.box("stone", [6.73, top + 0.035, -3.1], [9.8, GF + 1.08, -3.085]);
  kit.box("stone", [5.98, top, 1.26], [9.52, top + 0.035, 1.9], { bevel: 0.006 });
  // Sink and tap.
  kit.look(STEEL).box("solid", [7.62, top - 0.2, -2.96], [8.38, top - 0.19, -2.62]).box("solid", [7.61, top - 0.2, -2.97], [7.62, top + 0.01, -2.61]).box("solid", [8.38, top - 0.2, -2.97], [8.39, top + 0.01, -2.61]).box("solid", [7.61, top - 0.2, -2.97], [8.39, top + 0.01, -2.96]).box("solid", [7.61, top - 0.2, -2.62], [8.39, top + 0.01, -2.61]);
  kit.look(BRASS).bar("solid", [8, top + 0.03, -3.02], [8, top + 0.34, -3.02], 0.013, 0.013, 12);
  let last: V3 = [8, top + 0.34, -3.02];
  for (let i = 1; i <= 8; i++) {
    const t = (i / 8) * Math.PI;
    const next: V3 = [8, top + 0.34 + Math.sin(t) * 0.09, -2.93 - Math.cos(t) * 0.09];
    kit.bar("solid", last, next, 0.013, 0.013, 12);
    last = next;
  }
  kit.bar("solid", last, [8, top + 0.27, -2.84], 0.013).bar("solid", [8.02, top + 0.1, -3.02], [8.1, top + 0.13, -3.02], 0.008);
  // Open shelves with cups and bowls.
  const roll = dice(9);
  for (const y of [GF + 1.38, GF + 1.72]) {
    kit.look({ color: "#FFFFFF", rough: 0.5 }).box("oak", [9.05, y, -3.1], [9.79, y + 0.03, -2.86], { bevel: 0.005, grain: 0 });
    for (let x = 9.13; x < 9.72; x += 0.12) kit.look({ color: ["#EDEAE1", "#5E7A70", "#D9A9A0", "#E3DCCB"][Math.floor(roll() * 4)], rough: 0.35 }).turned("solid", x, y + 0.03, -2.97, roll() > 0.4 ? [[0, 0], [0.028, 0], [0.042, 0.075], [0.038, 0.075], [0.025, 0.008], [0, 0.008]] : [[0, 0], [0.025, 0], [0.052, 0.05], [0.048, 0.05], [0.02, 0.008], [0, 0.008]], 16);
  }
  when(0.25);
  // Island with a hob, three stools and three lamps.
  const [ix0, ix1, iz0, iz1] = [6.9, 8.9, -1.3, -0.42];
  cupboards(kit, ix0 + 0.03, ix1 - 0.03, iz0 + 0.02, iz1 - iz0 - 0.3, 0.1, 0.86, 4, "#E6E3DA", 1);
  kit.look({ color: "#FFFFFF", rough: 0.5 });
  for (let x = ix0 + 0.03; x < ix1 - 0.05; x += 0.06) kit.box("oak", [x, GF + 0.02, iz1 - 0.29], [x + 0.045, GF + 0.86, iz1 - 0.262], { bevel: 0.004, shift: x });
  kit.look({ color: "#F0EFEB", rough: 0.2 }).box("stone", [ix0, top, iz0], [ix1, top + 0.045, iz1], { bevel: 0.008 });
  kit.look({ color: "#111516", rough: 0.12, metal: 0.2 }).box("solid", [7.05, top + 0.045, -1.18], [7.75, top + 0.052, -0.72], { bevel: 0.003 });
  kit.look({ color: "#3A4A4E", rough: 0.35, metal: 0.7 }).turned("solid", 7.24, top + 0.052, -0.98, [[0, 0], [0.1, 0], [0.108, 0.02], [0.108, 0.14], [0.102, 0.14], [0.1, 0.01], [0, 0.01]], 24);
  bowl(kit, 8.35, top + 0.045, -0.85);
  kit.contact(ix0, iz0, ix1, iz1 - 0.2, GF + 0.002, 0.25);
  for (const x of [7.3, 7.9, 8.5]) stool(kit, x, -0.12);
  for (const x of [7.4, 8.4]) {
    pendant(kit, x, GF + 1.6, -0.86, GC, "#D9C08A");
    lamp(ROOM.kitchen, x, GF + 1.48, -0.86, 5);
  }
  ceilingLamp(kit, 6.1, GC, 0.9);
  lamp(ROOM.kitchen, 6.1, GC - 0.35, 0.9, 3);
  // On the front counter: a toaster, boards, herbs.
  kit.look(STEEL).box("solid", [6.25, top + 0.035, 1.55], [6.53, top + 0.21, 1.72], { bevel: 0.03 });
  kit.look({ color: "#FFFFFF", rough: 0.6 }).box("walnut", [9.2, top + 0.035, 1.8], [9.45, top + 0.4, 1.825], { bevel: 0.008 });
  for (const x of [8.7, 8.86, 9.02]) herb(kit, x, top + 0.035, 1.7);
}

function landing(kit: Kit, when: When, lamp: AddLamp) {
  kit.room(ROOM.landing);
  when(0.25);
  rug(kit, "linen", -1.0, -3.2, 0.9, -2.2, FF, "#A9736E");
  plant(kit, -0.9, FF, 3.2, 1.4, 17);
  armchair(kit, 0.35, 2.85, Math.PI, "#7C8F98");
  pendant(kit, 0.83, FF + 1.75, 0.4, FC, "#F1EFE9");
  lamp(ROOM.landing, 0.83, FF + 1.6, 0.4, 5);
  ceilingLamp(kit, -0.2, FC, -2.8);
  lamp(ROOM.landing, -0.2, FC - 0.35, -2.8, 3.5);
  frame(kit, "art3", [-1.186, FF + 1.15, -1.55], [-1.186, FF + 1.95, -0.95], 0);
  frame(kit, "art5", [-1.186, FF + 1.15, -0.65], [-1.186, FF + 1.95, -0.05], 0);
}

function bedroom(kit: Kit, when: When, lamp: AddLamp) {
  kit.room(ROOM.bedroom);
  when(0.3);
  rug(kit, "rug2", -4.6, -1.95, -2.35, 1.35, FF);
  const z = -0.3;
  const [hx, w] = [-5.2, 0.9];
  // Bed: frame, headboard in panels, mattress, duvet that hangs over, four pillows and a throw.
  kit.look({ color: "#FFFFFF", rough: 0.5 }).box("walnut", [hx + 0.08, FF + 0.14, z - w - 0.04], [hx + 2.12, FF + 0.32, z + w + 0.04], { bevel: 0.012, grain: 0 });
  for (const x of [hx + 0.2, hx + 2.0]) for (const s of [-1, 1]) kit.box("walnut", [x - 0.03, FF, z + s * (w - 0.08) - 0.03], [x + 0.03, FF + 0.14, z + s * (w - 0.08) + 0.03]);
  kit.contact(hx + 0.1, z - w, hx + 2.1, z + w, FF + 0.014, 0.28);
  kit.look({ color: "#B98A80", rough: 0.95 });
  for (let i = 0; i < 4; i++) kit.soft("linen", [hx + 0.01, FF + 0.3, z - w - 0.06 + i * 0.48], [hx + 0.13, FF + 1.16, z - w - 0.06 + (i + 1) * 0.48], 7);
  kit.look(CLOTH).soft("linen", [hx + 0.12, FF + 0.3, z - w], [hx + 2.08, FF + 0.56, z + w], 12, 8);
  // The duvet follows a rounded edge and then hangs. `drape` turns a length of cloth into out and down.
  const drape = (over: number, r: number): [number, number] => {
    const bend = (r * Math.PI) / 2;
    return over <= 0 ? [0, 0] : over < bend ? [Math.sin(over / r) * r, (1 - Math.cos(over / r)) * r] : [r, r + over - bend];
  };
  const cloth = (from: number, to: number, hang: number, lift: number, color: string, foot: number, uv: [number, number]) =>
    kit.look({ color, rough: 0.95 }).sheet("linen", 34, 60, (u, v) => {
      const x = from + u * (to - from);
      const s = (v - 0.5) * 2 * (w + hang);
      const [ox, dx] = drape(x - foot, 0.07);
      const [oz, dz] = drape(Math.abs(s) - (w - 0.05), 0.07);
      const down = Math.max(dx, dz);
      const folds = Math.min(1, dz * 4) * Math.sin(x * 15 + Math.sin(x * 5)) * 0.014 * (1 + dz);
      const soft = down > 0.01 ? 0 : Math.sin(x * 8 + s * 2.2) * 0.006 + Math.sin(s * 6.5 + x * 3) * 0.007;
      return [Math.min(x, foot) + ox, FF + 0.6 + lift + soft - down, z + Math.sign(s) * (Math.min(Math.abs(s), w - 0.05) + oz + folds + lift * Math.min(1, dz * 30))];
    }, { from: [hx + 1.1, FF + 0.05, z], uv });
  cloth(hx + 0.74, hx + 2.24, 0.27, 0, "#F6F3EB", hx + 2.04, [3, 5]);
  kit.look({ color: "#EDE8DC", rough: 0.95 }).soft("linen", [hx + 0.62, FF + 0.585, z - w - 0.01], [hx + 0.92, FF + 0.65, z + w + 0.01], 4, 6);
  for (const s of [-0.45, 0.45]) {
    kit.look(CLOTH).soft("linen", [hx + 0.14, FF + 0.54, z + s - 0.36], [hx + 0.62, FF + 0.76, z + s + 0.36], 2.8, 8);
    kit.look({ color: "#8FA39B", rough: 0.95 }).soft("linen", [hx + 0.36, FF + 0.6, z + s - 0.26], [hx + 0.7, FF + 0.84, z + s + 0.26], 2.8, 8);
  }
  cloth(hx + 1.42, hx + 1.86, 0.27, 0.022, "#5C776D", hx + 2.04, [1.2, 6]);
  for (const s of [-1, 1]) {
    const nz = z + s * 1.24;
    kit.look({ color: "#FFFFFF", rough: 0.5 }).box("walnut", [hx + 0.02, FF + 0.2, nz - 0.22], [hx + 0.42, FF + 0.5, nz + 0.22], { bevel: 0.01, grain: 2 });
    kit.look(BRASS).bar("solid", [hx + 0.43, FF + 0.36, nz - 0.05], [hx + 0.43, FF + 0.36, nz + 0.05], 0.007);
    kit.contact(hx + 0.02, nz - 0.22, hx + 0.42, nz + 0.22, FF + 0.004, 0.12);
    tableLamp(kit, hx + 0.2, FF + 0.5, nz, 0.8);
    lamp(ROOM.bedroom, hx + 0.36, FF + 0.88, nz, 4);
  }
  frame(kit, "art4", [hx + 0.014, FF + 1.38, z - 0.62], [hx + 0.014, FF + 2.2, z + 0.62], 0);
  when(0.36);
  // Wardrobe with slatted doors.
  const [wx, wz0, wz1] = [-1.32, -0.75, 1.55];
  kit.look({ color: "#FFFFFF", rough: 0.55 }).box("oak", [wx - 0.56, FF, wz0], [wx, FF + 2.2, wz1], { bevel: 0.008 });
  for (let v = wz0 + 0.02; v < wz1 - 0.04; v += 0.055) kit.box("oak", [wx - 0.585, FF + 0.08, v], [wx - 0.56, FF + 2.16, v + 0.04], { bevel: 0.005, shift: v });
  kit.contact(wx - 0.56, wz0, wx, wz1, FF + 0.004, 0.2);
  armchair(kit, -4.62, 2.75, Math.PI * 0.72, "#C9B79B");
  plant(kit, -1.72, FF, 3.05, 1.35, 23);
  curtains(kit, -4.2, -2.6, 3.6, FF + 0.02, FF + 2.32, -1);
  ceilingLamp(kit, -3.2, FC, 1.9);
  lamp(ROOM.bedroom, -3.2, FC - 0.35, 1.9, 2.5);
}

function study(kit: Kit, when: When, lamp: AddLamp) {
  kit.room(ROOM.study);
  when(0.3);
  kit.look({ color: "#FFFFFF", rough: 0.5 }).box("oak", [2.5, FF + 0.71, 2.85], [4.1, FF + 0.75, 3.55], { bevel: 0.008, grain: 0 });
  kit.look({ color: FRAME, rough: 0.4, metal: 0.4 });
  for (const x of [2.54, 4.06]) for (const z of [2.9, 3.5]) kit.box("solid", [x - 0.015, FF, z - 0.015], [x + 0.015, FF + 0.71, z + 0.015]);
  kit.look({ color: "#2A3032", rough: 0.3, metal: 0.4 }).box("solid", [3.1, FF + 0.75, 3.0], [3.46, FF + 0.765, 3.25], { bevel: 0.004 }).box("solid", [3.1, FF + 0.765, 3.25], [3.46, FF + 1.0, 3.262], { bevel: 0.004 });
  chair(kit, 3.3, 2.5, 0);
  tableLamp(kit, 2.72, FF + 0.75, 3.3, 0.8);
  lamp(ROOM.study, 2.8, FF + 1.15, 3.2, 5);
  bookcase(kit, 5.2, 0.5, 2.0, FF, 2.1, 33, -1);
  rug(kit, "linen", 2.3, 0.9, 4.3, 2.7, FF, "#C7B9A0");
  ceilingLamp(kit, 3.3, FC, 1.6);
  lamp(ROOM.study, 3.3, FC - 0.35, 1.6, 3);
}

function bath(kit: Kit, when: When, lamp: AddLamp) {
  kit.room(ROOM.bath);
  when(0.3);
  // A free-standing tub and a basin on a cupboard.
  kit.look({ color: "#F7F7F4", rough: 0.14 });
  kit.sheet("solid", 36, 10, (u, v) => {
    const t = u * Math.PI * 2;
    const k = 0.78 + v * 0.22;
    return [4.45 + Math.cos(t) * 0.42 * k, FF + v * 0.6, -1.7 + Math.sin(t) * 0.84 * k];
  }, { from: [4.45, FF + 0.3, -1.7] });
  kit.sheet("solid", 36, 8, (u, v) => {
    const t = u * Math.PI * 2;
    const k = 0.95 - v * v * 0.35;
    return [4.45 + Math.cos(t) * 0.42 * k, FF + 0.6 - v * 0.45, -1.7 + Math.sin(t) * 0.84 * k];
  }, { out: [0, 1, 0] });
  cupboards(kit, 1.7, 2.7, -3.6, 0.5, 0.2, 0.8, 2, "#7F958C", 1);
  kit.look({ color: "#F7F7F4", rough: 0.15 }).turned("solid", 2.2, FF + 0.44, -3.33, [[0, 0], [0.12, 0], [0.2, 0.12], [0.19, 0.12], [0.1, 0.02], [0, 0.02]], 28);
  ceilingLamp(kit, 3.2, FC, -1.9);
  lamp(ROOM.bath, 3.2, FC - 0.35, -1.9, 5);
}

/* ---------------------------------------------------------------- furniture */

const ring = (x: number, y: number, z: number, r: number, t: number, u: number, v: number): V3 => {
  const [a, b] = [u * Math.PI * 2, v * Math.PI * 2];
  const k = r + Math.cos(b) * t;
  return [x + Math.sin(b) * t, y + Math.sin(a) * k, z + Math.cos(a) * k];
};
const disc = (x: number, y: number, z: number, r: number, n: number): V3[] => Array.from({ length: n }, (_, i) => [x, y + Math.sin((i / n) * Math.PI * 2) * r, z + Math.cos((i / n) * Math.PI * 2) * r] as V3);

/** A picture on a wall that looks along x. */
function frame(kit: Kit, art: string, lo: V3, hi: V3, mat: number) {
  const x = lo[0];
  const b = 0.022;
  kit.look({ color: "#FFFFFF", rough: 0.75 }).flat(art, [[x + 0.006, lo[1], hi[2]], [x + 0.006, lo[1], lo[2]], [x + 0.006, hi[1], lo[2]], [x + 0.006, hi[1], hi[2]]], [[0, 0], [1, 0], [1, 1], [0, 1]], [1, 0, 0]);
  kit.look({ color: "#FFFFFF", rough: 0.5 });
  const d = 0.022 + mat;
  kit.box("walnut", [x - 0.012, lo[1] - b, lo[2] - b], [x + d, hi[1] + b, lo[2]], { bevel: 0.004 }).box("walnut", [x - 0.012, lo[1] - b, hi[2]], [x + d, hi[1] + b, hi[2] + b], { bevel: 0.004 });
  kit.box("walnut", [x - 0.012, lo[1] - b, lo[2]], [x + d, lo[1], hi[2]], { bevel: 0.004, grain: 2 }).box("walnut", [x - 0.012, hi[1], lo[2]], [x + d, hi[1] + b, hi[2]], { bevel: 0.004, grain: 2 });
}

function rug(kit: Kit, art: string, x0: number, z0: number, x1: number, z1: number, y: number, color = "#FFFFFF") {
  const t = 0.012;
  kit.contact(x0, z0, x1, z1, y + 0.002, 0.05);
  kit.look({ color, rough: 1 });
  const plain = art === "linen";
  const uv: [number, number][] | undefined = plain ? undefined : [[0, 0], [1, 0], [1, 1], [0, 1]];
  kit.flat(art, [[x0, y + t, z1], [x1, y + t, z1], [x1, y + t, z0], [x0, y + t, z0]], uv, [0, 1, 0]);
  kit.look({ color: plain ? color : "#BDB4A2", rough: 1 });
  for (const [a, b] of [[[x0, z1], [x1, z1]], [[x1, z1], [x1, z0]], [[x1, z0], [x0, z0]], [[x0, z0], [x0, z1]]]) kit.flat("linen", [[a[0], y, a[1]], [b[0], y, b[1]], [b[0], y + t, b[1]], [a[0], y + t, a[1]]], undefined, [b[1] - a[1], 0, a[0] - b[0]]);
}

/** Seen from the front, the seat faces +z. */
function sofa(kit: Kit, x: number, z: number, turn: number, width: number, color: string) {
  kit.put(x, GF, z, turn, () => {
    const w = width / 2;
    kit.look({ color: "#FFFFFF", rough: 0.5 });
    for (const s of [-1, 1]) for (const d of [-0.36, 0.38]) kit.bar("walnut", [s * (w - 0.12), 0.14, d], [s * (w - 0.09), 0, d * 1.06], 0.024, 0.015, 10);
    kit.look({ color, rough: 0.95 });
    kit.soft("linen", [-w + 0.02, 0.13, -0.42], [w - 0.02, 0.32, 0.43], 14, 6);
    for (const s of [-1, 1]) kit.soft("linen", [s * w, 0.14, -0.44], [s * (w - 0.17), 0.6, 0.44], 7, 7);
    kit.soft("linen", [-w + 0.05, 0.2, -0.46], [w - 0.05, 0.78, -0.26], 9, 7);
    const seat = (width - 0.36) / 2;
    for (const s of [-1, 1]) {
      kit.soft("linen", [s * 0.004, 0.3, -0.27], [s * seat, 0.47, 0.45], 7, 8);
      kit.soft("linen", [s * 0.006, 0.44, -0.3], [s * seat, 0.86, -0.08], 5, 8);
    }
    kit.look({ color: "#D6A3A0", rough: 0.95 }).soft("linen", [-w + 0.2, 0.46, -0.12], [-w + 0.62, 0.86, 0.07], 3, 8);
    kit.look({ color: "#F1ECE0", rough: 0.95 }).soft("linen", [w - 0.68, 0.46, -0.14], [w - 0.24, 0.84, 0.06], 3, 8);
    kit.contact(-w, -0.42, w, 0.42, 0.016, 0.2);
  });
}

function armchair(kit: Kit, x: number, z: number, turn: number, color: string) {
  const y = kitFloor(kit);
  kit.put(x, y, z, turn, () => {
    kit.look({ color: "#FFFFFF", rough: 0.5 });
    for (const s of [-1, 1]) for (const d of [-0.28, 0.28]) kit.bar("walnut", [s * 0.27, 0.2, d], [s * 0.31, 0, d * 1.15], 0.02, 0.013, 10);
    kit.look({ color, rough: 0.95 });
    kit.soft("linen", [-0.34, 0.18, -0.32], [0.34, 0.33, 0.36], 10, 6);
    kit.soft("linen", [-0.3, 0.3, -0.24], [0.3, 0.46, 0.38], 6, 8);
    // The back wraps round into the arms.
    kit.sheet("linen", 28, 8, (u, v) => {
      const t = (u - 0.5) * Math.PI * 1.25;
      const h = 0.3 + 0.5 * Math.cos(t * 0.62) ** 2;
      return [Math.sin(t) * (0.38 + v * 0.03), 0.22 + v * h, -Math.cos(t) * (0.38 + v * 0.05) + 0.02];
    }, { out: [0, 0, -1], uv: [6, 2] });
    kit.sheet("linen", 28, 8, (u, v) => {
      const t = (u - 0.5) * Math.PI * 1.25;
      const h = 0.3 + 0.5 * Math.cos(t * 0.62) ** 2;
      return [Math.sin(t) * (0.31 + v * 0.02), 0.22 + v * h, -Math.cos(t) * (0.31 + v * 0.04) + 0.02];
    }, { out: [0, 0, 1], uv: [6, 2] });
    kit.sheet("linen", 28, 4, (u, v) => {
      const t = (u - 0.5) * Math.PI * 1.25;
      const h = 0.3 + 0.5 * Math.cos(t * 0.62) ** 2;
      const a = v * Math.PI;
      const r = 0.38 + Math.cos(a) * 0.05;
      return [Math.sin(t) * r, 0.22 + h + Math.sin(a) * 0.035, -Math.cos(t) * (r + 0.01) + 0.02];
    }, { out: [0, 1, 0], uv: [6, 1] });
    // The two ends of the back are rounded off like arms.
    for (const s of [-1, 1]) {
      const t = s * Math.PI * 0.625;
      const h = 0.3 + 0.5 * Math.cos(t * 0.62) ** 2;
      kit.bar("linen", [Math.sin(t) * 0.345, 0.2, -Math.cos(t) * 0.345 + 0.02], [Math.sin(t) * 0.385, 0.22 + h, -Math.cos(t) * 0.395 + 0.02], 0.037, 0.052, 14);
      kit.soft("linen", [Math.sin(t) * 0.385 - 0.053, 0.17 + h, -Math.cos(t) * 0.395 - 0.033], [Math.sin(t) * 0.385 + 0.053, 0.262 + h, -Math.cos(t) * 0.395 + 0.073], 2, 5);
    }
    kit.contact(-0.3, -0.3, 0.3, 0.32, 0.004, 0.18);
  });
}
/** The floor of the current room. */
const kitFloor = (kit: Kit) => (kit.currentRoom >= ROOM.landing ? FF : GF);

function chair(kit: Kit, x: number, z: number, turn: number) {
  kit.put(x, kitFloor(kit), z, turn, () => {
    kit.look({ color: "#FFFFFF", rough: 0.5 });
    for (const s of [-1, 1]) {
      kit.bar("oak", [s * 0.17, 0.44, 0.17], [s * 0.2, 0, 0.21], 0.016, 0.012, 9);
      kit.bar("oak", [s * 0.185, 0.0, -0.22], [s * 0.18, 0.46, -0.18], 0.012, 0.016, 9);
      kit.bar("oak", [s * 0.18, 0.46, -0.18], [s * 0.19, 0.8, -0.25], 0.016, 0.012, 9);
    }
    kit.box("oak", [-0.2, 0.425, -0.2], [0.2, 0.45, 0.2], { bevel: 0.01, grain: 2 });
    kit.sheet("oak", 10, 3, (u, v) => [(u - 0.5) * 0.42, 0.64 + v * 0.17, -0.235 - Math.cos((u - 0.5) * Math.PI) * 0.035 - v * 0.02], { out: [0, 0, 1], uv: [0.4, 0.2] });
    kit.sheet("oak", 10, 3, (u, v) => [(u - 0.5) * 0.42, 0.64 + v * 0.17, -0.255 - Math.cos((u - 0.5) * Math.PI) * 0.035 - v * 0.02], { out: [0, 0, -1], uv: [0.4, 0.2] });
    kit.look({ color: "#8C9A86", rough: 0.95 }).soft("linen", [-0.19, 0.44, -0.18], [0.19, 0.485, 0.19], 6, 5);
    kit.contact(-0.17, -0.17, 0.17, 0.17, 0.003, 0.14);
  });
}

function stool(kit: Kit, x: number, z: number) {
  kit.put(x, GF, z, 0, () => {
    kit.look({ color: FRAME, rough: 0.4, metal: 0.4 });
    for (let i = 0; i < 4; i++) {
      const t = (i + 0.5) * (Math.PI / 2);
      kit.bar("solid", [Math.cos(t) * 0.12, 0.62, Math.sin(t) * 0.12], [Math.cos(t) * 0.2, 0, Math.sin(t) * 0.2], 0.009, 0.009, 8);
      const n = t + Math.PI / 2;
      kit.bar("solid", [Math.cos(t) * 0.176, 0.2, Math.sin(t) * 0.176], [Math.cos(n) * 0.176, 0.2, Math.sin(n) * 0.176], 0.007, 0.007, 6);
    }
    kit.look({ color: "#FFFFFF", rough: 0.45 }).turned("oak", 0, 0.62, 0, [[0, 0], [0.15, 0], [0.17, 0.012], [0.17, 0.03], [0.155, 0.04], [0, 0.034]], 28);
    kit.contact(-0.12, -0.12, 0.12, 0.12, 0.003, 0.12);
  });
}

function coffeeTable(kit: Kit, x: number, z: number) {
  kit.put(x, GF, z, 0, () => {
    kit.look({ color: "#FFFFFF", rough: 0.4 }).turned("walnut", 0, 0.34, 0, [[0, 0], [0.44, 0], [0.46, 0.014], [0.46, 0.03], [0.445, 0.04], [0, 0.04]], 44);
    for (let i = 0; i < 3; i++) {
      const t = (i / 3) * Math.PI * 2 + 0.4;
      kit.bar("walnut", [Math.cos(t) * 0.28, 0.35, Math.sin(t) * 0.28], [Math.cos(t) * 0.36, 0, Math.sin(t) * 0.36], 0.026, 0.017, 12);
    }
    kit.look({ color: "#33504A", rough: 0.6 }).box("solid", [-0.2, 0.38, -0.16], [0.08, 0.402, 0.05], { bevel: 0.002 });
    kit.look({ color: "#E8C9C4", rough: 0.6 }).box("solid", [-0.17, 0.402, -0.13], [0.06, 0.42, 0.03], { bevel: 0.002 });
    kit.look({ color: "#EFEBE1", rough: 0.3 }).turned("solid", 0.2, 0.38, 0.12, [[0, 0], [0.03, 0], [0.042, 0.07], [0.038, 0.07], [0.027, 0.008], [0, 0.008]], 18);
    kit.contact(-0.36, -0.36, 0.36, 0.36, 0.016, 0.22);
  });
}
function sideTable(kit: Kit, x: number, z: number) {
  kit.look({ color: "#FFFFFF", rough: 0.45 }).turned("walnut", x, GF + 0.49, z, [[0, 0], [0.21, 0], [0.22, 0.01], [0.22, 0.022], [0.21, 0.03], [0, 0.03]], 30);
  kit.look({ color: FRAME, rough: 0.4, metal: 0.5 }).bar("solid", [x, GF + 0.02, z], [x, GF + 0.49, z], 0.014, 0.014, 12).turned("solid", x, GF, z, [[0, 0], [0.14, 0], [0.14, 0.012], [0.02, 0.022]], 26);
  kit.contact(x - 0.1, z - 0.1, x + 0.1, z + 0.1, GF + 0.003, 0.14);
}

function tableLamp(kit: Kit, x: number, y: number, z: number, k = 1) {
  kit.look({ color: "#DED8CA", rough: 0.55 }).turned("solid", x, y, z, [[0, 0], ...curve([[0.055 * k, 0], [0.085 * k, 0.06 * k], [0.085 * k, 0.13 * k], [0.03 * k, 0.21 * k], [0.02 * k, 0.24 * k]])], 28);
  kit.look(BRASS).bar("solid", [x, y + 0.22 * k, z], [x, y + 0.3 * k, z], 0.006);
  kit.look(GLOW).turned("solid", x, y + 0.27 * k, z, [[0.155 * k, 0], [0.11 * k, 0.21 * k]], 28).turned("solid", x, y + 0.27 * k, z, [[0.108 * k, 0.21 * k], [0.153 * k, 0]], 28);
}
function floorLamp(kit: Kit, x: number, z: number) {
  kit.look({ color: FRAME, rough: 0.4, metal: 0.6 }).turned("solid", x, GF, z, [[0, 0], [0.15, 0], [0.15, 0.014], [0.012, 0.024]], 28).bar("solid", [x, GF + 0.02, z], [x, GF + 1.5, z], 0.011, 0.011, 12);
  kit.look(GLOW).turned("solid", x, GF + 1.38, z, [[0.2, 0], [0.14, 0.26]], 32).turned("solid", x, GF + 1.38, z, [[0.138, 0.26], [0.198, 0]], 32);
  kit.contact(x - 0.1, z - 0.1, x + 0.1, z + 0.1, GF + 0.003, 0.14);
}
function pendant(kit: Kit, x: number, y: number, z: number, ceiling: number, color: string) {
  const metal = color === "#D9C08A";
  kit.look({ color: FRAME, rough: 0.5 }).bar("solid", [x, y + 0.2, z], [x, ceiling, z], 0.004, 0.004, 6).turned("solid", x, ceiling - 0.02, z, [[0, 0], [0.05, 0], [0.05, 0.02]], 18);
  kit.look(metal ? BRASS : { color, rough: 0.4 }).turned("solid", x, y, z, [...curve([[0.19, 0], [0.175, 0.06], [0.11, 0.14], [0.03, 0.18]], 6), [0.02, 0.22], [0, 0.22]], 40);
  kit.look({ color: "#FFF2DC", rough: 0.6, glow: 0.7 }).turned("solid", x, y, z, curve([[0.186, 0], [0.17, 0.056], [0.105, 0.132], [0.02, 0.17]], 6), 40);
  kit.look(GLOW).turned("solid", x, y + 0.03, z, [[0, 0], [0.035, 0.015], [0.045, 0.05], [0.02, 0.09], [0, 0.1]], 14);
}
function ceilingLamp(kit: Kit, x: number, y: number, z: number) {
  kit.look(BRASS).turned("solid", x, y - 0.03, z, [[0.06, 0], [0.06, 0.03]], 24);
  kit.look(GLOW).turned("solid", x, y - 0.12, z, [[0, 0], [0.06, 0.004], [0.12, 0.04], [0.12, 0.07], [0.06, 0.092], [0, 0.092]], 28);
}

/** A few points become a smooth curve, for shapes that were turned by hand. */
function curve(line: [number, number][], steps = 4): [number, number][] {
  const out: [number, number][] = [];
  for (let i = 0; i + 1 < line.length; i++) {
    const [a, b, c, d] = [line[Math.max(i - 1, 0)], line[i], line[i + 1], line[Math.min(i + 2, line.length - 1)]];
    for (let s = 0; s < steps; s++) {
      const t = s / steps;
      const f = (k: 0 | 1) => 0.5 * (2 * b[k] + (c[k] - a[k]) * t + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * t * t + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * t ** 3);
      out.push([Math.max(0, f(0)), f(1)]);
    }
  }
  out.push(line[line.length - 1]);
  return out;
}

function vase(kit: Kit, x: number, y: number, z: number, color: string, h: number, stems = false) {
  kit.look({ color, rough: 0.35 }).turned("solid", x, y, z, [[0, 0], ...curve([[h * 0.24, 0], [h * 0.4, h * 0.3], [h * 0.36, h * 0.62], [h * 0.16, h * 0.88], [h * 0.2, h]], 5), [h * 0.16, h], [h * 0.12, h * 0.86]], 30);
  if (!stems) return;
  const roll = dice(Math.round(x * 100 + z * 10));
  for (let i = 0; i < 8; i++) {
    const t = roll() * Math.PI * 2;
    const lean = 0.05 + roll() * 0.14;
    const tip: V3 = [x + Math.cos(t) * lean, y + h + 0.18 + roll() * 0.22, z + Math.sin(t) * lean];
    kit.look({ color: "#5F7A4C", rough: 0.8 }).bar("solid", [x, y + h * 0.8, z], tip, 0.003, 0.002, 5);
    for (let k = 0; k < 5; k++) {
      const f = 0.45 + k * 0.13;
      leaf(kit, [x + (tip[0] - x) * f, y + h * 0.8 + (tip[1] - y - h * 0.8) * f, z + (tip[2] - z) * f], t + k * 2.4, 0.075, 0.032, 0.5, "#7C9A6B");
    }
  }
}
function candle(kit: Kit, x: number, y: number, z: number, h: number) {
  kit.look({ color: "#F4EEDF", rough: 0.6 }).turned("solid", x, y, z, [[0, 0], [0.032, 0], [0.032, h], [0, h]], 18);
  kit.look(GLOW).turned("solid", x, y + h, z, [[0, 0], [0.007, 0.012], [0, 0.04]], 8);
}
function bowl(kit: Kit, x: number, y: number, z: number) {
  kit.look({ color: "#F1EDE3", rough: 0.35 }).turned("solid", x, y, z, [[0, 0], [0.07, 0], [0.16, 0.07], [0.175, 0.1], [0.165, 0.1], [0.15, 0.07], [0.06, 0.015], [0, 0.015]], 32);
  const roll = dice(4);
  for (let i = 0; i < 6; i++) {
    const t = (i / 6) * Math.PI * 2;
    kit.look({ color: ["#E9B94A", "#DD8B3A", "#E9C65A"][i % 3], rough: 0.5 }).turned("solid", x + Math.cos(t) * 0.075, y + 0.045 + roll() * 0.02, z + Math.sin(t) * 0.075, [[0, 0], [0.026, 0.008], [0.038, 0.036], [0.026, 0.064], [0, 0.072]], 14);
  }
}
function herb(kit: Kit, x: number, y: number, z: number) {
  kit.look({ color: "#B9694A", rough: 0.8 }).turned("solid", x, y, z, [[0, 0], [0.042, 0], [0.055, 0.09], [0.05, 0.09], [0.045, 0.075], [0, 0.075]], 18);
  const roll = dice(Math.round(x * 77));
  for (let i = 0; i < 22; i++) {
    const t = roll() * Math.PI * 2;
    const r = roll() * 0.05;
    leaf(kit, [x + Math.cos(t) * r, y + 0.09 + roll() * 0.1, z + Math.sin(t) * r], t, 0.055, 0.028, 0.6, i % 2 ? "#5E8A46" : "#7AA35A");
  }
}

/** One curved leaf. It grows from `from`, in the direction `turn`, and bends down by `droop`. */
function leaf(kit: Kit, from: V3, turn: number, length: number, width: number, droop: number, color: string) {
  const [c, s] = [Math.cos(turn), Math.sin(turn)];
  kit.look({ color, rough: 0.5 }).sheet("foliage", 2, 4, (u, v) => {
    const w = (u - 0.5) * width * Math.sin(Math.PI * Math.min(0.999, v * 0.92 + 0.06)) * 2;
    const reach = v * length;
    const y = Math.sin(v * 1.7) * length * 0.35 * (1 - droop) - v * v * length * droop * 0.7 + Math.abs(u - 0.5) * width * 0.35;
    return [from[0] + c * reach - s * w, from[1] + y, from[2] + s * reach + c * w];
  }, { out: [0, 1, 0] });
}
function plant(kit: Kit, x: number, y: number, z: number, h: number, seed: number) {
  const roll = dice(seed);
  kit.look({ color: seed % 2 ? "#E7E2D6" : "#B8B4AA", rough: 0.7 }).turned("solid", x, y, z, [[0, 0], [0.13, 0], [0.18, 0.12], [0.185, 0.3], [0.165, 0.3], [0.16, 0.26], [0, 0.26]], 28);
  kit.look({ color: "#3A2C20", rough: 1 }).turned("solid", x, y + 0.262, z, [[0.162, 0], [0, 0.004]], 20);
  kit.contact(x - 0.12, z - 0.12, x + 0.12, z + 0.12, y + 0.003, 0.16);
  const stems = 3;
  for (let k = 0; k < stems; k++) {
    const t0 = (k / stems) * Math.PI * 2 + roll();
    const top: V3 = [x + Math.cos(t0) * 0.16, y + h * (0.72 + k * 0.1), z + Math.sin(t0) * 0.16];
    const root: V3 = [x + Math.cos(t0) * 0.03, y + 0.25, z + Math.sin(t0) * 0.03];
    kit.look({ color: "#6B5238", rough: 0.9 }).bar("solid", root, top, 0.014, 0.007, 7);
    for (let i = 0; i < 15; i++) {
      const f = 0.3 + (i / 15) * 0.74;
      const at: V3 = [root[0] + (top[0] - root[0]) * f, root[1] + (top[1] - root[1]) * f, root[2] + (top[2] - root[2]) * f];
      const size = (0.2 + roll() * 0.12) * (1.15 - f * 0.35) * (h / 1.75);
      leaf(kit, at, i * 2.4 + t0, size, size * 0.52, 0.25 + roll() * 0.4, ["#3F6B3C", "#4F7D45", "#345C36"][i % 3]);
    }
  }
}

/** Shelves full of books, against a wall that faces `side`. */
function bookcase(kit: Kit, x: number, z0: number, z1: number, y: number, h: number, seed: number, side: 1 | -1 = -1) {
  const d = 0.3 * side;
  const roll = dice(seed);
  kit.look({ color: "#FFFFFF", rough: 0.5 });
  kit.box("walnut", [x, y, z0], [x + d, y + h, z0 + 0.03], { bevel: 0.004 }).box("walnut", [x, y, z1 - 0.03], [x + d, y + h, z1], { bevel: 0.004 });
  kit.box("walnut", [x, y, z0], [x + d * 0.04, y + h, z1]);
  const mids = Math.max(1, Math.round((z1 - z0) / 0.9));
  for (let i = 1; i < mids; i++) kit.box("walnut", [x, y, z0 + ((z1 - z0) * i) / mids - 0.012], [x + d * 0.98, y + h, z0 + ((z1 - z0) * i) / mids + 0.012]);
  const rows = 6;
  const colors = ["#33504A", "#E9E1CF", "#C98F86", "#2C3E57", "#B9A57F", "#8FA39B", "#D9D5CA", "#7A3F4A", "#E0B75A", "#5F6E74"];
  for (let r = 0; r <= rows; r++) {
    const sy = y + 0.06 + (r * (h - 0.09)) / rows;
    kit.look({ color: "#FFFFFF", rough: 0.5 }).box("walnut", [x, sy, z0 + 0.03], [x + d, sy + 0.025, z1 - 0.03], { bevel: 0.004, grain: 2 });
    if (r === rows) break;
    let z = z0 + 0.045;
    const room = (h - 0.09) / rows - 0.05;
    while (z < z1 - 0.1) {
      const kind = roll();
      if (kind < 0.1) {
        z += 0.16 + roll() * 0.16;
        continue;
      }
      if (kind < 0.16) {
        const s = room * (0.45 + roll() * 0.3);
        if (z + s > z1 - 0.05) break;
        vase(kit, x + d * 0.5, sy + 0.025, z + s * 0.5, colors[Math.floor(roll() * colors.length)], s);
        z += s + 0.05;
        continue;
      }
      const w = 0.018 + roll() * 0.032;
      const bh = room * (0.62 + roll() * 0.33);
      const near = Array.from({ length: mids - 1 }, (_, i) => z0 + ((z1 - z0) * (i + 1)) / mids).some((m) => z < m + 0.014 && z + w > m - 0.014);
      if (near) {
        z += 0.03;
        continue;
      }
      kit.look({ color: colors[Math.floor(roll() * colors.length)], rough: 0.75 }).shade(0.8 + roll() * 0.35).box("solid", [x + d * 0.1, sy + 0.025, z], [x + d * (0.72 + roll() * 0.12), sy + 0.025 + bh, z + w], { bevel: 0.002 });
      z += w + 0.0015;
    }
  }
  kit.contact(Math.min(x, x + d), z0, Math.max(x, x + d), z1, y + 0.003, 0.18);
}

function sideboard(kit: Kit, x: number, z0: number, z1: number) {
  kit.look({ color: "#FFFFFF", rough: 0.48 }).box("walnut", [x, GF + 0.2, z0], [x + 0.42, GF + 0.8, z1], { bevel: 0.01, grain: 2 });
  const n = 3;
  for (let i = 0; i < n; i++) {
    const [a, b] = [z0 + 0.03 + ((z1 - z0 - 0.06) * i) / n, z0 + 0.03 + ((z1 - z0 - 0.06) * (i + 1)) / n];
    kit.box("walnut", [x + 0.42, GF + 0.23, a + 0.004], [x + 0.438, GF + 0.77, b - 0.004], { bevel: 0.005, shift: i * 0.4 });
    kit.look(BRASS).bar("solid", [x + 0.448, GF + 0.62, b - 0.06], [x + 0.448, GF + 0.72, b - 0.06], 0.006).look({ color: "#FFFFFF", rough: 0.48 });
  }
  for (const z of [z0 + 0.12, z1 - 0.12]) for (const d of [0.06, 0.36]) kit.bar("walnut", [x + d, GF + 0.2, z], [x + d, GF, z], 0.02, 0.013, 10);
  kit.contact(x, z0, x + 0.42, z1, GF + 0.003, 0.2);
}

/** A run of kitchen cupboards with framed doors. `side` 1 opens towards +z. */
function cupboards(kit: Kit, x0: number, x1: number, back: number, depth: number, y0: number, y1: number, doors: number, color: string, side: 1 | -1) {
  const y = kitFloor(kit);
  const front = back + depth * side;
  kit.look({ color, rough: 0.5 }).box("solid", [x0, y + y0, back], [x1, y + y1, front - 0.02 * side], { bevel: 0.002 });
  kit.look({ color: "#1C2322", rough: 0.8 }).box("solid", [x0 + 0.01, y, back], [x1 - 0.01, y + y0, front - 0.07 * side]);
  const w = (x1 - x0) / doors;
  for (let i = 0; i < doors; i++) {
    const [a, b] = [x0 + i * w + 0.003, x0 + (i + 1) * w - 0.003];
    const [lo, hi] = [y + y0 + 0.003, y + y1 - 0.004];
    const [z0, z1] = [front - 0.02 * side, front - 0.004 * side];
    const f = 0.062;
    kit.look({ color, rough: 0.46 });
    kit.box("solid", [a, lo, z0], [b, hi, z1 - 0.006 * side]);
    kit.box("solid", [a, lo, z0], [a + f, hi, z1 + 0.004 * side], { bevel: 0.003 }).box("solid", [b - f, lo, z0], [b, hi, z1 + 0.004 * side], { bevel: 0.003 });
    kit.box("solid", [a + f, lo, z0], [b - f, lo + f, z1 + 0.004 * side], { bevel: 0.003 }).box("solid", [a + f, hi - f, z0], [b - f, hi, z1 + 0.004 * side], { bevel: 0.003 });
    const hx = i % 2 ? a + 0.03 : b - 0.03;
    const hy = y1 > 1.5 ? y + 1.05 : hi - 0.18;
    kit.look(BRASS).bar("solid", [hx, hy, z1 + 0.03 * side], [hx, hy + 0.12, z1 + 0.03 * side], 0.0055).bar("solid", [hx, hy + 0.015, z1], [hx, hy + 0.015, z1 + 0.03 * side], 0.004, 0.004, 6).bar("solid", [hx, hy + 0.105, z1], [hx, hy + 0.105, z1 + 0.03 * side], 0.004, 0.004, 6);
  }
  kit.contact(x0, Math.min(back, front), x1, Math.max(back, front), y + 0.003, 0.16);
}

/** A pole with a gathered curtain at each end of a window. `side` points into the room. */
function curtains(kit: Kit, a: number, b: number, z: number, y0: number, y1: number, side: 1 | -1) {
  const d = z + 0.1 * side;
  kit.look(BRASS).bar("solid", [a - 0.42, y1 + 0.02, d], [b + 0.42, y1 + 0.02, d], 0.011, 0.011, 10);
  for (const [x0, x1] of [[a - 0.38, a + 0.02], [b - 0.02, b + 0.38]])
    kit.look({ color: "#EFEAE0", rough: 0.95 }).sheet("curtain", 48, 6, (u, v) => {
      const t = u * Math.PI * 2 * 6;
      const open = 0.75 + (1 - v) * 0.3;
      return [x0 + (x1 - x0) * (0.5 + (u - 0.5) * open), y0 + v * (y1 - y0), d + Math.sin(t) * 0.032 * (1.15 - v * 0.35) + Math.sin(u * 9) * 0.008];
    }, { out: [0, 0.0001, side], uv: [3, 6] });
}
