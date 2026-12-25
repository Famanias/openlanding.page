"use client";

import { useState } from "react";
import { Picture } from "../assets";
import { calculatePassTotal, PASSES, type PassTier } from "./pricing";

export function PassLedger() {
  const [tier, setTier] = useState<PassTier>("day");
  const [shoes, setShoes] = useState(true);
  const [chalk, setChalk] = useState(false);

  const spec = PASSES.find((p) => p.id === tier) ?? PASSES[0];
  const total = calculatePassTotal(tier, shoes, chalk);

  return (
    <section id="passes" className="cx-section cx-passes" aria-labelledby="cx-passes-heading">
      <div className="cx-container cx-passes-grid">
        <div className="cx-chalk-stage">
          <div className="cx-chalk-pedestal">
            <Picture
              asset="chalk-bag"
              widths={[400, 800]}
              sizes="(max-width: 960px) 72vw, 34vw"
              alt="Minimalist charcoal waxed-canvas chalk bag overflowing with white magnesium chalk powder"
              ratio={1}
              className="cx-chalk-photo"
            />
          </div>
          <p className="cx-chalk-caption">Open daily 06:30–22:00 · First chalk refill on us.</p>
        </div>

        <div className="cx-pass-panel">
          <span className="cx-mono-kicker">CLEAR PRICING · NO JOINING FEE</span>
          <h2 id="cx-passes-heading" className="cx-h2">
            Show up. Chalk up.
          </h2>

          <div className="cx-tier-row" role="tablist" aria-label="Pass options">
            {PASSES.map((item) => (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={tier === item.id}
                className="cx-tier-pill"
                data-active={tier === item.id}
                onClick={() => setTier(item.id)}
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="cx-price-readout" aria-live="polite">
            <span className="cx-price-num">${total}</span>
            <span className="cx-price-unit">{spec.unit}</span>
          </div>
          <p className="cx-price-summary">{spec.summary}</p>

          <div className="cx-addons">
            <label className="cx-toggle-row">
              <input type="checkbox" checked={shoes} onChange={(e) => setShoes(e.target.checked)} />
              <span className="cx-switch" aria-hidden="true" />
              <span>Rental climbing shoes</span>
              <strong>{spec.shoeAddon > 0 ? `+$${spec.shoeAddon}` : "Included"}</strong>
            </label>
            <label className="cx-toggle-row">
              <input type="checkbox" checked={chalk} onChange={(e) => setChalk(e.target.checked)} />
              <span className="cx-switch" aria-hidden="true" />
              <span>Chalk pouch &amp; refill</span>
              <strong>{spec.chalkAddon > 0 ? `+$${spec.chalkAddon}` : "Included"}</strong>
            </label>
          </div>

          <ul className="cx-perk-list">
            {spec.perks.map((perk) => (
              <li key={perk}>{perk}</li>
            ))}
          </ul>

          <a href="#book" className="cx-btn cx-btn-primary">
            <span className="cx-btn-label">Reserve {spec.label}</span>
          </a>
        </div>
      </div>
    </section>
  );
}
