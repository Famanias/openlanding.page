'use client';

import { FormEvent, useState } from 'react';
import { ArrowRight, CheckCircle2, AlertCircle } from 'lucide-react';
import { validateEmail } from '../lib/simulation';

interface FooterProps {
  onOpenSandbox: () => void;
  onOpenPaper: () => void;
}

export default function Footer({ onOpenSandbox, onOpenPaper }: FooterProps) {
  const [email, setEmail] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [subscribedEmail, setSubscribedEmail] = useState<string | null>(null);

  const handleSubscribe = (e: FormEvent) => {
    e.preventDefault();
    const check = validateEmail(email);
    if (!check.valid) {
      setError(check.error);
      return;
    }
    setError(null);
    setSubscribedEmail(email.trim());
    setEmail('');
  };

  return (
    <footer className="bg-[#F4F6F9] border-t border-black/[0.06] pt-16 pb-10">
      <div className="max-w-[1280px] mx-auto px-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 pb-14">
          {/* Column 1: Brand + Contact */}
          <div className="lg:col-span-4">
            <a
              href="#"
              className="inline-flex items-center gap-2.5 text-[#17191C]"
            >
              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
              >
                <rect x="2" y="2" width="20" height="20" rx="5" fill="#1C1F24" />
                <path
                  d="M12 5.5L17.5 12L12 18.5L6.5 12L12 5.5Z"
                  stroke="#93B8FA"
                  strokeWidth="1.4"
                />
                <path
                  d="M12 5.5V18.5M6.5 12H17.5"
                  stroke="#FFFFFF"
                  strokeWidth="1.1"
                  strokeOpacity="0.85"
                />
                <circle cx="12" cy="12" r="1.75" fill="#4E80EE" />
              </svg>
              <span className="text-[17px] font-semibold tracking-[-0.03em]">
                albedo
              </span>
            </a>

            <p className="mt-4 text-[14px] text-[#555B65] leading-relaxed max-w-[32ch]">
              Spatial world models and differentiable 120 Hz physics simulation
              for autonomous fleets, manipulation labs, and industrial digital
              twins.
            </p>

            <a
              href="mailto:research@albedo.sim"
              className="mt-4 inline-block font-mono text-[13px] font-medium text-[#3B6FE8] hover:text-[#2E5CD1] transition-colors"
            >
              research@albedo.sim
            </a>
          </div>

          {/* Column 2: Platform */}
          <div className="lg:col-span-2">
            <h3 className="text-[13px] font-semibold text-[#17191C]">
              Platform
            </h3>
            <ul className="mt-4 space-y-2.5 text-[14px] text-[#555B65]">
              <li>
                <a href="#engine" className="hover:text-[#17191C] transition-colors">
                  World Engine
                </a>
              </li>
              <li>
                <a href="#environments" className="hover:text-[#17191C] transition-colors">
                  Environments
                </a>
              </li>
              <li>
                <a href="#licensing" className="hover:text-[#17191C] transition-colors">
                  Compute Licensing
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenSandbox}
                  className="hover:text-[#17191C] transition-colors"
                >
                  Launch Sandbox
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Documentation */}
          <div className="lg:col-span-2">
            <h3 className="text-[13px] font-semibold text-[#17191C]">
              Documentation
            </h3>
            <ul className="mt-4 space-y-2.5 text-[14px] text-[#555B65]">
              <li>
                <a href="#sdk" className="hover:text-[#17191C] transition-colors">
                  Python & ROS2 SDK
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenPaper}
                  className="hover:text-[#17191C] transition-colors"
                >
                  Technical Paper
                </button>
              </li>
              <li>
                <a href="#sdk" className="hover:text-[#17191C] transition-colors">
                  Deterministic Replay
                </a>
              </li>
              <li>
                <a href="#environments" className="hover:text-[#17191C] transition-colors">
                  OpenUSD Export
                </a>
              </li>
            </ul>
          </div>

          {/* Column 4: Research Newsletter Dispatch */}
          <div className="lg:col-span-4">
            <h3 className="text-[13px] font-semibold text-[#17191C]">
              Research Dispatch
            </h3>
            <p className="mt-3 text-[13px] text-[#555B65] leading-relaxed">
              Release notes, sim-to-real transfer benchmarks, and new sensor
              calibration packs. Monthly, zero noise.
            </p>

            {subscribedEmail ? (
              <div
                data-testid="newsletter-confirmation"
                className="mt-4 p-3.5 rounded-xl bg-white border border-[#3B6FE8]/30 flex items-start gap-2.5"
              >
                <CheckCircle2
                  className="w-4 h-4 text-[#3B6FE8] mt-0.5 shrink-0"
                  aria-hidden="true"
                />
                <div className="text-[13px] text-[#17191C]">
                  <p className="font-medium">Dispatch confirmed</p>
                  <p className="text-[#555B65] font-mono text-[11.5px] mt-0.5 break-all">
                    {subscribedEmail}
                  </p>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} noValidate className="mt-4">
                <label htmlFor="footer-dispatch-email" className="sr-only">
                  Work email for Research Dispatch
                </label>
                <div className="flex items-center gap-2">
                  <input
                    id="footer-dispatch-email"
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (error) setError(null);
                    }}
                    placeholder="you@robotics-lab.ai"
                    className="flex-1 min-w-0 h-10 px-3.5 rounded-full bg-white border border-black/[0.1] text-[13px] text-[#17191C] placeholder:text-[#9CA3AF] focus:outline-none focus:border-[#3B6FE8] focus:ring-2 focus:ring-[#DCE8FD]"
                  />
                  <button
                    type="submit"
                    aria-label="Subscribe to Research Dispatch"
                    className="inline-flex items-center justify-center gap-1 h-10 px-4 rounded-full bg-[#22252A] hover:bg-[#17191C] text-white text-[13px] font-medium shadow-[inset_0_1px_0_rgba(255,255,255,0.18)] transition-all whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B6FE8]"
                  >
                    <span>Join</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
                {error && (
                  <p
                    role="alert"
                    className="mt-2 inline-flex items-center gap-1.5 text-[12px] text-[#1C1F24] font-medium"
                  >
                    <AlertCircle className="w-3.5 h-3.5 text-[#3B6FE8] shrink-0" aria-hidden="true" />
                    <span>{error}</span>
                  </p>
                )}
              </form>
            )}
          </div>
        </div>

        {/* Clean Legal Baseline */}
        <div className="pt-7 border-t border-black/[0.06] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-[12px] text-[#6B7280]">
          <p className="font-mono">
            © 2026 albedo spatial systems · MIT Template
          </p>
          <div className="flex items-center gap-5">
            <a href="#licensing" className="hover:text-[#17191C] transition-colors">
              Privacy
            </a>
            <a href="#licensing" className="hover:text-[#17191C] transition-colors">
              Terms
            </a>
            <a href="mailto:research@albedo.sim" className="hover:text-[#17191C] transition-colors">
              Security
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
