import { STEP_PITCH } from "../savings/plan";
import type { Point } from "./press";
import type { StoryFrame } from "./story";

export type StoryView = { frame: StoryFrame; dot: Point; centre: Point; radius: number; portrait: boolean };
export type PickedView = { x: number; y: number; what: string; cents: number; shown: boolean };

/**
 * What the sections tell the press, and what the press tells the sections.
 * It lives outside React so scrolling and pointer moves never re-render anything.
 */
export const stage = {
  goal: 0,
  lastGoal: 0,
  goalAt: -1e9,
  pitch: STEP_PITCH[0] as number,
  ripples: [] as (Point & { at: number })[],
  /** Asks for a different dot to be picked in the "every dot" section. */
  pickAnother: 0,
  /** When the visitor's first dot was dropped, or 0. */
  droppedAt: 0,
  onStory: null as ((view: StoryView) => void) | null,
  onPicked: null as ((view: PickedView) => void) | null,

  setGoal(index: number) {
    if (index === this.goal) return;
    this.lastGoal = this.goal;
    this.goal = index;
    this.goalAt = performance.now();
  },
  setStep(index: number) {
    this.pitch = STEP_PITCH[index];
  },
  ripple(x: number, y: number) {
    this.ripples.push({ x, y, at: performance.now() });
    if (this.ripples.length > 3) this.ripples.shift();
  },
  drop() {
    this.droppedAt = performance.now();
  },
};
