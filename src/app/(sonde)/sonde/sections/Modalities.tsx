"use client";

import { useMemo, type KeyboardEvent } from "react";
import { ChannelIcon } from "../brand/ChannelIcons";
import { CHANNELS, computeFieldUniforms, getChannelById } from "../halftone/channels";
import { HalftoneField } from "../halftone/HalftoneField";
import { useSonde } from "../halftone/SondeProvider";
import { Reveal } from "../motion/Reveal";
import { SplitText } from "../motion/SplitText";
import { useReducedMotion } from "../motion/useReducedMotion";

export function Modalities() {
  const { state, dispatch } = useSonde();
  const reduced = useReducedMotion();

  const active = useMemo(() => getChannelById(state.activeChannelId), [state.activeChannelId]);
  const uniforms = useMemo(
    () => computeFieldUniforms(active, 0.5, state.watchProgress),
    [active, state.watchProgress],
  );

  const handleBandKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      dispatch({ type: "stepChannel", delta: 1 });
      return;
    }
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      dispatch({ type: "stepChannel", delta: -1 });
      return;
    }
    const digit = Number(e.key);
    if (digit >= 1 && digit <= CHANNELS.length) {
      e.preventDefault();
      dispatch({ type: "selectChannel", id: CHANNELS[digit - 1].id });
    }
  };

  return (
    <section
      id="modalities"
      className="snd-section snd-modalities-section"
      aria-labelledby="snd-modalities-title"
    >
      <div className="snd-container">
        <div className="snd-editorial-head">
          <SplitText
            as="h2"
            id="snd-modalities-title"
            className="snd-section-title"
            lines={["Better understanding across", "modalities"]}
          />
          <Reveal as="p" variant="rise" delay={90} className="snd-section-sub">
            Select any channel tile or press keys 1–6. Watch the halftone signal field re-tune as
            raw overnight noise condenses into one grounded action brief.
          </Reveal>
        </div>

        {/* Signature Halftone Aperture Band: live halftone clouds breaking behind floating white tiles */}
        <Reveal variant="wipe" delay={120} className="snd-aperture-shell">
          <div
            className="snd-aperture-band"
            role="region"
            aria-label="Interactive cross-modal halftone aperture"
            tabIndex={0}
            onKeyDown={handleBandKeyDown}
          >
            <HalftoneField
              variant="aperture"
              channelId={state.activeChannelId}
              watchProgress={state.watchProgress}
              paused={state.fieldPaused}
              touchActive={state.touchFieldActive}
              className="snd-aperture-field"
              label={`Halftone signal cloud band tuned to ${active.label} channel`}
            />

            <div className="snd-aperture-tiles" role="tablist" aria-label="Modality channels">
              {CHANNELS.map((ch) => {
                const isSelected = ch.id === state.activeChannelId;
                return (
                  <button
                    key={ch.id}
                    type="button"
                    role="tab"
                    id={`snd-tab-${ch.id}`}
                    aria-selected={isSelected}
                    aria-controls="snd-resolution-panel"
                    className="snd-aperture-tile"
                    data-active={isSelected ? "true" : "false"}
                    aria-label={`${ch.indexLabel} ${ch.label}`}
                    onClick={() => dispatch({ type: "selectChannel", id: ch.id })}
                  >
                    <ChannelIcon id={ch.id} className="snd-tile-icon" />
                  </button>
                );
              })}
            </div>
          </div>

          <div className="snd-aperture-hud">
            <div className="snd-mono snd-hud-readout" aria-live="polite">
              <span>CHANNEL {active.indexLabel} · {active.label.toUpperCase()}</span>
              <span className="snd-hud-sep" aria-hidden="true">/</span>
              <span>PITCH {uniforms.pitch.toFixed(1)} PX</span>
              <span className="snd-hud-sep" aria-hidden="true">/</span>
              <span>INDEX {active.brief.latencyMs} MS</span>
            </div>

            <div className="snd-hud-controls">
              {!reduced ? (
                <>
                  <button
                    type="button"
                    className="snd-hud-btn snd-hud-touch-only"
                    onClick={() => dispatch({ type: "activateTouchField" })}
                    aria-pressed={state.touchFieldActive}
                  >
                    {state.touchFieldActive ? "Field active" : "Animate field"}
                  </button>
                  <button
                    type="button"
                    className="snd-hud-btn"
                    onClick={() => dispatch({ type: "toggleFieldPaused" })}
                    aria-pressed={state.fieldPaused}
                  >
                    {state.fieldPaused ? "Resume drift" : "Pause drift"}
                  </button>
                </>
              ) : (
                <span className="snd-mono snd-hud-static">STATIC POSTER · REDUCED MOTION</span>
              )}
            </div>
          </div>
        </Reveal>

        {/* Cross-Modal Noise -> Brief Resolution Deck */}
        <div
          id="snd-resolution-panel"
          role="tabpanel"
          aria-labelledby={`snd-tab-${active.id}`}
          className="snd-resolution-deck"
          data-dir={state.direction}
        >
          <div key={`noise-${active.id}`} className="snd-resolution-col snd-resolution-enter">
            <div className="snd-col-header">
              <span className="snd-mono snd-col-kicker">RAW OVERNIGHT SIGNALS</span>
              <span className="snd-mono snd-col-meta">3 FRAGMENTED EVENTS</span>
            </div>
            <ul className="snd-signal-list">
              {active.signals.map((sig, i) => (
                <li className="snd-signal-row" key={`${active.id}-${i}`}>
                  <div className="snd-signal-meta">
                    <span className="snd-mono snd-signal-time">{sig.time}</span>
                    <span className="snd-mono snd-signal-source">{sig.source}</span>
                  </div>
                  <p className="snd-signal-text">{sig.text}</p>
                </li>
              ))}
            </ul>
          </div>

          <div className="snd-condense-divider" aria-hidden="true">
            <span className="snd-condense-line" />
            <span className="snd-condense-node">
              <span className="snd-mono">04:00</span>
            </span>
            <span className="snd-condense-line" />
          </div>

          <div key={`brief-${active.id}`} className="snd-resolution-col snd-brief-col snd-resolution-enter">
            <div className="snd-col-header">
              <span className="snd-mono snd-col-kicker">CONDENSED ACTION BRIEF</span>
              <span className="snd-mono snd-confidence-badge">{active.brief.confidence}</span>
            </div>

            <h3 className="snd-brief-headline">{active.brief.headline}</h3>
            <p className="snd-brief-summary">{active.brief.summary}</p>

            <div className="snd-citation-row" aria-label="Verified line citations">
              {active.brief.citations.map((cite) => (
                <span className="snd-mono snd-citation-chip" key={cite}>
                  {cite}
                </span>
              ))}
            </div>

            <div className="snd-brief-action-bar">
              <span className="snd-brief-action-text">{active.brief.action}</span>
              <span className="snd-mono snd-saved-badge">−{active.savedMinutes} MIN</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
