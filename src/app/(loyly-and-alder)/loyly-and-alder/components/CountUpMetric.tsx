'use client';

import React, { useEffect, useRef, useState } from 'react';

interface CountUpMetricProps {
  value: number;
  decimals?: number;
  suffix?: string;
  prefix?: string;
  durationMs?: number;
  className?: string;
}

export function CountUpMetric({
  value,
  decimals = 0,
  suffix = '',
  prefix = '',
  durationMs = 950,
  className = '',
}: CountUpMetricProps) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const [displayValue, setDisplayValue] = useState(value);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) {
      setDisplayValue(value);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true;
          const start = performance.now();
          const startVal = value < 0 ? 0 : Math.max(0, value * 0.25);

          const tick = (now: number) => {
            const elapsed = now - start;
            const progress = Math.min(1, elapsed / durationMs);
            // cubic-bezier-like easeOutExpo feel
            const eased = 1 - Math.pow(1 - progress, 3);
            setDisplayValue(startVal + (value - startVal) * eased);
            if (progress < 1) {
              requestAnimationFrame(tick);
            } else {
              setDisplayValue(value);
            }
          };

          requestAnimationFrame(tick);
          observer.disconnect();
        }
      },
      { threshold: 0.35 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [value, durationMs]);

  const formattedFinal = `${prefix}${value.toFixed(decimals)}${suffix}`;
  const formattedLive = `${prefix}${displayValue.toFixed(decimals)}${suffix}`;

  return (
    <span ref={ref} className={`tabular-nums ${className}`}>
      <span className="sr-only">{formattedFinal}</span>
      <span aria-hidden="true">{formattedLive}</span>
    </span>
  );
}
