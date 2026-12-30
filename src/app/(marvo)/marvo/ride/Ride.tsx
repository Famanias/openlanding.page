"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import {
  getElementScrollTop,
  getHostScrollerElement,
  getHostScrollY,
} from "../motion/hostScroll";
import { useReducedMotion } from "../motion/useReducedMotion";
import { pull } from "./conveyor";
import { createRenderer, type Renderer } from "./renderer";
import { captionAt, RIDE_LENGTH, type Caption } from "./stage";
import { Still } from "./Still";

const WRITE_SECONDS = 2.3;
const RIDE_SECONDS = 17;

export function Ride() {
  const reduced = useReducedMotion();
  const track = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const stopBelt = useRef(() => {});
  const [mode, setMode] = useState<"waiting" | "live" | "still">("waiting");
  const [caption, setCaption] = useState<Caption | null>(null);
  const [moving, setMoving] = useState(false);

  useEffect(() => {
    if (reduced) return;
    const $track = track.current!;
    const $stage = stage.current!;
    const $canvas = canvas.current!;
    let renderer: Renderer | null = null;
    let cancelled = false;
    let failed = false;
    let raf = 0;
    let seen = true;
    let started = 0;
    let before = 0;
    let slow = 0;
    let drawn = "";
    let last: [number, number] | null = null;

    const tick = (now: number) => {
      raf = seen ? requestAnimationFrame(tick) : 0;
      if (!renderer) return;
      const u = Math.min(
        RIDE_LENGTH,
        Math.max(0, (getHostScrollY() - getElementScrollTop($track)) / $stage.offsetHeight)
      );
      started ||= now;
      const writing = Math.min(1, (now - started - 350) / (WRITE_SECONDS * 1000));
      if (writing > 0) renderer.writeTo(u > 0.4 ? 1 : writing);
      // Twenty slow frames in a row and the glass gets a little softer.
      slow = now - before > 24 && now - before < 400 ? slow + 1 : 0;
      before = now;
      if (slow > 20) {
        slow = 0;
        renderer.ease();
      }
      const state = `${u.toFixed(4)}|${$canvas.width}|${$canvas.height}`;
      const animated = writing < 1.01 && now - started < 3200;
      if (state === drawn && !animated && !(u > 0.7 && u < 7.1) && !dirty) return;
      drawn = state;
      dirty = false;
      renderer.draw(u, now / 1000);
      setCaption(captionAt(u));
      setMoving(u > 0.12);
    };
    let dirty = true;

    const rub = (event: PointerEvent) => {
      if (!renderer || (event.pointerType === "touch" && !event.isPrimary)) return;
      const box = $stage.getBoundingClientRect();
      const point: [number, number] = [(event.clientX - box.left) / box.width, (event.clientY - box.top) / box.height];
      if (last) renderer.rub(last, point);
      last = point;
      dirty = true;
    };
    const lift = () => (last = null);

    const fail = () => {
      if (cancelled || failed) return;
      failed = true;
      stopBelt.current();
      renderer?.destroy();
      renderer = null;
      setMode("still");
    };
    createRenderer($canvas, $stage, () => (dirty = true), fail).then((made) => {
      // The graphics may have failed while the pictures were loading.
      if (cancelled || failed) return made?.destroy();
      if (!made) return fail();
      renderer = made;
      renderer.draw(0, 0);
      setMode("live");
    }, fail);
    $canvas.addEventListener("webglcontextlost", fail);
    $stage.addEventListener("pointermove", rub);
    $stage.addEventListener("pointerleave", lift);
    $stage.addEventListener("pointerup", lift);
    const ro = new ResizeObserver(() => {
      renderer?.resize();
      dirty = true;
    });
    ro.observe($stage);
    const io = new IntersectionObserver(
      ([entry]) => {
        seen = entry.isIntersecting;
        if (seen && !raf) raf = requestAnimationFrame(tick);
      },
      { root: getHostScrollerElement() }
    );
    io.observe($track);
    raf = requestAnimationFrame(tick);
    return () => {
      cancelled = true;
      stopBelt.current();
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      $canvas.removeEventListener("webglcontextlost", fail);
      $stage.removeEventListener("pointermove", rub);
      $stage.removeEventListener("pointerleave", lift);
      $stage.removeEventListener("pointerup", lift);
      renderer?.destroy();
    };
  }, [reduced]);

  const start = () => {
    const el = track.current!;
    const end = getElementScrollTop(el) + stage.current!.offsetHeight * RIDE_LENGTH;
    stopBelt.current();
    stopBelt.current = pull(end, RIDE_SECONDS);
  };

  return (
    <section ref={track} className="mv-track" id="top" data-mode={reduced ? "still" : mode} style={{ "--ride": RIDE_LENGTH } as CSSProperties}>
      <div ref={stage} className="mv-stage" data-moving={moving} data-caption={caption ?? "none"}>
        <Still state="dirty" />
        <canvas ref={canvas} className="mv-glass" aria-hidden="true" />
        <h1 className="mv-sr">Wash me. Marvo car wash.</h1>

        <div className="mv-start">
          <a
            href="#washes"
            className="mv-btn"
            onClick={(event) => {
              if (track.current!.dataset.mode !== "live") return;
              event.preventDefault();
              start();
            }}
          >
            <span>Start the wash</span>
          </a>
          <p className="mv-hint">Or rub the glass.</p>
        </div>

        <p className="mv-plate" data-on={caption === "windows"}>
          <span>Windows up.</span>
        </p>
        <p className="mv-foamed" data-on={caption === "neutral"}>
          {["Put it", "in neutral."].map((line) => (
            <span key={line}>
              <i>{line} </i>
            </span>
          ))}
        </p>
        <p className="mv-plate" data-on={caption === "breathe"}>
          <span>Breathe.</span>
        </p>

        <div className="mv-out" data-on={caption === "squeaky"}>
          <Still state="clean" />
          <p className="mv-squeaky">
            <span className="mv-sr">Squeaky.</span>
            {[..."Squeaky."].map((letter, i) => (
              <span key={i} aria-hidden="true" style={{ "--i": i } as CSSProperties}>
                {letter}
              </span>
            ))}
          </p>
          <a href="#washes" className="mv-btn mv-btn--butter">
            <span>Pick your wash</span>
          </a>
        </div>
      </div>
    </section>
  );
}
