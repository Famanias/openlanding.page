import type { CSSProperties } from "react";
import { BUREAUS, REPORT_LINES, mismatches } from "./report";

const CAPTIONS = [
  { title: "Three separate files", body: "Each bureau collects its own data. None of them checks its copy against the other two." },
  { title: "Laid over each other", body: "We line up every account, balance, date and address across all three." },
  { title: "What won't line up", body: "Lines that match stay sharp. Lines that don't are where we start asking questions." },
];

const FLAGS = mismatches(REPORT_LINES);

/**
 * Three identical sheets with `mix-blend-mode: multiply`. In register, matching text prints as one crisp line and
 * mismatched text overprints. ScrollEngine drives --o and data-phase; the markup below is the finished state, which
 * is also what reduced-motion and no-JS visitors see.
 */
export function OverlayStage() {
  return (
    <div className="crd-track">
      <div className="crd-stage crd-wrap flex flex-col justify-center gap-8 py-8 lg:gap-14" data-phase="2">
        <ol className="order-2 grid gap-3 md:grid-cols-3 md:gap-8">
          {CAPTIONS.map((c) => (
            <li key={c.title} className="crd-caption">
              <h3 className="text-[1.0625rem] leading-snug font-[640] lg:text-[1.25rem] lg:tracking-[-0.015em]">{c.title}</h3>
              <p className="mt-1 hidden max-w-[34ch] sm:block">{c.body}</p>
            </li>
          ))}
        </ol>

        <div className="order-1" role="img" aria-label="Sample reports from Equifax, Experian and TransUnion laid over each other. Six of eight lines don't match. Each one is listed below.">
          <div className="crd-sheets" aria-hidden="true">
            {BUREAUS.map((b, i) => (
              <div key={b.id} className="crd-sheet" style={{ "--i": i } as CSSProperties}>
                <span className="crd-sheet-tab">{b.name}</span>
                {REPORT_LINES.map((line) => (
                  <div key={line.account} className="crd-sheet-row">
                    <span>{line.account}</span>
                    <span className="font-medium">{line.values[b.id]}</span>
                  </div>
                ))}
              </div>
            ))}
            {FLAGS.map((line, k) => (
              <span key={line.account} className="crd-flag" style={{ "--r": REPORT_LINES.findIndex((l) => l.account === line.account), "--k": k } as CSSProperties} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
