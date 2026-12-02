'use client';

import { useRef, useState, type FormEvent } from 'react';
import Image from 'next/image';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { ArrowRight, Check } from 'lucide-react';
import {
  SANCTUARIES,
  validateAlmanacEmail,
  type Sanctuary,
  type StayFormat,
} from '../lib/solway';
import {
  EDITORIAL_EASE,
  EditorialPhoto,
  HairlineRule,
  MagneticButton,
  ScrubbedCurtain,
  WordReveal,
} from './EditorialPrimitives';
import FooterAtmosphereCanvas from './FooterAtmosphereCanvas';

export default function FooterSection({
  onRequestDates,
  onSelectSanctuary,
}: {
  onRequestDates: (preset?: { stayFormat?: StayFormat }) => void;
  onSelectSanctuary: (sanctuary: Sanctuary) => void;
}) {
  const bannerRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: bannerRef,
    offset: ['start end', 'end start'],
  });
  const horizonY = useTransform(scrollYProgress, [0, 1], ['-8%', '8%']);

  const [email, setEmail] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [subscribedEmail, setSubscribedEmail] = useState<string | null>(null);

  const handleSubscribe = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationError = validateAlmanacEmail(email);
    if (validationError) {
      setError(validationError);
      return;
    }
    setError(null);
    setSubscribedEmail(email.trim());
    setEmail('');
  };

  return (
    <div className="bg-[#0A0B0A]">
      {/* Pre-Footer Twilight Horizon Banner */}
      <section
        aria-label="Autumn and Winter 2026–2027 reservations"
        className="mx-auto max-w-[1360px] px-6 py-16 lg:px-10"
      >
        <div
          ref={bannerRef}
          className="relative flex min-h-[360px] items-center justify-center overflow-hidden rounded-3xl border border-white/[0.1] p-8 text-center sm:p-12"
        >
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0">
            <ScrubbedCurtain
              className="h-full w-full"
              radiusPx={24}
              maxInsetPct={10}
              parallaxPct={8}
            >
              <motion.div
                style={prefersReducedMotion ? undefined : { y: horizonY, scale: 1.08 }}
                className="h-full w-full will-change-transform"
              >
                <EditorialPhoto
                  src="/templates/solway/horizon-prefooter-dusk.jpg"
                  alt="Twilight mountain ridge overlooking a dark mirror-like northern sea loch"
                  sizes="100vw"
                />
              </motion.div>
            </ScrubbedCurtain>
          </div>

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-t from-[#0A0B0A]/85 via-[#0A0B0A]/50 to-[#0A0B0A]/45"
          />

          <div className="relative z-10 mx-auto max-w-xl">
            <p className="font-mono text-[11px] tracking-[0.16em] text-[#C6C9C1] uppercase">
              2026 — 2027 Calendar
            </p>
            <h2 className="mt-4 font-serif text-4xl font-normal tracking-[-0.02em] text-[#F4F2EC] sm:text-5xl lg:text-[54px] [text-wrap:balance]">
              <WordReveal text="Step outside the signal." step={0.06} />
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-[#C6C9C1]">
              Autumn &amp; Winter 2026–2027 dates are now open for reservation.
            </p>
            <div className="mt-8">
              <MagneticButton
                type="button"
                maxOffset={6}
                onClick={() => onRequestDates({ stayFormat: 'Private Stay' })}
                className="inline-flex items-center justify-center rounded-full bg-[#F2EFE9] px-7 py-3 text-sm font-medium text-[#0D0E0D] transition-colors duration-200 hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F4F2EC]/70 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0A0B0A] cursor-pointer"
              >
                Request Dates
              </MagneticButton>
            </div>
          </div>
        </div>
      </section>

      {/* Full Obsidian Editorial Footer with Live Dithered Atmosphere */}
      <footer
        id="almanac"
        className="relative scroll-mt-20 overflow-hidden border-t border-white/[0.06] bg-[#070807] pt-20 pb-8"
      >
        <FooterAtmosphereCanvas />

        <div className="relative z-10 mx-auto max-w-[1360px] px-6 lg:px-10">
          <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-12 lg:gap-10">
            {/* Col 1: Brand Ethos */}
            <div className="lg:col-span-4 space-y-5">
              <div className="flex items-center gap-2.5 text-[#F4F2EC]">
                <Image
                  src="/templates/solway/solway-emblem.svg"
                  alt=""
                  width={24}
                  height={24}
                  aria-hidden="true"
                  referrerPolicy="no-referrer"
                  className="h-6 w-6"
                />
                <span className="font-serif text-[23px] leading-none">
                  solway
                </span>
              </div>
              <p className="max-w-xs text-sm leading-relaxed text-[#A3A69E]">
                Low-impact architectural sanctuaries and seasonal creative
                residencies along the North Atlantic margins.
              </p>
              <a
                href="mailto:concierge@solway.stays"
                className="inline-block font-mono text-xs text-[#E6E3DC] transition-colors hover:text-white"
              >
                concierge@solway.stays
              </a>
            </div>

            {/* Col 2: Sanctuaries */}
            <div className="lg:col-span-2">
              <h3 className="font-mono text-[11px] tracking-[0.14em] text-[#72766D] uppercase">
                Sanctuaries
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-[#A3A69E]">
                {SANCTUARIES.map((item) => (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={() => onSelectSanctuary(item)}
                      className="text-left transition-colors hover:text-[#F4F2EC] cursor-pointer"
                    >
                      {item.name}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Col 3: Practice */}
            <div className="lg:col-span-2">
              <h3 className="font-mono text-[11px] tracking-[0.14em] text-[#72766D] uppercase">
                Practice
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-[#A3A69E]">
                <li>
                  <button
                    type="button"
                    onClick={() =>
                      onRequestDates({ stayFormat: 'Creative Residency' })
                    }
                    className="text-left transition-colors hover:text-[#F4F2EC] cursor-pointer"
                  >
                    Seasonal Residencies
                  </button>
                </li>
                <li>
                  <a
                    href="#membership"
                    className="transition-colors hover:text-[#F4F2EC]"
                  >
                    Keyholder Fellowship
                  </a>
                </li>
                <li>
                  <a
                    href="#seasons"
                    className="transition-colors hover:text-[#F4F2EC]"
                  >
                    Off-Grid Sustainability
                  </a>
                </li>
                <li>
                  <a
                    href="#residents"
                    className="transition-colors hover:text-[#F4F2EC]"
                  >
                    Arrival Notes
                  </a>
                </li>
              </ul>
            </div>

            {/* Col 4: Seasonal Almanac Dispatch */}
            <div className="lg:col-span-4">
              <h3 className="font-mono text-[11px] tracking-[0.14em] text-[#72766D] uppercase">
                Seasonal Almanac
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-[#A3A69E]">
                Quarterly notes on tide tables, open residency windows, and new
                restorations—dispatched four times a year.
              </p>

              {subscribedEmail ? (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, ease: EDITORIAL_EASE }}
                  role="status"
                  className="mt-5 rounded-xl border border-[#7D856E]/35 bg-[#121512] p-4"
                >
                  <div className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#F2EFE9] text-[#0D0E0D]">
                      <Check className="h-3 w-3" aria-hidden="true" />
                    </span>
                    <div className="text-xs leading-relaxed text-[#C6C9C1]">
                      <p className="font-medium text-[#F4F2EC]">
                        Almanac subscription confirmed.
                      </p>
                      <p className="mt-1 text-[#A3A69E]">
                        Next solstice issue will be sent to{' '}
                        <span className="font-mono text-[#E6E3DC]">
                          {subscribedEmail}
                        </span>
                        .
                      </p>
                    </div>
                  </div>
                </motion.div>
              ) : (
                <form
                  onSubmit={handleSubscribe}
                  noValidate
                  className="mt-5 space-y-2.5"
                >
                  <label htmlFor="almanac-email" className="sr-only">
                    Email address for Seasonal Almanac
                  </label>
                  <div className="flex items-center gap-2">
                    <input
                      id="almanac-email"
                      type="email"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (error) setError(null);
                      }}
                      placeholder="name@studio.com"
                      autoComplete="email"
                      aria-invalid={Boolean(error)}
                      aria-describedby={error ? 'almanac-email-error' : undefined}
                      className="h-11 w-full rounded-full border border-white/[0.14] bg-[#0B0D0B]/80 px-4 text-sm text-[#F4F2EC] placeholder:text-[#72766D] backdrop-blur-md transition-colors focus:border-[#7D856E] focus:outline-none"
                    />
                    <button
                      type="submit"
                      aria-label="Subscribe to Seasonal Almanac"
                      className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#F2EFE9] text-[#0D0E0D] transition-colors hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F4F2EC]/70 cursor-pointer"
                    >
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                  {error && (
                    <p
                      id="almanac-email-error"
                      role="alert"
                      className="font-mono text-[11px] text-[#C9B39B]"
                    >
                      {error}
                    </p>
                  )}
                </form>
              )}
            </div>
          </div>

          {/* Baseline Bar */}
          <div className="mt-16">
            <HairlineRule tone="faint" />
            <div className="flex flex-wrap items-center justify-between gap-4 pt-6 font-mono text-[11px] text-[#72766D]">
              <span>© 2026 solway sanctuaries · MIT Template · Privacy · Stewardship Charter</span>
              <span className="tabular-nums">57.54° N — 62.22° N</span>
            </div>
          </div>
        </div>

        {/* Quiet Edge-to-Edge Classical Serif Wordmark */}
        <div
          aria-hidden="true"
          className="relative z-10 mt-10 w-full select-none text-center font-serif text-[17vw] font-normal leading-[0.78] tracking-[-0.03em] text-[#F4F2EC]/[0.08]"
        >
          solway
        </div>
      </footer>
    </div>
  );
}
