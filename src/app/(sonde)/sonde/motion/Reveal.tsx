"use client";

import type { CSSProperties, ElementType, ReactNode } from "react";
import { useInView } from "./useInView";
import { staggerDelay } from "./math";

export type RevealVariant =
  | "rise"
  | "mask"
  | "wipe"
  | "scale"
  | "draw"
  | "slide-left"
  | "slide-right";

type RevealProps = {
  as?: ElementType;
  variant?: RevealVariant;
  delay?: number;
  index?: number;
  className?: string;
  style?: CSSProperties;
  children: ReactNode;
};

export function Reveal({
  as: Tag = "div",
  variant = "rise",
  delay = 0,
  index = 0,
  className,
  style,
  children,
}: RevealProps) {
  const { ref, inView } = useInView<HTMLElement>({ once: true, rootMargin: "0px 0px -4% 0px", threshold: 0 });
  const computedDelay = delay + staggerDelay(index, 65, 455);

  return (
    <Tag
      ref={ref}
      className={variant === "wipe" ? "snd-wipe-host" : className}
      data-reveal={variant}
      data-in={inView ? "true" : "false"}
      style={
        {
          ...style,
          "--delay": `${computedDelay}ms`,
        } as CSSProperties
      }
    >
      {variant === "wipe" ? (
        <div className={`snd-wipe-stage ${className ?? ""}`}>{children}</div>
      ) : (
        children
      )}
    </Tag>
  );
}
