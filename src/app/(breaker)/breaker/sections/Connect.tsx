"use client";

import { useRef, useState, type FormEvent } from "react";
import { Picture } from "../assets";
import { BreakerLockup } from "../brand/Logo";
import { validateConnect, type RepoHost } from "./validate";

const HOSTS: readonly { id: RepoHost; label: string }[] = [
  { id: "github", label: "GitHub" },
  { id: "gitlab", label: "GitLab" },
  { id: "linear", label: "GitHub + Linear" },
];

export function Connect() {
  const [host, setHost] = useState<RepoHost>("github");
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [ticket, setTicket] = useState<string | null>(null);
  const [shakeKey, setShakeKey] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const res = validateConnect({ host, email });
    if (!res.ok) {
      setError(res.error ?? "Enter a work email.");
      setTicket(null);
      setShakeKey((k) => k + 1);
      inputRef.current?.focus();
      return;
    }
    setError("");
    setTicket(res.ticketCode ?? "BK-GH-0000");
  };

  return (
    <>
      <section id="connect" className="bk-connect" aria-labelledby="bk-connect-heading">
        <Picture
          asset="cabinet-calm"
          widths={[800, 1600]}
          sizes="100vw"
          alt="Sunlit industrial control room with matte charcoal electrical cabinets showing steady green status indicators along a warm enamel wall"
          ratio={16 / 9}
          className="bk-connect-photo"
        />

        <div className="bk-connect-inner">
          <div className="bk-connect-card">
            <span className="bk-mono-kicker">READY IN THREE MINUTES</span>
            <h2 id="bk-connect-heading" className="bk-h2">
              Keep your phone quiet.
            </h2>
            <p className="bk-connect-lead">
              Read-only repo access first. Flip auto-merge only after you trust the diffs.
            </p>

            {ticket ? (
              <div className="bk-ticket" role="status">
                <div className="bk-ticket-head">
                  <span className="bk-led-dot bk-dot-live" aria-hidden="true" />
                  <strong>PANEL ARMED · {ticket}</strong>
                </div>
                <p>
                  Demo preview for <code>{email.trim()}</code> — nothing was transmitted over the network.
                </p>
                <button
                  type="button"
                  className="bk-btn bk-btn-ghost bk-btn-sm"
                  onClick={() => {
                    setTicket(null);
                    setEmail("");
                  }}
                >
                  <span className="bk-btn-label">Test another address</span>
                </button>
              </div>
            ) : (
              <form className="bk-form" onSubmit={onSubmit} noValidate>
                <fieldset className="bk-host-group">
                  <legend className="bk-sr-only">Repository host</legend>
                  {HOSTS.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      className="bk-host-pill"
                      aria-pressed={host === item.id}
                      data-active={host === item.id}
                      onClick={() => setHost(item.id)}
                    >
                      {item.label}
                    </button>
                  ))}
                </fieldset>

                <div className="bk-field-row" data-shake={shakeKey > 0 ? shakeKey % 2 : undefined}>
                  <label htmlFor="bk-email" className="bk-sr-only">
                    Work email
                  </label>
                  <input
                    ref={inputRef}
                    id="bk-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    placeholder="oncall@company.example"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (error) setError("");
                    }}
                    aria-invalid={Boolean(error)}
                    aria-describedby={error ? "bk-email-error" : undefined}
                    className="bk-input"
                  />
                  <button type="submit" className="bk-btn bk-btn-primary">
                    <span className="bk-btn-label">Arm panel</span>
                  </button>
                </div>

                {error && (
                  <p id="bk-email-error" className="bk-error" role="alert">
                    {error}
                  </p>
                )}
              </form>
            )}
          </div>
        </div>
      </section>

      <footer className="bk-footer">
        <div className="bk-container bk-footer-inner">
          <div className="bk-footer-top">
            <BreakerLockup restored />
            <nav className="bk-footer-nav" aria-label="Footer">
              <a href="#panel">03:14 Replay</a>
              <a href="#lab">Trip Lab</a>
              <a href="#guardrails">Rules</a>
              <a href="#connect">Connect</a>
            </nav>
          </div>
          <div className="bk-footer-word" aria-hidden="true">
            BREAKER
          </div>
          <div className="bk-footer-meta">
            <span>Breaker Systems Inc. · Fictional template showcase</span>
            <span>All hardware photography generated with Gemini Nano Banana 3</span>
          </div>
        </div>
      </footer>
    </>
  );
}
