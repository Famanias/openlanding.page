"use client";

import { useEffect, useRef } from "react";
import { Picture } from "../assets";
import { useReducedMotion } from "../motion/useReducedMotion";
import { Wipe } from "./Wipe";

/** The tyre in the photograph: centre and radius, as fractions of the frame. */
const TYRE = { x: 0.491, y: 0.566, r: 0.371 };
const zoom = 0.5 / TYRE.r;
const TYRE_STYLE = { width: `${zoom * 100}%`, left: `${(0.5 - TYRE.x * zoom) * 100}%`, top: `${(0.5 - TYRE.y * zoom) * 100}%` };

export function Details() {
  const reduced = useReducedMotion();
  const road = useRef<HTMLDivElement>(null);
  const wheel = useRef<HTMLDivElement>(null);

  // The wheel really rolls: one turn per circumference travelled, and it comes clean on the way.
  useEffect(() => {
    if (reduced) return;
    const $road = road.current!;
    const $wheel = wheel.current!;
    let raf = 0;
    let last = NaN;
    $wheel.dataset.rolling = "";
    const tick = () => {
      raf = requestAnimationFrame(tick);
      const box = $road.getBoundingClientRect();
      const vh = window.innerHeight;
      const t = Math.min(1, Math.max(0, (vh - box.top) / (vh + box.height)));
      if (Math.abs(t - last) < 0.0004) return;
      last = t;
      const size = $wheel.offsetWidth;
      const x = -size * 1.05 + (box.width + size * 1.1) * t;
      $wheel.style.transform = `translate3d(${x.toFixed(1)}px,0,0)`;
      $wheel.style.setProperty("--turn", `${((x / (Math.PI * size)) * 360).toFixed(2)}deg`);
      $wheel.style.setProperty("--mud", Math.min(1, Math.max(0, 1 - (t - 0.36) / 0.22)).toFixed(3));
    };
    const io = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(raf);
      if (entry.isIntersecting) raf = requestAnimationFrame(tick);
    });
    io.observe($road);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
      $wheel.removeAttribute("style");
      delete $wheel.dataset.rolling;
    };
  }, [reduced]);

  return (
    <section className="mv-details" aria-labelledby="mv-details-title">
      <div ref={road} className="mv-road">
        <h2 id="mv-details-title">
          <span>We do the bits</span> <span>you don&rsquo;t.</span>
        </h2>
        <div ref={wheel} className="mv-wheel" aria-hidden="true">
          <div>
            <div className="mv-tyre" style={TYRE_STYLE}>
              <Picture asset="wheel-clean" widths={[900]} sizes="45vw" ratio={1} alt="" />
              <Picture asset="wheel-dirty" className="mv-mud" widths={[900]} sizes="45vw" ratio={1} alt="" />
            </div>
          </div>
        </div>
      </div>
      <div className="mv-bits">
        <Wipe asset="lamp" widths={[900, 1800]} sizes="(max-width: 760px) 100vw, 62vw" ratio={16 / 9} label="Bugs." action="Wipe the headlight" className="mv-bit--lamp" />
        <Wipe asset="mirror" widths={[700, 1200]} sizes="(max-width: 760px) 78vw, 30vw" ratio={3 / 4} label="Mirrors." action="Wipe the mirror" className="mv-bit--mirror" />
      </div>
    </section>
  );
}
