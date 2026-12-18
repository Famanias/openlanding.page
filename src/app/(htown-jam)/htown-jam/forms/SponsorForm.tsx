"use client";

import { useState } from "react";
import { CheckIcon } from "../brand/Icons";
import { SPONSOR_TIERS } from "../data/content";
import { useTournamentContext } from "../sections/TournamentContext";
import { validateSponsorInquiry } from "./validation";

export function SponsorForm() {
  const { selectedSponsorTier, setSelectedSponsorTier } = useTournamentContext();
  const [companyName, setCompanyName] = useState("");
  const [contactName, setContactName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const res = validateSponsorInquiry({
      companyName,
      contactName,
      email,
      phone,
      tierId: selectedSponsorTier,
    });
    if (!res.valid) {
      setErrors(res.errors);
      return;
    }
    setErrors({});
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div
        data-testid="sponsor-confirmation"
        className="hj-card-dark rounded-2xl p-6 space-y-4"
        aria-live="polite"
      >
        <div className="flex items-center gap-2 text-[var(--hj-orange)]">
          <CheckIcon className="w-6 h-6" />
          <span className="hj-mono text-xs uppercase">SPONSORSHIP INQUIRY RECORDED</span>
        </div>
        <p className="text-sm text-[var(--hj-muted-dark)]">
          Thank you, <strong>{contactName}</strong> ({companyName}). Your interest in{" "}
          <strong>{SPONSOR_TIERS.find((t) => t.id === selectedSponsorTier)?.name}</strong> is
          ready. Interactive demo preview — no external request is sent.
        </p>
        <button
          type="button"
          onClick={() => setSubmitted(false)}
          className="hj-btn hj-btn-secondary-dark"
        >
          Submit Another Inquiry
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="hj-card-dark rounded-2xl p-6 sm:p-8 space-y-4">
      <h3 className="hj-display text-2xl text-[var(--hj-white)]">SPONSORSHIP APPLICATION</h3>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="hj-sp-company" className="block hj-mono text-xs mb-1">
            COMPANY NAME *
          </label>
          <input
            id="hj-sp-company"
            type="text"
            value={companyName}
            onChange={(e) => setCompanyName(e.target.value)}
            className="hj-focus w-full min-h-[44px] rounded-lg border border-[var(--hj-border-dark)] bg-[var(--hj-arena)] px-3 text-sm text-[var(--hj-white)]"
          />
          {errors.companyName && (
            <p className="mt-1 text-xs text-[var(--hj-error)]">{errors.companyName}</p>
          )}
        </div>

        <div>
          <label htmlFor="hj-sp-contact" className="block hj-mono text-xs mb-1">
            CONTACT NAME *
          </label>
          <input
            id="hj-sp-contact"
            type="text"
            value={contactName}
            onChange={(e) => setContactName(e.target.value)}
            className="hj-focus w-full min-h-[44px] rounded-lg border border-[var(--hj-border-dark)] bg-[var(--hj-arena)] px-3 text-sm text-[var(--hj-white)]"
          />
          {errors.contactName && (
            <p className="mt-1 text-xs text-[var(--hj-error)]">{errors.contactName}</p>
          )}
        </div>

        <div>
          <label htmlFor="hj-sp-email" className="block hj-mono text-xs mb-1">
            EMAIL *
          </label>
          <input
            id="hj-sp-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="hj-focus w-full min-h-[44px] rounded-lg border border-[var(--hj-border-dark)] bg-[var(--hj-arena)] px-3 text-sm text-[var(--hj-white)]"
          />
          {errors.email && <p className="mt-1 text-xs text-[var(--hj-error)]">{errors.email}</p>}
        </div>

        <div>
          <label htmlFor="hj-sp-phone" className="block hj-mono text-xs mb-1">
            PHONE *
          </label>
          <input
            id="hj-sp-phone"
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="hj-focus w-full min-h-[44px] rounded-lg border border-[var(--hj-border-dark)] bg-[var(--hj-arena)] px-3 text-sm text-[var(--hj-white)]"
          />
          {errors.phone && <p className="mt-1 text-xs text-[var(--hj-error)]">{errors.phone}</p>}
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="hj-sp-tier" className="block hj-mono text-xs mb-1">
            PACKAGE TIER
          </label>
          <select
            id="hj-sp-tier"
            value={selectedSponsorTier}
            onChange={(e) => setSelectedSponsorTier(e.target.value)}
            className="hj-focus w-full min-h-[44px] rounded-lg border border-[var(--hj-border-dark)] bg-[var(--hj-arena)] px-3 text-sm text-[var(--hj-white)]"
          >
            {SPONSOR_TIERS.map((tier) => (
              <option key={tier.id} value={tier.id}>
                {tier.name} ({tier.price})
              </option>
            ))}
          </select>
        </div>
      </div>

      <button type="submit" className="hj-btn hj-btn-primary">
        Apply for Sponsorship
      </button>
    </form>
  );
}
