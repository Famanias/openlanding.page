"use client";

import { Picture } from "../assets";
import { CalendarIcon, MapPinIcon, TrophyIcon } from "../brand/Icons";
import { HERO_TICKER_ITEMS } from "../data/content";
import { TOURNAMENTS } from "../data/tournaments";
import { Magnetic } from "../motion/Magnetic";
import { MaskedLines } from "../motion/MaskedLines";
import { Marquee } from "../motion/Marquee";
import { useTournamentContext } from "./TournamentContext";

export function HeroSection() {
  const { setSelectedTournamentId } = useTournamentContext();
  const spotlight = TOURNAMENTS.slice(0, 3);

  return (
    <section id="home" className="mc-band-arena relative overflow-hidden scroll-mt-16">
      <div className="mc-container py-12 lg:py-20">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7 space-y-6">
            <div className="flex flex-wrap items-center gap-3">
              <span data-testid="hero-season-pill" className="mc-pill mc-pill-open">
                2026 SEASON ACTIVE
              </span>
              <span className="mc-mono text-xs text-[var(--mc-muted-dark)]">
                ALDERPORT METRO · CT-01 TO CT-04
              </span>
            </div>

            <h1 className="mc-display mc-h1 text-[var(--mc-white)]">
              <MaskedLines lines={["BUILT FOR", "ARENA", "HARDWOOD."]} />
            </h1>

            <p className="max-w-xl text-base sm:text-lg text-[var(--mc-muted-dark)]">
              Youth, high school, and adult championship weekends across Alderport&apos;s premier
              4-court hardwood venues. Certified varsity &amp; collegiate officials, live bracket
              updates, and 3-game guarantees.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Magnetic>
                <a href="#register" className="mc-btn mc-btn-primary">
                  Register Your Team
                </a>
              </Magnetic>
              <a href="#events" className="mc-btn mc-btn-secondary-dark">
                View Live Bracket
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-xl border border-[var(--mc-border-dark)] bg-[var(--mc-tunnel)] aspect-[4/3]">
              <Picture
                assetKey="hero-arena"
                alt="Midcourt Circuit arena basketball hardwood court"
                priority
                label="FOUNDRY FIELDHOUSE · CT-01"
                sublabel="4 Hardwood Courts · Stop-Clock Officiating"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>

        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {spotlight.map((event) => (
            <a
              key={event.id}
              href="#register"
              onClick={() => setSelectedTournamentId(event.id)}
              className="mc-card-dark mc-card-lift mc-focus rounded-xl p-5 flex flex-col justify-between gap-4"
            >
              <div className="flex items-start justify-between gap-2">
                <span
                  className={`mc-pill ${
                    event.status === "open"
                      ? "mc-pill-open"
                      : event.status === "closing-soon"
                      ? "mc-pill-closing"
                      : "mc-pill-closed"
                  }`}
                >
                  {event.status === "closing-soon" ? "CLOSING SOON" : event.status.toUpperCase()}
                </span>
                <span className="mc-mono text-xs text-[var(--mc-orange)]">
                  ${event.entryFee} / TEAM
                </span>
              </div>

              <div>
                <h3 className="mc-display text-2xl text-[var(--mc-white)]">{event.name}</h3>
                <div className="mt-2 space-y-1 text-xs text-[var(--mc-muted-dark)]">
                  <div className="flex items-center gap-2">
                    <CalendarIcon className="w-3.5 h-3.5 text-[var(--mc-orange)] shrink-0" />
                    <span>{event.dates}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPinIcon className="w-3.5 h-3.5 text-[var(--mc-orange)] shrink-0" />
                    <span>{event.venue}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <TrophyIcon className="w-3.5 h-3.5 text-[var(--mc-orange)] shrink-0" />
                    <span>
                      {event.guaranteedGames}-Game Guarantee · {event.spotsFilled}/{event.spotsTotal} Spots
                    </span>
                  </div>
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>

      <Marquee items={HERO_TICKER_ITEMS} />
    </section>
  );
}
