"use client";

import { useSyncExternalStore } from "react";
import { CruxLockup } from "../brand/Logo";
import { getClimbStatus, getServerClimbStatus, subscribeClimbStatus } from "../climb/bus";

export function Header() {
  const status = useSyncExternalStore(subscribeClimbStatus, getClimbStatus, getServerClimbStatus);

  return (
    <header className="cx-header" data-scrolled={status.pastHero} data-sent={status.sent}>
      <div className="cx-header-inner">
        <a href="#top" className="cx-brand-link" aria-label="CRUX home">
          <CruxLockup sent={status.sent} />
        </a>

        <div className="cx-route-pill" data-sent={status.sent} aria-label={`Problem 14 progress: ${status.heightMeters} meters`}>
          <span className="cx-tape-dot" aria-hidden="true" />
          <span className="cx-pill-grade">V4</span>
          <span className="cx-pill-sep" aria-hidden="true">·</span>
          <span className="cx-pill-height">
            {status.sent ? "TOP · SENT" : `${status.heightMeters.toFixed(1)} M`}
          </span>
        </div>

        <nav className="cx-nav" aria-label="Primary">
          <a href="#climb" className="cx-nav-link">
            <span className="cx-roll" data-label="Climb">Climb</span>
          </a>
          <a href="#problems" className="cx-nav-link">
            <span className="cx-roll" data-label="Lines">Lines</span>
          </a>
          <a href="#passes" className="cx-nav-link">
            <span className="cx-roll" data-label="Passes">Passes</span>
          </a>
          <a href="#book" className="cx-btn cx-btn-sm">
            <span className="cx-btn-label">First climb</span>
          </a>
        </nav>
      </div>
    </header>
  );
}
