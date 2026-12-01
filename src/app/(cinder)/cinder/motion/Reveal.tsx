"use client";

import type { CSSProperties, ElementType, ReactNode } from "react";
import { staggerDelay } from "./math";
import { useInView } from "./useInView";

export type RevealVariant = "rise" | "settle" | "wipe" | "draw" | "card";

type RevealProps = {
  as?: ElementType;
  variant?: RevealVariant;
  index?: number;
  delay?: number;
  className?: string;
  children?: ReactNode;
};

/** Hidden state lives in CSS under prefers-reduced-motion: no-preference; this only flips data-in. */
export function Reveal({ as: Tag = "div", variant = "rise", index = 0, delay = 0, className, children }: RevealProps) {
  const { ref, inView } = useInView<HTMLElement>();
  return (
    <Tag
      ref={ref}
      className={className}
      data-reveal={variant}
      data-in={inView}
      style={{ "--delay": `${delay + staggerDelay(index)}ms` } as CSSProperties}
    >
      {children}
    </Tag>
  );
}
