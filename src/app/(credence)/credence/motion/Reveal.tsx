"use client";

import type { CSSProperties, ElementType, ReactNode } from "react";
import { staggerDelay } from "./math";
import { useInView } from "./useInView";

type RevealProps = {
  as?: ElementType;
  variant?: "rise" | "slide" | "wipe" | "draw" | "mask";
  index?: number;
  className?: string;
  children?: ReactNode;
};

export function Reveal({ as: Tag = "div", variant = "rise", index = 0, className, children }: RevealProps) {
  const { ref, inView } = useInView<HTMLElement>();
  return (
    <Tag
      ref={ref}
      className={className}
      data-reveal={variant}
      data-in={inView}
      style={{ "--delay": `${staggerDelay(index)}ms` } as CSSProperties}
    >
      {children}
    </Tag>
  );
}

/** A section heading whose lines rise through a mask. */
export function Heading({ lines, className = "" }: { lines: string[]; className?: string }) {
  return (
    <Reveal as="h2" variant="mask" className={`crd-h2 ${className}`}>
      {lines.map((line, i) => (
        <span key={line} className="crd-line">
          <span style={{ "--l": i } as CSSProperties}>{line}{i < lines.length - 1 ? " " : ""}</span>
        </span>
      ))}
    </Reveal>
  );
}
