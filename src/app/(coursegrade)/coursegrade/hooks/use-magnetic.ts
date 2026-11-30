'use client';

import { useCallback, useRef } from 'react';

/**
 * Magnetic pointer pull (±maxPx) via rAF-throttled CSS custom properties (--mx, --my).
 * Uses event.currentTarget directly so no external ref is required.
 */
export function useMagnetic<T extends HTMLElement>(maxPx = 10) {
  const rafRef = useRef<number>(0);

  const onMouseMove = useCallback(
    (e: React.MouseEvent<T>) => {
      if (typeof window === 'undefined') return;
      if (
        !window.matchMedia('(hover: hover) and (pointer: fine)').matches ||
        window.matchMedia('(prefers-reduced-motion: reduce)').matches
      ) {
        return;
      }
      const el = e.currentTarget;
      const rect = el.getBoundingClientRect();
      const relX = (e.clientX - rect.left) / rect.width - 0.5;
      const relY = (e.clientY - rect.top) / rect.height - 0.5;
      const mx = Math.max(-maxPx, Math.min(maxPx, relX * maxPx * 2));
      const my = Math.max(-maxPx, Math.min(maxPx, relY * maxPx * 2));

      cancelAnimationFrame(rafRef.current);
      rafRef.current = requestAnimationFrame(() => {
        el.style.setProperty('--mx', `${mx.toFixed(1)}px`);
        el.style.setProperty('--my', `${my.toFixed(1)}px`);
      });
    },
    [maxPx]
  );

  const onMouseLeave = useCallback((e: React.MouseEvent<T>) => {
    const el = e.currentTarget;
    cancelAnimationFrame(rafRef.current);
    el.style.setProperty('--mx', '0px');
    el.style.setProperty('--my', '0px');
  }, []);

  return { onMouseMove, onMouseLeave };
}
