"use client";

import { CheckIcon } from "../brand/Icons";
import { VENDOR_TIERS } from "../data/content";
import { VendorForm } from "../forms/VendorForm";
import { Reveal } from "../motion/Reveal";
import { useTournamentContext } from "./TournamentContext";

export function VendorsSection() {
  const { selectedVendorTier, setSelectedVendorTier } = useTournamentContext();

  return (
    <section id="vendors" className="mc-band-chalk py-16 lg:py-24 scroll-mt-16">
      <div className="mc-container space-y-12">
        <Reveal variant="rise">
          <div className="max-w-2xl">
            <span className="mc-mono text-xs font-semibold uppercase text-[var(--mc-steel)]">
              07 · VENDOR OPPORTUNITIES
            </span>
            <h2 className="mc-display mc-h2 mt-2 text-[var(--mc-arena)]">
              CONCOURSE BOOTHS &amp; POP-UPS
            </h2>
            <p className="mt-3 text-[var(--mc-steel)]">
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
                className={`mc-card-light mc-card-lift rounded-xl p-6 flex flex-col justify-between gap-4 ${
                  active ? "border-[var(--mc-orange)]" : ""
                }`}
              >
                <div className="space-y-3">
                  <div className="mc-mono text-xs text-[var(--mc-steel)]">{tier.footprint}</div>
                  <h3 className="mc-display text-2xl text-[var(--mc-arena)]">{tier.name}</h3>
                  <div className="mc-display text-3xl text-[var(--mc-arena)]">{tier.price}</div>
                  <ul className="space-y-2 text-xs text-[var(--mc-steel)]">
                    {tier.perks.map((perk, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <CheckIcon className="w-3.5 h-3.5 text-[var(--mc-open)] shrink-0 mt-0.5" />
                        <span>{perk}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedVendorTier(tier.id)}
                  className={`mc-btn w-full ${
                    active ? "mc-btn-primary" : "mc-btn-secondary-light"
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
