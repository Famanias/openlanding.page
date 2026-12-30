import { getHostScrollY, scrollToHostY } from "../motion/hostScroll";

/** The conveyor: pulls the page along at a steady speed, like a car in neutral. Any input from the visitor stops it. */
const STOPPERS = ["wheel", "touchstart", "pointerdown", "keydown"] as const;

export function pull(to: number, seconds: number): () => void {
  const from = getHostScrollY();
  const start = performance.now();
  let raf = 0;
  const stop = () => {
    cancelAnimationFrame(raf);
    STOPPERS.forEach((name) => window.removeEventListener(name, stop));
  };
  const step = (now: number) => {
    const t = Math.min(1, (now - start) / (seconds * 1000));
    scrollToHostY(from + (to - from) * conveyorEase(t), "instant");
    if (t < 1) raf = requestAnimationFrame(step);
    else stop();
  };
  raf = requestAnimationFrame(step);
  STOPPERS.forEach((name) => window.addEventListener(name, stop, { passive: true }));
  return stop;
}

/** Straight, with a soft first and last tenth. */
export function conveyorEase(t: number): number {
  const r = 0.1;
  const peak = 1 / (1 - r);
  if (t < r) return (peak * t * t) / (2 * r);
  if (t > 1 - r) return 1 - (peak * (1 - t) ** 2) / (2 * r);
  return peak * (t - r / 2);
}
