'use client';

import React from 'react';
import { Menu } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { ESTATE_FACTS, NAV_LINKS } from '../data/laAlamosaData';
import { useEstate } from '../context/EstateContext';
import { LaAlamosaMark } from './LaAlamosaMark';
import { MagneticButton, RollingNumber, TACTILE_SPRING } from './MotionPrimitives';
import { handleSmoothAnchorClick } from '../lib/smoothScroll';

export function Header() {
  const { bagTotals, openBagDrawer, openStayDrawer, openMobileMenu } = useEstate();
  const shouldReduce = useReducedMotion() ?? false;

  return (
    <header id="top" className="la-anchor bg-paper text-ink">
      {/* Desktop header (60rem and up), max 112px tall */}
      <div className="la-desktop-only">
        <div className="la-container pt-1.5">
          <div className="grid grid-cols-3 items-center text-[0.75rem] leading-[1.2] text-ink-muted">
            <span className="justify-self-start whitespace-nowrap">{ESTATE_FACTS.village}</span>
            <span className="justify-self-center whitespace-nowrap">{ESTATE_FACTS.established}</span>
            <span className="justify-self-end whitespace-nowrap">{ESTATE_FACTS.streetOnly}</span>
          </div>

          <div className="flex items-center justify-center py-0.5">
            <motion.a
              href="#top"
              onClick={(e) => handleSmoothAnchorClick(e, '#top')}
              whileHover={shouldReduce ? undefined : { scale: 1.02 }}
              whileTap={shouldReduce ? undefined : { scale: 0.98 }}
              transition={TACTILE_SPRING}
              className="group inline-flex items-center gap-2.5 whitespace-nowrap text-ink no-underline"
            >
              <span className="inline-flex transition-transform duration-300 ease-[var(--ease-out)] group-hover:-rotate-6">
                <LaAlamosaMark />
              </span>
              <span className="wordmark-text">{ESTATE_FACTS.name}</span>
            </motion.a>
          </div>
        </div>

        <div className="la-container">
          <div className="la-double-rule" aria-hidden="true" />
          <div className="flex min-h-[40px] items-center justify-between gap-6 py-0.5">
            <nav aria-label="Primary" className="flex items-center gap-6">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleSmoothAnchorClick(e, link.href)}
                  className="la-nav-link !py-1"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            <div className="flex shrink-0 items-center gap-3">
              <motion.div
                key={`bag-pulse-${bagTotals.itemCount}`}
                initial={
                  !shouldReduce && bagTotals.itemCount > 0
                    ? { scale: 1.09 }
                    : false
                }
                animate={{ scale: 1 }}
                transition={TACTILE_SPRING}
              >
                <MagneticButton
                  onClick={openBagDrawer}
                  maxPullPx={4.5}
                  className="la-btn la-btn-outline la-btn-header tabular-nums"
                >
                  <span className="inline-flex items-baseline">
                    <span>{'Farm bag ('}</span>
                    <RollingNumber value={bagTotals.itemCount} />
                    <span>{')'}</span>
                  </span>
                </MagneticButton>
              </motion.div>

              <MagneticButton
                onClick={() => openStayDrawer()}
                maxPullPx={5.5}
                className="la-btn la-btn-accent la-btn-header"
              >
                Reserve
              </MagneticButton>
            </div>
          </div>
          <div className="border-b border-rule-light" aria-hidden="true" />
        </div>
      </div>

      {/* Mobile header (below 60rem) */}
      <div className="la-mobile-only flex-col">
        <div className="la-container flex min-h-[56px] items-center justify-between gap-4 py-2">
          <a
            href="#top"
            onClick={(e) => handleSmoothAnchorClick(e, '#top')}
            className="inline-flex items-center gap-2 whitespace-nowrap text-ink no-underline"
          >
            <LaAlamosaMark />
            <span className="wordmark-text">{ESTATE_FACTS.name}</span>
          </a>

          <MagneticButton
            magnetic={false}
            onClick={openMobileMenu}
            aria-label="Open menu"
            className="la-btn la-btn-outline !min-h-[44px] !min-w-[44px]"
          >
            <Menu size={16} strokeWidth={1.5} aria-hidden="true" />
            <span>Menu</span>
          </MagneticButton>
        </div>
        <div className="la-container">
          <div className="la-double-rule" aria-hidden="true" />
        </div>
      </div>
    </header>
  );
}
