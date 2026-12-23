"use client";

import { useEffect, useRef, useState } from "react";
import { easeOutExpo, lerp } from "./math";
import { useReducedMotion } from "./useReducedMotion";

const DURATION = 420;

/** Tweens between values by writing text directly. Decorative: pair it with a readable value for screen readers. */
export function RollingNumber({ value, format }: { value: number; format: (n: number) => string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const shown = useRef(value);
  const reduced = useReducedMotion();
  // React renders the first value only; the effect writes every later one.
  const [initial] = useState(() => format(value));

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const from = shown.current;
    if (reduced || from === value) {
      shown.current = value;
      el.textContent = format(value);
      return;
    }
    let frame = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const t = Math.min(1, Math.max(0, now - start) / DURATION);
      shown.current = lerp(from, value, easeOutExpo(t));
      el.textContent = format(shown.current);
      if (t < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [value, format, reduced]);

  return <span ref={ref} aria-hidden="true">{initial}</span>;
}
