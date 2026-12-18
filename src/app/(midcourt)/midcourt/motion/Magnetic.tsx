"use client";

import { useRef, type ReactNode } from "react";
import { clamp } from "./math";
import { useReducedMotion } from "./useReducedMotion";

export function Magnetic({
  children,
  className = "",
  maxPx = 10,
}: {
  children: ReactNode;
  className?: string;
  maxPx?: number;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const reduced = useReducedMotion();

  function onPointerMove(e: React.PointerEvent<HTMLDivElement>) {
    if (reduced || e.pointerType !== "mouse" || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const dx = clamp(((e.clientX - rect.left) / rect.width - 0.5) * 2 * maxPx, -maxPx, maxPx);
    const dy = clamp(((e.clientY - rect.top) / rect.height - 0.5) * 2 * maxPx, -maxPx, maxPx);
    ref.current.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
  }

  function onPointerLeave() {
    if (ref.current) {
      ref.current.style.transform = "";
    }
  }

  return (
    <div
      ref={ref}
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
      className={`inline-block transition-transform duration-150 ${className}`.trim()}
    >
      {children}
    </div>
  );
}
