"use client";

import { CheckIcon } from "../brand/Icons";
import { SponsorCrest } from "../brand/SponsorCrests";
import { CURRENT_SPONSORS, SPONSOR_TIERS } from "../data/content";
import { SponsorForm } from "../forms/SponsorForm";
import { Reveal } from "../motion/Reveal";
import { TiltCard } from "../motion/TiltCard";
import { useTournamentContext } from "./TournamentContext";

export function SponsorsSection() {
  const { selectedSponsorTier, setSelectedSponsorTier } = useTournamentContext();

  return (
    <section id="sponsors" className="mc-band-arena py-16 lg:py-24 scroll-mt-16">
      <div className="mc-container space-y-12">
        <Reveal variant="rise">
          <div className="max-w-2xl">
            <span className="mc-mono text-xs text-[var(--mc-orange)]">
              04 · METRO PARTNERS &amp; SPONSORSHIPS
            </span>
            <h2 className="mc-display mc-h2 mt-2 text-[var(--mc-white)]">
              BACK ARENA BASKETBALL
            </h2>
            <p className="mt-3 text-[var(--mc-muted-dark)]">
              Put your brand on baseline banners, digital bracket boards, and coach hospitality
              across 4,000+ weekend players and families.
            </p>
          </div>
        </Reveal>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {CURRENT_SPONSORS.map((sp) => (
            <SponsorCrest key={sp.id} id={sp.id} name={sp.name} tier={sp.tier} />
          ))}
        </div>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {SPONSOR_TIERS.map((tier) => {
            const active = selectedSponsorTier === tier.id;
            return (
              <TiltCard key={tier.id}>
                <div
                  className={`h-full rounded-xl p-5 flex flex-col justify-between gap-4 border ${
                    active
                      ? "border-[var(--mc-orange)] bg-[var(--mc-tunnel)]"
                      : "border-[var(--mc-border-dark)] bg-[var(--mc-tunnel)]"
                  }`}
                >
                  <div className="space-y-3">
                    <div className="mc-mono text-xs text-[var(--mc-orange)]">{tier.slots}</div>
                    <h3 className="mc-display text-2xl text-[var(--mc-white)]">{tier.name}</h3>
                    <div className="mc-display text-3xl text-[var(--mc-white)]">{tier.price}</div>
                    <ul className="space-y-2 text-xs text-[var(--mc-muted-dark)]">
                      {tier.perks.map((perk, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <CheckIcon className="w-3.5 h-3.5 text-[var(--mc-orange)] shrink-0 mt-0.5" />
                          <span>{perk}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSelectedSponsorTier(tier.id)}
                    className={`mc-btn w-full ${
                      active ? "mc-btn-primary" : "mc-btn-secondary-dark"
                    }`}
                  >
                    {active ? "Selected Tier" : "Select Tier"}
                  </button>
                </div>
              </TiltCard>
            );
          })}
        </div>

        <SponsorForm />
      </div>
    </section>
  );
}
