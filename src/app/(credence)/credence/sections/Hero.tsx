import type { CSSProperties } from "react";
import { Quiz } from "../audit/Quiz";
import { BUREAUS } from "../overlay/report";

const LINES = ["Stop paying extra", "interest for credit", "report errors."];
const at = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

export function Hero() {
  return (
    <section id="top" className="crd-dark overflow-x-clip bg-navy text-surface">
      <div className="crd-wrap grid items-center gap-x-14 gap-y-10 pt-8 pb-14 sm:pt-12 lg:min-h-[calc(100svh-72px-86px)] lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] lg:py-14">
        <div>
          <h1 className="crd-h1">
            {LINES.map((line, i) => (
              <span key={line} className="crd-load-line">
                <span style={at(80 + i * 90)}>{line} </span>
              </span>
            ))}
          </h1>
          <p className="crd-load mt-5 max-w-[46ch] text-[1.125rem] leading-relaxed text-mist sm:mt-7 sm:text-[1.25rem]" style={at(360)}>
            We compare your three credit reports line by line, then dispute whatever is inaccurate, outdated or can&apos;t be verified.
          </p>
        </div>
        <div className="mx-auto w-full max-w-[30rem] pr-3 lg:mx-0 lg:justify-self-end">
          <Quiz />
        </div>
      </div>

      {/* The trust bar is the tab edge of the page below: three reports in one folder. */}
      <div className="crd-wrap">
        <p className="mb-3 text-[0.9375rem] text-mist">Every line, checked against all three bureaus</p>
        <ul className="crd-tabs">
          {BUREAUS.map((b, i) => (
            <li key={b.id} className="crd-tab" style={{ "--i": i } as CSSProperties}>
              {b.name}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
