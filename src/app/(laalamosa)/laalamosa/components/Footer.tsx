'use client';
/* eslint-disable @next/next/no-img-element */

import React, { useRef, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'motion/react';
import { IMAGE_MANIFEST } from '../data/images';
import { ESTATE_FACTS, NAV_LINKS } from '../data/laAlamosaData';
import { validateEmailField } from '../lib/estateLogic';
import { computeParallaxRange } from '../lib/motionMath';
import { LaAlamosaMark } from './LaAlamosaMark';
import {
  MagneticButton,
  MaskedHeadline,
  ShakeOnError,
} from './MotionPrimitives';
import { handleSmoothAnchorClick, smoothScrollToHash } from '../lib/smoothScroll';

export function Footer() {
  const [email, setEmail] = useState('');
  const [touched, setTouched] = useState(false);
  const [shakeKey, setShakeKey] = useState(0);
  const [confirmedEmail, setConfirmedEmail] = useState<string | null>(null);
  const [backdropFailed, setBackdropFailed] = useState(false);

  const footerRef = useRef<HTMLElement>(null);
  const shouldReduce = useReducedMotion() ?? false;
  const { scrollYProgress } = useScroll({
    target: footerRef,
    offset: ['start end', 'end end'],
  });

  const parallax = computeParallaxRange('dramatic', shouldReduce);
  const rawBgY = useTransform(scrollYProgress, [0, 1], parallax.yRange);
  const smoothBgY = useSpring(rawBgY, { stiffness: 120, damping: 26, mass: 0.25 });

  const errorMessage = touched ? validateEmailField(email) : '';
  const backdrop = IMAGE_MANIFEST['footer-lavender-dusk'];

  const handleDispatchSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setTouched(true);
    const err = validateEmailField(email);
    if (err) {
      setConfirmedEmail(null);
      setShakeKey((k) => k + 1);
      return;
    }
    setConfirmedEmail(email.trim());
    setEmail('');
    setTouched(false);
  };

  const scrollToTop = () => {
    smoothScrollToHash('#top');
  };

  return (
    <footer
      ref={footerRef}
      className="la-band-dark relative overflow-hidden border-t border-rule-dark py-[var(--space-2xl)]"
    >
      {/* Low-key dusk lavender parallax backdrop under AAA scrim */}
      {!backdropFailed && (
        <motion.div
          style={
            shouldReduce
              ? undefined
              : { y: smoothBgY, scale: parallax.overscanScale }
          }
          className="pointer-events-none absolute inset-0 will-change-transform"
        >
          <img
            src={backdrop.src}
            alt=""
            aria-hidden="true"
            width={backdrop.width}
            height={backdrop.height}
            loading="lazy"
            referrerPolicy="no-referrer"
            onError={() => setBackdropFailed(true)}
            className="h-full w-full object-cover"
          />
        </motion.div>
      )}
      <div
        className="pointer-events-none absolute inset-0 bg-[var(--color-scrim-dark)]"
        aria-hidden="true"
      />

      <div className="la-container relative z-10">
        <div className="grid grid-cols-1 gap-10 min-[60rem]:grid-cols-12 min-[60rem]:items-start">
          {/* Left: Seasonal Harvest Dispatch */}
          <div id="dispatch" className="la-anchor min-w-0 min-[60rem]:col-span-6">
            <MaskedHeadline
              as="h2"
              text="Seasonal Harvest Dispatch"
              wordsPerChunk={2}
              className="text-dark-ink"
            />
            <p className="mt-3 text-base text-dark-ink-secondary">
              Quarterly seasonal notes from Los Ranchos.
            </p>

            <form onSubmit={handleDispatchSubmit} noValidate className="mt-5 max-w-[30rem]">
              <label htmlFor="dispatch-email" className="mb-1.5 block text-sm font-medium text-dark-ink">
                Email address
              </label>
              <ShakeOnError
                shakeKey={errorMessage ? shakeKey : 0}
                className="flex flex-col gap-3 sm:flex-row sm:items-stretch"
              >
                <input
                  id="dispatch-email"
                  type="email"
                  autoComplete="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (confirmedEmail) setConfirmedEmail(null);
                  }}
                  onBlur={() => setTouched(true)}
                  aria-invalid={errorMessage ? 'true' : 'false'}
                  aria-describedby="dispatch-status"
                  className="la-input-dark flex-1"
                />
                <MagneticButton
                  type="submit"
                  maxPullPx={4.5}
                  className="la-btn la-btn-dark-primary shrink-0"
                >
                  Subscribe
                </MagneticButton>
              </ShakeOnError>

              <div
                id="dispatch-status"
                aria-live="polite"
                className="la-field-message mt-2"
              >
                {errorMessage && <span className="text-error-dark">{errorMessage}</span>}
                {!errorMessage && confirmedEmail && (
                  <span className="text-dark-ink-secondary">
                    Preview recorded for {confirmedEmail}. No mailing list entry has been created.
                  </span>
                )}
              </div>
            </form>
          </div>

          {/* Right: Colophon */}
          <div className="min-w-0 border-t border-rule-dark pt-6 min-[60rem]:col-span-6 min-[60rem]:border-t-0 min-[60rem]:border-l min-[60rem]:pt-0 min-[60rem]:pl-8">
            <div className="flex items-center gap-2.5 text-dark-ink">
              <LaAlamosaMark />
              <span className="wordmark-text">{ESTATE_FACTS.name}</span>
            </div>

            <address className="mt-4 not-italic text-sm text-dark-ink-secondary">
              <p className="m-0">{ESTATE_FACTS.addressLine}</p>
              <p className="mt-1 text-dark-ink-muted">{ESTATE_FACTS.airportDistance}</p>
            </address>

            <ul className="mt-4 m-0 list-none space-y-1 p-0 text-sm text-dark-ink-secondary">
              <li>Campo open daily</li>
              <li>Farm Shop 8 AM to 6 PM</li>
              <li>Hacienda Spa by appointment</li>
            </ul>

            <nav
              aria-label="Footer"
              className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-rule-dark pt-4 text-sm"
            >
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleSmoothAnchorClick(e, link.href)}
                  className="whitespace-nowrap text-dark-ink no-underline transition-colors duration-[var(--dur-micro)] hover:text-[var(--color-accent-on-dark)]"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            <div className="mt-5">
              <MagneticButton
                maxPullPx={4.5}
                onClick={scrollToTop}
                className="group la-btn la-btn-dark-outline"
              >
                <ArrowUp
                  size={16}
                  strokeWidth={1.5}
                  aria-hidden="true"
                  className="transition-transform duration-200 ease-[var(--ease-out)] group-hover:-translate-y-0.5"
                />
                <span>Back to top</span>
              </MagneticButton>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
