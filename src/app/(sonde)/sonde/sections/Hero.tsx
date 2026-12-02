"use client";

import { useMemo } from "react";
import { PARTNERS } from "../brand/PartnerMarks";
import {
  computeFieldUniforms,
  formatWatchClock,
  getChannelById,
} from "../halftone/channels";
import { HalftoneField } from "../halftone/HalftoneField";
import { useSonde } from "../halftone/SondeProvider";
import { Magnetic } from "../motion/Magnetic";
import { SplitText } from "../motion/SplitText";

export function Hero() {
  const { state } = useSonde();
  const channel = useMemo(() => getChannelById(state.activeChannelId), [state.activeChannelId]);
  const uniforms = useMemo(
    () => computeFieldUniforms(channel, 0.35, state.watchProgress),
    [channel, state.watchProgress],
  );
  const clock = useMemo(() => formatWatchClock(state.watchProgress), [state.watchProgress]);

  return (
    <section id="overview" className="snd-hero-section" aria-labelledby="snd-hero-title">
      <div className="snd-container">
        <div className="snd-hero-frame">
          <HalftoneField
            variant="hero"
            channelId={state.activeChannelId}
            watchProgress={state.watchProgress}
            paused={state.fieldPaused}
            touchActive={state.touchFieldActive}
            className="snd-hero-field"
            label="Interactive halftone dot-matrix cloudscape rising beneath the hero headline"
          />

          <div className="snd-hero-chrome" aria-hidden="true">
            <span className="snd-mono snd-hero-readout">
              <span className="snd-live-dot" />
              FIELD {channel.indexLabel} · PITCH {uniforms.pitch.toFixed(1)} PX
            </span>
            <span className="snd-mono snd-hero-readout">{clock} · READ-ONLY</span>
          </div>

          <div className="snd-hero-copy">
            <SplitText
              as="h1"
              id="snd-hero-title"
              hero
              baseDelay={0}
              stepMs={70}
              className="snd-hero-title"
              lines={["Your sharpest analyst", "never sleeps."]}
            />

            <p className="snd-hero-sub snd-hero-item" style={{ "--hero-delay": "160ms" } as React.CSSProperties}>
              Automate overnight triage, correlate signals across six channels, and wake to a
              citation-locked engineering brief before standup.
            </p>

            <div
              className="snd-hero-ctas snd-hero-item"
              style={{ "--hero-delay": "240ms" } as React.CSSProperties}
            >
              <Magnetic strength={10}>
                <a href="#demo" className="snd-btn-light">
                  <span>Start Free</span>
                  <span className="snd-arrow-slot" aria-hidden="true">
                    <span className="snd-arrow-a">→</span>
                    <span className="snd-arrow-b">→</span>
                  </span>
                </a>
              </Magnetic>

              <a href="#modalities" className="snd-btn-ghost">
                <span>Book a Demo</span>
              </a>
            </div>
          </div>
        </div>

        <div
          className="snd-partner-rail snd-hero-item"
          style={{ "--hero-delay": "640ms" } as React.CSSProperties}
          aria-label="Engineering teams running overnight watches"
        >
          {PARTNERS.map((partner) => (
            <div className="snd-partner-item" key={partner.id}>
              <span className="snd-partner-glyph">{partner.renderGlyph()}</span>
              <span className="snd-partner-name">{partner.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
