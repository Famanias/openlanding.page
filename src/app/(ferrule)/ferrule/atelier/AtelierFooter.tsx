"use client";

import { useState, type FormEvent } from "react";
import { Picture } from "../assets";
import { Logo } from "../brand/Logo";
import type { InkSpec } from "../instruments/catalog";
import { validateCommission, type StampOption } from "./validate";

interface AtelierFooterProps {
  activeInk: InkSpec;
}

const STAMP_OPTIONS: readonly { id: StampOption; label: string }[] = [
  { id: "initials", label: "Initials" },
  { id: "date", label: "Date mark" },
  { id: "plain", label: "No stamp" },
];

export function AtelierFooter({ activeInk }: AtelierFooterProps) {
  const [stamp, setStamp] = useState<StampOption>("initials");
  const [monogram, setMonogram] = useState("");
  const [email, setEmail] = useState("");
  const [note, setNote] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [ticket, setTicket] = useState<string | null>(null);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const res = validateCommission({ email, stamp, monogram, note });
    if (!res.ok) {
      setTicket(null);
      setError(res.error ?? "Check your entries.");
      return;
    }
    setError(null);
    setTicket(res.ticketCode ?? null);
  };

  return (
    <>
      <section id="atelier" className="fr-atelier" aria-labelledby="fr-atelier-heading">
        <div className="fr-atelier-bg" aria-hidden="true">
          <Picture
            asset="desk-closing"
            widths={[800, 1600]}
            sizes="100vw"
            alt=""
            ratio={16 / 9}
            className="fr-atelier-pic"
            imgClassName="fr-atelier-img"
          />
          <div className="fr-atelier-scrim" />
        </div>

        <div className="fr-container fr-atelier-inner">
          <div className="fr-atelier-panel">
            <p className="fr-mono-kicker">BENCH COMMISSION · BATH & KYOTO</p>
            <h2 id="fr-atelier-heading" className="fr-section-title">
              Tuned to your hand.
            </h2>
            <p className="fr-atelier-sub">
              Reserve a private nib grind or cap engraving slot on the next turning run.
            </p>

            {ticket ? (
              <div className="fr-ticket-card" role="status" aria-live="polite">
                <p className="fr-mono-kicker">BENCH TICKET STAMPED</p>
                <p className="fr-ticket-code">{ticket}</p>
                <p className="fr-ticket-desc">
                  Saved locally for {stamp === "initials" ? `cap stamp “${monogram.trim().toUpperCase()}”` : stamp === "date" ? "year-mark engraving" : "unstamped brass"}. Demo preview — nothing was sent.
                </p>
                <button
                  type="button"
                  className="fr-btn fr-btn-ghost"
                  onClick={() => {
                    setTicket(null);
                    setEmail("");
                    setMonogram("");
                    setNote("");
                  }}
                >
                  New reservation
                </button>
              </div>
            ) : (
              <form className="fr-form" onSubmit={handleSubmit} noValidate>
                <div className="fr-stamp-row" role="radiogroup" aria-label="Cap engraving style">
                  {STAMP_OPTIONS.map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      role="radio"
                      aria-checked={stamp === opt.id}
                      className={`fr-stamp-btn${stamp === opt.id ? " is-active" : ""}`}
                      onClick={() => {
                        setStamp(opt.id);
                        setError(null);
                      }}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>

                {stamp === "initials" && (
                  <label className="fr-field">
                    <span className="fr-field-label">Cap initials (max 5)</span>
                    <input
                      type="text"
                      maxLength={5}
                      value={monogram}
                      onChange={(e) => {
                        setMonogram(e.target.value);
                        setError(null);
                      }}
                      placeholder="H.K."
                      className="fr-input fr-input-mono"
                    />
                  </label>
                )}

                <label className="fr-field">
                  <span className="fr-field-label">Email address</span>
                  <input
                    type="email"
                    autoComplete="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      setError(null);
                    }}
                    placeholder="writer@domain.com"
                    className="fr-input"
                  />
                </label>

                <label className="fr-field">
                  <span className="fr-field-label">Hand angle / pressure note (optional)</span>
                  <input
                    type="text"
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    placeholder="Low angle, light hand, crisp hairline"
                    className="fr-input"
                  />
                </label>

                {error && (
                  <p className="fr-form-error" role="alert">
                    {error}
                  </p>
                )}

                <button type="submit" className="fr-btn fr-btn-primary">
                  <span>Reserve bench slot</span>
                  <span className="fr-btn-arrow" aria-hidden="true">→</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      <footer className="fr-footer">
        <div className="fr-container fr-footer-grid">
          <div className="fr-footer-brand">
            <Logo inkHex={activeInk.hex} />
            <p className="fr-footer-copy">
              Machined solid metal instruments and iron-gall inks. Turned in small batches.
            </p>
          </div>
          <div className="fr-footer-col">
            <p className="fr-mono-kicker">WORKSHOP</p>
            <p>18 Walcot Yard, Bath</p>
            <p>Sakyo-ku, Kyoto</p>
          </div>
          <div className="fr-footer-col">
            <p className="fr-mono-kicker">INDEX</p>
            <a href="#instruments">Instruments</a>
            <a href="#inks">Archival Inks</a>
            <a href="#atelier">Bench Commission</a>
          </div>
        </div>

        <div className="fr-footer-monument" aria-hidden="true">
          FERRULE
        </div>

        <div className="fr-container fr-footer-bottom">
          <span>Fictional atelier showcase for OpenLanding</span>
          <span>No real orders or payments are processed</span>
        </div>
      </footer>
    </>
  );
}
