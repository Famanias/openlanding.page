"use client";

import type { CSSProperties, ElementType } from "react";
import { useInView } from "./useInView";

type SplitLinesProps = {
  as?: ElementType;
  lines: readonly string[];
  className?: string;
  /** Index of the line rendered in the accent colour. */
  accentLine?: number;
  delay?: number;
  id?: string;
};

/** Mask-rise headline: each line sits in an overflow-clipped wrapper and its inner span rises. */
export function SplitLines({ as: Tag = "h2", lines, className, accentLine, delay = 0, id }: SplitLinesProps) {
  const { ref, inView } = useInView<HTMLElement>();
  return (
    <Tag ref={ref} id={id} className={className} data-in={inView} aria-label={lines.join(" ")}>
      {lines.map((line, i) => (
        <span
          key={line}
          className="cin-line"
          aria-hidden="true"
          data-accent={i === accentLine || undefined}
          style={{ "--delay": `${delay + i * 90}ms` } as CSSProperties}
        >
          <span>{line}</span>
        </span>
      ))}
    </Tag>
  );
}
