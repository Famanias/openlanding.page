"use client";

import { useEffect, useState } from "react";
import { easeOutExpo } from "./math";
import { useInView } from "./useInView";
import { useReducedMotion } from "./useReducedMotion";

type CountUpProps = { value: number; className?: string; durationMs?: number };

export function CountUp({ value, className, durationMs = 900 }: CountUpProps) {
  const { ref, inView } = useInView<HTMLSpanElement>({ once: true, rootMargin: "0px 0px -8% 0px" });
  const reduced = useReducedMotion();
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    if (!inView || reduced || value === 0) return;
    let raf = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / durationMs);
      setDisplay(Math.round(value * easeOutExpo(t)));
      if (t < 1) raf = requestAnimationFrame(tick);
      else setDisplay(value);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [durationMs, inView, reduced, value]);

  return (
    <span ref={ref} className={`cin-countup ${className ?? ""}`}>
      <span className="cin-sr-only">{value}</span>
      <span aria-hidden="true">{reduced ? value : display}</span>
    </span>
  );
}
