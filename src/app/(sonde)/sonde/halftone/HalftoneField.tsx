"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  buildHalftoneTonePaths,
  buildStaticHalftoneDots,
  computeFieldUniforms,
  getChannelById,
  type HalftoneDotTone,
  type HalftoneVariant,
} from "./channels";
import type { ChannelId } from "../brand/ChannelIcons";
import { createHalftoneEngine, type HalftoneEngineController } from "./engine";
import { isFinePointer, useReducedMotion } from "../motion/useReducedMotion";
import { scrollMetricsRef } from "../motion/ScrollEngine";

const TONE_HEX: Record<HalftoneDotTone, string> = {
  atmosphere: "#2B4168",
  silver: "#A4AAB8",
  cloud: "#EFECE0",
  surface: "#FFFFFF",
};

const GRID_DIMS: Record<HalftoneVariant, { cols: number; rows: number }> = {
  hero: { cols: 88, rows: 44 },
  aperture: { cols: 88, rows: 18 },
  watch: { cols: 76, rows: 18 },
  demo: { cols: 76, rows: 24 },
};

const TONE_ORDER: readonly HalftoneDotTone[] = ["atmosphere", "silver", "cloud", "surface"];

type HalftoneFieldProps = {
  variant: HalftoneVariant;
  channelId: ChannelId;
  watchProgress: number;
  paused?: boolean;
  touchActive?: boolean;
  className?: string;
  label?: string;
};

/**
 * Renders the deterministic SSR halftone cloudscape SVG immediately, then lazily
 * mounts the raw WebGL2 ordered-halftone shader on fine-pointer desktops (or after
 * explicit touch activation). Never mounts WebGL under prefers-reduced-motion.
 */
