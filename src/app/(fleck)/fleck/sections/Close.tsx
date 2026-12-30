"use client";

import { useEffect, useRef, useState } from "react";
import { Reveal } from "../motion/Reveal";
import { stage } from "../print/stage";
import { emailProblem } from "../savings/plan";

export function Close() {
  const [problem, setProblem] = useState<string | null>(null);
  const [state, setState] = useState<"idle" | "saving" | "done">("idle");
  const input = useRef<HTMLInputElement>(null);
  const done = useRef<HTMLParagraphElement>(null);
  const timer = useRef(0);

  useEffect(() => () => window.clearTimeout(timer.current), []);
  useEffect(() => {
    if (state === "done") done.current?.focus({ preventScroll: true });
  }, [state]);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (state !== "idle") return;
    const found = emailProblem(input.current?.value ?? "");
    setProblem(found);
    if (found) {
      input.current?.focus();
      return;
    }
    // The dot takes 0.75 s to land. Nothing is sent anywhere.
    setState("saving");
    stage.drop();
    const scope =
      input.current?.closest<HTMLElement>('[data-ol-template="fleck"], .ol-fleck') ??
      document.documentElement;
    const live = scope.dataset.print === "live";
    timer.current = window.setTimeout(() => {
      stage.ripple(window.innerWidth / 2, window.innerHeight * 0.78);
      setState("done");
    }, live ? 750 : 0);
  };

  return (
    <section id="start" className="fk-close" data-scene="close" aria-labelledby="fk-close-title">
      <div className="fk-close-top" data-state={state} data-clear="words">
        <h2 id="fk-close-title" className="fk-title">
          Put down your first dot.
        </h2>
        {state === "done" ? (
          <p ref={done} tabIndex={-1} className="fk-done">
            <b>It&rsquo;s down.</b> This page is a demo, so nothing was sent.
          </p>
        ) : (
          <Reveal as="div" kind="rise">
            <form noValidate onSubmit={submit} className="fk-form">
              <div className="fk-field" data-bad={problem ? "true" : undefined}>
                <label htmlFor="fk-email">Email</label>
                <input
                  ref={input}
                  id="fk-email"
                  type="email"
                  name="email"
                  autoComplete="email"
                  placeholder="name@example.com"
                  aria-invalid={problem ? true : undefined}
                  aria-describedby={problem ? "fk-email-problem" : undefined}
                  onChange={() => problem && setProblem(null)}
                />
              </div>
              <button type="submit" className="fk-btn" data-busy={state === "saving"} aria-disabled={state === "saving"}>
                <span>{state === "saving" ? "Dropping it in" : "Start saving"}</span>
              </button>
              {problem && (
                <p id="fk-email-problem" className="fk-problem" role="alert">
                  {problem}
                </p>
              )}
            </form>
          </Reveal>
        )}
      </div>
      <footer className="fk-footer">
        <p className="fk-word" aria-hidden="true">
          Fleck
        </p>
        <p className="fk-fiction">
          <span>A fictional company with AI-made pictures.</span>
          <a href="mailto:hello@fleck.example" className="fk-link">
            hello@fleck.example
          </a>
        </p>
      </footer>
    </section>
  );
}
