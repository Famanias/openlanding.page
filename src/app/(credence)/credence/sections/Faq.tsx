"use client";

import { useState } from "react";
import { Heading } from "../motion/Reveal";

const QUESTIONS = [
  { q: "Can't I do this myself for free?", a: "Yes. You can dispute any error directly with Equifax, Experian and TransUnion at no cost, and get free reports at AnnualCreditReport.com. People hire us to do the comparing, writing and follow-up for them." },
  { q: "Will checking hurt my score?", a: "No. This page never pulls your credit. If you become a client, looking at your own reports is a soft inquiry, which doesn't affect your score." },
  { q: "Can you guarantee a higher score?", a: "No, and nobody honestly can. We can promise the work: every mismatch checked, every dispute documented, every answer shown to you. What it does to your score depends on the rest of your file." },
  { q: "Can you remove something that's true?", a: "No. If an item is accurate, current and verifiable, it stays. Most negative items age off after seven years, and some bankruptcies after ten." },
  { q: "When do I pay?", a: "After the work is done. Federal law bars credit repair companies from charging before the promised service is fully performed. Your contract shows the total cost before you sign." },
  { q: "How long does it take?", a: "A bureau generally has 30 days to investigate a dispute, and up to 45 if you send more information along the way. Some files need more than one round." },
  { q: "What if I change my mind?", a: "You can cancel without penalty before midnight of the third business day after you sign. A cancellation form comes with your contract." },
];

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="questions" className="crd-defer bg-surface py-20 sm:py-28">
      <div className="crd-wrap grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)] lg:gap-20">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <Heading lines={["Fair questions", "to ask us"]} />
        </div>
        <ul className="border-t border-hairline">
          {QUESTIONS.map((item, i) => (
            <li key={item.q} data-open={open === i} className="border-b border-hairline">
              <h3>
                <button
                  type="button"
                  id={`crd-q-${i}`}
                  aria-expanded={open === i}
                  aria-controls={`crd-a-${i}`}
                  onClick={() => setOpen(open === i ? null : i)}
                  className="flex min-h-16 w-full items-center justify-between gap-6 py-4 text-left text-[1.1875rem] leading-snug font-[620] tracking-[-0.012em]"
                >
                  {item.q}
                  <span className="crd-plus relative h-6 w-6 flex-none text-emerald" aria-hidden="true" />
                </button>
              </h3>
              <div id={`crd-a-${i}`} role="region" aria-labelledby={`crd-q-${i}`} className="crd-answer">
                <div>
                  <p className="max-w-[62ch] pb-6 text-slate">{item.a}</p>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
