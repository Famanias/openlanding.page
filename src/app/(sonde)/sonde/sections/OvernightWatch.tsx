"use client";

import { useMemo } from "react";
import {
  WATCH_STOPS,
  formatWatchClock,
  getActiveWatchStop,
} from "../halftone/channels";
import { HalftoneField } from "../halftone/HalftoneField";
import { useSonde } from "../halftone/SondeProvider";
import { Reveal } from "../motion/Reveal";
import { SplitText } from "../motion/SplitText";

export function OvernightWatch() {
  const { state, dispatch } = useSonde();

  const clock = useMemo(() => formatWatchClock(state.watchProgress), [state.watchProgress]);
  const activeStop = useMemo(() => getActiveWatchStop(state.watchProgress), [state.watchProgress]);

  return (
    <section id="watch" className="snd-section snd-watch-section" aria-labelledby="snd-watch-title">
      <div className="snd-container">
        <div className="snd-watch-head">
          <div>
            <span className="snd-mono snd-eyebrow">OVERNIGHT WATCH · 22:00 → 07:00 UTC</span>
            <SplitText
              as="h2"
              id="snd-watch-title"
              className="snd-section-title snd-title-left"
              lines={["Quiet while you sleep.", "Ready before standup."]}
            />
          </div>
          <div className="snd-watch-clock-box">
            <span className="snd-mono snd-clock-label">ACTIVE SHIFT</span>
            <span className="snd-mono snd-clock-value" aria-live="polite">
              {clock}
            </span>
          </div>
        </div>

        <Reveal variant="wipe" delay={80} className="snd-watch-stage">
          <div className="snd-watch-horizon">
            <HalftoneField
              variant="watch"
              channelId={activeStop.channelId}
              watchProgress={state.watchProgress}
              paused={state.fieldPaused}
              touchActive={state.touchFieldActive}
              className="snd-watch-field"
              label={`Overnight halftone horizon at ${clock}`}
            />
            <div className="snd-watch-overlay">
              <span className="snd-mono snd-watch-phase">
                {activeStop.clock} · {activeStop.metric.toUpperCase()}
              </span>
              <p className="snd-watch-caption">{activeStop.title}</p>
            </div>
          </div>

          <div className="snd-watch-scrubber">
            <label htmlFor="snd-watch-range" className="snd-sr-only">
              Scrub overnight watch time between 22:00 and 07:00 UTC
            </label>
            <input
              id="snd-watch-range"
              type="range"
              min={0}
              max={100}
              value={Math.round(state.watchProgress * 100)}
              onChange={(e) =>
                dispatch({
                  type: "setWatchProgress",
                  progress: Number(e.target.value) / 100,
                })
              }
              className="snd-range-input"
              aria-valuetext={`${clock} — ${activeStop.title}`}
            />
            <div className="snd-watch-stops" role="group" aria-label="Overnight shift milestones">
              {WATCH_STOPS.map((stop) => {
                const isActive = stop.id === activeStop.id;
                return (
                  <button
                    key={stop.id}
                    type="button"
                    className="snd-stop-chip"
                    data-active={isActive ? "true" : "false"}
                    aria-pressed={isActive}
                    onClick={() => {
                      dispatch({ type: "setWatchProgress", progress: stop.progress });
                      dispatch({ type: "selectChannel", id: stop.channelId });
                    }}
                  >
                    <span className="snd-mono">{stop.clock}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>

        <div className="snd-watch-grid">
          {WATCH_STOPS.map((stop, idx) => {
            const isActive = stop.id === activeStop.id;
            return (
              <Reveal key={stop.id} variant="scale" index={idx} className="snd-watch-card-wrap">
                <button
                  type="button"
                  className="snd-watch-card"
                  data-active={isActive ? "true" : "false"}
                  onClick={() => {
                    dispatch({ type: "setWatchProgress", progress: stop.progress });
                    dispatch({ type: "selectChannel", id: stop.channelId });
                  }}
                >
                  <div className="snd-watch-card-top">
                    <span className="snd-mono snd-watch-card-time">{stop.clock}</span>
                    <span className="snd-mono snd-watch-card-metric">{stop.metric}</span>
                  </div>
                  <h3 className="snd-watch-card-title">{stop.title}</h3>
                  <p className="snd-watch-card-detail">{stop.detail}</p>
                </button>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
