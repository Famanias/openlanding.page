"use client";

import { useEffect, useRef, type PointerEvent, type ReactNode } from "react";
import { tiltAngles } from "./math";
import { useReducedMotion } from "./useReducedMotion";

type TiltCardProps = { className?: string; children: ReactNode; maxDeg?: number };

/** Writes --rx/--ry/--mx/--my in rAF; CSS applies them only for fine pointers with motion allowed. */
export function TiltCard({ className, children, maxDeg = 5 }: TiltCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const rafRef = useRef(0);
  const reduced = useReducedMotion();

  useEffect(() => () => cancelAnimationFrame(rafRef.current), []);

  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (reduced || !el || e.pointerType !== "mouse") return;
    const { clientX, clientY } = e;
    cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(() => {
      const r = el.getBoundingClientRect();
      const nx = (clientX - r.left) / r.width;
      const ny = (clientY - r.top) / r.height;
      const { rx, ry } = tiltAngles(nx, ny, maxDeg);
      el.style.setProperty("--rx", `${rx.toFixed(2)}deg`);
      el.style.setProperty("--ry", `${ry.toFixed(2)}deg`);
      el.style.setProperty("--mx", `${(nx * 100).toFixed(1)}%`);
      el.style.setProperty("--my", `${(ny * 100).toFixed(1)}%`);
    });
  };

  const onLeave = () => {
    cancelAnimationFrame(rafRef.current);
    ref.current?.style.setProperty("--rx", "0deg");
    ref.current?.style.setProperty("--ry", "0deg");
  };

  return (
    <div ref={ref} className={`cin-tilt ${className ?? ""}`} onPointerMove={onMove} onPointerLeave={onLeave}>
      {children}
    </div>
  );
}
