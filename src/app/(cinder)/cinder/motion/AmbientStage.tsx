"use client";

import { useEffect, useState, type ReactNode } from "react";
import { useInView } from "./useInView";

type AmbientStageProps = { className?: string; children?: ReactNode };

/** Pauses idle CSS animations whenever the element leaves the viewport or the tab hides. */
export function AmbientStage({ className, children }: AmbientStageProps) {
  const { ref, inView } = useInView<HTMLDivElement>({ once: false, rootMargin: "80px 0px" });
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const onVis = () => setVisible(!document.hidden);
    onVis();
    document.addEventListener("visibilitychange", onVis);
    return () => document.removeEventListener("visibilitychange", onVis);
  }, []);

  return (
    <div ref={ref} className={className} data-active={inView && visible} aria-hidden="true">
      {children}
    </div>
  );
}
