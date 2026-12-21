"use client";

import { useEffect, useState } from "react";
import { useInView } from "./useInView";
import { useReducedMotion } from "./useReducedMotion";

export function CountUp({
  target,
  suffix = "",
  durationMs = 700,
}: {
  target: number;
  suffix?: string;
  durationMs?: number;
}) {
  const { ref, inView } = useInView<HTMLSpanElement>(0.2);
  const reduced = useReducedMotion();
  const [display, setDisplay] = useState(target);

  useEffect(() => {
    if (!inView || reduced) {
      setDisplay(target);
      return;
    }

    let raf = 0;
    const start = performance.now();

    function step(now: number) {
      const t = Math.min(1, (now - start) / durationMs);
      const eased = 1 - Math.pow(1 - t, 3);
      setDisplay(Math.round(target * eased));
      if (t < 1) {
        raf = requestAnimationFrame(step);
      }
    }

    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [inView, reduced, target, durationMs]);

  return (
    <span ref={ref} className="tabular-nums">
      <span aria-hidden="true">
        {display}
        {suffix}
      </span>
      <span className="mc-sr-only">
        {target}
        {suffix}
      </span>
    </span>
  );
}
