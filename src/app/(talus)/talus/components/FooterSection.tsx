'use client';

import React, { useState } from 'react';
import { ArrowUpRight, Check } from 'lucide-react';
import { TalusLogo } from './TalusLogo';
import { validateEmail } from '../lib/talus-data';

interface FooterSectionProps {
  onOpenRequestModal: () => void;
}

export function FooterSection({ onOpenRequestModal }: FooterSectionProps) {
  const [dispatchEmail, setDispatchEmail] = useState('');
  const [dispatchError, setDispatchError] = useState<string | null>(null);
  const [dispatchSubmitted, setDispatchSubmitted] = useState(false);

  const handleDispatchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateEmail(dispatchEmail)) {
      setDispatchError('Enter a valid email address for technical releases.');
      return;
    }
    setDispatchError(null);
    setDispatchSubmitted(true);
  };

  return (
    <div className="pt-8">
      {/* Pre-Footer Matte Obsidian CTA Banner */}
      <section className="max-w-[1180px] mx-auto px-6">
        <div className="relative overflow-hidden talus-surface-featured rounded-2xl px-6 py-16 sm:py-20 text-center">
          <div className="relative z-10 max-w-2xl mx-auto">
            <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-semibold tracking-[-0.03em] text-white leading-[1.12] text-balance">
              Bring frontier performance inside your firewall.
            </h2>
            <p className="mt-4 text-sm sm:text-base text-slate-400 max-w-lg mx-auto">
              Evaluate a pre-loaded Talus node on your own private corpus with
              hardware engineering support and zero external network traffic.
            </p>
            <div className="mt-8 flex justify-center">
              <button
                type="button"
                onClick={onOpenRequestModal}
                className="inline-flex items-center gap-2 bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-sm font-medium px-6 py-3 rounded-lg shadow-[0_0_24px_rgba(37,99,235,0.38)] transition-colors duration-150 cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#93C5FD]"
              >
                <span>Request Hardware Demo</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Full Dark Editorial Footer */}
      <footer className="border-t border-white/[0.06] pt-16 pb-6 mt-20 overflow-hidden">
        <div className="max-w-[1180px] mx-auto px-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 pb-14">
            {/* Column 1: Brand Blurb */}
            <div className="lg:col-span-4">
              <TalusLogo />
              <p className="mt-4 text-sm text-slate-400 leading-relaxed max-w-xs">
                On-premise AI model foundry and air-gapped local inference
                appliances built for deterministic latency and sovereign data
                control.
              </p>
              <a
                href="mailto:hardware@talus.local"
                className="mt-4 inline-block font-mono text-xs text-[#93C5FD] hover:text-white transition-colors"
              >
                hardware@talus.local
              </a>
            </div>

            {/* Column 2: Product Links */}
            <div className="lg:col-span-2">
              <h3 className="text-xs font-medium text-slate-200 tracking-wide">
                Product
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-slate-400">
                <li>
                  <a href="#pricing" className="hover:text-white transition-colors">
                    S1 Node
                  </a>
                </li>
                <li>
                  <a href="#pricing" className="hover:text-white transition-colors">
                    R2 Rack
                  </a>
                </li>
                <li>
                  <a href="#architecture" className="hover:text-white transition-colors">
                    Local RAG
                  </a>
                </li>
                <li>
                  <a href="#benefits" className="hover:text-white transition-colors">
                    Security
                  </a>
                </li>
              </ul>
            </div>

            {/* Column 3: Compliance */}
            <div className="lg:col-span-2">
              <h3 className="text-xs font-medium text-slate-200 tracking-wide">
                Compliance
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-slate-400">
                <li>
                  <a href="#benefits" className="hover:text-white transition-colors">
                    HIPAA
                  </a>
                </li>
                <li>
                  <a href="#benefits" className="hover:text-white transition-colors">
                    SOC2 Type II
                  </a>
                </li>
                <li>
                  <a href="#architecture" className="hover:text-white transition-colors">
                    Air-Gap Spec
                  </a>
                </li>
                <li>
                  <a href="#benchmarks" className="hover:text-white transition-colors">
                    Benchmarks
                  </a>
                </li>
              </ul>
            </div>

            {/* Column 4: Technical Dispatch Signup */}
            <div className="lg:col-span-4">
              <h3 className="text-xs font-medium text-slate-200 tracking-wide">
                Technical Dispatch
              </h3>
              <p className="mt-3 text-sm text-slate-400 leading-relaxed">
                Quarterly firmware notes, quantization benchmarks, and rack
                availability windows.
              </p>

              {dispatchSubmitted ? (
                <div
                  role="status"
                  className="mt-4 inline-flex items-center gap-2 rounded-xl bg-[#1E3A8A]/30 border border-[#60A5FA]/35 px-3.5 py-2.5 text-xs text-[#DBEAFE]"
                >
                  <Check className="w-4 h-4 text-[#60A5FA] shrink-0" aria-hidden="true" />
                  <span>Subscribed {dispatchEmail} to Talus hardware notes.</span>
                </div>
              ) : (
                <form onSubmit={handleDispatchSubmit} noValidate className="mt-4">
                  <div className="flex items-center gap-2">
                    <label htmlFor="talus-dispatch-email" className="sr-only">
                      Work email for technical dispatch
                    </label>
                    <input
                      id="talus-dispatch-email"
                      type="email"
                      value={dispatchEmail}
                      onChange={(e) => {
                        setDispatchEmail(e.target.value);
                        if (dispatchError) setDispatchError(null);
                      }}
                      placeholder="infra@company.com"
                      className="flex-1 min-w-0 rounded-full bg-white/[0.04] border border-white/[0.12] px-4 py-2 text-xs text-white placeholder:text-slate-500 focus:outline-none focus:border-[#60A5FA]/60"
                    />
                    <button
                      type="submit"
                      className="rounded-full bg-white/[0.08] hover:bg-white/[0.15] border border-white/[0.14] px-4 py-2 text-xs font-medium text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      Subscribe
                    </button>
                  </div>
                  {dispatchError && (
                    <p role="alert" className="mt-2 text-xs text-[#93C5FD]">
                      {dispatchError}
                    </p>
                  )}
                </form>
              )}
            </div>
          </div>

          {/* Copyright Baseline */}
          <div className="pt-6 border-t border-white/[0.06] flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
            <p>© 2026 talus systems · MIT Template · Privacy · Hardware SLA</p>
            <p className="font-mono text-[11px] text-slate-600">
              Zero external telemetry · Air-gap first
            </p>
          </div>
        </div>

        {/* Edge-to-Edge Oversized Architectural Lowercase Wordmark */}
        <div
          aria-hidden="true"
          className="mt-6 w-full text-center overflow-hidden select-none pointer-events-none"
        >
          <span className="block text-[15vw] font-semibold tracking-[-0.05em] leading-[0.8] text-white/[0.04] lowercase">
            talus
          </span>
        </div>
      </footer>
    </div>
  );
}
