"use client";

import { useEffect, useRef, useState } from "react";
import { Picture } from "../assets";
import {
  addHostScrollListener,
  getElementScrollTop,
  getHostScrollY,
  getHostViewportHeight,
} from "../motion/hostScroll";
import { useReducedMotion } from "../motion/useReducedMotion";
import { publishClimbStatus } from "./bus";
import { buildRoutePath, climbAt, HERO_PROBLEM, trackProgress } from "./routeData";

const ROUTE_PATH = buildRoutePath(HERO_PROBLEM);

export function ClimbHero() {
  const reduced = useReducedMotion();
  const trackRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const wallRef = useRef<HTMLDivElement>(null);
  const routeStrokeRef = useRef<SVGPathElement>(null);
  const cruxRingRef = useRef<HTMLDivElement>(null);
  const heightReadoutRef = useRef<HTMLSpanElement>(null);
  const sentBadgeRef = useRef<HTMLDivElement>(null);

  const [activeIndex, setActiveIndex] = useState(0);
  const [sent, setSent] = useState(false);
  const [manualStep, setManualStep] = useState(2);
  const [tappedHold, setTappedHold] = useState<{ index: number; tick: number } | null>(null);

  useEffect(() => {
    if (reduced) {
      const m = HERO_PROBLEM[manualStep];
      if (heightReadoutRef.current) {
        heightReadoutRef.current.textContent = `${m.heightMeters.toFixed(1)} m`;
      }
      publishClimbStatus({
        activeIndex: manualStep,
        heightMeters: m.heightMeters,
        sent: manualStep === HERO_PROBLEM.length - 1,
        pastHero: false,
      });
      return;
    }

    const track = trackRef.current;
    const stage = stageRef.current;
    const pathEl = routeStrokeRef.current;
    if (!track || !stage) return;

    const totalLen = pathEl ? pathEl.getTotalLength() : 100;
    if (pathEl) {
      pathEl.style.strokeDasharray = `${totalLen}`;
      pathEl.style.strokeDashoffset = `${totalLen}`;
    }

    let raf = 0;
    let needsDraw = true;
    let lastActive = 0;
    let lastSent = false;
    let lastHeight = 0.9;
    let lastPast = false;

    const applyFrame = () => {
      raf = 0;
      if (!needsDraw) return;
      needsDraw = false;

      const scrollY = getHostScrollY();
      const top = getElementScrollTop(track);
      const p = trackProgress(scrollY, top, track.offsetHeight, getHostViewportHeight());
      const frame = climbAt(p);

      stage.style.setProperty("--cx-p", p.toFixed(4));
      stage.style.setProperty("--cx-crux", frame.cruxBurst.toFixed(3));

      if (wallRef.current) {
        wallRef.current.style.transform = `translate3d(${frame.panX.toFixed(2)}%, ${frame.wallShiftPct.toFixed(2)}%, 0) scale(${frame.wallScale.toFixed(4)})`;
      }
      if (pathEl) {
        pathEl.style.strokeDashoffset = `${(totalLen * (1 - frame.traceLength)).toFixed(2)}`;
      }
      if (cruxRingRef.current) {
        const ringScale = 0.65 + frame.cruxBurst * 1.15;
        cruxRingRef.current.style.transform = `translate(-50%, -50%) scale(${ringScale.toFixed(3)})`;
        cruxRingRef.current.style.opacity = (frame.cruxBurst * 0.95).toFixed(3);
      }
      if (heightReadoutRef.current) {
        heightReadoutRef.current.textContent = `${frame.heightMeters.toFixed(1)} m`;
      }
      if (sentBadgeRef.current) {
        sentBadgeRef.current.style.opacity = frame.sent ? "1" : "0";
        sentBadgeRef.current.style.transform = frame.sent ? "translate3d(0,0,0) scale(1)" : "translate3d(0,10px,0) scale(0.94)";
      }

      const pastHero = p > 0.08;
      if (
        frame.activeIndex !== lastActive ||
        frame.sent !== lastSent ||
        frame.heightMeters !== lastHeight ||
        pastHero !== lastPast
      ) {
        lastActive = frame.activeIndex;
        lastSent = frame.sent;
        lastHeight = frame.heightMeters;
        lastPast = pastHero;
        setActiveIndex(frame.activeIndex);
        setSent(frame.sent);
        publishClimbStatus({
          activeIndex: frame.activeIndex,
          heightMeters: frame.heightMeters,
          sent: frame.sent,
          pastHero,
        });
      }
    };

    const schedule = () => {
      needsDraw = true;
      if (!raf) raf = requestAnimationFrame(applyFrame);
    };

    applyFrame();
    const removeScroll = addHostScrollListener(schedule, { passive: true });
    window.addEventListener("resize", schedule, { passive: true });
    return () => {
      if (raf) cancelAnimationFrame(raf);
      removeScroll();
      window.removeEventListener("resize", schedule);
    };
  }, [reduced, manualStep]);

  const effectiveIndex = reduced ? manualStep : activeIndex;
  const effectiveSent = reduced ? manualStep === HERO_PROBLEM.length - 1 : sent;
  const activeMove = HERO_PROBLEM[effectiveIndex];

  const handleTapHold = (idx: number) => {
    setTappedHold((prev) => ({ index: idx, tick: (prev?.tick ?? 0) + 1 }));
    if (reduced) setManualStep(idx);
  };

  return (
    <section
      id="climb"
      ref={trackRef}
      className="cx-track"
      data-reduced={reduced}
      aria-label="Problem 14 climb sequence"
    >
      <div id="top" className="cx-top-anchor" />
      <div ref={stageRef} className="cx-stage" data-sent={effectiveSent}>
        <div className="cx-stage-grid">
          {/* Left editorial column */}
          <div className="cx-hero-copy">
            <div className="cx-eyebrow-row">
              <span className="cx-grade-tape" data-sent={effectiveSent}>
                {effectiveSent ? "PROBLEM 14 · SENT" : "PROBLEM 14 · V4"}
              </span>
              <span className="cx-mono-readout">
                <span ref={heightReadoutRef}>{activeMove.heightMeters.toFixed(1)} m</span> / 4.5 m
              </span>
            </div>

            <h1 className="cx-h1">
              <span className="cx-mask-line"><span>Find your</span></span>{" "}
              <span className="cx-mask-line"><span>crux.</span></span>
            </h1>

            <p className="cx-lead">
              Sunlit Baltic birch bouldering. Fifty-two fresh lines reset every Thursday.
            </p>

            <div className="cx-hero-actions">
              <a href="#book" className="cx-btn cx-btn-primary">
                <span className="cx-btn-label">Book first climb</span>
              </a>
              <a href="#problems" className="cx-btn cx-btn-ghost">
                <span className="cx-btn-label">Browse lines</span>
              </a>
            </div>

            {/* Active move beta tape card */}
            <div className="cx-move-card" aria-live="polite" data-crux={Boolean(activeMove.isCrux)}>
              <div className="cx-move-meta">
                <span className="cx-mono-kicker">
                  MOVE {activeMove.code}/05 · {activeMove.name.toUpperCase()}
                </span>
                <span className="cx-hold-type">{activeMove.holdType}</span>
              </div>
              <p className="cx-move-note">{activeMove.note}</p>
              <div className="cx-pip-row" aria-hidden="true">
                {HERO_PROBLEM.map((m) => (
                  <span
                    key={m.code}
                    className="cx-pip"
                    data-reached={m.index <= effectiveIndex}
                    data-crux={Boolean(m.isCrux)}
                    data-top={Boolean(m.isTop)}
                  />
                ))}
              </div>
              {reduced && (
                <button
                  type="button"
                  className="cx-btn cx-btn-sm cx-step-btn"
                  onClick={() => setManualStep((s) => (s + 1) % HERO_PROBLEM.length)}
                >
                  <span className="cx-btn-label">
                    {manualStep === HERO_PROBLEM.length - 1 ? "Restart at Start" : `Step to ${HERO_PROBLEM[manualStep + 1].name}`}
                  </span>
                </button>
              )}
            </div>
          </div>

          {/* Right towering birch climbing wall */}
          <div className="cx-wall-wrap">
            <div className="cx-wall-viewport">
              <div ref={wallRef} className="cx-wall-canvas">
                <Picture
                  asset="wall-slab"
                  widths={[800, 1400]}
                  sizes="(max-width: 960px) 94vw, 48vw"
                  alt="Sunlit Baltic birch plywood indoor bouldering wall with recessed steel T-nut grid"
                  ratio={3 / 4}
                  priority
                  className="cx-wall-photo"
                />

                {/* Dashed chalk route line drawing smoothly from START to TOP */}
                <svg className="cx-route-svg" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
                  <path d={ROUTE_PATH} className="cx-route-ghost" />
                  <path ref={routeStrokeRef} d={ROUTE_PATH} className="cx-route-progress" />
                </svg>

                {/* Crisp chalk dust burst centered behind Move 04 Crux */}
                <div
                  ref={cruxRingRef}
                  className="cx-chalk-burst"
                  style={{ left: `${HERO_PROBLEM[3].x}%`, top: `${HERO_PROBLEM[3].y}%` }}
                  aria-hidden="true"
                />

                {/* Real transparent studio-photographed holds mounted on the wall */}
                {HERO_PROBLEM.map((move) => {
                  const reached = move.index <= effectiveIndex;
                  const active = move.index === effectiveIndex;
                  const popped = tappedHold?.index === move.index ? tappedHold.tick % 2 : undefined;
                  return (
                    <button
                      key={move.code}
                      type="button"
                      className="cx-hold-btn"
                      style={{
                        left: `${move.x}%`,
                        top: `${move.y}%`,
                        ["--cx-scale" as string]: move.scale,
                        ["--cx-rot" as string]: `${move.rotate}deg`,
                      }}
                      data-reached={reached}
                      data-active={active}
                      data-color={move.color}
                      data-pop={popped}
                      aria-label={`Move ${move.code}: ${move.name}, ${move.holdType}`}
                      onClick={() => handleTapHold(move.index)}
                    >
                      <Picture
                        asset={`hold-${move.color}`}
                        widths={[240, 480]}
                        sizes="(max-width: 960px) 22vw, 10vw"
                        alt=""
                        ratio={1}
                        priority
                        className="cx-hold-photo"
                      />
                      <span className="cx-hold-tape" data-crux={Boolean(move.isCrux)} data-top={Boolean(move.isTop)}>
                        {move.isTop ? "TOP" : move.isCrux ? "CRUX" : move.code}
                      </span>
                      <span className="cx-tap-ring" aria-hidden="true" />
                    </button>
                  );
                })}
              </div>

              <div ref={sentBadgeRef} className="cx-sent-stamp" aria-hidden="true">
                <span>4.5 M</span>
                <strong>TOP MATCHED</strong>
              </div>
            </div>

            <div className="cx-scroll-cue" aria-hidden="true">
              <span className="cx-scroll-line" />
              <span>SCROLL TO CLIMB</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
