"use client";

import { useState } from "react";
import { Picture } from "../assets";
import { INKS, NIB_GRINDS, type InkId, type InkSpec, type NibGrindId } from "../instruments/catalog";

interface InkLabProps {
  activeInk: InkSpec;
  onSelectInk: (id: InkId) => void;
  onAddInk: (id: InkId) => void;
}

const TEST_GRINDS: readonly NibGrindId[] = ["ef", "f", "m", "stub"];

const SPECIMEN_PATHS: Record<InkId, string> = {
  "iron-gall": "M 18 118 C 68 38, 128 148, 198 76 C 258 14, 318 128, 392 66 C 446 22, 502 104, 560 54",
  oxblood: "M 18 96 C 72 152, 134 26, 206 108 C 270 166, 336 28, 404 92 C 462 146, 514 48, 560 72",
  prussian: "M 18 82 C 82 28, 142 158, 214 68 C 274 12, 344 148, 412 78 C 468 24, 518 118, 560 60",
  "pine-gall": "M 18 124 C 76 58, 148 134, 216 52 C 282 14, 346 138, 416 84 C 472 40, 520 96, 560 48",
};

export function InkLab({ activeInk, onSelectInk, onAddInk }: InkLabProps) {
  const [grindId, setGrindId] = useState<NibGrindId>("m");
  const grind = NIB_GRINDS[grindId];

  return (
    <section id="inks" className="fr-inklab" aria-labelledby="fr-inklab-heading">
      <div className="fr-inklab-bg" aria-hidden="true">
        <Picture
          asset="cotton-paper"
          widths={[800, 1600]}
          sizes="100vw"
          alt=""
          ratio={16 / 9}
          className="fr-paper-pic"
          imgClassName="fr-paper-img"
        />
      </div>

      <div className="fr-container fr-inklab-grid">
        <div className="fr-inklab-sheet">
          <div className="fr-inklab-header">
            <p className="fr-mono-kicker fr-on-paper">ARCHIVAL BOTTLES · 50 ML</p>
            <h2 id="fr-inklab-heading" className="fr-section-title fr-on-paper">
              Four inks.<br />No bleed.
            </h2>
          </div>

          <div className="fr-ink-tabs" role="tablist" aria-label="Archival ink swatches">
            {INKS.map((ink) => (
              <button
                key={ink.id}
                type="button"
                role="tab"
                aria-selected={activeInk.id === ink.id}
                className={`fr-ink-tab${activeInk.id === ink.id ? " is-active" : ""}`}
                onClick={() => onSelectInk(ink.id)}
              >
                <span className="fr-ink-tab-dot" style={{ backgroundColor: ink.lightHex }} aria-hidden="true" />
                <span>{ink.name}</span>
              </button>
            ))}
          </div>

          <div className="fr-specimen-card">
            <div className="fr-nib-macro-wrap" aria-hidden="true">
              <Picture
                asset="nib-macro"
                widths={[400, 800]}
                sizes="(max-width: 860px) 150px, 240px"
                alt=""
                ratio={1.3833}
                className="fr-nib-macro-pic"
              />
            </div>

            <div className="fr-specimen-meta">
              <span className="fr-specimen-code">{activeInk.code}</span>
              <span>{activeInk.drySeconds}s dry</span>
              <span>{activeInk.sheen}</span>
            </div>

            <div className="fr-specimen-canvas">
              <svg
                key={`${activeInk.id}-${grindId}`}
                className="fr-specimen-svg"
                viewBox="0 0 580 176"
                fill="none"
                aria-label={`${activeInk.name} ink test stroke with ${grind.label} mm nib`}
              >
                <line x1="12" y1="54" x2="568" y2="54" className="fr-guide-line" />
                <line x1="12" y1="108" x2="568" y2="108" className="fr-guide-line" />
                <line x1="12" y1="142" x2="568" y2="142" className="fr-guide-line" />
                <path
                  d={SPECIMEN_PATHS[activeInk.id]}
                  stroke={activeInk.lightHex}
                  strokeWidth={grind.strokeWidthPx * 1.4}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  pathLength={1}
                  className="fr-specimen-stroke"
                />
              </svg>
            </div>

            <p className="fr-specimen-note">{activeInk.note} — {grind.feel}.</p>

            <div className="fr-nib-bar" role="group" aria-label="Specimen nib grind">
              {TEST_GRINDS.map((id) => {
                const spec = NIB_GRINDS[id];
                return (
                  <button
                    key={id}
                    type="button"
                    className={`fr-nib-pill${grindId === id ? " is-active" : ""}`}
                    onClick={() => setGrindId(id)}
                    aria-pressed={grindId === id}
                  >
                    <span className="fr-nib-pill-label">{spec.label}</span>
                    <span className="fr-nib-pill-mm">mm</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <div className="fr-bottle-col">
          <div className="fr-bottle-stage">
            <span
              className="fr-bottle-ring"
              style={{ borderColor: activeInk.lightHex }}
              aria-hidden="true"
            />
            <Picture
              asset="ink-bottle"
              widths={[400, 800]}
              sizes="(max-width: 860px) 72vw, 34vw"
              alt={`Faceted crystal bottle of ${activeInk.name} archival ink`}
              ratio={1}
              className="fr-bottle-pic"
            />
            <div className="fr-bottle-label-chip" style={{ borderColor: activeInk.lightHex }}>
              <span className="fr-bottle-label-dot" style={{ backgroundColor: activeInk.lightHex }} />
              <span>{activeInk.code} · {activeInk.name}</span>
            </div>
          </div>

          <div className="fr-bottle-buy">
            <div>
              <p className="fr-bottle-name">{activeInk.name}</p>
              <p className="fr-bottle-spec">{activeInk.wetness} · {activeInk.volumeMl} ml glass</p>
            </div>
            <p className="fr-bottle-price">${activeInk.priceUsd}</p>
          </div>

          <button
            type="button"
            className="fr-btn fr-btn-ink fr-btn-full"
            onClick={() => onAddInk(activeInk.id)}
          >
            <span>Add bottle to tray</span>
            <span className="fr-btn-arrow" aria-hidden="true">→</span>
          </button>
        </div>
      </div>
    </section>
  );
}
