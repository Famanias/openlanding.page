"use client";

import { CheckIcon } from "../brand/Icons";
import { VENDOR_TIERS } from "../data/content";
import { VendorForm } from "../forms/VendorForm";
import { Reveal } from "../motion/Reveal";
import { useTournamentContext } from "./TournamentContext";

export function VendorsSection() {
  const { selectedVendorTier, setSelectedVendorTier } = useTournamentContext();

  return (
    <section id="vendors" className="hj-band-chalk py-16 lg:py-24">
      <div className="hj-container space-y-12">
        <Reveal variant="rise">
          <div className="max-w-2xl">
            <span className="hj-mono text-xs font-semibold uppercase text-[var(--hj-steel)]">
              07 · VENDOR OPPORTUNITIES
            </span>
            <h2 className="hj-display hj-h2 mt-2 text-[var(--hj-arena)]">
              CONCOURSE BOOTHS &amp; POP-UPS
            </h2>
            <p className="mt-3 text-[var(--hj-steel)]">
              Serve players, coaches, and families in our high-traffic main concourse between
              games.
            </p>
          </div>
        </Reveal>

        <div className="grid gap-5 md:grid-cols-3">
          {VENDOR_TIERS.map((tier) => {
            const active = selectedVendorTier === tier.id;
            return (
              <div
                key={tier.id}
                className={`hj-card-light hj-card-lift rounded-xl p-6 flex flex-col justify-between gap-4 ${
                  active ? "border-[var(--hj-orange)]" : ""
                }`}
              >
                <div className="space-y-3">
                  <div className="hj-mono text-xs text-[var(--hj-steel)]">{tier.footprint}</div>
                  <h3 className="hj-display text-2xl text-[var(--hj-arena)]">{tier.name}</h3>
                  <div className="hj-display text-3xl text-[var(--hj-arena)]">{tier.price}</div>
                  <ul className="space-y-2 text-xs text-[var(--hj-steel)]">
                    {tier.perks.map((perk, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <CheckIcon className="w-3.5 h-3.5 text-[var(--hj-open)] shrink-0 mt-0.5" />
                        <span>{perk}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedVendorTier(tier.id)}
                  className={`hj-btn w-full ${
                    active ? "hj-btn-primary" : "hj-btn-secondary-light"
                  }`}
                >
                  {active ? "Selected Booth" : "Select Booth"}
                </button>
              </div>
            );
          })}
        </div>

        <VendorForm />
      </div>
    </section>
  );
}
