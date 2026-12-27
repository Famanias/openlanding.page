import { dice, type Kit } from "./kit";
import { MAIN, OUTER, WALL_TOP, WING, without, type Span, type Wall } from "./plan";
import { onWall } from "./shell";

export type CladdingStyle = "lap" | "batten" | "brick" | "cedar";
export const CLADDINGS: Record<CladdingStyle, { name: string; swatch: string }> = {
  lap: { name: "White lap", swatch: "#EDEEE8" },
  batten: { name: "Spruce batten", swatch: "#2E4A40" },
  brick: { name: "Brick", swatch: "#B0674E" },
  cedar: { name: "Cedar", swatch: "#C68A54" },
};
export const CLADDING_STYLES = Object.keys(CLADDINGS) as CladdingStyle[];

/** Boards start on the plinth. Where the wing meets the main house there's no outside wall below its ceiling. */
function panels(w: Wall): Span[] {
  const base = 0.2;
  if (w.id !== "right") return [{ a: w.a, b: w.b, y0: base, y1: w.y1 }];
  return [
    { a: MAIN.z0, b: WING.z0, y0: base, y1: w.y1 },
    { a: WING.z0, b: WING.z1, y0: 3.0, y1: w.y1 },
    { a: WING.z1, b: MAIN.z1, y0: base, y1: w.y1 },
  ];
}
/** The frames of windows and doors cover the edge of the boards by this much. */
const LIP = 0.02;

/**
 * One cladding for all outside walls, piece by piece. The boards run past the roof on purpose: the
 * same formula that shapes the roof cuts them off in the shader, so they fit every roof exactly.
 * Returns the metres of board, up to the eaves.
 */
