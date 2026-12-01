"use client";

import { useEffect, useRef, type PointerEvent, type ReactNode } from "react";
import { useReducedMotion } from "./useReducedMotion";

type MagneticProps = { children: ReactNode; strength?: number };

/** Pulls its child toward the cursor in rAF; springs back on leave. Disabled under reduced motion. */
export function Magnetic({ children, strength = 0.24 }: MagneticProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const rafRef = useRef(0);
  const reduced = useReducedMotion();

  useEffect(() => () => cancelAnimationFrame(rafRef.current), []);

  const onMove = (e: PointerEvent<HTMLSpanElement>) => {
    const el = ref.current;
    if (reduced || !el || e.pointerType !== "mouse") return;
    const { clientX, clientY } = e;
    cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(() => {
      const r = el.getBoundingClientRect();
      el.style.setProperty("--tx", `${((clientX - r.left - r.width / 2) * strength).toFixed(2)}px`);
      el.style.setProperty("--ty", `${((clientY - r.top - r.height / 2) * strength).toFixed(2)}px`);
    });
  };

  const onLeave = () => {
    cancelAnimationFrame(rafRef.current);
    ref.current?.style.setProperty("--tx", "0px");
    ref.current?.style.setProperty("--ty", "0px");
  };

  return (
    <span ref={ref} className="cin-magnetic" onPointerMove={onMove} onPointerLeave={onLeave}>
      {children}
    </span>
  );
}
