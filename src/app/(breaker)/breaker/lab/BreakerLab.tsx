"use client";

import { useEffect, useRef, useState } from "react";
import { Picture } from "../assets";
import { useReducedMotion } from "../motion/useReducedMotion";
import {
  completedStepCount,
  getIncident,
  INCIDENTS,
  nextStepState,
  type CircuitState,
  type IncidentId,
} from "./incidents";

const INITIAL_STATES: Record<IncidentId, CircuitState> = {
  "null-guard": "ready",
  "conn-pool": "healthy",
  "retry-storm": "healthy",
  "schema-drift": "healthy",
};

export function BreakerLab() {
  const reduced = useReducedMotion();
  const [selected, setSelected] = useState<IncidentId>("null-guard");
  const [states, setStates] = useState<Record<IncidentId, CircuitState>>(INITIAL_STATES);
  const [autoHeal, setAutoHeal] = useState(false);
  const timers = useRef<Record<string, number>>({});

  const clearTimer = (id: IncidentId) => {
    const t = timers.current[id];
    if (t) {
      window.clearTimeout(t);
      delete timers.current[id];
    }
  };

  useEffect(() => {
    const active = timers.current;
    return () => {
      for (const id of Object.keys(active)) {
        window.clearTimeout(active[id]);
      }
    };
  }, []);

  const tripCircuit = (id: IncidentId) => {
    clearTimer(id);
    setSelected(id);

    if (reduced) {
      setStates((prev) => ({ ...prev, [id]: "ready" }));
      return;
    }

    setStates((prev) => ({ ...prev, [id]: "tripped" }));

    const advance = (cur: CircuitState) => {
      const next = nextStepState(cur);
      setStates((prev) => ({ ...prev, [id]: next }));
      if (next !== "ready") {
        timers.current[id] = window.setTimeout(() => advance(next), 520);
      } else if (autoHeal) {
        timers.current[id] = window.setTimeout(() => {
          setStates((prev) => ({ ...prev, [id]: "healthy" }));
        }, 900);
      }
    };

    timers.current[id] = window.setTimeout(() => advance("tripped"), 360);
  };

  const restoreCircuit = (id: IncidentId) => {
    clearTimer(id);
    setSelected(id);
    setStates((prev) => ({ ...prev, [id]: "healthy" }));
  };

  const toggleBreaker = (id: IncidentId) => {
    const st = states[id];
    if (st === "healthy") {
      tripCircuit(id);
    } else if (st === "ready") {
      restoreCircuit(id);
    } else {
      setSelected(id);
    }
  };

  const spec = getIncident(selected);
  const activeState = states[selected];
  const stepsDone = completedStepCount(activeState);
  const trippedCount = INCIDENTS.filter((i) => states[i.id] !== "healthy").length;

  return (
    <section id="lab" className="bk-section bk-lab" aria-labelledby="bk-lab-heading">
      <div className="bk-container">
        <div className="bk-section-head">
          <div>
            <span className="bk-mono-kicker">INTERACTIVE TEST BENCH</span>
            <h2 id="bk-lab-heading" className="bk-h2">
              Trip one. Watch it heal.
            </h2>
          </div>
          <div className="bk-lab-controls">
            <label className="bk-auto-toggle">
              <input
                type="checkbox"
                checked={autoHeal}
                onChange={(e) => setAutoHeal(e.target.checked)}
              />
              <span className="bk-auto-track" aria-hidden="true" />
              <span>Auto-throw after verify</span>
            </label>
            <span className="bk-bay-count" aria-live="polite">
              {trippedCount === 0 ? "4/4 NOMINAL" : `${trippedCount} ACTIVE FAULT${trippedCount > 1 ? "S" : ""}`}
            </span>
          </div>
        </div>

        <div className="bk-lab-grid">
          {/* Left: 4 clickable real photographed circuit breakers */}
          <div className="bk-lab-board" role="group" aria-label="Clickable production circuit breakers">
            {INCIDENTS.map((item) => {
              const st = states[item.id];
              const isTripped = st !== "healthy";
              const isSelected = selected === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  className="bk-lab-switch"
                  data-tripped={isTripped}
                  data-selected={isSelected}
                  aria-pressed={isTripped}
                  onClick={() => toggleBreaker(item.id)}
                >
                  <span className="bk-lab-bay">{item.bay}</span>
                  <span className="bk-lab-photo-wrap">
                    <Picture
                      asset="breaker-up"
                      widths={[240, 480]}
                      sizes="(max-width: 760px) 28vw, 8vw"
                      alt=""
                      ratio={542 / 2265}
                      className="bk-switch-img bk-switch-up"
                    />
                    <Picture
                      asset="breaker-down"
                      widths={[240, 480]}
                      sizes="(max-width: 760px) 28vw, 8vw"
                      alt=""
                      ratio={542 / 2265}
                      className="bk-switch-img bk-switch-down"
                    />
                  </span>
                  <span className="bk-lab-name">{item.label}</span>
                  <span className="bk-lab-status" data-state={isTripped ? "fault" : "live"}>
                    {st === "healthy" ? "ON · CLICK TO TRIP" : st === "ready" ? "PATCH READY" : st.toUpperCase()}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Right: Crisp diagnostic dossier for the selected circuit */}
          <div className="bk-dossier" aria-live="polite">
            <div className="bk-dossier-bar">
              <span className="bk-dossier-id">
                {spec.bay} · {spec.service}
              </span>
              <span className="bk-dossier-state" data-state={activeState === "healthy" || activeState === "ready" ? "live" : "fault"}>
                {activeState === "healthy" ? "NOMINAL" : activeState === "ready" ? `VERIFIED IN ${spec.healSeconds}` : "AGENT RUNNING"}
              </span>
            </div>

            {activeState === "healthy" ? (
              <div className="bk-dossier-idle">
                <p className="bk-dossier-idle-title">{spec.label} circuit is holding steady.</p>
                <p className="bk-dossier-idle-sub">
                  Click the breaker switch to inject a live <code>{spec.service}</code> fault and inspect Breaker&apos;s patch.
                </p>
                <button type="button" className="bk-btn bk-btn-fault" onClick={() => tripCircuit(spec.id)}>
                  <span className="bk-btn-label">Trip {spec.bay} now</span>
                </button>
              </div>
            ) : (
              <div className="bk-dossier-active">
                <p className="bk-dossier-error">{spec.errorTitle}</p>
                <p className="bk-dossier-loc">
                  {spec.fileLine} · culprit commit <code>{spec.commit}</code>
                </p>

                <ol className="bk-trace-list">
                  {spec.traceSteps.map((step, i) => {
                    const done = stepsDone > i;
                    const active = stepsDone === i;
                    return (
                      <li key={step} className="bk-trace-item" data-done={done} data-active={active}>
                        <span className="bk-trace-num">0{i + 1}</span>
                        <span>{step}</span>
                      </li>
                    );
                  })}
                </ol>

                <div className="bk-code-diff" data-visible={stepsDone >= 2}>
                  <code className="bk-diff-del">{spec.removedLine}</code>
                  <code className="bk-diff-add">{spec.addedLine}</code>
                </div>

                <div className="bk-dossier-foot">
                  <span className="bk-sandbox-pill" data-ready={activeState === "ready"}>
                    {activeState === "ready" ? spec.sandboxSummary : "Running ephemeral test suite..."}
                  </span>
                  <button
                    type="button"
                    className="bk-btn bk-btn-live"
                    disabled={activeState !== "ready"}
                    onClick={() => restoreCircuit(spec.id)}
                  >
                    <span className="bk-btn-label">Throw breaker ON</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
