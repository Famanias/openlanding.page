"use client";

import { useState } from "react";
import { Picture } from "../assets";
import { DEFAULT_POLICY, evaluatePolicy, type DipPolicy } from "./policy";

interface SwitchRow {
  key: keyof DipPolicy;
  num: string;
  label: string;
  onText: string;
  offText: string;
}

const ROWS: readonly SwitchRow[] = [
  {
    key: "draftPrOnly",
    num: "SW-1",
    label: "Draft PR Only",
    onText: "Wait for morning review",
    offText: "Auto-merge green patches",
  },
  {
    key: "canaryGate",
    num: "SW-2",
    label: "5% Canary Gate",
    onText: "Route 5% traffic first",
    offText: "Direct cluster rollout",
  },
  {
    key: "autoRollback",
    num: "SW-3",
    label: "15s Auto-Rollback",
    onText: "Instant revert on p99 shift",
    offText: "Manual revert only",
  },
  {
    key: "ephemeralSandbox",
    num: "SW-4",
    label: "Ephemeral Sandbox",
    onText: "Destroyed after every run",
    offText: "Persistent runner pool",
  },
];

export function Guardrails() {
  const [policy, setPolicy] = useState<DipPolicy>(DEFAULT_POLICY);
  const summary = evaluatePolicy(policy);

  const flip = (key: keyof DipPolicy) => {
    setPolicy((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <section id="guardrails" className="bk-section bk-guardrails" aria-labelledby="bk-guard-heading">
      <div className="bk-container">
        <div className="bk-section-head">
          <div>
            <span className="bk-mono-kicker">AUTONOMOUS BOUNDARIES</span>
            <h2 id="bk-guard-heading" className="bk-h2">
              Rules in steel.
            </h2>
          </div>
          <span className="bk-posture-code" aria-live="polite">
            {summary.postureCode} · {summary.modeLabel}
          </span>
        </div>

        <div className="bk-dip-chassis">
          <Picture
            asset="dip-rail"
            widths={[800, 1600]}
            sizes="(max-width: 960px) 94vw, 88vw"
            alt="Brushed anodized aluminum switchgear faceplate"
            ratio={16 / 9}
            className="bk-dip-backdrop"
          />

          <div className="bk-dip-overlay">
            <div className="bk-dip-grid" role="group" aria-label="Guardrail hardware switches">
              {ROWS.map((row) => {
                const on = policy[row.key];
                return (
                  <button
                    key={row.key}
                    type="button"
                    role="switch"
                    aria-checked={on}
                    className="bk-dip-card"
                    data-on={on}
                    onClick={() => flip(row.key)}
                  >
                    <div className="bk-dip-top">
                      <span className="bk-dip-num">{row.num}</span>
                      <span className="bk-dip-slot" aria-hidden="true">
                        <span className="bk-dip-nub" />
                      </span>
                    </div>
                    <span className="bk-dip-label">{row.label}</span>
                    <span className="bk-dip-desc">{on ? row.onText : row.offText}</span>
                  </button>
                );
              })}
            </div>

            <dl className="bk-spec-strip" aria-live="polite">
              <div className="bk-spec-cell">
                <dt>Posture</dt>
                <dd>{summary.modeLabel}</dd>
              </div>
              <div className="bk-spec-cell">
                <dt>Time to green</dt>
                <dd>{summary.meanTimeToGreen}</dd>
              </div>
              <div className="bk-spec-cell">
                <dt>Blast radius</dt>
                <dd>{summary.blastRadius}</dd>
              </div>
              <div className="bk-spec-cell">
                <dt>On-call pages</dt>
                <dd>{summary.pagerRequired}</dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
