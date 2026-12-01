"use client";

import { useCallback, useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import { Picture } from "../assets";
import { TiltCard } from "../motion/TiltCard";
import { useReducedMotion } from "../motion/useReducedMotion";
import type { WoodSpec } from "../sections/content";
import { activeCardAtOffset, wrapOffset } from "./carousel";

const BASE_SPEED_PX = 58; // px/s steady continuous loop
const HOVER_SPEED_PX = 14; // calm reading drift while hovering a card

type WoodCarouselProps = { woods: readonly WoodSpec[] };

const COPIES = [0, 1, 2] as const;

export function WoodCarousel({ woods }: WoodCarouselProps) {
  const count = woods.length;
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [dragging, setDragging] = useState(false);
  const reduced = useReducedMotion();

  const rootRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  const offsetRef = useRef(0);
  const strideRef = useRef(420);
  const speedRef = useRef(BASE_SPEED_PX);
  const boostRef = useRef(0); // extra velocity from prev/next nudges or swipe release
  const inViewRef = useRef(true);
  const visibleRef = useRef(true);
  const cardHoverRef = useRef(false);
  const pausedRef = useRef(false);
  const reducedRef = useRef(false);
  const dragRef = useRef<{ pointerId: number; lastX: number; lastT: number; velocity: number } | null>(null);

  pausedRef.current = paused;
  reducedRef.current = reduced;

  const measure = useCallback(() => {
    const track = trackRef.current;
    if (!track || track.children.length < 2) return;
    const first = track.children[0] as HTMLElement;
    const second = track.children[1] as HTMLElement;
    const stride = second.offsetLeft - first.offsetLeft;
    if (stride > 0) strideRef.current = stride;
  }, []);

  const stepBy = useCallback(
    (deltaCards: number) => {
      const stride = strideRef.current;
      if (reducedRef.current) {
        const span = stride * count;
        offsetRef.current = wrapOffset(offsetRef.current + deltaCards * stride, span);
        if (trackRef.current) {
          trackRef.current.style.transform = `translate3d(${(-offsetRef.current).toFixed(2)}px, 0, 0)`;
        }
        setActive(activeCardAtOffset(offsetRef.current, stride, count));
        return;
      }
      // Inject smooth velocity impulse covering roughly `deltaCards * stride` pixels.
      boostRef.current += deltaCards * stride * 5.2;
    },
    [count],
  );

  const goTo = useCallback(
    (targetIndex: number) => {
      const stride = strideRef.current;
      const span = stride * count;
      const current = wrapOffset(offsetRef.current, span);
      const target = targetIndex * stride;
      let delta = target - current;
      if (delta > span / 2) delta -= span;
      if (delta < -span / 2) delta += span;

      if (reducedRef.current) {
        offsetRef.current = wrapOffset(target, span);
        if (trackRef.current) {
          trackRef.current.style.transform = `translate3d(${(-offsetRef.current).toFixed(2)}px, 0, 0)`;
        }
        setActive(targetIndex);
        return;
      }
      boostRef.current += delta * 5.2;
    },
    [count],
  );

  useEffect(() => {
    const root = rootRef.current;
    const track = trackRef.current;
    if (!root || !track) return;

    measure();
    const ro = typeof ResizeObserver !== "undefined" ? new ResizeObserver(measure) : null;
    ro?.observe(track);

    let io: IntersectionObserver | null = null;
    if (typeof IntersectionObserver !== "undefined") {
      io = new IntersectionObserver(
        ([entry]) => {
          if (entry) inViewRef.current = entry.isIntersecting;
        },
        { rootMargin: "120px 0px" },
      );
      io.observe(root);
    }

    const onVis = () => {
      visibleRef.current = !document.hidden;
    };
    onVis();
    document.addEventListener("visibilitychange", onVis);

    let raf = 0;
    let lastTime = performance.now();

    const tick = (now: number) => {
      const dt = Math.min(0.05, Math.max(0, (now - lastTime) / 1000));
      lastTime = now;

      const stride = strideRef.current;
      const span = stride * count;

      if (span > 0 && !dragRef.current) {
        const shouldDrift = !reducedRef.current && !pausedRef.current && inViewRef.current && visibleRef.current;
        const targetSpeed = shouldDrift ? (cardHoverRef.current ? HOVER_SPEED_PX : BASE_SPEED_PX) : 0;
        speedRef.current += (targetSpeed - speedRef.current) * Math.min(1, dt * 6);

        // Exponentially decay any nudge / swipe velocity boost.
        const decay = Math.exp(-5.2 * dt);
        const stepPx = (speedRef.current + boostRef.current) * dt;
        boostRef.current *= decay;
        if (Math.abs(boostRef.current) < 0.5) boostRef.current = 0;

        if (Math.abs(stepPx) > 0.001) {
          offsetRef.current = wrapOffset(offsetRef.current + stepPx, span);
          track.style.transform = `translate3d(${(-offsetRef.current).toFixed(2)}px, 0, 0)`;

          const nextActive = activeCardAtOffset(offsetRef.current, stride, count);
          setActive((prev) => (prev === nextActive ? prev : nextActive));
        }
      }

      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      ro?.disconnect();
      io?.disconnect();
      document.removeEventListener("visibilitychange", onVis);
    };
  }, [count, measure]);

  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0 && e.pointerType === "mouse") return;
    e.currentTarget.setPointerCapture(e.pointerId);
    boostRef.current = 0;
    dragRef.current = { pointerId: e.pointerId, lastX: e.clientX, lastT: performance.now(), velocity: 0 };
    setDragging(true);
  };

  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    const track = trackRef.current;
    if (!drag || !track) return;
    const now = performance.now();
    const dx = drag.lastX - e.clientX;
    const dt = Math.max(1, now - drag.lastT);
    drag.velocity = (dx / dt) * 1000;
    drag.lastX = e.clientX;
    drag.lastT = now;

    const span = strideRef.current * count;
    offsetRef.current = wrapOffset(offsetRef.current + dx, span);
    track.style.transform = `translate3d(${(-offsetRef.current).toFixed(2)}px, 0, 0)`;
    const nextActive = activeCardAtOffset(offsetRef.current, strideRef.current, count);
    setActive((prev) => (prev === nextActive ? prev : nextActive));
  };

  const endDrag = () => {
    const drag = dragRef.current;
    if (!drag) return;
    dragRef.current = null;
    setDragging(false);
    if (!reducedRef.current) {
      boostRef.current = Math.max(-1400, Math.min(1400, drag.velocity * 0.65));
    }
  };

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      stepBy(1);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      stepBy(-1);
    }
  };

  return (
    <div
      ref={rootRef}
      className="cin-wood-carousel"
      role="region"
      aria-roledescription="carousel"
      aria-label="Three timbers of the hearth"
      onKeyDown={onKeyDown}
    >
      <div
        className="cin-wood-viewport"
        data-dragging={dragging || undefined}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
      >
        <div ref={trackRef} className="cin-wood-track">
          {COPIES.map((copy) =>
            woods.map((w, i) => (
              <div
                key={`${copy}-${w.key}`}
                className="cin-wood-slide"
                aria-hidden={copy > 0 || undefined}
                onMouseEnter={() => {
                  cardHoverRef.current = true;
                }}
                onMouseLeave={() => {
                  cardHoverRef.current = false;
                }}
              >
                <TiltCard className="cin-wood">
                  <div className="cin-wood-media">
                    <Picture
                      assetKey={w.key}
                      alt={copy === 0 ? w.alt : ""}
                      sizes="(min-width: 900px) 420px, 82vw"
                      className="cin-wood-pic"
                    />
                    <p className="cin-wood-spec cin-mono">
                      <span>{w.peak}</span>
                      <span>{w.burn}</span>
                    </p>
                  </div>
                  <div className="cin-wood-body">
                    <p className="cin-mono cin-wood-index">Timber {String(i + 1).padStart(2, "0")} / 03</p>
                    <h3 className="cin-h3">{w.name}</h3>
                    <p className="cin-mono cin-wood-heat">{w.heat}</p>
                    <p>{w.use}</p>
                  </div>
                </TiltCard>
              </div>
            )),
          )}
        </div>
      </div>

      <div className="cin-wood-controls">
        <div className="cin-wood-tabs" role="group" aria-label="Jump to timber">
          {woods.map((w, i) => (
            <button
              key={w.key}
              type="button"
              aria-current={i === active ? "true" : undefined}
              className="cin-wood-tab"
              onClick={() => goTo(i)}
            >
              <span className="cin-mono">{String(i + 1).padStart(2, "0")}</span>
              <span>{w.name}</span>
            </button>
          ))}
        </div>

        <div className="cin-wood-actions">
          <button type="button" className="cin-wood-btn" aria-label="Previous timber" onClick={() => stepBy(-1)}>
            <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
              <path d="M10 3L5 8l5 5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
          <button type="button" className="cin-wood-btn" aria-label="Next timber" onClick={() => stepBy(1)}>
            <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
              <path d="M6 3l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
          <button
            type="button"
            className="cin-wood-btn cin-wood-pause"
            aria-pressed={paused}
            aria-label={paused ? "Play timber rotation" : "Pause timber rotation"}
            onClick={() => setPaused((p) => !p)}
          >
            <span className="cin-mono">{paused ? "Play" : "Pause"}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