export function buildCladding(kit: Kit, style: CladdingStyle) {
  const roll = dice(style.length * 97 + 5);
  const material = `clad-${style}`;
  let metres = 0;
  kit.arrive(-10);
  for (const w of OUTER) {
    kit.room(w.wing ? -1 : 0);
    const at = onWall(w);
    const holes = w.openings.map((o) => ({ a: o.a + LIP, b: o.b - LIP, y0: o.y0, y1: o.y1 - LIP }));
    const level = w.wing ? WALL_TOP[1] - 2.6 : WALL_TOP[0] - 5;
    const count = (p: Span, run: number) => {
      if (p.y0 < level) metres += run;
    };
    // Outside corners: one of the two walls carries the corner board.
    const corner = style === "brick" ? 0.06 : 0.055;
    for (const area of panels(w)) {
      const freeA = area.a === w.a && !(w.wing && w.along === "x");
      const freeB = area.b === w.b;
      const full = { ...area, a: area.a - (freeA && w.along === "x" ? corner : 0), b: area.b + (freeB && w.along === "x" ? corner : 0) };
      if (style === "lap") {
        const h = 0.165;
        for (let y = area.y0, r = 0; y < area.y1; y += h, r++)
          for (const p of without({ a: area.a, b: area.b, y0: y, y1: y + h }, holes)) {
            const joints = [p.a];
            for (let a = p.a + 2.2 + roll() * 1.6; a < p.b - 0.8; a += 2.6 + roll()) joints.push(a);
            joints.push(p.b);
            for (let i = 0; i + 1 < joints.length; i++) {
              const [a, b] = [joints[i], joints[i + 1]];
              const depth = (v: number) => 0.04 - ((v - y) / h) * 0.03;
              kit.look({ color: "#F0F1EB", rough: 0.62 }).shade(0.955 + roll() * 0.045);
              const lean = [0, 0.14, 1];
              const out = w.out as number;
              const n = w.along === "x" ? ([0, lean[1], out] as const) : ([out, lean[1], 0] as const);
              const down = w.along === "x" ? ([0, -1, out * 0.1] as const) : ([out * 0.1, -1, 0] as const);
              kit.flat(material, [at(a, p.y0, depth(p.y0)), at(b, p.y0, depth(p.y0)), at(b, p.y1, depth(p.y1)), at(a, p.y1, depth(p.y1))], undefined, n);
              kit.flat(material, [at(a, p.y0, 0), at(b, p.y0, 0), at(b, p.y0, depth(p.y0)), at(a, p.y0, depth(p.y0))], undefined, down);
              count(p, b - a);
            }
          }
      } else if (style === "batten") {
        kit.look({ color: "#2C463C", rough: 0.68 });
        for (let a = full.a; a < full.b - 0.01; a += 0.8)
          for (const p of without({ a, b: Math.min(a + 0.8, full.b), y0: area.y0, y1: area.y1 }, holes)) {
            kit.look({ color: "#2F4A40", rough: 0.68 }).shade(0.94 + roll() * 0.12);
            kit.box(material, at(p.a, p.y0, 0), at(p.b, p.y1, 0.022), { shift: a });
            count(p, 0);
          }
        for (let a = full.a + 0.02; a <= full.b; a += 0.4)
          for (const p of without({ a: a - 0.024, b: a + 0.024, y0: area.y0, y1: area.y1 }, holes)) {
            if (p.b - p.a < 0.02) continue;
            kit.look({ color: "#35534A", rough: 0.66 }).box(material, at(p.a, p.y0, 0.02), at(p.b, p.y1, 0.05), { bevel: 0.006, shift: a });
            count(p, Math.min(p.y1, level) - p.y0);
          }
      } else if (style === "brick") {
        kit.look({ color: "#FFFFFF", rough: 0.9 });
        for (let a = full.a; a < full.b - 0.01; a += 0.9)
          for (let y = area.y0; y < area.y1; y += 0.9)
            for (const p of without({ a, b: Math.min(a + 0.9, full.b), y0: y, y1: Math.min(y + 0.9, area.y1) }, holes)) {
              kit.box(material, at(p.a, p.y0, 0), at(p.b, p.y1, 0.06));
              if (p.y0 < level) metres += (p.b - p.a) * (p.y1 - p.y0);
            }
        // A row of upright bricks over each opening.
        for (const o of w.openings) {
          if (o.kind === "gap") continue;
          for (let a = o.a - 0.06, i = 0; a < o.b + 0.03; a += 0.075, i++) {
            const [a0, a1, y0, y1] = [a + 0.005, a + 0.07, o.y1 + 0.03, o.y1 + 0.245];
            // One brick of the picture, turned upright.
            const [u, v] = [0.012 + (i % 4) * 0.25, 0.932];
            kit.look({ color: "#FFFFFF", rough: 0.9 }).shade(0.78 + roll() * 0.24);
            kit.flat(material, [at(a0, y0, 0.067), at(a1, y0, 0.067), at(a1, y1, 0.067), at(a0, y1, 0.067)], [[u, v], [u, v + 0.058], [u + 0.215, v + 0.058], [u + 0.215, v]], w.along === "x" ? [0, 0, w.out] : [w.out, 0, 0]);
          }
        }
      } else {
        for (let a = full.a; a < full.b - 0.005; a += 0.135)
          for (const p of without({ a: a + 0.004, b: Math.min(a + 0.131, full.b), y0: area.y0, y1: area.y1 }, holes)) {
            if (p.b - p.a < 0.012) continue;
            kit.look({ color: "#CFA477", rough: 0.75 }).shade(0.62 + roll() * 0.42).box(material, at(p.a, p.y0, 0.012), at(p.b, p.y1, 0.04), { bevel: 0.005, shift: roll() * 5 });
            count(p, Math.min(p.y1, level) - p.y0);
          }
        kit.look({ color: "#33251A", rough: 1 });
        for (const p of without(full, holes)) kit.box(material, at(p.a, p.y0, 0), at(p.b, p.y1, 0.012));
      }
      // Corner boards close the ends.
      if (style === "lap")
        for (const [a, free] of [[area.a, freeA], [area.b, freeB]] as const) {
          if (!free) continue;
          const s = a === area.a ? 1 : -1;
          kit.look({ color: "#F4F5F0", rough: 0.55, metal: 0.02 }).box(material, at(a - s * (w.along === "x" ? 0.045 : 0), area.y0, 0), at(a + s * 0.1, area.y1, 0.045), { bevel: 0.006 });
        }
    }
  }
  kit.room(0);
  return metres;
}
