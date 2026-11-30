"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { clamp, lerp } from "./math";
import { isFinePointer, useReducedMotion } from "./useReducedMotion";

type MagneticProps = {
  strength?: number;
  className?: string;
  children: ReactNode;
};

export function Magnetic({ strength = 11, className, children }: MagneticProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el || reduced || !isFinePointer()) return;

    let rafId = 0;
    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;
    let active = false;

    const tick = () => {
      currentX = lerp(currentX, targetX, 0.18);
      currentY = lerp(currentY, targetY, 0.18);
      el.style.setProperty("--mag-x", `${currentX.toFixed(2)}px`);
      el.style.setProperty("--mag-y", `${currentY.toFixed(2)}px`);

      if (active || Math.abs(currentX - targetX) > 0.08 || Math.abs(currentY - targetY) > 0.08) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        rafId = 0;
        el.style.setProperty("--mag-x", "0px");
        el.style.setProperty("--mag-y", "0px");
      }
    };

    const startLoop = () => {
      if (!rafId) rafId = window.requestAnimationFrame(tick);
    };

    const onMove = (e: PointerEvent) => {
      const rect = el.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      const nx = clamp((e.clientX - rect.left) / rect.width, 0, 1) * 2 - 1;
      const ny = clamp((e.clientY - rect.top) / rect.height, 0, 1) * 2 - 1;
      targetX = nx * strength;
      targetY = ny * strength;
      active = true;
      startLoop();
    };

    const onLeave = () => {
      active = false;
      targetX = 0;
      targetY = 0;
      startLoop();
    };

    el.addEventListener("pointermove", onMove, { passive: true });
    el.addEventListener("pointerleave", onLeave, { passive: true });

    return () => {
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
      if (rafId) window.cancelAnimationFrame(rafId);
      el.style.removeProperty("--mag-x");
      el.style.removeProperty("--mag-y");
    };
  }, [reduced, strength]);

  return (
    <div ref={ref} className={`snd-magnetic ${className ?? ""}`}>
      {children}
    </div>
  );
}
