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
        className="mc-card-dark rounded-2xl p-6 space-y-4"
        aria-live="polite"
      >
        <div className="flex items-center gap-2 text-[var(--mc-orange)]">
          <CheckIcon className="w-6 h-6" />
          <span className="mc-mono text-xs uppercase">SPONSORSHIP INQUIRY RECORDED</span>
        </div>
        <p className="text-sm text-[var(--mc-muted-dark)]">
          Thank you, <strong>{contactName}</strong> ({companyName}). Your interest in{" "}
          <strong>{SPONSOR_TIERS.find((t) => t.id === selectedSponsorTier)?.name}</strong> is
          ready. Interactive demo preview — no external request is sent.
        </p>
        <button
          type="button"
          onClick={() => setSubmitted(false)}
          className="mc-btn mc-btn-secondary-dark"
        >
          Submit Another Inquiry
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="mc-card-dark rounded-2xl p-6 sm:p-8 space-y-4">
      <h3 className="mc-display text-2xl text-[var(--mc-white)]">SPONSORSHIP APPLICATION</h3>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="mc-sp-company" className="block mc-mono text-xs mb-1">
            COMPANY NAME *
          </label>
          <input
            id="mc-sp-company"
            type="text"
            value={companyName}
            onChange={(e) => setCompanyName(e.target.value)}
            className="mc-focus w-full min-h-[44px] rounded-lg border border-[var(--mc-border-dark)] bg-[var(--mc-arena)] px-3 text-sm text-[var(--mc-white)]"
          />
          {errors.companyName && (
            <p className="mt-1 text-xs text-[var(--mc-error)]">{errors.companyName}</p>
          )}
        </div>

        <div>
          <label htmlFor="mc-sp-contact" className="block mc-mono text-xs mb-1">
            CONTACT NAME *
          </label>
          <input
            id="mc-sp-contact"
            type="text"
            value={contactName}
            onChange={(e) => setContactName(e.target.value)}
            className="mc-focus w-full min-h-[44px] rounded-lg border border-[var(--mc-border-dark)] bg-[var(--mc-arena)] px-3 text-sm text-[var(--mc-white)]"
          />
          {errors.contactName && (
            <p className="mt-1 text-xs text-[var(--mc-error)]">{errors.contactName}</p>
          )}
        </div>

        <div>
          <label htmlFor="mc-sp-email" className="block mc-mono text-xs mb-1">
            EMAIL *
          </label>
          <input
            id="mc-sp-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="mc-focus w-full min-h-[44px] rounded-lg border border-[var(--mc-border-dark)] bg-[var(--mc-arena)] px-3 text-sm text-[var(--mc-white)]"
          />
          {errors.email && <p className="mt-1 text-xs text-[var(--mc-error)]">{errors.email}</p>}
        </div>

        <div>
          <label htmlFor="mc-sp-phone" className="block mc-mono text-xs mb-1">
            PHONE *
          </label>
          <input
            id="mc-sp-phone"
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="mc-focus w-full min-h-[44px] rounded-lg border border-[var(--mc-border-dark)] bg-[var(--mc-arena)] px-3 text-sm text-[var(--mc-white)]"
          />
          {errors.phone && <p className="mt-1 text-xs text-[var(--mc-error)]">{errors.phone}</p>}
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="mc-sp-tier" className="block mc-mono text-xs mb-1">
            PACKAGE TIER
          </label>
          <select
            id="mc-sp-tier"
            value={selectedSponsorTier}
            onChange={(e) => setSelectedSponsorTier(e.target.value)}
            className="mc-focus w-full min-h-[44px] rounded-lg border border-[var(--mc-border-dark)] bg-[var(--mc-arena)] px-3 text-sm text-[var(--mc-white)]"
          >
            {SPONSOR_TIERS.map((tier) => (
              <option key={tier.id} value={tier.id}>
                {tier.name} ({tier.price})
              </option>
            ))}
          </select>
        </div>
      </div>

      <button type="submit" className="mc-btn mc-btn-primary">
        Apply for Sponsorship
      </button>
    </form>
  );
}
