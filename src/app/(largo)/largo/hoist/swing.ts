/** A damped pendulum, in degrees. The load swings when scroll speed changes, not while it is steady. */
export type Swing = { angle: number; velocity: number };

export const STIFFNESS = 13;
export const DAMPING = 1.5;
export const MAX_ANGLE = 7;
const STEP = 1 / 120;

export function stepSwing(state: Swing, seconds: number, push = 0): Swing {
  let { angle } = state;
  let velocity = state.velocity + push;
  // Fixed sub-steps, so 60 Hz, 120 Hz and a dropped frame all give the same swing.
  let left = Math.min(0.1, Math.max(0, seconds));
  while (left > 1e-6) {
    const dt = Math.min(STEP, left);
    velocity += (-STIFFNESS * angle - DAMPING * velocity) * dt;
    angle += velocity * dt;
    left -= dt;
  }
  if (Math.abs(angle) > MAX_ANGLE) {
    angle = Math.sign(angle) * MAX_ANGLE;
    velocity *= 0.4;
  }
  return { angle, velocity };
}

export function isStill({ angle, velocity }: Swing): boolean {
  return Math.abs(angle) < 0.01 && Math.abs(velocity) < 0.02;
}