export function HalftoneField({
  variant,
  channelId,
  watchProgress,
  paused = false,
  touchActive = false,
  className,
  label = "Procedural atmospheric halftone cloudscape",
}: HalftoneFieldProps) {
  const hostRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const engineRef = useRef<HalftoneEngineController | null>(null);

  const reduced = useReducedMotion();
  const [eligible, setEligible] = useState(false);
  const [liveReady, setLiveReady] = useState(false);
  const [inViewport, setInViewport] = useState(variant === "hero");

  const channel = useMemo(() => getChannelById(channelId), [channelId]);
  const uniforms = useMemo(
    () => computeFieldUniforms(channel, 0.35, watchProgress),
    [channel, watchProgress],
  );

  const { cols, rows } = GRID_DIMS[variant];
  const staticPaths = useMemo(
    () => buildHalftoneTonePaths(buildStaticHalftoneDots(cols, rows, uniforms, variant)),
    [cols, rows, uniforms, variant],
  );

  // Determine eligibility: desktop fine pointers after idle, or touch after explicit opt-in; never under reduced motion.
  useEffect(() => {
    if (reduced) {
      setEligible(false);
      setLiveReady(false);
      return;
    }

    const canRun = isFinePointer() || touchActive;
    if (!canRun) {
      setEligible(false);
      return;
    }

    const idleWindow = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };

    let cancelled = false;
    let id = 0;
    const activate = () => {
      if (!cancelled) setEligible(true);
    };

    if (touchActive) {
      activate();
    } else if (idleWindow.requestIdleCallback) {
      id = idleWindow.requestIdleCallback(activate, { timeout: 650 });
    } else {
      id = window.setTimeout(activate, 180);
    }

    return () => {
      cancelled = true;
      if (idleWindow.cancelIdleCallback) idleWindow.cancelIdleCallback(id);
      else window.clearTimeout(id);
    };
  }, [reduced, touchActive]);

  // Track viewport visibility so off-screen fields pause completely.
  useEffect(() => {
    const el = hostRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const obs = new IntersectionObserver(
      (entries) => setInViewport(entries[0]?.isIntersecting ?? false),
      { rootMargin: "220px 0px 220px 0px", threshold: 0 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const shouldMountCanvas = eligible && !reduced && inViewport;

  // Mount WebGL2 shader only when eligible, near viewport, and not reduced-motion.
  useEffect(() => {
    if (!shouldMountCanvas) {
      engineRef.current?.dispose();
      engineRef.current = null;
      setLiveReady(false);
      return;
    }

    const canvas = canvasRef.current;
    if (!canvas) return;

    const controller = createHalftoneEngine(canvas, variant, uniforms, {
      onContextLost: () => setLiveReady(false),
      onContextRestored: () => setLiveReady(true),
    });

    if (!controller) {
      setLiveReady(false);
      return;
    }

    engineRef.current = controller;
    setLiveReady(true);

    const onResize = () => controller.resize();
    const onVisibility = () => controller.setPaused(document.hidden || paused || !inViewport);

    window.addEventListener("resize", onResize, { passive: true });
    document.addEventListener("visibilitychange", onVisibility);

    // Sync scroll focus-pull from ScrollEngine bus without React state churn
    let scrollRaf = 0;
    let prevScroll = -1;
    const syncScroll = () => {
      const nextScroll =
        variant === "hero"
          ? scrollMetricsRef.heroProgress
          : variant === "aperture"
            ? scrollMetricsRef.apertureProgress
            : scrollMetricsRef.watchProgress;
      if (Math.abs(nextScroll - prevScroll) > 0.002) {
        prevScroll = nextScroll;
        controller.setScrollShift(nextScroll);
      }
      if (!document.hidden && inViewport && !paused) {
        scrollRaf = window.requestAnimationFrame(syncScroll);
      }
    };
    scrollRaf = window.requestAnimationFrame(syncScroll);

    return () => {
      window.cancelAnimationFrame(scrollRaf);
      window.removeEventListener("resize", onResize);
      document.removeEventListener("visibilitychange", onVisibility);
      controller.dispose();
      engineRef.current = null;
      setLiveReady(false);
    };
    // Mount once per visibility/eligibility/variant lifecycle; uniform updates flow via separate effect.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [shouldMountCanvas, variant]);

  // Smoothly push updated channel / watch uniforms into the running shader.
  useEffect(() => {
    engineRef.current?.setTargetUniforms(uniforms);
  }, [uniforms]);

  useEffect(() => {
    engineRef.current?.setPaused(paused || !inViewport || document.hidden);
  }, [paused, inViewport]);

  // Bind fine-pointer atmospheric parting.
  useEffect(() => {
    const el = hostRef.current;
    if (!el || !eligible || reduced || !isFinePointer()) return;

    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      if (r.width <= 0 || r.height <= 0) return;
      engineRef.current?.setPointer((e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height, true);
    };
    const onLeave = () => {
      engineRef.current?.setPointer(0.5, 0.65, false);
    };

    el.addEventListener("pointermove", onMove, { passive: true });
    el.addEventListener("pointerleave", onLeave, { passive: true });
    return () => {
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
    };
  }, [eligible, reduced]);

  return (
    <div
      ref={hostRef}
      className={`snd-field ${className ?? ""}`}
      data-variant={variant}
      data-phase={liveReady ? "live" : "poster"}
      aria-label={label}
      role="img"
    >
      <svg
        className="snd-field-poster"
        viewBox={`0 0 ${cols} ${rows}`}
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <rect width={cols} height={rows} fill="#0A0B0E" />
        {TONE_ORDER.map((tone) =>
          staticPaths[tone] ? (
            <path key={tone} d={staticPaths[tone]} fill={TONE_HEX[tone]} />
          ) : null,
        )}
      </svg>

      {shouldMountCanvas ? (
        <canvas
          ref={canvasRef}
          className="snd-field-canvas"
          data-sonde-halftone="true"
          data-live={liveReady ? "true" : "false"}
          aria-hidden="true"
        />
      ) : null}
    </div>
  );
}
