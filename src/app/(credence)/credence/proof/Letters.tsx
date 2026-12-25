"use client";

import { useState } from "react";
import { Segments } from "../motion/Segments";
import type { BureauId } from "../overlay/report";
import { LETTERS } from "./stories";

const OPTIONS = LETTERS.map((l) => ({ id: l.bureau, label: l.name }));

function Redacted({ width }: { width: string }) {
  return (
    <>
      <span aria-hidden="true" className="crd-redact" style={{ width }} />
      <span className="sr-only">redacted</span>
    </>
  );
}

/** Three redacted result letters. Plain text only: no bureau logos or letterheads. */
export function Letters() {
  const [front, setFront] = useState<BureauId>(LETTERS[0].bureau);
  const at = LETTERS.findIndex((l) => l.bureau === front);

  return (
    <div>
      <Segments label="Choose a letter" options={OPTIONS} value={front} onChange={setFront} />
      <div className="mt-12 grid pr-5">
        {LETTERS.map((letter, i) => {
          const pos = (i - at + LETTERS.length) % LETTERS.length;
          return (
            <article key={letter.bureau} className="crd-letter p-5 sm:p-7" data-pos={pos} aria-hidden={pos !== 0}>
              <div className="flex items-baseline justify-between gap-3 border-b border-hairline pb-4">
                <h3 className="font-[660]">Results of your dispute</h3>
                <span className="text-[0.9375rem] text-slate">Sample letter</span>
              </div>
              <dl className="font-report mt-4 grid grid-cols-[6.5rem_1fr] gap-y-2 text-[0.8125rem] sm:text-sm">
                <dt className="text-slate">From</dt>
                <dd>{letter.name}</dd>
                <dt className="text-slate">To</dt>
                <dd><Redacted width="7.5rem" /></dd>
                <dt className="text-slate">File number</dt>
                <dd><Redacted width="5rem" />-{["41", "07", "88"][i]}</dd>
                <dt className="text-slate">Item</dt>
                <dd>{letter.item}</dd>
                <dt className="text-slate">Creditor</dt>
                <dd><Redacted width="9rem" /></dd>
              </dl>
              <p className="mt-5 leading-relaxed">{letter.body}</p>
              <p className="mt-6 inline-block rounded-[5px] border-2 border-emerald px-3 py-1.5 font-[680] text-emerald">{letter.result}</p>
            </article>
          );
        })}
      </div>
    </div>
  );
}
