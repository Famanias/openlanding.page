"use client";

import type { CSSProperties, ReactNode } from "react";
import { useInView } from "./useInView";

export type RevealVariant = "rise" | "mask" | "wipe" | "scale" | "slide-left";

export interface RevealProps {
  children: ReactNode;
  variant?: RevealVariant;
  delayMs?: number;
  className?: string;
}

export function Reveal({
  children,
  variant = "rise",
  delayMs = 0,
  className = "",
}: RevealProps) {
  const { ref, inView } = useInView<HTMLDivElement>();

  return (
    <div
      ref={ref}
      data-reveal={variant}
      data-in={inView ? "true" : "false"}
      className={className}
      style={delayMs > 0 ? ({ "--reveal-delay": `${delayMs}ms` } as CSSProperties) : undefined}
    >
      {children}
    </div>
  );
}
