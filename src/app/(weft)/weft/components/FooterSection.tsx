'use client';

import React, { useState, useRef } from 'react';
import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
} from 'motion/react';
import { ArrowRight, Check } from 'lucide-react';
import WeftLogo from './WeftLogo';
import { MagneticButton, EASE_PRECISION } from './MotionPrimitives';
import { validateEmail } from '../lib/workflow-engine';
import type { ModalIntent } from './ActionModals';

interface FooterSectionProps {
  onOpenModal: (intent: ModalIntent) => void;
}

export default function FooterSection({ onOpenModal }: FooterSectionProps) {
  const prefersReducedMotion = useReducedMotion();
  const wordmarkRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress: wordmarkProgress } = useScroll({
    target: wordmarkRef,
    offset: ['start end', 'end end'],
  });
  const wordmarkY = useTransform(wordmarkProgress, [0, 1], ['30%', '16%']);

  const [email, setEmail] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [subscribedEmail, setSubscribedEmail] = useState<string | null>(null);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    const check = validateEmail(email);
    if (!check.valid) {
      setError(check.error ?? 'Enter a valid email address.');
      return;
    }
    setError(null);
    setSubscribedEmail(email.trim());
    setEmail('');
  };

  return (
    <div className="bg-white">
      {/* Velvety Full-Bleed Dual-Wash Atmospheric Pre-Footer CTA Band */}
      <section className="relative overflow-hidden py-24 sm:py-32">
        {/* Seamless Soft Apricot (Left) -> Pure Luminous White (Center) -> Soft Iris (Right) Drifting Horizon Wash */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden"
        >
          <motion.div
            animate={
              prefersReducedMotion
                ? undefined
                : { x: [-20, 24, -20], y: [-12, 16, -12], scale: [1, 1.04, 1] }
            }
            transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute -bottom-24 -left-24 w-[660px] h-[460px] rounded-full blur-[95px] opacity-90 will-change-transform"
            style={{
              background:
                'radial-gradient(ellipse 62% 72% at 50% 50%, rgba(252,226,208,0.92) 0%, rgba(253,236,226,0.45) 52%, rgba(255,255,255,0) 78%)',
            }}
          />
          <motion.div
            animate={
              prefersReducedMotion
                ? undefined
                : { x: [22, -22, 22], y: [14, -14, 14], scale: [1, 0.97, 1] }
            }
            transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute -top-16 -right-24 w-[680px] h-[480px] rounded-full blur-[95px] opacity-90 will-change-transform"
            style={{
              background:
                'radial-gradient(ellipse 62% 74% at 50% 50%, rgba(212,224,255,0.92) 0%, rgba(224,231,255,0.46) 52%, rgba(255,255,255,0) 78%)',
            }}
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, #FFFFFF 0%, rgba(255,255,255,0) 24%, rgba(255,255,255,0) 82%, #FFFFFF 100%)',
            }}
          />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.48, ease: EASE_PRECISION }}
          className="relative max-w-[1280px] mx-auto px-6 text-center"
        >
          <p className="font-mono text-xs font-medium text-[#4F46E5]">
            Production Ready
          </p>
          <h2 className="mt-3 text-3xl sm:text-5xl lg:text-[50px] font-semibold tracking-[-0.036em] leading-[1.06] text-balance max-w-2xl mx-auto">
            <span className="block text-[#11131A]">
              Ship agents your ops team
            </span>
            <span className="block text-[#606575]">can actually trust.</span>
          </h2>
          <p className="mt-5 text-sm sm:text-base text-[#606575] max-w-lg mx-auto leading-relaxed">
            Deploy typed tool contracts, idempotent retries, and human-in-the-loop
            approval gates in under ten minutes.
          </p>

          <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
            <MagneticButton
              type="button"
              onClick={() => onOpenModal({ mode: 'start' })}
              className="rounded-full px-6 py-3 text-sm font-medium text-white whitespace-nowrap shrink-0 cursor-pointer bg-gradient-to-b from-[#6B6FF6] to-[#4B43E2] ring-1 ring-[#4F46E5]/50 shadow-[inset_0_1px_0_rgba(255,255,255,0.45),0_14px_28px_-8px_rgba(79,70,229,0.54)] hover:brightness-105 transition-[filter,box-shadow] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4F46E5] focus-visible:ring-offset-2"
            >
              Start Building Free
            </MagneticButton>
            <button
              type="button"
              onClick={() => onOpenModal({ mode: 'demo' })}
              className="rounded-full px-6 py-3 text-sm font-medium text-[#11131A] bg-white/95 border border-[#E3E7F2] shadow-[0_2px_12px_rgba(17,19,26,0.04),inset_0_1px_0_rgba(255,255,255,1)] hover:bg-[#F9FAFD] hover:border-[#CFD6EA] transition-all whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4F46E5] focus-visible:ring-offset-2"
            >
              Book Architecture Review
            </button>
          </div>
        </motion.div>
      </section>

      {/* Full Editorial Footer */}
      <footer
        id="footer-docs"
        className="bg-white border-t border-[#EAEDF6] pt-16 pb-0 overflow-hidden"
      >
        <div className="max-w-[1280px] mx-auto px-6 pb-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Column 1: Brand & Contact */}
          <div className="lg:col-span-3">
            <WeftLogo />
            <p className="mt-4 text-sm text-[#606575] leading-relaxed max-w-[26ch]">
              Deterministic multi-step AI workflow runtime for engineering and
              operations teams.
            </p>
            <a
              href="mailto:hello@weft.agents"
              className="mt-4 inline-block font-mono text-xs text-[#4F46E5] hover:text-[#3730A3] transition-colors"
            >
              hello@weft.agents
            </a>
          </div>

          {/* Column 2: Product */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold text-[#11131A]">Product</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#606575]">
              <li>
                <a
                  href="#control-plane"
                  className="hover:text-[#11131A] transition-colors"
                >
                  Control Plane
                </a>
              </li>
              <li>
                <a
                  href="#playbooks"
                  className="hover:text-[#11131A] transition-colors"
                >
                  Playbooks
                </a>
              </li>
              <li>
                <a
                  href="#reliability"
                  className="hover:text-[#11131A] transition-colors"
                >
                  Guardrails
                </a>
              </li>
              <li>
                <a
                  href="#pricing"
                  className="hover:text-[#11131A] transition-colors"
                >
                  Pricing
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: Developers */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold text-[#11131A]">Developers</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#606575]">
              <li>
                <a
                  href="#control-plane"
                  className="hover:text-[#11131A] transition-colors"
                >
                  Documentation
                </a>
              </li>
              <li>
                <a
                  href="#playbooks"
                  className="hover:text-[#11131A] transition-colors"
                >
                  SDK
                </a>
              </li>
              <li>
                <a
                  href="#reliability"
                  className="hover:text-[#11131A] transition-colors"
                >
                  Changelog
                </a>
              </li>
              <li>
                <a
                  href="#reliability"
                  className="hover:text-[#11131A] transition-colors"
                >
                  Status
                </a>
              </li>
            </ul>
          </div>

          {/* Column 4: Release Notes Dispatch */}
          <div className="lg:col-span-5">
            <h3 className="text-xs font-semibold text-[#11131A]">
              Release Notes
            </h3>
            <p className="mt-2.5 text-sm text-[#606575]">
              Monthly runtime engineering notes, connector schemas, and SLA
              benchmarks. Zero marketing fluff.
            </p>

            {subscribedEmail ? (
              <div
                role="status"
                className="mt-4 rounded-2xl bg-[#F5F7FF] border border-[#C7D2FE] px-4 py-3 flex items-center justify-between gap-3"
              >
                <div className="flex items-center gap-2.5 text-xs text-[#3730A3]">
                  <Check className="w-4 h-4 text-[#4F46E5] shrink-0" />
                  <span>
                    Dispatch confirmed for{' '}
                    <strong className="font-mono font-medium">
                      {subscribedEmail}
                    </strong>
                    .
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setSubscribedEmail(null)}
                  className="text-xs font-medium text-[#4F46E5] hover:text-[#3730A3] whitespace-nowrap cursor-pointer"
                >
                  Change
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSubscribe}
                noValidate
                className="mt-4 flex flex-col sm:flex-row gap-2.5"
              >
                <label htmlFor="release-notes-email" className="sr-only">
                  Work email for release notes
                </label>
                <input
                  id="release-notes-email"
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (error) setError(null);
                  }}
                  placeholder="eng@company.com"
                  className="flex-1 min-w-0 rounded-full bg-[#F9FAFD] border border-[#E5E8F2] px-4 py-2.5 text-sm text-[#11131A] placeholder:text-[#8E94A8] focus:outline-none focus:border-[#6366F1] focus:bg-white transition-colors"
                />
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-1.5 rounded-full px-5 py-2.5 text-sm font-medium text-white whitespace-nowrap shrink-0 cursor-pointer bg-gradient-to-b from-[#6B6FF6] to-[#4B43E2] ring-1 ring-[#4F46E5]/50 shadow-[inset_0_1px_0_rgba(255,255,255,0.45),0_10px_22px_-6px_rgba(79,70,229,0.5)] hover:brightness-105 active:scale-[0.98] transition-all"
                >
                  <span>Subscribe</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </form>
            )}
            {error && (
              <p role="alert" className="mt-2 font-mono text-xs text-[#4F46E5]">
                {error}
              </p>
            )}
          </div>
        </div>

        {/* Quiet Baseline Bar */}
        <div className="max-w-[1280px] mx-auto px-6 py-5 border-t border-[#EAEDF6] flex flex-wrap items-center justify-between gap-4 text-xs text-[#606575]">
          <p className="font-mono">
            © 2026 weft workflows · MIT Template · Privacy · Security
          </p>
          <p className="font-mono text-[11px] text-[#8E94A8]">
            Deterministic State-Machine Runtime
          </p>
        </div>

        {/* Signature Edge-to-Edge Oversized Bottom-Cropped Display Wordmark with Scroll Parallax */}
        <div
          ref={wordmarkRef}
          className="w-full overflow-hidden pt-2"
          aria-hidden="true"
        >
          <motion.div
            style={prefersReducedMotion ? undefined : { y: wordmarkY }}
            className={`text-[20vw] font-bold tracking-[-0.055em] leading-[0.72] bg-gradient-to-b from-[#6366F1] to-[#4F46E5] bg-clip-text text-transparent opacity-90 select-none text-center will-change-transform ${
              prefersReducedMotion ? 'translate-y-[18%]' : ''
            }`}
          >
            weft
          </motion.div>
        </div>
      </footer>
    </div>
  );
}
