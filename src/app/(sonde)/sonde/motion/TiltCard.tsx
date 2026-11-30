"use client";

import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";
import { tiltAngles } from "./math";
import { isFinePointer, useReducedMotion } from "./useReducedMotion";

type TiltCardProps = {
  maxDeg?: number;
  className?: string;
  style?: CSSProperties;
  children: ReactNode;
};

export function TiltCard({ maxDeg = 4.5, className, style, children }: TiltCardProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el || reduced || !isFinePointer()) return;

    let rafId = 0;
    let nextX = 50;
    let nextY = 50;
    let nextRx = 0;
    let nextRy = 0;

    const flush = () => {
      rafId = 0;
      el.style.setProperty("--mx", `${nextX.toFixed(1)}%`);
      el.style.setProperty("--my", `${nextY.toFixed(1)}%`);
      el.style.setProperty("--rx", `${nextRx}deg`);
      el.style.setProperty("--ry", `${nextRy}deg`);
    };

    const schedule = () => {
      if (!rafId) rafId = window.requestAnimationFrame(flush);
    };

    const onMove = (e: PointerEvent) => {
      const rect = el.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      const nx = (e.clientX - rect.left) / rect.width;
      const ny = (e.clientY - rect.top) / rect.height;
      const { rx, ry } = tiltAngles(nx, ny, maxDeg);
      nextX = nx * 100;
      nextY = ny * 100;
      nextRx = rx;
      nextRy = ry;
      schedule();
    };

    const onLeave = () => {
      nextX = 50;
      nextY = 50;
      nextRx = 0;
      nextRy = 0;
      schedule();
    };

    el.addEventListener("pointermove", onMove, { passive: true });
    el.addEventListener("pointerleave", onLeave, { passive: true });

    return () => {
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [maxDeg, reduced]);

  return (
    <div ref={ref} className={`snd-tilt-card ${className ?? ""}`} style={style}>
      {children}
    </div>
  );
}
