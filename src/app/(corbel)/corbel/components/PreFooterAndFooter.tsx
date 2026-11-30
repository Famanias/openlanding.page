'use client';

import React, { useState } from 'react';
import { ArrowUpRight, Check } from 'lucide-react';
import {
  CLUSTER_DEPLOYMENTS,
  ClusterDeployment,
  validateDispatchEmail,
} from '../lib/corbel-data';
import {
  CorbelLogo,
  IndustrialButton,
  PhotoWithFallback,
  SectionIndex,
} from './CorbelMarks';
import { HairlineRule, MaskedLines } from './MotionPrimitives';

interface PreFooterAndFooterProps {
  onOpenAllocation: () => void;
  onSelectCluster: (cluster: ClusterDeployment) => void;
}

export function PreFooterAndFooter({
  onOpenAllocation,
  onSelectCluster,
}: PreFooterAndFooterProps) {
  const [dispatchEmail, setDispatchEmail] = useState('');
  const [dispatchError, setDispatchError] = useState<string | null>(null);
  const [subscribedEmail, setSubscribedEmail] = useState<string | null>(null);

  const handleDispatchSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const result = validateDispatchEmail(dispatchEmail);
    if (!result.valid) {
      setDispatchError(result.error ?? 'Enter a valid email address.');
      return;
    }
    setDispatchError(null);
    setSubscribedEmail(dispatchEmail.trim());
    setDispatchEmail('');
  };

  return (
    <>
      {/* Pre-Footer Allocation Banner */}
      <section
        id="pricing"
        aria-labelledby="allocation-banner-heading"
        className="bg-[#FFFFFF] py-16 lg:py-24"
      >
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
          <div className="relative rounded-md overflow-hidden bg-[#0B0D0F] border border-[#111315]/15 px-8 py-16 sm:px-12 lg:px-16 lg:py-24">
            <PhotoWithFallback
              src="/templates/corbel/optical-server-hall.jpg"
              alt="Dark sovereign liquid-cooled AI compute hall prepared for dedicated allocation"
              sizes="(max-width: 1400px) 100vw, 1320px"
              fallbackLabel="corbel · Reserve Capacity"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-r from-[#0B0D0F]/92 via-[#0B0D0F]/72 to-[#0B0D0F]/45"
            />

            <div className="relative z-10 max-w-2xl">
              <SectionIndex index="06" label="RESERVE CAPACITY" tone="dark" />
              <h2
                id="allocation-banner-heading"
                className="mt-6 text-3xl sm:text-4xl lg:text-[48px] font-medium tracking-[-0.03em] leading-[1.08]"
              >
                <MaskedLines
                  stagger={0.07}
                  lines={[
                    { content: 'Ready to deploy', className: 'text-white' },
                    {
                      content: 'dedicated sovereign compute?',
                      className: 'text-[#D5DDE2]',
                    },
                  ]}
                />
              </h2>
              <p className="mt-5 text-[15px] leading-[1.6] text-white/70 max-w-xl">
                Reserve 8 to 100+ direct-to-chip liquid-cooled racks across our
                Norway, Switzerland, Sweden, and Japan campuses with zero public
                egress.
              </p>

              <div className="mt-9">
                <IndustrialButton
                  label="Request Cluster Allocation"
                  onClick={onOpenAllocation}
                  variant="white"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Full Dark Editorial Footer */}
      <footer className="bg-[#0B0D0F] text-white pt-20 pb-0 overflow-hidden">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
          {/* Top 4-Column Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-12 pb-16">
            {/* Col 1: Summary & Direct Contact */}
            <div className="lg:col-span-4 flex flex-col justify-between gap-6">
              <div>
                <CorbelLogo tone="light" />
                <p className="mt-5 text-[14px] leading-[1.65] text-white/60 max-w-xs">
                  Dedicated sovereign AI compute and 120kW direct-to-chip
                  liquid-cooled clusters for finance, healthcare, and national
                  research laboratories.
                </p>
              </div>
              <div>
                <a
                  href="mailto:infra@corbel.compute"
                  className="font-mono text-[13px] text-white/85 hover:text-white underline underline-offset-4 decoration-white/25 hover:decoration-white transition-colors"
                >
                  infra@corbel.compute
                </a>
              </div>
            </div>

            {/* Col 2: Navigation */}
            <div className="lg:col-span-2">
              <h3 className="font-mono text-[11px] uppercase tracking-[0.12em] text-white/45">
                01 — Navigation
              </h3>
              <ul className="mt-5 space-y-3 text-[14px] text-white/75">
                <li>
                  <a href="#systems" className="hover:text-white transition-colors">
                    Systems
                  </a>
                </li>
                <li>
                  <a href="#clusters" className="hover:text-white transition-colors">
                    Clusters
                  </a>
                </li>
                <li>
                  <a href="#cooling" className="hover:text-white transition-colors">
                    Cooling
                  </a>
                </li>
                <li>
                  <a href="#cooling" className="hover:text-white transition-colors">
                    Security
                  </a>
                </li>
                <li>
                  <a href="#specs" className="hover:text-white transition-colors">
                    Specs
                  </a>
                </li>
              </ul>
            </div>

            {/* Col 3: Regional Campuses */}
            <div className="lg:col-span-2">
              <h3 className="font-mono text-[11px] uppercase tracking-[0.12em] text-white/45">
                02 — Campuses
              </h3>
              <ul className="mt-5 space-y-3 text-[14px] text-white/75">
                {['fjord-01', 'helvetia-core', 'nordic-node-04', 'kansai-thermal']
                  .map((id) => CLUSTER_DEPLOYMENTS.find((c) => c.id === id))
                  .filter((c): c is ClusterDeployment => Boolean(c))
                  .map((cluster) => (
                    <li key={cluster.id}>
                      <button
                        type="button"
                        onClick={() => onSelectCluster(cluster)}
                        className="text-left hover:text-white transition-colors cursor-pointer font-mono text-[13px]"
                      >
                        {cluster.city.split(',')[0]}, {cluster.countryCode}
                      </button>
                    </li>
                  ))}
              </ul>
            </div>

            {/* Col 4: Technical Dispatch Newsletter */}
            <div className="lg:col-span-4">
              <h3 className="font-mono text-[11px] uppercase tracking-[0.12em] text-white/45">
                03 — Technical Dispatch
              </h3>
              <p className="mt-5 text-[14px] leading-[1.6] text-white/65">
                Quarterly capacity releases, hydro PUE telemetry audits, and
                sovereign compliance briefs.
              </p>

              {subscribedEmail ? (
                <div
                  role="status"
                  data-testid="dispatch-confirmed"
                  className="mt-6 flex items-start gap-3 rounded-md border border-white/15 bg-white/[0.04] p-4"
                >
                  <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-sm bg-white text-[#111315]">
                    <Check className="h-3.5 w-3.5 stroke-[2]" />
                  </span>
                  <div className="text-[13px] leading-[1.5]">
                    <p className="font-medium text-white">
                      Subscribed to Technical Dispatch
                    </p>
                    <p className="mt-0.5 font-mono text-[11px] text-white/60">
                      {subscribedEmail}
                    </p>
                  </div>
                </div>
              ) : (
                <form
                  onSubmit={handleDispatchSubmit}
                  noValidate
                  className="mt-6"
                >
                  <label htmlFor="dispatch-email" className="sr-only">
                    Work email for Technical Dispatch
                  </label>
                  <div className="flex items-center gap-3 border-b border-white/25 pb-2.5 focus-within:border-white transition-colors">
                    <input
                      id="dispatch-email"
                      name="email"
                      type="email"
                      value={dispatchEmail}
                      onChange={(e) => {
                        setDispatchEmail(e.target.value);
                        if (dispatchError) setDispatchError(null);
                      }}
                      placeholder="engineer@institution.org"
                      autoComplete="email"
                      aria-invalid={Boolean(dispatchError)}
                      aria-describedby={
                        dispatchError ? 'dispatch-email-error' : undefined
                      }
                      className="w-full bg-transparent text-[14px] text-white placeholder:text-white/35 focus:outline-none"
                    />
                    <button
                      type="submit"
                      aria-label="Subscribe to Technical Dispatch"
                      className="group relative inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-sm bg-white text-[#111315] hover:bg-[#E5E7EB] overflow-hidden cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                    >
                      <ArrowUpRight
                        aria-hidden="true"
                        className="h-4 w-4 stroke-[1.75] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-5 group-hover:-translate-y-5"
                      />
                      <ArrowUpRight
                        aria-hidden="true"
                        className="absolute h-4 w-4 stroke-[1.75] -translate-x-5 translate-y-5 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0 group-hover:translate-y-0"
                      />
                    </button>
                  </div>
                  {dispatchError && (
                    <p
                      id="dispatch-email-error"
                      role="alert"
                      className="mt-2 font-mono text-[11px] text-white/80"
                    >
                      {dispatchError}
                    </p>
                  )}
                </form>
              )}
            </div>
          </div>

          {/* Animated Hairline Baseline Bar */}
          <HairlineRule tone="dark" />
          <div className="py-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-[12px] text-white/50">
            <p className="font-mono text-[11px]">
              © 2026 corbel infrastructure · Open Source Template · Privacy · SLA
            </p>
            <p className="font-mono text-[11px] text-white/40">
              ISO 27001 · EU AI Act Ready · FINMA / HIPAA Compliant
            </p>
          </div>
        </div>

        {/* Edge-to-Edge Oversized Subtle Lowercase Wordmark */}
        <div
          aria-hidden="true"
          className="w-full overflow-hidden pt-4 pb-2 select-none pointer-events-none"
        >
          <p className="text-[16vw] font-semibold tracking-[-0.05em] leading-[0.8] text-white/[0.06] text-center lowercase">
            corbel
          </p>
        </div>
      </footer>
    </>
  );
}
