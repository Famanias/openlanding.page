"use client";

import { ChannelIcon } from "../brand/ChannelIcons";
import { CHANNELS, getChannelById } from "../halftone/channels";
import { useSonde } from "../halftone/SondeProvider";
import { Reveal } from "../motion/Reveal";
import { SplitText } from "../motion/SplitText";

export function Channels() {
  const { state, dispatch } = useSonde();
  const active = getChannelById(state.activeChannelId);

  return (
    <section id="channels" className="snd-section snd-channels-section" aria-labelledby="snd-channels-title">
      <div className="snd-container">
        <div className="snd-editorial-head">
          <SplitText
            as="h2"
            id="snd-channels-title"
            className="snd-section-title"
            lines={["Six operational channels,", "distilled before sunrise."]}
          />
          <Reveal as="p" variant="rise" delay={90} className="snd-section-sub">
            Stop losing the first hour of every morning stitching together deploys, diffs, schemas,
            and overnight threads across disconnected tabs.
          </Reveal>
        </div>

        <Reveal variant="wipe" delay={120} className="snd-channel-rail-wrap">
          <div className="snd-channel-rail" role="group" aria-label="Operational channel rail">
            {CHANNELS.map((ch, idx) => {
              const isActive = ch.id === state.activeChannelId;
              return (
                <button
                  key={ch.id}
                  type="button"
                  className="snd-tile-btn"
                  data-active={isActive ? "true" : "false"}
                  aria-pressed={isActive}
                  aria-label={`${ch.indexLabel} ${ch.label}: ${ch.shortRole}`}
                  style={{ "--tile-i": idx } as React.CSSProperties}
                  onClick={() => dispatch({ type: "selectChannel", id: ch.id })}
                >
                  <span className="snd-tile-box">
                    <ChannelIcon id={ch.id} className="snd-tile-icon" />
                  </span>
                  <span className="snd-tile-label">{ch.label}</span>
                  <span className="snd-tile-dot" aria-hidden="true" />
                </button>
              );
            })}
          </div>

          <div className="snd-channel-footnote">
            <span className="snd-mono snd-channel-pill">
              CHANNEL {active.indexLabel} · {active.label.toUpperCase()}
            </span>
            <p className="snd-channel-caption">
              {active.shortRole} — median <strong>{active.savedMinutes} min</strong> morning triage saved.
            </p>
            <a href="#modalities" className="snd-text-link">
              Inspect resolution ↓
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
