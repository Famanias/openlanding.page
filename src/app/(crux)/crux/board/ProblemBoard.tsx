"use client";

import { useState } from "react";
import { Picture } from "../assets";
import { buildRoutePath } from "../climb/routeData";
import { CIRCUITS, getCircuit, type CircuitId } from "./circuits";

export function ProblemBoard() {
  const [selectedId, setSelectedId] = useState<CircuitId>("overhang");
  const active = getCircuit(selectedId);
  const activePath = buildRoutePath(active.holds);

  return (
    <section id="problems" className="cx-section cx-board-section" aria-labelledby="cx-board-heading">
      <div className="cx-container">
        <div className="cx-section-head">
          <div>
            <span className="cx-mono-kicker">WEEKLY RESET · THURSDAYS</span>
            <h2 id="cx-board-heading" className="cx-h2">
              Four circuits. Fifty-two lines.
            </h2>
          </div>

          <div className="cx-circuit-tabs" role="tablist" aria-label="Bouldering grade circuits">
            {CIRCUITS.map((c) => {
              const isSelected = c.id === selectedId;
              return (
                <button
                  key={c.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  className="cx-circuit-tab"
                  data-color={c.color}
                  data-selected={isSelected}
                  onClick={() => setSelectedId(c.id)}
                >
                  <span className="cx-tab-swatch" aria-hidden="true" />
                  <span className="cx-tab-grade">{c.grade}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="cx-board-grid">
          {/* Left: Interactive wall holding all 4 circuits simultaneously */}
          <div className="cx-board-frame">
            <Picture
              asset="wall-slab"
              widths={[800, 1400]}
              sizes="(max-width: 960px) 94vw, 50vw"
              alt="Birch plywood problem board displaying four color-coded bouldering circuits"
              ratio={3 / 4}
              className="cx-board-photo"
            />

            <svg className="cx-board-svg" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
              <path
                d={activePath}
                className="cx-board-line"
                data-color={active.color}
              />
            </svg>

            {CIRCUITS.map((circuit) =>
              circuit.holds.map((h, idx) => {
                const isLit = circuit.id === selectedId;
                return (
                  <button
                    key={`${circuit.id}-${idx}`}
                    type="button"
                    className="cx-board-hold"
                    style={{
                      left: `${h.x}%`,
                      top: `${h.y}%`,
                      ["--cx-scale" as string]: h.scale,
                      ["--cx-rot" as string]: `${h.rotate}deg`,
                    }}
                    data-lit={isLit}
                    data-color={circuit.color}
                    aria-label={`${circuit.grade} ${circuit.name}${h.label ? ` ${h.label}` : ` hold ${idx + 1}`}`}
                    onClick={() => setSelectedId(circuit.id)}
                  >
                    <Picture
                      asset={`hold-${circuit.color}`}
                      widths={[240, 480]}
                      sizes="(max-width: 960px) 18vw, 7vw"
                      alt=""
                      ratio={1}
                      className="cx-hold-photo"
                    />
                    {isLit && h.label && (
                      <span className="cx-board-tag" data-color={circuit.color}>
                        {h.label}
                      </span>
                    )}
                  </button>
                );
              }),
            )}
          </div>

          {/* Right: Clean route beta dossier */}
          <div className="cx-beta-card" data-color={active.color} aria-live="polite">
            <div className="cx-beta-head">
              <span className="cx-beta-grade" data-color={active.color}>
                {active.grade}
              </span>
              <span className="cx-beta-angle">{active.angle}</span>
            </div>

            <h3 className="cx-beta-title">{active.name}</h3>
            <p className="cx-beta-copy">{active.beta}</p>

            <dl className="cx-beta-stats">
              <div>
                <dt>Setter</dt>
                <dd>{active.setter}</dd>
              </div>
              <div>
                <dt>Moves</dt>
                <dd>{active.moves} holds</dd>
              </div>
              <div>
                <dt>Character</dt>
                <dd>{active.style}</dd>
              </div>
            </dl>

            <a href="#book" className="cx-btn cx-btn-primary">
              <span className="cx-btn-label">Climb {active.grade} tonight</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
