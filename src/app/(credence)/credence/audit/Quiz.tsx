"use client";

import { ArrowLeft, ArrowRight, LockKeyhole } from "lucide-react";
import { useEffect, useRef, type CSSProperties } from "react";
import { PHONE } from "../sections/contact";
import { useAudit } from "./AuditContext";
import { ContactStep } from "./ContactStep";
import { GOALS, ITEMS, RANGES } from "./options";
import { STEP_COUNT } from "./quizState";

const TITLES = [
  "What are you working toward?",
  "Roughly, what's your score?",
  "What looks wrong on your report?",
  "Where should we send your audit?",
];

export function Quiz() {
  const { quiz, dispatch } = useAudit();
  const { step, direction } = quiz;
  const heading = useRef<HTMLHeadingElement>(null);
  const card = useRef<HTMLDivElement>(null);
  const previous = useRef(step);

  // Start every new step at its top, for keyboard and screen reader users and for anyone who had scrolled down the card.
  useEffect(() => {
    if (previous.current !== step) {
      heading.current?.focus({ preventScroll: true });
      if (card.current && card.current.getBoundingClientRect().top < 72) card.current.scrollIntoView();
    }
    previous.current = step;
  }, [step]);

  return (
    <div id="start" ref={card} className="crd-stack crd-light scroll-mt-28">
      <div aria-hidden="true" className="absolute inset-0">
        <div className="crd-stack-sheet" />
        <div className="crd-stack-sheet" />
      </div>
      <section aria-label="Free credit audit check" className="crd-quiz">
        <div className="flex items-center gap-3 px-5 pt-5 sm:px-7 sm:pt-6">
          <div className="grid flex-1 grid-cols-4 gap-1.5" aria-hidden="true">
            {TITLES.map((t, i) => (
              <span key={t} className="crd-seg" data-done={i <= step} />
            ))}
          </div>
          <p className="text-sm font-[560] text-slate">{quiz.submitted ? "Done" : `Step ${step + 1} of ${STEP_COUNT}`}</p>
        </div>

        <div
          key={step}
          className={`flex min-h-[25.5rem] flex-col px-5 pt-5 pb-5 sm:px-7 ${step === 0 && direction === 1 ? "" : "crd-step-in"}`}
          style={{ "--dir": direction } as CSSProperties}
        >
          <h2 ref={heading} tabIndex={-1} className="text-[1.5rem] leading-tight font-[650] tracking-[-0.02em] outline-none">
            {quiz.submitted ? "Your audit starts here" : TITLES[step]}
          </h2>

          {step === 0 && (
            <div className="mt-5 grid gap-2.5">
              {GOALS.map((g) => (
                <button key={g.id} type="button" className="crd-choice" aria-pressed={quiz.goal === g.id} onClick={() => dispatch({ type: "goal", value: g.id })}>
                  {g.label}
                  <ArrowRight aria-hidden="true" className="crd-arrow h-4 w-4 flex-none text-emerald" />
                </button>
              ))}
            </div>
          )}

          {step === 1 && (
            <div className="mt-5 grid gap-2.5">
              {RANGES.map((r) => (
                <button key={r.id} type="button" className="crd-choice" aria-pressed={quiz.range === r.id} onClick={() => dispatch({ type: "range", value: r.id })}>
                  {r.label}
                  <span className="text-[0.9375rem] font-normal text-slate">{r.hint}</span>
                </button>
              ))}
            </div>
          )}

          {step === 2 && (
            <>
              <fieldset className="mt-1.5" aria-describedby="crd-items-error">
                <legend className="text-[0.9375rem] text-slate">Pick all that apply. A guess is fine.</legend>
                <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
                  {ITEMS.map((item) => (
                    <label key={item.id} className="crd-choice cursor-pointer text-[0.9375rem] last:sm:col-span-2">
                      {item.label}
                      <input
                        type="checkbox"
                        className="sr-only"
                        checked={quiz.items.includes(item.id)}
                        onChange={() => dispatch({ type: "item", value: item.id })}
                      />
                      <span className="crd-check" aria-hidden="true">
                        <svg viewBox="0 0 16 16" className="h-3.5 w-3.5">
                          <path d="M3 8.5l3.2 3.2L13 4.8" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </span>
                    </label>
                  ))}
                </div>
              </fieldset>
              <p id="crd-items-error" role="alert" className="crd-error mt-2" data-show={quiz.itemsError}>
                <span>{quiz.itemsError ? "Pick at least one, or choose “I'm not sure”." : ""}</span>
              </p>
              <button type="button" className="crd-btn mt-3 w-full" onClick={() => dispatch({ type: "next" })}>
                Continue <ArrowRight aria-hidden="true" className="crd-arrow h-4 w-4" />
              </button>
            </>
          )}

          {step === 3 && <ContactStep />}

          {step > 0 && !quiz.submitted && (
            <button
              type="button"
              className="mt-3 inline-flex min-h-11 items-center gap-1.5 self-start text-[0.9375rem] font-[560] text-slate"
              onClick={() => dispatch({ type: "back" })}
            >
              <ArrowLeft aria-hidden="true" className="h-4 w-4" /> Back
            </button>
          )}
          <noscript>
            <p className="mt-4">
              This check needs JavaScript. You can also call us at <a href={PHONE.tel}>{PHONE.label}</a>.
            </p>
          </noscript>
        </div>

        <p className="flex items-start gap-2.5 border-t border-hairline px-5 py-4 text-[0.9375rem] leading-snug sm:px-7">
          <LockKeyhole aria-hidden="true" className="mt-0.5 h-4 w-4 flex-none text-emerald" />
          <span>
            <strong className="font-[640]">Zero impact on your score.</strong> <span className="text-slate">These questions don&apos;t pull your credit.</span>
          </span>
        </p>
      </section>
    </div>
  );
}
