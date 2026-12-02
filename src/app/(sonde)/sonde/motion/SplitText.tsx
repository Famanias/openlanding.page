"use client";

import type { CSSProperties, ElementType } from "react";
import { useInView } from "./useInView";

type SplitTextProps = {
  as?: ElementType;
  lines: readonly string[];
  className?: string;
  baseDelay?: number;
  stepMs?: number;
  hero?: boolean;
  id?: string;
};

/**
 * Renders display lines inside overflow-clip masks so each line rises cleanly
 * without breaking screen readers (full text preserved in sr-only / aria-label).
 */
export function SplitText({
  as: Tag = "h2",
  lines,
  className,
  baseDelay = 0,
  stepMs = 85,
  hero = false,
  id,
}: SplitTextProps) {
  const { ref, inView } = useInView<HTMLElement>({ once: true, rootMargin: "0px 0px -6% 0px" });
  const fullText = lines.join(" ");

  return (
    <Tag
      ref={hero ? undefined : ref}
      id={id}
      className={className}
      aria-label={fullText}
      data-reveal={hero ? undefined : "mask"}
      data-in={hero ? "true" : inView ? "true" : "false"}
    >
      {lines.map((line, index) => (
        <span className="snd-line-clip" key={`${line}-${index}`} aria-hidden="true">
          <span
            className={hero ? "snd-line-inner snd-hero-line" : "snd-line-inner"}
            style={{ "--line-delay": `${baseDelay + index * stepMs}ms` } as CSSProperties}
          >
            {line}
          </span>
        </span>
      ))}
    </Tag>
  );
}
