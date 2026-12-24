"use client";

import { useEffect, useRef } from "react";

type RevealProps = { as?: "div" | "li" | "p" | "form"; kind: "rise" | "drop" | "wipe"; index?: number; className?: string; /** Keeps the dots off these words. */ clear?: boolean; children: React.ReactNode };

/** Marks its element once it scrolls into view. The CSS does the moving, and only when the live print is on. */
export function Reveal({ as: Tag = "div", kind, index = 0, className, clear, children }: RevealProps) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        el.dataset.in = "true";
        io.disconnect();
      },
      // Pinned sections stop with their last row near the bottom edge, so the line has to be low.
      { rootMargin: "0px 0px -3% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <Tag ref={ref as React.RefObject<never>} className={className} data-reveal={kind} data-clear={clear ? "words" : undefined} style={{ "--i": index } as React.CSSProperties}>
      {children}
    </Tag>
  );
}

/** A headline whose lines rise out of their own edges. */
export function Lines({ lines }: { lines: string[] }) {
  return lines.map((line, i) => (
    <span key={line} className="fk-line">
      <span style={{ "--i": i } as React.CSSProperties}>
        {line}
        {i < lines.length - 1 ? " " : ""}
      </span>
    </span>
  ));
}
