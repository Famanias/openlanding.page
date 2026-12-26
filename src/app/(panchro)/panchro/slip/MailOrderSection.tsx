"use client";

import { useState } from "react";
import { Picture } from "../assets";
import { FILM_STOCKS, STOP_ORDER, type FilmStockId, type StopShift } from "../lab/exposures";
import {
  buildDemoMailerCode,
  buildRollItem,
  priceRoll,
  PRINT_PACK_USD,
  validateMailerEmail,
  type CutOption,
  type RollFormat,
  type ScanTier,
  type SlipItem,
} from "./state";

type MailOrderSectionProps = {
  format: RollFormat;
  stock: FilmStockId;
  stop: StopShift;
  scan: ScanTier;
  cut: CutOption;
  prints: boolean;
  onChangeFormat: (f: RollFormat) => void;
  onChangeStock: (s: FilmStockId) => void;
  onChangeStop: (s: StopShift) => void;
  onChangeScan: (s: ScanTier) => void;
  onChangeCut: (c: CutOption) => void;
  onChangePrints: (p: boolean) => void;
  onAddRoll: (item: SlipItem) => void;
  slipCount: number;
};

export function MailOrderSection(props: MailOrderSectionProps) {
  const [qty, setQty] = useState(1);
  const [email, setEmail] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [ticket, setTicket] = useState<{ code: string; email: string } | null>(null);

  const pricing = priceRoll({
    format: props.format,
    stock: props.stock,
    stop: props.stop,
    scan: props.scan,
    cut: props.cut,
    prints: props.prints,
    qty,
  });

  const handleAdd = () => {
    props.onAddRoll(
      buildRollItem({
        format: props.format,
        stock: props.stock,
        stop: props.stop,
        scan: props.scan,
        cut: props.cut,
        prints: props.prints,
        qty,
      }),
    );
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const res = validateMailerEmail(email);
    if (!res.ok) {
      setError(res.error);
      setTicket(null);
      return;
    }
    setError(null);
    setTicket({
      code: buildDemoMailerCode(res.email, Math.max(1, props.slipCount || qty)),
      email: res.email,
    });
  };

  return (
    <section id="order" className="pn-order" aria-labelledby="order-heading">
      <div className="pn-order-bg" aria-hidden="true">
        <Picture
          asset="closing-bench"
          widths={[800, 1600]}
          sizes="100vw"
          alt=""
          ratio={16 / 9}
          imgClassName="pn-order-bg-img"
        />
        <div className="pn-order-scrim" />
      </div>

      <div className="pn-container pn-order-grid">
        <div className="pn-order-left pn-reveal">
          <p className="pn-kicker pn-kicker-light">03 · Mail-In Order Slip</p>
          <h2 id="order-heading" className="pn-order-title">
            Drop it in the post.
          </h2>

          <div className="pn-builder">
            <div className="pn-builder-row">
              <span className="pn-field-label">Format</span>
              <div className="pn-seg">
                {(["35mm", "120"] as const).map((fmt) => (
                  <button
                    key={fmt}
                    type="button"
                    aria-pressed={props.format === fmt}
                    data-active={props.format === fmt ? "true" : "false"}
                    onClick={() => props.onChangeFormat(fmt)}
                  >
                    {fmt}
                  </button>
                ))}
              </div>
            </div>

            <div className="pn-builder-row">
              <span className="pn-field-label">Chemistry</span>
              <div className="pn-seg pn-seg-3">
                {FILM_STOCKS.map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    aria-pressed={props.stock === s.id}
                    data-active={props.stock === s.id ? "true" : "false"}
                    onClick={() => props.onChangeStock(s.id)}
                  >
                    {s.name}
                  </button>
                ))}
              </div>
            </div>

            <div className="pn-builder-row">
              <span className="pn-field-label">Push / Pull</span>
              <div className="pn-seg pn-seg-4">
                {STOP_ORDER.map((val) => (
                  <button
                    key={val}
                    type="button"
                    aria-pressed={props.stop === val}
                    data-active={props.stop === val ? "true" : "false"}
                    onClick={() => props.onChangeStop(val)}
                  >
                    {val === 0 ? "0" : val > 0 ? `+${val}` : String(val)}
                  </button>
                ))}
              </div>
            </div>

            <div className="pn-builder-row">
              <span className="pn-field-label">Scans</span>
              <div className="pn-seg">
                <button
                  type="button"
                  aria-pressed={props.scan === "web"}
                  data-active={props.scan === "web" ? "true" : "false"}
                  onClick={() => props.onChangeScan("web")}
                >
                  Web JPEG
                </button>
                <button
                  type="button"
                  aria-pressed={props.scan === "tiff"}
                  data-active={props.scan === "tiff" ? "true" : "false"}
                  onClick={() => props.onChangeScan("tiff")}
                >
                  16-Bit TIFF (+$8)
                </button>
              </div>
            </div>

            <div className="pn-builder-row">
              <span className="pn-field-label">Negatives</span>
              <div className="pn-seg">
                <button
                  type="button"
                  aria-pressed={props.cut === "sleeved"}
                  data-active={props.cut === "sleeved" ? "true" : "false"}
                  onClick={() => props.onChangeCut("sleeved")}
                >
                  Cut &amp; sleeved
                </button>
                <button
                  type="button"
                  aria-pressed={props.cut === "uncut"}
                  data-active={props.cut === "uncut" ? "true" : "false"}
                  onClick={() => props.onChangeCut("uncut")}
                >
                  Returned uncut
                </button>
              </div>
            </div>

            <label className="pn-check-row">
              <input
                type="checkbox"
                checked={props.prints}
                onChange={(e) => props.onChangePrints(e.target.checked)}
              />
              <span>Include bordered 4×6 proof prints (+${PRINT_PACK_USD} / roll)</span>
            </label>

            <div className="pn-builder-footer">
              <div className="pn-qty-box" aria-label="Roll quantity">
                <button
                  type="button"
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  aria-label="Decrease roll count"
                >
                  −
                </button>
                <span>{qty}</span>
                <button
                  type="button"
                  onClick={() => setQty((q) => Math.min(20, q + 1))}
                  aria-label="Increase roll count"
                >
                  +
                </button>
              </div>

              <div className="pn-unit-total">
                <strong>${pricing.unitUsd * qty}</strong>
                <small>{pricing.turnaroundDays}-day lab turn</small>
              </div>

              <button type="button" className="pn-btn pn-btn-primary" onClick={handleAdd}>
                <span>Add to slip</span>
                <span className="pn-arrow" aria-hidden="true">
                  →
                </span>
              </button>
            </div>
          </div>

          {/* Local demo mailer reservation */}
          <form className="pn-mailer-form" onSubmit={handleSubmit} noValidate>
            <label htmlFor="pn-email" className="pn-field-label">
              Generate demo prepaid mailer code
            </label>
            <div className="pn-mailer-row">
              <input
                id="pn-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@domain.example"
                autoComplete="email"
              />
              <button type="submit" className="pn-btn pn-btn-light-outline">
                <span>Stamp slip</span>
              </button>
            </div>
            {error && (
              <p className="pn-form-error" role="alert">
                {error}
              </p>
            )}
            {ticket && (
              <div className="pn-ticket" role="status">
                <strong>{ticket.code}</strong>
                <span>Prepared for {ticket.email} · Demo preview, nothing was sent.</span>
              </div>
            )}
          </form>
        </div>

        {/* Let the moody closing-bench photograph breathe cleanly on the right */}
        <div className="pn-order-spacer" aria-hidden="true" />
      </div>
    </section>
  );
}
