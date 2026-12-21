'use client';

import { useState, type FormEvent } from 'react';
import { motion } from 'motion/react';
import { AlertCircle, ArrowRight, CheckCircle2 } from 'lucide-react';
import { validateNewsletterEmail } from '../lib/fleet-data';
import { CairnLogo } from './CairnLogo';

const EDITORIAL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

interface FooterSectionProps {
  onScheduleTrial: () => void;
}

export function FooterSection({ onScheduleTrial }: FooterSectionProps) {
  const [email, setEmail] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [subscribedEmail, setSubscribedEmail] = useState<string | null>(null);

  const handleNewsletterSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const result = validateNewsletterEmail(email);
    if (!result.valid) {
      setError(result.error ?? 'Enter a valid email address.');
      return;
    }
    setError(null);
    setSubscribedEmail(email.trim());
    setEmail('');
  };

  return (
    <div className="bg-white">
      {/* Sunlit Cobalt Pre-Footer Banner */}
      <section
        aria-label="Field trial scheduling"
        className="max-w-[1320px] mx-auto px-6 py-16"
      >
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, ease: EDITORIAL_EASE }}
          className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#164A9E] via-[#2266C4] to-[#112B52] text-white p-10 sm:p-14 lg:p-16 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8"
        >
          {/* Subtle Architectural Cobalt Daylight Accent Lines */}
          <svg
            aria-hidden="true"
            viewBox="0 0 600 180"
            className="pointer-events-none absolute right-0 bottom-0 h-44 w-auto opacity-15"
            fill="none"
          >
            {Array.from({ length: 36 }).map((_, idx) => {
              const barH = 26 + ((idx * 17) % 110);
              return (
                <rect
                  key={idx}
                  x={idx * 16 + 12}
                  y={180 - barH}
                  width="3"
                  height={barH}
                  rx="1.5"
                  fill="#FFFFFF"
                />
              );
            })}
          </svg>

          <div className="relative z-10 max-w-2xl">
            <p className="font-mono text-xs text-white/80 tracking-wide mb-3">
              FIELD TRIAL PROGRAM · 14-DAY COMMISSIONING
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[46px] font-normal tracking-[-0.025em] leading-[1.08] text-white text-balance">
              Deploy your first autonomous patrol in 14 days.
            </h2>
            <p className="mt-4 text-sm sm:text-base leading-[1.6] text-white/85 max-w-[52ch]">
              Our field engineers handle site survey, inductive dock siting, and
              SCADA telemetry verification with zero disruption to live
              operations.
            </p>
          </div>

          <div className="relative z-10 shrink-0">
            <button
              type="button"
              onClick={onScheduleTrial}
              className="inline-flex items-center gap-2 bg-white hover:bg-[#F1F5F9] text-[#132D54] rounded-full px-7 py-3.5 text-sm font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <span>Schedule Field Trial</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </motion.div>
      </section>

      {/* Crisp Editorial Footer */}
      <footer className="bg-white border-t border-[#E5E9F0] pt-16 pb-10">
        <div className="max-w-[1320px] mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-14">
            {/* Column 1: Brand Summary */}
            <div className="lg:col-span-4">
              <CairnLogo />
              <p className="mt-4 text-sm leading-[1.65] text-[#475569] max-w-[34ch]">
                Physical AI and weatherproof autonomous inspection fleets built
                for substations, hydroelectric spillways, and remote industrial
                corridors.
              </p>
              <a
                href="mailto:ops@cairnrobotics.com"
                className="mt-5 inline-block font-mono text-xs text-[#132D54] hover:text-[#1D5BBF] transition-colors"
              >
                ops@cairnrobotics.com
              </a>
            </div>

            {/* Column 2: Hardware */}
            <div className="lg:col-span-2">
              <h3 className="text-xs font-semibold text-[#111827] tracking-wide">
                Hardware
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-[#475569]">
                <li>
                  <a href="#specs" className="hover:text-[#132D54] transition-colors">
                    Cairn M4 Unit
                  </a>
                </li>
                <li>
                  <a href="#specs" className="hover:text-[#132D54] transition-colors">
                    Solar Dock
                  </a>
                </li>
                <li>
                  <a href="#fleet" className="hover:text-[#132D54] transition-colors">
                    Sensor Pods
                  </a>
                </li>
                <li>
                  <a href="#safety" className="hover:text-[#132D54] transition-colors">
                    Safety
                  </a>
                </li>
              </ul>
            </div>

            {/* Column 3: Industries */}
            <div className="lg:col-span-2">
              <h3 className="text-xs font-semibold text-[#111827] tracking-wide">
                Industries
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-[#475569]">
                <li>
                  <a
                    href="#deployments"
                    className="hover:text-[#132D54] transition-colors"
                  >
                    Grid &amp; Utilities
                  </a>
                </li>
                <li>
                  <a
                    href="#deployments"
                    className="hover:text-[#132D54] transition-colors"
                  >
                    Hydro &amp; Dams
                  </a>
                </li>
                <li>
                  <a
                    href="#deployments"
                    className="hover:text-[#132D54] transition-colors"
                  >
                    Coastal &amp; Ports
                  </a>
                </li>
                <li>
                  <a
                    href="#telemetry"
                    className="hover:text-[#132D54] transition-colors"
                  >
                    Rail
                  </a>
                </li>
              </ul>
            </div>

            {/* Column 4: Field Notes Dispatch */}
            <div className="lg:col-span-4">
              <h3 className="text-xs font-semibold text-[#111827] tracking-wide">
                Field Notes
              </h3>
              <p className="mt-4 text-sm leading-[1.6] text-[#475569]">
                Quarterly engineering dispatches on autonomous inspection,
                thermal diagnostics, and corridor reliability.
              </p>

              {subscribedEmail ? (
                <div
                  role="status"
                  className="mt-4 rounded-xl border border-[#CBD5E1] bg-[#F7F9FC] p-4 flex items-start gap-2.5"
                >
                  <CheckCircle2
                    className="w-4 h-4 text-[#1D5BBF] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div className="text-xs leading-relaxed text-[#132D54]">
                    <span className="font-semibold block">
                      Subscribed to Field Notes
                    </span>
                    <span className="font-mono text-[#475569]">
                      {subscribedEmail}
                    </span>
                  </div>
                </div>
              ) : (
                <form
                  onSubmit={handleNewsletterSubmit}
                  noValidate
                  className="mt-4"
                >
                  <label htmlFor="field-notes-email" className="sr-only">
                    Work email for Field Notes dispatch
                  </label>
                  <div className="flex flex-col sm:flex-row gap-2">
                    <input
                      id="field-notes-email"
                      name="email"
                      type="email"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (error) setError(null);
                      }}
                      placeholder="engineer@utility.com"
                      aria-invalid={error ? 'true' : 'false'}
                      aria-describedby={error ? 'field-notes-error' : undefined}
                      className="flex-1 min-w-0 rounded-full border border-[#CBD5E1] bg-white px-4 py-2.5 text-sm text-[#111827] placeholder:text-[#94A3B8] focus:outline-none focus:border-[#1D5BBF]"
                    />
                    <button
                      type="submit"
                      className="bg-[#132D54] hover:bg-[#1D4278] text-white rounded-full px-5 py-2.5 text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D5BBF]"
                    >
                      Subscribe
                    </button>
                  </div>
                  {error && (
                    <p
                      id="field-notes-error"
                      role="alert"
                      className="mt-2 flex items-center gap-1.5 text-xs text-[#B45309]"
                    >
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{error}</span>
                    </p>
                  )}
                </form>
              )}
            </div>
          </div>

          {/* Clean Baseline */}
          <div className="pt-6 border-t border-[#E5E9F0] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-[#64748B]">
            <p className="flex flex-wrap items-center gap-x-2 gap-y-1">
              <span>© 2026 cairn physical ai</span>
              <span aria-hidden="true">·</span>
              <span>MIT Template</span>
              <span aria-hidden="true">·</span>
              <a href="#safety" className="hover:text-[#132D54] transition-colors">
                Privacy
              </a>
              <span aria-hidden="true">·</span>
              <a href="#safety" className="hover:text-[#132D54] transition-colors">
                Safety Charter
              </a>
            </p>
            <p className="font-mono text-[11px] text-[#64748B]">
              IP67 · ISO 10218-1 · IEC 61850
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
