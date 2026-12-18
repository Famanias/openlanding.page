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
    <section id="sponsors" className="hj-band-arena py-16 lg:py-24">
      <div className="hj-container space-y-12">
        <Reveal variant="rise">
          <div className="max-w-2xl">
            <span className="hj-mono text-xs text-[var(--hj-orange)]">
              04 · HOUSTON PARTNERS &amp; SPONSORSHIPS
            </span>
            <h2 className="hj-display hj-h2 mt-2 text-[var(--hj-white)]">
              BACK HOUSTON BASKETBALL
            </h2>
            <p className="mt-3 text-[var(--hj-muted-dark)]">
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
                      ? "border-[var(--hj-orange)] bg-[var(--hj-tunnel)]"
                      : "border-[var(--hj-border-dark)] bg-[var(--hj-tunnel)]"
                  }`}
                >
                  <div className="space-y-3">
                    <div className="hj-mono text-xs text-[var(--hj-orange)]">{tier.slots}</div>
                    <h3 className="hj-display text-2xl text-[var(--hj-white)]">{tier.name}</h3>
                    <div className="hj-display text-3xl text-[var(--hj-white)]">{tier.price}</div>
                    <ul className="space-y-2 text-xs text-[var(--hj-muted-dark)]">
                      {tier.perks.map((perk, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <CheckIcon className="w-3.5 h-3.5 text-[var(--hj-orange)] shrink-0 mt-0.5" />
                          <span>{perk}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSelectedSponsorTier(tier.id)}
                    className={`hj-btn w-full ${
                      active ? "hj-btn-primary" : "hj-btn-secondary-dark"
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
