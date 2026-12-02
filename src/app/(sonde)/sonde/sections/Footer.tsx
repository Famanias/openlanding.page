"use client";

import { useMemo } from "react";
import { SondeLogo } from "../brand/Logo";
import { computeFieldUniforms, getChannelById } from "../halftone/channels";
import { useSonde } from "../halftone/SondeProvider";
import { Reveal } from "../motion/Reveal";
import { SplitText } from "../motion/SplitText";
import { NAV_ITEMS } from "./nav";

export function Footer() {
  const { state } = useSonde();
  const channel = useMemo(() => getChannelById(state.activeChannelId), [state.activeChannelId]);
  const uniforms = useMemo(
    () => computeFieldUniforms(channel, 0.5, state.watchProgress),
    [channel, state.watchProgress],
  );

  return (
    <footer className="snd-footer">
      <div className="snd-container">
        <Reveal variant="draw" className="snd-footer-rule" aria-hidden="true">
          <span />
        </Reveal>

        <div className="snd-footer-top">
          <div className="snd-footer-brand">
            <SondeLogo />
            <p className="snd-footer-desc">
              Autonomous overnight operational intelligence. Condensing six engineering channels
              into one grounded 04:00 UTC morning brief.
            </p>
            <span className="snd-mono snd-footer-telemetry">
              HALFTONE ENGINE · PITCH {uniforms.pitch.toFixed(1)} PX · READ-ONLY
            </span>
          </div>

          <div className="snd-footer-cols">
            <div className="snd-footer-col">
              <span className="snd-mono snd-footer-heading">SECTIONS</span>
              <ul className="snd-footer-list">
                {NAV_ITEMS.map((item) => (
                  <li key={item.id}>
                    <a href={item.href} className="snd-footer-link">
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="snd-footer-col">
              <span className="snd-mono snd-footer-heading">ARCHITECTURE</span>
              <ul className="snd-footer-list">
                <li>
                  <a href="#guardrails" className="snd-footer-link">
                    Zero-Retention Index
                  </a>
                </li>
                <li>
                  <a href="#guardrails" className="snd-footer-link">
                    Citation Ledger
                  </a>
                </li>
                <li>
                  <a href="#demo" className="snd-footer-link">
                    Local Pilot Spec
                  </a>
                </li>
                <li>
                  <a href="#overview" className="snd-footer-link">
                    Back to top ↑
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="snd-footer-wordmark-wrap" aria-hidden="true">
          <SplitText as="p" lines={["Sonde"]} className="snd-footer-wordmark" />
        </div>

        <div className="snd-footer-bottom">
          <span className="snd-mono">SONDE SYSTEMS · FICTIONAL TEMPLATE CONCEPT</span>
          <span className="snd-mono">OPENLANDINGPAGE · ZERO NETWORK SUBMISSION</span>
        </div>
      </div>
    </footer>
  );
}
