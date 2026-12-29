"use client";

import { useEffect, useRef, useState } from "react";
import { Picture } from "../assets";
import {
  addHostScrollListener,
  getElementScrollTop,
  getHostScrollY,
  getHostViewportHeight,
  scrollToHostY,
} from "../motion/hostScroll";
import { useReducedMotion } from "../motion/useReducedMotion";
import { publishStageHud } from "./bus";
import {
  INKS,
  INSTRUMENTS,
  NIB_GRINDS,
  type InkId,
  type InkSpec,
  type InstrumentId,
  type NibGrindId,
} from "./catalog";
import { stageAt, trackProgress } from "./choreography";

interface InstrumentStageProps {
  activeInk: InkSpec;
  onSelectInk: (id: InkId) => void;
  onAddInstrument: (id: InstrumentId, grind: NibGrindId, qty: number) => void;
}

export function InstrumentStage({
  activeInk,
  onSelectInk,
  onAddInstrument,
}: InstrumentStageProps) {
  const reduced = useReducedMotion();
  const trackRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const layerRefs = useRef<(HTMLElement | null)[]>([]);
  const penRefs = useRef<(HTMLDivElement | null)[]>([]);
  const capRefs = useRef<(HTMLDivElement | null)[]>([]);
  const sheenRefs = useRef<(HTMLDivElement | null)[]>([]);
  const caliperRefs = useRef<(HTMLDivElement | null)[]>([]);
  const copyRefs = useRef<(HTMLDivElement | null)[]>([]);
  const strokeRefs = useRef<(SVGPathElement | null)[]>([]);
  const railFillRef = useRef<HTMLSpanElement>(null);

  const [activeChapter, setActiveChapter] = useState(0);
  const [selectedGrinds, setSelectedGrinds] = useState<Record<InstrumentId, NibGrindId>>({
    architect: "arch",
    ledger: "f",
    pocket: "stub",
  });
  const [quantities, setQuantities] = useState<Record<InstrumentId, number>>({
    architect: 1,
    ledger: 1,
    pocket: 1,
  });

  useEffect(() => {
    if (reduced) {
      for (let i = 0; i < INSTRUMENTS.length; i += 1) {
        const layer = layerRefs.current[i];
        if (layer) {
          layer.style.opacity = "";
          layer.style.transform = "";
          layer.style.pointerEvents = "";
          layer.removeAttribute("aria-hidden");
        }
        const pen = penRefs.current[i];
        if (pen) pen.style.transform = "";
        const cap = capRefs.current[i];
        if (cap) {
          cap.style.transform = "";
          cap.style.opacity = "";
        }
        const sheen = sheenRefs.current[i];
        if (sheen) sheen.style.filter = "";
        const caliper = caliperRefs.current[i];
        if (caliper) caliper.style.opacity = "";
        const copy = copyRefs.current[i];
        if (copy) {
          copy.style.opacity = "";
          copy.style.transform = "";
        }
        const pathEl = strokeRefs.current[i];
        if (pathEl) {
          pathEl.style.strokeDasharray = "";
          pathEl.style.strokeDashoffset = "";
        }
      }
      publishStageHud({ chapterIndex: 0, beat: "settled", inStage: true });
      return;
    }

    const track = trackRef.current;
    const stage = stageRef.current;
    if (!track || !stage) return;

    const strokeLengths = strokeRefs.current.map((pathEl) => {
      if (!pathEl) return 100;
      const len = pathEl.getTotalLength();
      pathEl.style.strokeDasharray = `${len}`;
      pathEl.style.strokeDashoffset = `${len}`;
      return len;
    });

    let raf = 0;
    let dirty = true;
    let lastChapter = -1;
    let lastBeat = "";
    let lastInStage = true;

    const renderFrame = () => {
      raf = 0;
      if (!dirty) return;
      dirty = false;

      const scrollY = getHostScrollY();
      const vh = getHostViewportHeight();
      const top = getElementScrollTop(track);
      const p = trackProgress(scrollY, top, track.offsetHeight, vh);
      const stageBottom = top + track.offsetHeight - scrollY;
      const inStage = stageBottom > vh * 0.35;
      const state = stageAt(p);

      stage.style.setProperty("--fr-p", p.toFixed(4));
      if (railFillRef.current) {
        railFillRef.current.style.transform = `scaleY(${Math.max(0.02, p).toFixed(4)})`;
      }

      for (let i = 0; i < INSTRUMENTS.length; i += 1) {
        const frame = state.chapters[i];
        const layer = layerRefs.current[i];
        if (layer) {
          layer.style.opacity = frame.opacity.toFixed(4);
          layer.style.transform = `translate3d(0, ${frame.layerShiftVh.toFixed(2)}vh, 0)`;
          const interactive = i === state.chapterIndex && frame.opacity > 0.45;
          layer.style.pointerEvents = interactive ? "auto" : "none";
          layer.setAttribute("aria-hidden", interactive ? "false" : "true");
        }
        const pen = penRefs.current[i];
        if (pen) {
          pen.style.transform = `translate3d(${frame.penX.toFixed(2)}%, ${frame.penY.toFixed(2)}%, 0) rotate(${frame.penRotateDeg.toFixed(2)}deg) scale(${frame.penScale.toFixed(4)})`;
        }
        const cap = capRefs.current[i];
        if (cap) {
          cap.style.transform = `translate3d(${frame.capSlideX.toFixed(2)}%, ${frame.capDropY.toFixed(2)}%, 0)`;
          cap.style.opacity = frame.capOpacity.toFixed(3);
        }
        const sheen = sheenRefs.current[i];
        if (sheen) {
          // Modulate native brightness strictly across opaque pen pixels (zero rectangular box artifact)
          const b = 1 + frame.sheenX * 0.16;
          const c = 1 + frame.sheenX * 0.04;
          sheen.style.filter = `brightness(${b.toFixed(3)}) contrast(${c.toFixed(3)})`;
        }
        const caliper = caliperRefs.current[i];
        if (caliper) {
          caliper.style.opacity = frame.caliperOpacity.toFixed(3);
        }
        const copy = copyRefs.current[i];
        if (copy) {
          copy.style.opacity = frame.copyOpacity.toFixed(3);
          copy.style.transform = `translate3d(0, ${frame.copyLiftPx.toFixed(1)}px, 0)`;
        }
        const pathEl = strokeRefs.current[i];
        if (pathEl) {
          const len = strokeLengths[i] ?? 100;
          pathEl.style.strokeDashoffset = `${(len * (1 - frame.inkProgress)).toFixed(2)}`;
        }
      }

      if (
        state.chapterIndex !== lastChapter ||
        state.beat !== lastBeat ||
        inStage !== lastInStage
      ) {
        lastChapter = state.chapterIndex;
        lastBeat = state.beat;
        lastInStage = inStage;
        setActiveChapter(state.chapterIndex);
        publishStageHud({
          chapterIndex: state.chapterIndex,
          beat: state.beat,
          inStage,
        });
      }
    };

    const schedule = () => {
      dirty = true;
      if (!raf) raf = requestAnimationFrame(renderFrame);
    };

    renderFrame();
    const removeScroll = addHostScrollListener(schedule, { passive: true });
    window.addEventListener("resize", schedule, { passive: true });

    return () => {
      cancelAnimationFrame(raf);
      removeScroll();
      window.removeEventListener("resize", schedule);
    };
  }, [reduced]);

  const scrollToNext = (index: number) => {
    const track = trackRef.current;
    if (!track) return;
    if (index < INSTRUMENTS.length - 1) {
      const top = getElementScrollTop(track);
      const span = Math.max(0, track.offsetHeight - getHostViewportHeight());
      const nextFrac = (index + 1) / INSTRUMENTS.length + (1 / INSTRUMENTS.length) * 0.72;
      scrollToHostY(top + span * nextFrac, "smooth");
    } else {
      document.getElementById("inks")?.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="instruments"
      ref={trackRef}
      data-fr-track=""
      className={`fr-track${reduced ? " is-reduced" : ""}`}
      aria-label="Fountain pen collection showcase"
    >
      <div
        ref={stageRef}
        className="fr-stage"
        data-active-chapter={activeChapter}
      >
        <div className="fr-stage-backdrop" aria-hidden="true">
          <Picture
            asset="stage-slate"
            widths={[800, 1600]}
            sizes="100vw"
            alt=""
            ratio={16 / 9}
            className="fr-backdrop-pic"
            imgClassName="fr-backdrop-img"
            priority
          />
          <div className="fr-stage-scrim" />
        </div>

        <div className="fr-progress-rail" aria-hidden="true">
          <span ref={railFillRef} className="fr-progress-fill" style={{ backgroundColor: activeInk.hex }} />
        </div>

        {INSTRUMENTS.map((item, i) => {
          const grindId = selectedGrinds[item.id];
          const qty = quantities[item.id];
          const TitleTag = i === 0 ? "h1" : "h2";
          const currentInkColor = activeInk.hex;

          return (
            <article
              key={item.id}
              data-fr-chapter={i}
              ref={(el) => {
                layerRefs.current[i] = el;
              }}
              className={`fr-chapter fr-chapter-${item.id}${i === 0 ? " is-first" : ""}`}
              style={{ "--fr-item-glow": item.glowRgba } as React.CSSProperties}
            >
              <div className="fr-chapter-glow" aria-hidden="true" />

              <div className="fr-chapter-grid">
                <div
                  className="fr-copy"
                  ref={(el) => {
                    copyRefs.current[i] = el;
                  }}
                >
                  <p className="fr-kicker">
                    <span className="fr-kicker-idx">{item.index}</span>
                    <span>{item.material}</span>
                  </p>

                  <TitleTag className="fr-title">{item.name}</TitleTag>

                  <p className="fr-line">{item.line}</p>

                  <div className="fr-spec-row">
                    <span>{item.massGrams} g</span>
                    <span className="fr-spec-dot" aria-hidden="true" />
                    <span>{item.lengthCappedMm} mm</span>
                    <span className="fr-spec-dot" aria-hidden="true" />
                    <span>{item.nibSpec}</span>
                  </div>

                  <div className="fr-price-line">
                    <span className="fr-price">${item.priceUsd}</span>
                    <div className="fr-swatch-row" role="group" aria-label="Preview ink color">
                      {INKS.map((ink) => (
                        <button
                          key={ink.id}
                          type="button"
                          className={`fr-mini-swatch${activeInk.id === ink.id ? " is-selected" : ""}`}
                          style={{ backgroundColor: ink.hex }}
                          onClick={() => onSelectInk(ink.id)}
                          aria-label={`Select ${ink.name} ink`}
                          aria-pressed={activeInk.id === ink.id}
                          title={ink.name}
                        />
                      ))}
                    </div>
                  </div>

                  <div className="fr-grind-row" role="group" aria-label={`Nib grind for ${item.name}`}>
                    {item.grinds.map((gId) => {
                      const g = NIB_GRINDS[gId];
                      return (
                        <button
                          key={gId}
                          type="button"
                          className={`fr-grind-btn${grindId === gId ? " is-active" : ""}`}
                          onClick={() => setSelectedGrinds((prev) => ({ ...prev, [item.id]: gId }))}
                          aria-pressed={grindId === gId}
                        >
                          {g.label}
                        </button>
                      );
                    })}
                  </div>

                  <div className="fr-action-row">
                    <div className="fr-stepper">
                      <button
                        type="button"
                        onClick={() =>
                          setQuantities((prev) => ({ ...prev, [item.id]: Math.max(1, prev[item.id] - 1) }))
                        }
                        aria-label={`Decrease quantity for ${item.name}`}
                      >
                        −
                      </button>
                      <span>{qty}</span>
                      <button
                        type="button"
                        onClick={() =>
                          setQuantities((prev) => ({ ...prev, [item.id]: Math.min(9, prev[item.id] + 1) }))
                        }
                        aria-label={`Increase quantity for ${item.name}`}
                      >
                        +
                      </button>
                    </div>

                    <button
                      type="button"
                      className="fr-btn fr-btn-primary"
                      onClick={() => onAddInstrument(item.id, grindId, qty)}
                    >
                      <span>Add to tray</span>
                      <span className="fr-btn-arrow" aria-hidden="true">→</span>
                    </button>
                  </div>
                </div>

                <div className="fr-object-stage">
                  {/* Live calligraphic SVG ink ribbon drawn directly as scroll uncaps and sweeps the nib */}
                  <svg
                    className="fr-ink-ribbon"
                    viewBox="0 0 650 180"
                    fill="none"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                  >
                    <path
                      ref={(el) => {
                        strokeRefs.current[i] = el;
                      }}
                      d={item.strokePath}
                      stroke={currentInkColor}
                      strokeWidth={NIB_GRINDS[grindId].strokeWidthPx * 1.45}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>

                  {/* Precision drafting caliper readout */}
                  <div
                    className="fr-caliper"
                    ref={(el) => {
                      caliperRefs.current[i] = el;
                    }}
                    aria-hidden="true"
                  >
                    <div className="fr-caliper-line" />
                    <div className="fr-caliper-labels">
                      <span>{item.lengthCappedMm} MM CAPPED</span>
                      <span>{item.lengthPostedMm} MM POSTED</span>
                    </div>
                  </div>

                  {/* Assembled / un-capping studio-photographed fountain pen sprites inside one rigid axis rig */}
                  <div
                    className="fr-assembly"
                    ref={(el) => {
                      penRefs.current[i] = el;
                    }}
                  >
                    <div
                      className="fr-pen-rig"
                      ref={(el) => {
                        sheenRefs.current[i] = el;
                      }}
                    >
                      <Picture
                        asset={item.penAsset}
                        widths={[800, 1600]}
                        sizes="(max-width: 860px) 84vw, 48vw"
                        alt={`${item.name} uncapped fountain pen showing 14k gold nib`}
                        ratio={item.penAspect}
                        className="fr-pen-pic"
                        imgClassName="fr-pen-img"
                        priority={i === 0}
                      />
                    </div>

                    <div
                      className="fr-cap-rig"
                      ref={(el) => {
                        capRefs.current[i] = el;
                      }}
                      style={{
                        width: `${item.capWidthPct}%`,
                        top: `${item.capTopPct}%`,
                        left: `${item.capLeftClosedPct}%`,
                      }}
                    >
                      <Picture
                        asset={item.capAsset}
                        widths={[480, 960]}
                        sizes="(max-width: 860px) 52vw, 32vw"
                        alt={`${item.name} matching precision cap`}
                        ratio={item.capAspect}
                        className="fr-cap-pic"
                        imgClassName="fr-cap-img"
                        priority={i === 0}
                      />
                    </div>
                  </div>
                </div>
              </div>

              <button
                type="button"
                className="fr-scroll-cue"
                onClick={() => scrollToNext(i)}
                aria-label={i < INSTRUMENTS.length - 1 ? `Next instrument: ${INSTRUMENTS[i + 1].name}` : "Jump to ink desk"}
              >
                <span className="fr-scroll-cue-label">
                  {i < INSTRUMENTS.length - 1 ? `Scroll to ${INSTRUMENTS[i + 1].tab.toLowerCase()}` : "Test the inks"}
                </span>
                <svg viewBox="0 0 28 16" width="22" height="12" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                  <path d="M2 2l12 11L26 2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
            </article>
          );
        })}
      </div>
    </section>
  );
}
