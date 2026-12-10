'use client';

import { useState, type FormEvent } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Check } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { GOOGLE_FLOW_MEDIA } from '../lib/flyleaf-data';
import { validateWorkEmail } from '../lib/flyleaf-logic';
import {
  EDITORIAL_EASE,
  MagneticButton,
  SectionCurtain,
} from './EditorialMotion';
import { ScenicMediaBackdrop, ScenicStillPlate } from './ScenicMedia';

interface FooterSectionProps {
  onOpenModal: (mode: 'trial' | 'audit') => void;
}

export function FooterSection({ onOpenModal }: FooterSectionProps) {
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterError, setNewsletterError] = useState<string | null>(null);
  const [subscribedEmail, setSubscribedEmail] = useState<string | null>(null);

  const handleSubscribe = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const check = validateWorkEmail(newsletterEmail);
    if (!check.valid) {
      setNewsletterError(check.error ?? 'Enter a valid email address.');
      return;
    }
    setNewsletterError(null);
    setSubscribedEmail(newsletterEmail.trim());
    setNewsletterEmail('');
  };

  return (
    <div className="bg-[#FBFBF8]">
      {/* Distilled Sage-Mist Pre-Footer CTA Banner */}
      <section className="max-w-[1160px] mx-auto px-6 py-10 sm:py-12">
        <SectionCurtain>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: EDITORIAL_EASE }}
            className="sage-dot-grid rounded-2xl border border-[#D5E1DB] p-7 sm:p-11 lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
          >
            <div className="lg:col-span-7 text-center lg:text-left">
              <p className="font-mono text-[11px] tracking-[0.12em] text-[#4C6158] uppercase">
                Ready in 10 minutes
              </p>
              <h2 className="mt-2.5 font-serif text-[34px] sm:text-[46px] leading-[1.08] tracking-[-0.025em] font-normal text-[#15362B] text-balance">
                Send fewer emails.
                <span className="block">
                  <em className="italic font-normal text-[#5F736B]">
                    Keep more customers.
                  </em>
                </span>
              </h2>
              <p className="mt-3 text-[15px] text-[#3B4E46] max-w-md mx-auto lg:mx-0 leading-[1.55]">
                Migrate sequences and warm your sending domain automatically.
              </p>

              <div className="mt-7 flex flex-wrap items-center justify-center lg:justify-start gap-3">
                <MagneticButton strength={4}>
                  <button
                    type="button"
                    onClick={() => onOpenModal('trial')}
                    className="group inline-flex items-center justify-center gap-2 rounded-full bg-[#15362B] hover:bg-[#1E4A3B] text-[#FBFBF8] text-[14px] font-medium px-6 py-3 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#15362B]"
                  >
                    <span>Start Free Trial</span>
                    <ArrowRight
                      className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </button>
                </MagneticButton>
                <MagneticButton strength={3}>
                  <button
                    type="button"
                    onClick={() => onOpenModal('audit')}
                    className="inline-flex items-center justify-center rounded-full border border-[#DCE4DF] bg-white hover:bg-[#F4F6F3] text-[#15362B] text-[14px] font-medium px-6 py-3 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#15362B]"
                  >
                    Book Deliverability Audit
                  </button>
                </MagneticButton>
              </div>
            </div>

            {/* Framed Scenic Correspondence Plate (drops in from Google Flow) */}
            <div className="lg:col-span-5">
              <div className="bg-white rounded-xl border border-[#DCE4DF] p-2.5 shadow-[0_18px_40px_-16px_rgba(21,54,43,0.14)]">
                <div className="relative aspect-[16/10] w-full rounded-lg overflow-hidden bg-[#1A3B30]">
                  <ScenicStillPlate
                    src={GOOGLE_FLOW_MEDIA.prefooterStill.posterSrc}
                    alt={GOOGLE_FLOW_MEDIA.prefooterStill.alt}
                    className="transition-transform duration-700 hover:scale-[1.03]"
                  />
                </div>
                <div className="pt-2.5 px-1.5 flex items-center justify-between font-mono text-[11px] text-[#5F736B]">
                  <span>Warm-up concierge</span>
                  <span className="text-[#15362B] font-medium">99.4% primary</span>
                </div>
              </div>
            </div>
          </motion.div>
        </SectionCurtain>
      </section>

      {/* Scenic Misty-Pine Deep Forest Footer */}
      <footer className="relative bg-[#15362B] text-[#E6EFEA] pt-18 pb-12 mt-10 overflow-hidden">
        <ScenicMediaBackdrop
          videoSrc={GOOGLE_FLOW_MEDIA.footerBackdrop.videoSrc}
          posterSrc={GOOGLE_FLOW_MEDIA.footerBackdrop.posterSrc}
          mood="footer-dusk"
        />

        <div className="relative z-10 max-w-[1160px] mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-14 border-b border-[#E6EFEA]/15">
            {/* Col 1: Brand Summary */}
            <div className="lg:col-span-4 space-y-3.5">
              <BrandLogo inverted />
              <p className="text-[14px] leading-[1.6] text-[#C4D6CE] max-w-xs">
                Calm lifecycle email built for product-led teams.
              </p>
              <a
                href="mailto:hello@flyleaf.mail"
                className="inline-block font-mono text-[13px] text-[#E6EFEA] hover:underline underline-offset-4"
              >
                hello@flyleaf.mail
              </a>
            </div>

            {/* Col 2: Product */}
            <div className="lg:col-span-2">
              <h3 className="font-mono text-[11px] tracking-[0.12em] uppercase text-[#9BB5A8]">
                Product
              </h3>
              <ul className="mt-4 space-y-2.5 text-[14px] text-[#D7E4DE]">
                <li>
                  <a href="#journeys" className="hover:text-white transition-colors">
                    Journeys
                  </a>
                </li>
                <li>
                  <a
                    href="#deliverability"
                    className="hover:text-white transition-colors"
                  >
                    Deliverability
                  </a>
                </li>
                <li>
                  <a href="#templates" className="hover:text-white transition-colors">
                    Templates
                  </a>
                </li>
                <li>
                  <a href="#pricing" className="hover:text-white transition-colors">
                    Pricing
                  </a>
                </li>
              </ul>
            </div>

            {/* Col 3: Resources */}
            <div className="lg:col-span-2">
              <h3 className="font-mono text-[11px] tracking-[0.12em] uppercase text-[#9BB5A8]">
                Resources
              </h3>
              <ul className="mt-4 space-y-2.5 text-[14px] text-[#D7E4DE]">
                <li>
                  <a
                    href="#deliverability"
                    className="hover:text-white transition-colors"
                  >
                    Inbox Guide
                  </a>
                </li>
                <li>
                  <a
                    href="#deliverability"
                    className="hover:text-white transition-colors"
                  >
                    DNS Inspector
                  </a>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenModal('audit')}
                    className="hover:text-white transition-colors cursor-pointer text-left"
                  >
                    API Docs
                  </button>
                </li>
                <li>
                  <a href="#templates" className="hover:text-white transition-colors">
                    Changelog
                  </a>
                </li>
              </ul>
            </div>

            {/* Col 4: Retention Notes Newsletter */}
            <div className="lg:col-span-4">
              <h3 className="font-mono text-[11px] tracking-[0.12em] uppercase text-[#9BB5A8]">
                Retention Notes
              </h3>
              <p className="mt-3 text-[14px] leading-[1.55] text-[#C4D6CE]">
                One quiet monthly letter on inbox craft. Zero blasts.
              </p>

              {subscribedEmail ? (
                <div
                  role="status"
                  className="mt-4 rounded-xl border border-[#E6EFEA]/20 bg-[#1E4A3B]/65 backdrop-blur-sm p-4 flex items-start gap-3"
                >
                  <Check
                    className="w-4 h-4 text-[#E6EFEA] mt-0.5 shrink-0"
                    aria-hidden="true"
                  />
                  <div className="text-[13px] leading-relaxed text-[#E6EFEA]">
                    <p className="font-medium">Subscribed to Retention Notes.</p>
                    <p className="text-[#C4D6CE] mt-0.5">
                      Issue 15 will arrive at <span className="font-mono">{subscribedEmail}</span>.
                    </p>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubscribe} noValidate className="mt-4">
                  <label htmlFor="retention-notes-email" className="sr-only">
                    Work email for Retention Notes
                  </label>
                  <div className="flex flex-col sm:flex-row gap-2">
                    <input
                      id="retention-notes-email"
                      type="email"
                      value={newsletterEmail}
                      onChange={(e) => {
                        setNewsletterEmail(e.target.value);
                        if (newsletterError) setNewsletterError(null);
                      }}
                      placeholder="you@company.com"
                      className="flex-1 rounded-full bg-[#102920]/85 backdrop-blur-sm border border-[#E6EFEA]/22 px-4 py-2.5 text-[13.5px] text-[#FBFBF8] placeholder:text-[#8CA69A] focus:outline-none focus:border-[#E6EFEA]/60"
                    />
                    <button
                      type="submit"
                      className="rounded-full bg-[#FBFBF8] hover:bg-[#E6EFEA] text-[#15362B] text-[13.5px] font-medium px-5 py-2.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      Subscribe
                    </button>
                  </div>
                  {newsletterError && (
                    <p role="alert" className="mt-2 text-[12px] text-[#E6EFEA]/90">
                      {newsletterError}
                    </p>
                  )}
                </form>
              )}
            </div>
          </div>

          {/* Baseline Legal Bar */}
          <div className="pt-7 flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-[11.5px] text-[#9BB5A8]">
            <p>© 2026 flyleaf · Privacy · Anti-Spam Policy</p>
            <p>Crafted for primary inboxes</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
