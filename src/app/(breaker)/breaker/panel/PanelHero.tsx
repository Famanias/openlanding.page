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
import { publishPanelStatus } from "./bus";
import { CIRCUIT_LABELS, frameAt, trackProgress, type PanelPhase } from "./stage";

const PHASE_COPY: Record<PanelPhase, { step: string; title: string; detail: string }> = {
  closed: {
    step: "01 / FAULT DETECTED",
    title: "03:14 UTC. Billing tripped.",
    detail: "Null tax rate crashes checkout. Nobody's phone rings.",
  },
  opening: {
    step: "02 / ENCLOSURE OPEN",
    title: "Five circuits. One fault.",
    detail: "Breaker opens CKT-03 and isolates the live stack trace.",
  },
  tracing: {
    step: "03 / ROOT CAUSE",
    title: "Commit 8f3a91c isolated.",
    detail: "Replayed failing invoice payload inside an ephemeral sandbox.",
  },
  patching: {
    step: "04 / SANDBOX PATCH",
    title: "Four lines. 42/42 passing.",
    detail: "Patch cartridge verified with zero regressions in 11.4 seconds.",
  },
  restored: {
    step: "05 / BACK ONLINE",
    title: "Zero engineers paged.",
    detail: "Canary green at 03:15 UTC. Draft summary waiting at 09:00.",
  },
};

