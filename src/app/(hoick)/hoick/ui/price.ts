import type { CladdingStyle } from "../house/cladding";
import { FLOOR_AREA, MAIN, OUTER, WING, EAVE } from "../house/plan";
import { roofArea, type RoofState, type RoofStyle } from "../house/roof";
import type { CoveringStyle } from "../house/roofing";

/** Demo prices in dollars. Quantities come from the model, the rates are made up. */
const PER_FOOT = 168;
const COVER_RATE: Record<CoveringStyle, number> = { shingle: 92, metal: 164, clay: 189 };
const WALL_RATE: Record<CladdingStyle, number> = { lap: 88, batten: 104, brick: 212, cedar: 176 };
const SHAPE_COST: Record<RoofStyle, number> = { gable: 0, hip: 4800, barn: 6900, shed: 2600, butterfly: 9400 };

/** Outside walls up to the eaves, without the openings, in square metres. */
export const WALL_AREA = OUTER.reduce((sum, w) => {
  const height = (w.wing ? EAVE[1] : EAVE[0]) - 0.2;
  const shared = w.id === "right" ? (WING.z1 - WING.z0) * 2.8 : 0;
  return sum + (w.b - w.a) * height - shared - w.openings.filter((o) => o.kind !== "gap").reduce((s, o) => s + (o.b - o.a) * (o.y1 - o.y0), 0);
}, 0);
export const BRICKS = Math.round((WALL_AREA + (MAIN.z1 - MAIN.z0) * 2) * 59);

export function priceOf(style: RoofStyle, roof: RoofState, covering: CoveringStyle, cladding: CladdingStyle) {
  const total = FLOOR_AREA * PER_FOOT + roofArea(roof) * COVER_RATE[covering] + WALL_AREA * WALL_RATE[cladding] + SHAPE_COST[style];
  return Math.round(total / 100) * 100;
}
export const dollars = (n: number) => `$${n.toLocaleString("en-US")}`;
