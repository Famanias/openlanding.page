"use client";

import { useEffect, useRef, useState } from "react";
import { Picture } from "../assets";

type Props = { asset: string; widths: number[]; sizes: string; ratio: number; label: string; action: string; className: string };

/** A dirty photograph with a squeegee. Hover, press or focus it; on touch it wipes itself once it is in view. */
export function Wipe({ asset, widths, sizes, ratio, label, action, className }: Props) {
  const button = useRef<HTMLButtonElement>(null);
  const [clean, setClean] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(hover: hover)").matches) return;
    const io = new IntersectionObserver(([entry]) => entry.isIntersecting && setClean(true), { threshold: 0.7 });
    io.observe(button.current!);
    return () => io.disconnect();
  }, []);

  return (
    <figure className={`mv-bit ${className}`} data-clean={clean}>
      <button
        ref={button}
        type="button"
        aria-label={action}
        aria-pressed={clean}
        style={{ aspectRatio: ratio }}
        onPointerEnter={(event) => event.pointerType === "mouse" && setClean(true)}
        onPointerLeave={(event) => event.pointerType === "mouse" && setClean(false)}
        onClick={(event) => (event.nativeEvent as PointerEvent).pointerType !== "mouse" && setClean((now) => !now)}
      >
        <Picture asset={`${asset}-dirty`} widths={widths} sizes={sizes} ratio={ratio} alt="" />
        <Picture asset={`${asset}-clean`} className="mv-wiped" widths={widths} sizes={sizes} ratio={ratio} alt="" />
        <i className="mv-blade" />
      </button>
      <figcaption>{label}</figcaption>
    </figure>
  );
}
