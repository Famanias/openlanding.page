"use client";

import { useRef, useState, type FormEvent } from "react";
import { Picture } from "../assets";
import { CruxLockup } from "../brand/Logo";
import { validateBooking, type SessionSlot } from "./validate";

const SLOTS: readonly { id: SessionSlot; label: string; time: string }[] = [
  { id: "morning", label: "Morning", time: "07:00" },
  { id: "midday", label: "Midday", time: "12:30" },
  { id: "evening", label: "Evening", time: "18:30" },
];

export function BookingFooter() {
  const [slot, setSlot] = useState<SessionSlot>("evening");
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [passCode, setPassCode] = useState<string | null>(null);
  const [shakeKey, setShakeKey] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const res = validateBooking({ slot, email });
    if (!res.ok) {
      setError(res.error ?? "Enter a valid email address.");
      setPassCode(null);
      setShakeKey((k) => k + 1);
      inputRef.current?.focus();
      return;
    }
    setError("");
    setPassCode(res.passCode ?? "CX-PM-0000");
  };

  return (
    <>
      <section id="book" className="cx-book" aria-labelledby="cx-book-heading">
        <Picture
          asset="gym-floor"
          widths={[800, 1600]}
          sizes="100vw"
          alt="Quiet sunlit Scandinavian indoor bouldering gym floor with birch walls and matte charcoal crash pads"
          ratio={16 / 9}
          className="cx-book-photo"
        />

        <div className="cx-container cx-book-inner">
          <div className="cx-book-card">
            <span className="cx-mono-kicker">FIRST VISIT · SHOES INCLUDED</span>
            <h2 id="cx-book-heading" className="cx-h2">
              Grab a pad.
            </h2>
            <p className="cx-book-lead">
              Pick a quiet slot. No induction queue, no rope gear required.
            </p>

            {passCode ? (
              <div className="cx-ticket" role="status">
                <div className="cx-ticket-head">
                  <span className="cx-tape-dot cx-dot-pine" aria-hidden="true" />
                  <strong>WALL PASS · {passCode}</strong>
                </div>
                <p>
                  Demo preview for <code>{email.trim()}</code> — nothing was sent over the network.
                </p>
                <button
                  type="button"
                  className="cx-btn cx-btn-ghost cx-btn-sm"
                  onClick={() => {
                    setPassCode(null);
                    setEmail("");
                  }}
                >
                  <span className="cx-btn-label">Pick another slot</span>
                </button>
              </div>
            ) : (
              <form className="cx-form" onSubmit={onSubmit} noValidate>
                <fieldset className="cx-slot-group">
                  <legend className="cx-sr-only">Session time</legend>
                  {SLOTS.map((s) => (
                    <button
                      key={s.id}
                      type="button"
                      className="cx-slot-pill"
                      aria-pressed={slot === s.id}
                      data-active={slot === s.id}
                      onClick={() => setSlot(s.id)}
                    >
                      <span>{s.label}</span>
                      <strong>{s.time}</strong>
                    </button>
                  ))}
                </fieldset>

                <div className="cx-field-row" data-shake={shakeKey > 0 ? shakeKey % 2 : undefined}>
                  <label htmlFor="cx-email" className="cx-sr-only">
                    Email address
                  </label>
                  <input
                    ref={inputRef}
                    id="cx-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    placeholder="you@domain.example"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (error) setError("");
                    }}
                    aria-invalid={Boolean(error)}
                    aria-describedby={error ? "cx-email-error" : undefined}
                    className="cx-input"
                  />
                  <button type="submit" className="cx-btn cx-btn-primary">
                    <span className="cx-btn-label">Hold my pass</span>
                  </button>
                </div>

                {error && (
                  <p id="cx-email-error" className="cx-error" role="alert">
                    {error}
                  </p>
                )}
              </form>
            )}
          </div>
        </div>
      </section>

      <footer className="cx-footer">
        <div className="cx-container cx-footer-inner">
          <div className="cx-footer-top">
            <CruxLockup sent />
            <nav className="cx-footer-nav" aria-label="Footer">
              <a href="#climb">Problem 14</a>
              <a href="#problems">Circuits</a>
              <a href="#passes">Passes</a>
              <a href="#book">First climb</a>
            </nav>
          </div>
          <div className="cx-footer-word" aria-hidden="true">
            CRUX
          </div>
          <div className="cx-footer-meta">
            <span>CRUX Bouldering · 44 Foundry Lane · Fictional template showcase</span>
            <span>All studio photography generated with Gemini Nano Banana 3</span>
          </div>
        </div>
      </footer>
    </>
  );
}
