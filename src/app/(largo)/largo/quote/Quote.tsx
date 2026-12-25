"use client";

import { useCallback, useEffect, useId, useRef, useState, type CSSProperties, type FormEvent } from "react";
import { HANG_RATIO, HANG_WIDTHS, Picture } from "../assets";
import { useScrub } from "../motion/useScrub";
import { bookingErrors, hoursLabel, INSTRUMENTS, quoteFor, TOP_FLOOR, type InstrumentId } from "./price";

const ROUTE = { door: "Through the door.", stairs: "Up the stairs.", window: "Through the window." };
const FLOORS = Array.from({ length: TOP_FLOOR + 1 }, (_, i) => i);

/** Each digit is a drum of 0 to 9 that turns to its value. */
function Digits({ value }: { value: number }) {
  return (
    <span className="lg-digits" aria-hidden="true">
      {[...value.toLocaleString("en-GB")].map((d, i, all) =>
        d === "," ? (
          <span key="comma">,</span>
        ) : (
        <span key={all.length - i} className="lg-drum">
          <span style={{ transform: `translateY(${-Number(d) * 10}%)` }}>
            {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => (
              <i key={n}>{n}</i>
            ))}
          </span>
        </span>
        ),
      )}
    </span>
  );
}

export function Quote() {
  const [picked, setPicked] = useState<InstrumentId>("grand");
  const [floor, setFloor] = useState(5);
  const [step, setStep] = useState<"quote" | "form" | "done">("quote");
  const [errors, setErrors] = useState<{ email?: string; date?: string }>({});
  const section = useRef<HTMLElement>(null);
  const dateInput = useRef<HTMLInputElement>(null);
  const done = useRef<HTMLParagraphElement>(null);
  const form = useRef<HTMLFormElement>(null);
  const id = useId();
  const quote = quoteFor(picked, floor);
  const item = INSTRUMENTS.find((i) => i.id === picked)!;

  const draw = useCallback((p: number) => section.current?.style.setProperty("--in", p.toFixed(3)), []);
  useScrub(section, 1, 0.1, draw);

  useEffect(() => {
    if (step === "form") {
      dateInput.current?.focus({ preventScroll: true });
      form.current?.scrollIntoView({ block: "nearest", behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
    }
    if (step === "done") done.current?.focus({ preventScroll: true });
  }, [step]);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const now = new Date();
    const today = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
    const found = bookingErrors({ email: String(data.get("email") ?? ""), date: String(data.get("date") ?? "") }, today);
    setErrors(found);
    if (found.date || found.email) {
      event.currentTarget.querySelector<HTMLInputElement>(`[name=${found.date ? "date" : "email"}]`)?.focus();
      return;
    }
    setStep("done");
  }

  return (
    <section ref={section} className="lg-quote" id="price" aria-labelledby={`${id}-title`}>
      <div className="lg-blanket" aria-hidden="true">
        <Picture asset="blanket" widths={[1000, 1800]} sizes="100vw" alt="" ratio={16 / 9} tall={{ asset: "blanket-tall", width: 1100 }} />
      </div>
      <div className="lg-quote-grid">
        <div className="lg-rig" style={{ "--floor": floor } as CSSProperties}>
          {INSTRUMENTS.map((i) => (
            <div key={i.id} className="lg-rigged" data-on={i.id === picked} aria-hidden={i.id !== picked}>
              <div className="lg-sway">
                <i className="lg-cable" />
                <Picture asset={i.id} widths={HANG_WIDTHS} sizes="(max-width: 899px) 80vw, 44vw" alt={i.alt} ratio={HANG_RATIO} />
              </div>
            </div>
          ))}
        </div>

        <div className="lg-bill">
          <h2 id={`${id}-title`} className="sr-only">
            Get a price
          </h2>
          <fieldset className="lg-picks">
            <legend>What is it?</legend>
            {INSTRUMENTS.map((i) => (
              <label key={i.id} className="lg-pick">
                <input type="radio" name="instrument" value={i.id} checked={i.id === picked} onChange={() => setPicked(i.id)} />
                <span className="lg-pick-name">{i.name}</span>
                <span className="lg-pick-kg">{i.kg} kg</span>
              </label>
            ))}
          </fieldset>
          <fieldset className="lg-floors">
            <legend>Which floor?</legend>
            <div>
              {FLOORS.map((f) => (
                <label key={f} className="lg-floor">
                  <input type="radio" name="floor" value={f} checked={f === floor} onChange={() => setFloor(f)} />
                  <span>{f === 0 ? "G" : f}</span>
                </label>
              ))}
            </div>
          </fieldset>

          <div className="lg-total" role="status">
            <p className="lg-price">
              <span className="sr-only">£{quote.price}</span>
              <span aria-hidden="true">£</span>
              <Digits value={quote.price} />
            </p>
            <p className="lg-terms">
              {ROUTE[quote.route]}
              <br />
              {quote.crew} people, {hoursLabel(quote.hours)}.
            </p>
          </div>

          {step === "quote" && (
            <button type="button" className="lg-btn lg-btn--ivory" onClick={() => setStep("form")}>
              <span>Book this lift</span>
            </button>
          )}
          {step === "form" && (
            <form ref={form} className="lg-form" onSubmit={submit} noValidate>
              <label>
                Day
                <input ref={dateInput} type="date" name="date" aria-invalid={!!errors.date} aria-describedby={`${id}-date`} />
                <em id={`${id}-date`}>{errors.date}</em>
              </label>
              <label>
                Email
                <input type="email" name="email" autoComplete="email" aria-invalid={!!errors.email} aria-describedby={`${id}-email`} />
                <em id={`${id}-email`}>{errors.email}</em>
              </label>
              <button className="lg-btn lg-btn--ivory">
                <span>Send it</span>
              </button>
            </form>
          )}
          {step === "done" && (
            <p ref={done} tabIndex={-1} className="lg-done">
              <strong>Pencilled in.</strong> {item.name}, £{quote.price}. This is a demo, so nothing was sent.
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
