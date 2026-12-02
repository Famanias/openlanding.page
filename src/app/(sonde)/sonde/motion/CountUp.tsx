"use client";

import { useEffect, useState } from "react";
import { easeOutExpo } from "./math";
import { useInView } from "./useInView";
import { useReducedMotion } from "./useReducedMotion";

type CountUpProps = {
  value: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  durationMs?: number;
  className?: string;
};

function formatNumber(n: number, decimals: number): string {
  return decimals > 0 ? n.toFixed(decimals) : Math.round(n).toLocaleString("en-US");
}

export function CountUp({
  value,
  decimals = 0,
  prefix = "",
  suffix = "",
  durationMs = 950,
  className,
}: CountUpProps) {
  const { ref, inView } = useInView<HTMLSpanElement>({ once: true, rootMargin: "0px 0px -8% 0px" });
  const reduced = useReducedMotion();
  const [displayValue, setDisplayValue] = useState(value);

  useEffect(() => {
    if (!inView || reduced || value === 0) return;

    let rafId = 0;
    const start = performance.now();

    const step = (now: number) => {
      const progress = Math.min(1, (now - start) / durationMs);
      const eased = easeOutExpo(progress);
      setDisplayValue(value * eased);
      if (progress < 1) {
        rafId = window.requestAnimationFrame(step);
      } else {
        setDisplayValue(value);
      }
    };

    rafId = window.requestAnimationFrame(step);
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [durationMs, inView, reduced, value]);

  const finalText = `${prefix}${formatNumber(value, decimals)}${suffix}`;
  const liveText = `${prefix}${formatNumber(reduced ? value : displayValue, decimals)}${suffix}`;

  return (
    <span ref={ref} className={`snd-countup ${className ?? ""}`}>
      <span className="snd-sr-only">{finalText}</span>
      <span aria-hidden="true">{liveText}</span>
    </span>
  );
}
