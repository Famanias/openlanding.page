"use client";

import { useSyncExternalStore } from "react";
import { BreakerLockup } from "../brand/Logo";
import { getPanelStatus, getServerPanelStatus, subscribePanelStatus } from "../panel/bus";
import { CIRCUIT_LABELS } from "../panel/stage";

export function Header() {
  const status = useSyncExternalStore(subscribePanelStatus, getPanelStatus, getServerPanelStatus);
  const restored = !status.billingTripped;

  return (
    <header className="bk-header" data-restored={restored} data-scrolled={status.pastHero}>
      <div className="bk-header-inner">
        <a href="#top" className="bk-brand-link" aria-label="Breaker home">
          <BreakerLockup restored={restored} />
        </a>

        <div className="bk-bus-leds" aria-label={restored ? "All five circuits online" : "Circuit 3 Billing tripped"}>
          {CIRCUIT_LABELS.map((ckt, idx) => {
            const tripped = idx === 2 && status.billingTripped;
            return (
              <span
                key={ckt.id}
                className="bk-led"
                data-state={tripped ? "fault" : "live"}
                title={`${ckt.id} ${ckt.name}: ${tripped ? "Tripped" : "Live"}`}
              >
                <span className="bk-led-dot" aria-hidden="true" />
                <span className="bk-led-name">{ckt.name}</span>
              </span>
            );
          })}
        </div>

        <nav className="bk-nav" aria-label="Primary">
          <a href="#panel" className="bk-nav-link">
            <span className="bk-roll" data-label="03:14">03:14</span>
          </a>
          <a href="#lab" className="bk-nav-link">
            <span className="bk-roll" data-label="Trip Lab">Trip Lab</span>
          </a>
          <a href="#guardrails" className="bk-nav-link">
            <span className="bk-roll" data-label="Rules">Rules</span>
          </a>
          <a href="#connect" className="bk-btn bk-btn-sm">
            <span className="bk-btn-label">Connect repo</span>
          </a>
        </nav>
      </div>
    </header>
  );
}