export function PanelHero() {
  const reduced = useReducedMotion();
  const trackRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const doorRef = useRef<HTMLDivElement>(null);
  const doorShadeRef = useRef<HTMLDivElement>(null);
  const faultTraceRef = useRef<HTMLDivElement>(null);
  const fuseRef = useRef<HTMLDivElement>(null);
  const diffCardRef = useRef<HTMLDivElement>(null);
  const resolvedRef = useRef<HTMLDivElement>(null);
  const clockRef = useRef<HTMLSpanElement>(null);
  const testCountRef = useRef<HTMLSpanElement>(null);

  const [phase, setPhase] = useState<PanelPhase>("closed");
  const [billingTripped, setBillingTripped] = useState(true);
  const [manualOpen, setManualOpen] = useState(false);

  useEffect(() => {
    if (reduced) {
      publishPanelStatus({
        phase: manualOpen ? "restored" : "closed",
        billingTripped: !manualOpen,
        clock: manualOpen ? "03:15:16 UTC" : "03:14:08 UTC",
        pastHero: false,
      });
      return;
    }

    const track = trackRef.current;
    const stage = stageRef.current;
    if (!track || !stage) return;

    let raf = 0;
    let needsDraw = true;
    let lastPhase: PanelPhase = "closed";
    let lastTripped = true;
    let lastClock = "03:14:08 UTC";
    let lastPast = false;

    const applyFrame = () => {
      raf = 0;
      if (!needsDraw) return;
      needsDraw = false;

      const scrollY = getHostScrollY();
      const top = getElementScrollTop(track);
      const p = trackProgress(scrollY, top, track.offsetHeight, getHostViewportHeight());
      const frame = frameAt(p);

      stage.style.setProperty("--bk-p", p.toFixed(4));
      stage.style.setProperty("--bk-open", frame.doorOpen.toFixed(4));
      stage.style.setProperty("--bk-trace", frame.faultTrace.toFixed(4));
      stage.style.setProperty("--bk-patch", frame.patchSeat.toFixed(4));
      stage.style.setProperty("--bk-restored", frame.breakerRestored.toFixed(4));

      if (doorRef.current) {
        doorRef.current.style.transform = `rotateY(${(-frame.doorAngle).toFixed(2)}deg)`;
        const fade = frame.doorAngle <= 72 ? 1 : Math.max(0, 1 - (frame.doorAngle - 72) / 18);
        doorRef.current.style.opacity = fade.toFixed(3);
        doorRef.current.style.pointerEvents = fade < 0.05 ? "none" : "";
      }
      if (doorShadeRef.current) {
        doorShadeRef.current.style.opacity = (frame.doorOpen * 0.45).toFixed(3);
      }
      if (faultTraceRef.current) {
        faultTraceRef.current.style.transform = `scaleY(${frame.faultTrace.toFixed(4)})`;
        faultTraceRef.current.style.opacity = frame.billingTripped
          ? Math.min(1, frame.faultTrace * 2).toFixed(3)
          : "0";
      }
      if (fuseRef.current) {
        const y = (1 - frame.patchSeat) * -52;
        fuseRef.current.style.transform = `translate3d(0, ${y.toFixed(1)}px, 0) scale(${(0.92 + frame.patchSeat * 0.08).toFixed(4)})`;
        fuseRef.current.style.opacity = frame.patchSeat > 0.02 ? Math.min(1, frame.patchSeat * 1.4).toFixed(3) : "0";
      }
      if (diffCardRef.current) {
        const showDiff = Math.max(frame.faultTrace, frame.patchSeat);
        diffCardRef.current.style.transform = `translate3d(0, ${((1 - showDiff) * 20).toFixed(1)}px, 0)`;
        diffCardRef.current.style.opacity = showDiff > 0.05 ? Math.min(1, showDiff * 1.35).toFixed(3) : "0";
      }
      if (resolvedRef.current) {
        resolvedRef.current.style.opacity = frame.resolvedBanner.toFixed(3);
        resolvedRef.current.style.transform = `translate3d(0, ${((1 - frame.resolvedBanner) * 14).toFixed(1)}px, 0)`;
      }
      if (clockRef.current && frame.clock !== lastClock) {
        clockRef.current.textContent = frame.clock;
      }
      if (testCountRef.current) {
        testCountRef.current.textContent = `${frame.testsPassed}/42`;
      }

      const pastHero = p > 0.06;
      if (
        frame.phase !== lastPhase ||
        frame.billingTripped !== lastTripped ||
        frame.clock !== lastClock ||
        pastHero !== lastPast
      ) {
        lastPhase = frame.phase;
        lastTripped = frame.billingTripped;
        lastClock = frame.clock;
        lastPast = pastHero;
        setPhase(frame.phase);
        setBillingTripped(frame.billingTripped);
        publishPanelStatus({
          phase: frame.phase,
          billingTripped: frame.billingTripped,
          clock: frame.clock,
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
  }, [reduced, manualOpen]);

  const effectivePhase: PanelPhase = reduced ? (manualOpen ? "restored" : "tracing") : phase;
  const effectiveTripped = reduced ? !manualOpen : billingTripped;
  const copy = PHASE_COPY[effectivePhase];

  return (
    <section id="panel" ref={trackRef} className="bk-track" data-reduced={reduced} aria-label="Autonomous incident resolution panel">
      <div id="top" className="bk-top-anchor" />
      <div ref={stageRef} className="bk-stage" data-phase={effectivePhase} data-restored={!effectiveTripped}>
        <div className="bk-stage-grid">
          {/* Left architectural editorial column */}
          <div className="bk-hero-copy">
            <div className="bk-eyebrow-row">
              <span className="bk-status-pill" data-state={effectiveTripped ? "fault" : "live"}>
                <span className="bk-pill-dot" aria-hidden="true" />
                <span>{effectiveTripped ? "CKT-03 TRIPPED" : "ALL 5 CIRCUITS LIVE"}</span>
              </span>
              <span ref={clockRef} className="bk-mono-clock">
                {reduced ? (manualOpen ? "03:15:16 UTC" : "03:14:08 UTC") : "03:14:08 UTC"}
              </span>
            </div>

            <h1 className="bk-h1">
              <span className="bk-mask-line"><span>Sleep through</span></span>{" "}
              <span className="bk-mask-line"><span>the incident.</span></span>
            </h1>

            <p className="bk-lead">
              Autonomous on-call coding agent. Isolates the bad commit, verifies the patch, and throws production back live before a pager rings.
            </p>

            <div className="bk-hero-actions">
              <a href="#connect" className="bk-btn bk-btn-primary">
                <span className="bk-btn-label">Connect a repo</span>
              </a>
              <a href="#lab" className="bk-btn bk-btn-ghost">
                <span className="bk-btn-label">Trip a circuit</span>
              </a>
            </div>

            {/* Live scroll phase telemetry readout */}
            <div className="bk-phase-card" aria-live="polite">
              <div className="bk-phase-meta">
                <span className="bk-mono-kicker">{copy.step}</span>
                <span className="bk-phase-tests">
                  SANDBOX <strong ref={testCountRef}>{reduced ? (manualOpen ? "42/42" : "0/42") : "0/42"}</strong>
                </span>
              </div>
              <p className="bk-phase-title">{copy.title}</p>
              <p className="bk-phase-detail">{copy.detail}</p>
              {reduced && (
                <button
                  type="button"
                  className="bk-btn bk-btn-sm bk-reduced-toggle"
                  onClick={() => setManualOpen((v) => !v)}
                >
                  <span className="bk-btn-label">{manualOpen ? "Reset fault to 03:14" : "Run patch & throw breaker"}</span>
                </button>
              )}
            </div>
          </div>

          {/* Right sculptural 3D hinged breaker cabinet */}
          <div className="bk-cabinet-wrap">
            <div className="bk-cabinet-chassis">
              {/* Interior photographed DIN rail & 5 copper busbars */}
              <div className="bk-cabinet-bay">
                <Picture
                  asset="panel-bay"
                  widths={[800, 1600]}
                  sizes="(max-width: 960px) 94vw, 52vw"
                  alt="Open steel circuit-breaker cabinet interior showing a brushed aluminum backplate, horizontal steel DIN rail, and five vertical machined copper busbars"
                  ratio={1840 / 1752}
                  priority
                  className="bk-bay-photo"
                />

                {/* Five live photographed DIN-rail circuit breakers aligned directly over the 5 copper busbars */}
                <div className="bk-din-row" role="list" aria-label="Production service circuits">
                  {CIRCUIT_LABELS.map((ckt, idx) => {
                    const isBilling = idx === 2;
                    const tripped = isBilling && effectiveTripped;
                    return (
                      <div
                        key={ckt.id}
                        role="listitem"
                        className="bk-din-slot"
                        data-tripped={tripped}
                        data-target={isBilling}
                      >
                        <div className="bk-switch-stack">
                          <Picture
                            asset="breaker-up"
                            widths={[240, 480]}
                            sizes="(max-width: 960px) 16vw, 8vw"
                            alt={`${ckt.name} circuit breaker switched on`}
                            ratio={542 / 2265}
                            priority
                            className="bk-switch-img bk-switch-up"
                          />
                          {isBilling && (
                            <Picture
                              asset="breaker-down"
                              widths={[240, 480]}
                              sizes="(max-width: 960px) 16vw, 8vw"
                              alt="BILLING circuit breaker tripped down in safety orange fault state"
                              ratio={542 / 2265}
                              priority
                              className="bk-switch-img bk-switch-down"
                            />
                          )}
                        </div>
                        <span className="bk-din-tag" data-tripped={tripped}>
                          <span className="bk-din-id">{ckt.id}</span>
                          <span className="bk-din-name">{ckt.name}</span>
                        </span>
                      </div>
                    );
                  })}
                </div>

                {/* Animated copper fault pulse descending straight down the 3rd copper busbar */}
                <div ref={faultTraceRef} className="bk-fault-beam" aria-hidden="true" />

                {/* Photographed copper diagnostic patch cartridge seating onto the 3rd busbar */}
                <div ref={fuseRef} className="bk-fuse-seat" aria-hidden="true">
                  <Picture
                    asset="fuse-module"
                    widths={[240, 480]}
                    sizes="(max-width: 960px) 18vw, 7vw"
                    alt=""
                    ratio={502 / 1688}
                    className="bk-fuse-photo"
                  />
                </div>

                {/* Surgical 4-line diff plate pinned inside the lower cabinet */}
                <div ref={diffCardRef} className="bk-diff-plate" data-verified={!effectiveTripped}>
                  <div className="bk-diff-head">
                    <span>src/billing/tax.ts:84</span>
                    <span>{effectiveTripped ? "commit 8f3a91c" : "PATCH VERIFIED"}</span>
                  </div>
                  <code className="bk-diff-del">- const rate = region.taxRate;</code>
                  <code className="bk-diff-add">+ const rate = region?.taxRate ?? 0;</code>
                </div>

                {/* Final restored seal */}
                <div ref={resolvedRef} className="bk-restored-seal" aria-hidden="true">
                  <span>03:15 UTC</span>
                  <strong>0 ENGINEERS PAGED</strong>
                </div>
              </div>

              {/* Real photographed matte-steel cabinet door hinged on the left edge */}
              <div ref={doorRef} className="bk-door-leaf" aria-hidden="true">
                <Picture
                  asset="panel-door"
                  widths={[800, 1600]}
                  sizes="(max-width: 960px) 94vw, 52vw"
                  alt="Closed matte charcoal-steel industrial breaker enclosure door with brushed steel handle and recessed orange fault sight-slit"
                  ratio={1358 / 1414}
                  priority
                  className="bk-door-photo"
                />
                <div className="bk-door-stencil">
                  <span className="bk-door-serial">UNIT 04 // PROD-US-EAST</span>
                  <span className="bk-door-alert">CKT-03 FAULT</span>
                </div>
                <div ref={doorShadeRef} className="bk-door-shade" />
              </div>
            </div>

            <div className="bk-scroll-cue" aria-hidden="true">
              <span className="bk-scroll-line" />
              <span>SCROLL TO OPEN &amp; PATCH</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
