"use client";

import { useEffect, useRef } from "react";
import { bathFrameUrl } from "../assets";
import {
  getElementScrollTop,
  getHostScrollY,
  getHostViewportHeight,
} from "../motion/hostScroll";
import { useReducedMotion } from "../motion/useReducedMotion";
import { publishBathState } from "./bus";
import { BATH_BEATS, sampleBathProgress, TOTAL_BATH_FRAMES } from "./choreography";

type DevelopStageProps = {
  trackRef: React.RefObject<HTMLElement | null>;
};

const STILL_FRAMES = [1, 10, 16, 24] as const;

export function DevelopStage({ trackRef }: DevelopStageProps) {
  const reduced = useReducedMotion();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const stripRef = useRef<HTMLDivElement | null>(null);
  const tempRef = useRef<HTMLSpanElement | null>(null);
  const timerRef = useRef<HTMLSpanElement | null>(null);
  const frameRef = useRef<HTMLSpanElement | null>(null);
  const flashRef = useRef<HTMLDivElement | null>(null);
  const beatEls = useRef<Array<HTMLDivElement | null>>([]);
  const scrimDarkRef = useRef<HTMLDivElement | null>(null);
  const scrimLightRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const track = trackRef.current;
    const canvas = canvasRef.current;
    if (!track) return;

    if (reduced) {
      publishBathState({
        beatIndex: 0,
        beatId: "load",
        beatLabel: "LOAD",
        frameStamp: "00A",
        isLightHeader: false,
        inStage: false,
      });
      return;
    }

    const widthBucket: 640 | 1280 = window.innerWidth < 768 ? 640 : 1280;
    const images: Array<HTMLImageElement | null> = Array(TOTAL_BATH_FRAMES + 1).fill(null);
    const loaded: boolean[] = Array(TOTAL_BATH_FRAMES + 1).fill(false);

    let activeDrawIndex = 0;
    let rafId = 0;
    let cancelled = false;
    let currentProgress = 0;

    const drawCover = (img: HTMLImageElement) => {
      if (!canvas) return;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;
      const cw = canvas.width;
      const ch = canvas.height;
      const iw = img.naturalWidth || 1280;
      const ih = img.naturalHeight || 720;
      const scale = Math.max(cw / iw, ch / ih);
      const dw = iw * scale;
      const dh = ih * scale;
      const dx = (cw - dw) * 0.5;
      const dy = (ch - dh) * 0.5;
      ctx.drawImage(img, dx, dy, dw, dh);
    };

    const resizeCanvas = () => {
      if (!canvas || !stageRef.current) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const rect = stageRef.current.getBoundingClientRect();
      canvas.width = Math.max(1, Math.round(rect.width * dpr));
      canvas.height = Math.max(1, Math.round(rect.height * dpr));
      const nearest = findNearestLoaded(activeDrawIndex || 1);
      if (nearest && images[nearest]) drawCover(images[nearest]!);
    };

    const findNearestLoaded = (target: number): number => {
      if (loaded[target]) return target;
      for (let d = 1; d <= TOTAL_BATH_FRAMES; d++) {
        if (target - d >= 1 && loaded[target - d]) return target - d;
        if (target + d <= TOTAL_BATH_FRAMES && loaded[target + d]) return target + d;
      }
      return 0;
    };

    const applyState = (progress: number) => {
      const s = sampleBathProgress(progress);
      if (s.frameIndex !== activeDrawIndex) {
        activeDrawIndex = s.frameIndex;
        const nearest = findNearestLoaded(s.frameIndex);
        if (nearest && images[nearest]) drawCover(images[nearest]!);
      }

      if (stageRef.current) {
        stageRef.current.style.setProperty("--pn-lightness", String(s.roomLightness));
      }
      if (scrimDarkRef.current) {
        scrimDarkRef.current.style.opacity = String((1 - s.roomLightness).toFixed(3));
      }
      if (scrimLightRef.current) {
        scrimLightRef.current.style.opacity = String(s.roomLightness.toFixed(3));
      }
      if (flashRef.current) {
        flashRef.current.style.opacity = String((s.shutterPulse * 0.24).toFixed(3));
      }
      if (stripRef.current) {
        stripRef.current.style.transform = `translate3d(0, ${(-s.stripShift * 42).toFixed(2)}%, 0)`;
      }
      if (tempRef.current) tempRef.current.textContent = s.tempC;
      if (timerRef.current) timerRef.current.textContent = s.timerText;
      if (frameRef.current) frameRef.current.textContent = s.frameStamp;

      for (let i = 0; i < 4; i++) {
        const el = beatEls.current[i];
        if (!el) continue;
        el.style.opacity = String(s.beatOpacities[i]);
        el.style.transform = `translate3d(0, ${s.beatOffsets[i]}px, 0)`;
        el.style.pointerEvents = s.beatOpacities[i] > 0.35 ? "auto" : "none";
      }

      const trackBottom = getElementScrollTop(track) + track.offsetHeight - getHostScrollY();
      const inStage = trackBottom > 110;
      publishBathState({
        beatIndex: s.beatIndex,
        beatId: s.beat.id,
        beatLabel: s.beat.label,
        frameStamp: s.frameStamp,
        isLightHeader: s.isLightHeader,
        inStage,
      });
    };

    const loadFrame = (index: number) => {
      if (images[index]) return;
      const img = new Image();
      img.decoding = "async";
      img.onload = () => {
        if (cancelled) return;
        loaded[index] = true;
        if (index === activeDrawIndex || (activeDrawIndex === 1 && findNearestLoaded(1) === index)) {
          drawCover(img);
        }
      };
      img.src = bathFrameUrl(index, widthBucket);
      images[index] = img;
    };

    resizeCanvas();
    // Priority keyframes first for instant scrub responsiveness, then remaining frames
    const priorityOrder = [1, 8, 16, 24, 4, 12, 20, 2, 3, 5, 6, 7, 9, 10, 11, 13, 14, 15, 17, 18, 19, 21, 22, 23];
    for (let k = 0; k < 4; k++) loadFrame(priorityOrder[k]);
    const idleTimer = window.setTimeout(() => {
      if (cancelled) return;
      for (let k = 4; k < priorityOrder.length; k++) loadFrame(priorityOrder[k]);
    }, 120);

    const tick = () => {
      const span = Math.max(1, track.offsetHeight - getHostViewportHeight());
      const target = Math.max(0, Math.min(1, (getHostScrollY() - getElementScrollTop(track)) / span));
      currentProgress += (target - currentProgress) * 0.28;
      if (Math.abs(target - currentProgress) < 0.0008) currentProgress = target;
      applyState(currentProgress);
      rafId = requestAnimationFrame(tick);
    };

    applyState(0);
    rafId = requestAnimationFrame(tick);
    window.addEventListener("resize", resizeCanvas);

    return () => {
      cancelled = true;
      window.clearTimeout(idleTimer);
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resizeCanvas);
    };
  }, [reduced, trackRef]);

  return (
    <section
      id="top"
      ref={trackRef}
      className="pn-track"
      data-reduced={reduced ? "true" : "false"}
      aria-label="Darkroom to lightbox development journey"
    >
      <div ref={stageRef} className="pn-stage">
        {/* Live 24-frame scrubbed photograph canvas (active when JS runs & motion allowed) */}
        {!reduced && (
          <div className="pn-canvas-wrap" aria-hidden="true">
            <img
              src={bathFrameUrl(1, 1280)}
              alt=""
              className="pn-canvas-poster"
              loading="eager"
              fetchPriority="high"
            />
            <canvas ref={canvasRef} className="pn-canvas-frame" />
            <div ref={flashRef} className="pn-shutter-flash" />
            <div ref={scrimDarkRef} className="pn-scrim pn-scrim-dark" />
            <div ref={scrimLightRef} className="pn-scrim pn-scrim-light" />
          </div>
        )}

        {/* Right-edge 35mm sprocket film strip */}
        {!reduced && (
          <aside className="pn-sprocket-rail" aria-hidden="true">
            <div ref={stripRef} className="pn-sprocket-track">
              {Array.from({ length: 18 }, (_, i) => (
                <div key={i} className="pn-sprocket-cell">
                  <span className="pn-sprocket-hole" />
                  <span className="pn-sprocket-num">{String(i * 2).padStart(2, "0")}A</span>
                  <span className="pn-sprocket-hole" />
                </div>
              ))}
            </div>
          </aside>
        )}

        {/* Four narrative beats — overlaid cleanly during pin, stacked vertically in reduced/no-JS */}
        {BATH_BEATS.map((beat, idx) => (
          <div
            key={beat.id}
            ref={(el) => {
              beatEls.current[idx] = el;
            }}
            className="pn-beat-overlay"
            data-beat-light={beat.isLight ? "true" : "false"}
            style={
              reduced
                ? undefined
                : {
                    opacity: idx === 0 ? 1 : 0,
                    pointerEvents: idx === 0 ? "auto" : "none",
                  }
            }
          >
            {/* Static keyframe image shown only in reduced-motion or no-JS vertical stack */}
            <div className="pn-still-sequence">
              <img
                src={bathFrameUrl(STILL_FRAMES[idx], 1280)}
                srcSet={`${bathFrameUrl(STILL_FRAMES[idx], 640)} 640w, ${bathFrameUrl(STILL_FRAMES[idx], 1280)} 1280w`}
                sizes="100vw"
                alt={beat.note}
                className="pn-still-img"
                loading={idx === 0 ? "eager" : "lazy"}
              />
              <div
                className={beat.isLight ? "pn-scrim pn-scrim-light" : "pn-scrim pn-scrim-dark"}
                aria-hidden="true"
              />
            </div>

            <div className="pn-beat-content">
              <p className="pn-eyebrow">
                <span className="pn-eyebrow-code">{beat.code}</span>
                <span>{beat.eyebrow}</span>
              </p>

              {idx === 0 ? (
                <h1 className="pn-hero-title">
                  {beat.headline.split("\n").map((line) => (
                    <span key={line} className="pn-line">
                      {line}
                    </span>
                  ))}
                </h1>
              ) : (
                <h2 className="pn-hero-title">
                  {beat.headline.split("\n").map((line) => (
                    <span key={line} className="pn-line">
                      {line}
                    </span>
                  ))}
                </h2>
              )}

              <p className="pn-beat-note">{beat.note}</p>

              <div className="pn-cta-row">
                {idx === 0 && (
                  <>
                    <a href="#order" className="pn-btn pn-btn-primary">
                      <span>Mail a roll</span>
                      <span className="pn-arrow" aria-hidden="true">
                        →
                      </span>
                    </a>
                    <a href="#lab" className="pn-btn pn-btn-ghost">
                      <span>Test push/pull</span>
                    </a>
                  </>
                )}
                {idx === 3 && (
                  <a href="#order" className="pn-btn pn-btn-ink">
                    <span>Build your mail-in slip</span>
                    <span className="pn-arrow" aria-hidden="true">
                      →
                    </span>
                  </a>
                )}
              </div>
            </div>
          </div>
        ))}

        {/* Persistent live darkroom telemetry bar at bottom-left */}
        {!reduced && (
          <div className="pn-telemetry" aria-hidden="true">
            <span>
              <small>TEMP</small>
              <strong ref={tempRef}>21.0 °C</strong>
            </span>
            <span>
              <small>TIME</small>
              <strong ref={timerRef}>00:00</strong>
            </span>
            <span>
              <small>FRAME</small>
              <strong ref={frameRef}>00A</strong>
            </span>
          </div>
        )}

        {!reduced && (
          <div className="pn-scroll-cue" aria-hidden="true">
            <span>Scroll to develop</span>
            <span className="pn-scroll-line" />
          </div>
        )}
      </div>
    </section>
  );
}
