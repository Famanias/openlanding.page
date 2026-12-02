"use client";

import { useMemo } from "react";
import { ChannelIcon } from "../brand/ChannelIcons";
import { CHANNELS, formatWatchClock } from "../halftone/channels";
import { HalftoneField } from "../halftone/HalftoneField";
import { useSonde } from "../halftone/SondeProvider";
import { PilotForm } from "../forms/PilotForm";
import { Reveal } from "../motion/Reveal";
import { SplitText } from "../motion/SplitText";

export function DemoSection() {
  const { state, dispatch } = useSonde();

  const totalSaved = useMemo(
    () =>
      CHANNELS.filter((c) => state.selectedChannels.includes(c.id)).reduce(
        (sum, c) => sum + c.savedMinutes,
        0,
      ),
    [state.selectedChannels],
  );
  const watchClock = useMemo(() => formatWatchClock(state.watchProgress), [state.watchProgress]);

  return (
    <section id="demo" className="snd-section snd-demo-section" aria-labelledby="snd-demo-title">
      <div className="snd-container">
        <Reveal variant="wipe" className="snd-demo-frame">
          <HalftoneField
            variant="demo"
            channelId={state.activeChannelId}
            watchProgress={state.watchProgress}
            paused={state.fieldPaused}
            touchActive={state.touchFieldActive}
            className="snd-demo-field"
            label="Closing halftone cloud floor inside the pilot request frame"
          />

          <div className="snd-demo-grid">
            <div className="snd-demo-summary">
              <span className="snd-mono snd-demo-eyebrow">
                OVERNIGHT PILOT · {watchClock}
              </span>
              <SplitText
                as="h2"
                id="snd-demo-title"
                className="snd-demo-title"
                lines={["Wake up to a calmer", "morning standup."]}
              />
              <p className="snd-demo-sub">
                Toggle the channels you want included in your read-only 14-day pilot. Your
                configuration updates the brief spec live.
              </p>

              <div className="snd-demo-channels" role="group" aria-label="Included pilot channels">
                {CHANNELS.map((ch) => {
                  const selected = state.selectedChannels.includes(ch.id);
                  return (
                    <button
                      key={ch.id}
                      type="button"
                      className="snd-demo-chip"
                      aria-pressed={selected}
                      data-selected={selected ? "true" : "false"}
                      onClick={() => dispatch({ type: "toggleSelectedChannel", id: ch.id })}
                    >
                      <ChannelIcon id={ch.id} className="snd-demo-chip-icon" />
                      <span>{ch.label}</span>
                    </button>
                  );
                })}
              </div>

              <div className="snd-demo-metrics">
                <div className="snd-demo-metric-cell">
                  <span className="snd-mono snd-demo-metric-k">CHANNELS ARMED</span>
                  <span className="snd-mono snd-demo-metric-v">
                    0{state.selectedChannels.length} / 06
                  </span>
                </div>
                <div className="snd-demo-metric-cell">
                  <span className="snd-mono snd-demo-metric-k">EST. TRIAGE SAVED</span>
                  <span className="snd-mono snd-demo-metric-v">{totalSaved} min / day</span>
                </div>
              </div>
            </div>

            <div className="snd-demo-form-col">
              <PilotForm />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
