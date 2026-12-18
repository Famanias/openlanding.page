"use client";

import { useState } from "react";
import { CheckIcon } from "../brand/Icons";
import { VENDOR_TIERS } from "../data/content";
import { useTournamentContext } from "../sections/TournamentContext";
import { validateVendorApplication } from "./validation";

export function VendorForm() {
  const { selectedVendorTier, setSelectedVendorTier } = useTournamentContext();
  const [businessName, setBusinessName] = useState("");
  const [contactName, setContactName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [category, setCategory] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const res = validateVendorApplication({
      businessName,
      contactName,
      email,
      phone,
      tierId: selectedVendorTier,
      category,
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
        data-testid="vendor-confirmation"
        className="hj-card-light rounded-2xl p-6 space-y-4"
        aria-live="polite"
      >
        <div className="flex items-center gap-2 text-[var(--hj-open)]">
          <CheckIcon className="w-6 h-6" />
          <span className="hj-mono text-xs uppercase">VENDOR APPLICATION RECORDED</span>
        </div>
        <p className="text-sm text-[var(--hj-steel)]">
          <strong>{businessName}</strong> ({category}) is queued for{" "}
          <strong>{VENDOR_TIERS.find((t) => t.id === selectedVendorTier)?.name}</strong>.
          Interactive demo preview — no external request is sent.
        </p>
        <button
          type="button"
          onClick={() => setSubmitted(false)}
          className="hj-btn hj-btn-secondary-light"
        >
          Submit Another Booth Request
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="hj-card-light rounded-2xl p-6 sm:p-8 space-y-4">
      <h3 className="hj-display text-2xl text-[var(--hj-arena)]">VENDOR BOOTH APPLICATION</h3>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="hj-vd-biz" className="block hj-mono text-xs mb-1">
            BUSINESS NAME *
          </label>
          <input
            id="hj-vd-biz"
            type="text"
            value={businessName}
            onChange={(e) => setBusinessName(e.target.value)}
            className="hj-focus w-full min-h-[44px] rounded-lg border border-[var(--hj-border-light)] px-3 text-sm"
          />
          {errors.businessName && (
            <p className="mt-1 text-xs text-[var(--hj-error)]">{errors.businessName}</p>
          )}
        </div>

        <div>
          <label htmlFor="hj-vd-contact" className="block hj-mono text-xs mb-1">
            CONTACT NAME *
          </label>
          <input
            id="hj-vd-contact"
            type="text"
            value={contactName}
            onChange={(e) => setContactName(e.target.value)}
            className="hj-focus w-full min-h-[44px] rounded-lg border border-[var(--hj-border-light)] px-3 text-sm"
          />
          {errors.contactName && (
            <p className="mt-1 text-xs text-[var(--hj-error)]">{errors.contactName}</p>
          )}
        </div>

        <div>
          <label htmlFor="hj-vd-email" className="block hj-mono text-xs mb-1">
            EMAIL *
          </label>
          <input
            id="hj-vd-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="hj-focus w-full min-h-[44px] rounded-lg border border-[var(--hj-border-light)] px-3 text-sm"
          />
          {errors.email && <p className="mt-1 text-xs text-[var(--hj-error)]">{errors.email}</p>}
        </div>

        <div>
          <label htmlFor="hj-vd-phone" className="block hj-mono text-xs mb-1">
            PHONE *
          </label>
          <input
            id="hj-vd-phone"
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="hj-focus w-full min-h-[44px] rounded-lg border border-[var(--hj-border-light)] px-3 text-sm"
          />
          {errors.phone && <p className="mt-1 text-xs text-[var(--hj-error)]">{errors.phone}</p>}
        </div>

        <div>
          <label htmlFor="hj-vd-tier" className="block hj-mono text-xs mb-1">
            BOOTH PACKAGE
          </label>
          <select
            id="hj-vd-tier"
            value={selectedVendorTier}
            onChange={(e) => setSelectedVendorTier(e.target.value)}
            className="hj-focus w-full min-h-[44px] rounded-lg border border-[var(--hj-border-light)] bg-[var(--hj-white)] px-3 text-sm"
          >
            {VENDOR_TIERS.map((tier) => (
              <option key={tier.id} value={tier.id}>
                {tier.name} ({tier.price})
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="hj-vd-cat" className="block hj-mono text-xs mb-1">
            PRODUCTS / SERVICES *
          </label>
          <input
            id="hj-vd-cat"
            type="text"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            placeholder="e.g. Custom Jerseys & Sneakers"
            className="hj-focus w-full min-h-[44px] rounded-lg border border-[var(--hj-border-light)] px-3 text-sm"
          />
          {errors.category && (
            <p className="mt-1 text-xs text-[var(--hj-error)]">{errors.category}</p>
          )}
        </div>
      </div>

      <button type="submit" className="hj-btn hj-btn-primary">
        Submit Vendor Application
      </button>
    </form>
  );
}
