'use client';

import React from 'react';
import { ESTATE_FACTS, NAV_LINKS } from '../data/laAlamosaData';
import { useEstate } from '../context/EstateContext';
import { Dialog } from './Dialog';
import { MagneticButton } from './MotionPrimitives';
import { smoothScrollToHash } from '../lib/smoothScroll';

export function MobileMenu() {
  const { mobileMenuOpen, closeMobileMenu, bagTotals, openBagDrawer, openStayDrawer } = useEstate();

  const handleMobileNavClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    ) {
      return;
    }
    event.preventDefault();
    closeMobileMenu();
    window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => {
        smoothScrollToHash(href);
      });
    });
  };

  return (
    <Dialog open={mobileMenuOpen} onClose={closeMobileMenu} title="Estate navigation" variant="sheet">
      <div className="flex flex-col gap-6">
        <p className="text-sm text-ink-muted">
          {ESTATE_FACTS.addressLine}
        </p>

        <nav aria-label="Mobile navigation" className="flex flex-col border-t border-rule-light">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => handleMobileNavClick(e, link.href)}
              className="flex min-h-[48px] items-center border-b border-rule-light text-lg font-medium text-ink no-underline transition-transform duration-150 ease-[var(--ease-out)] active:translate-x-1"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex flex-col gap-3 pt-2">
          <MagneticButton
            magnetic={false}
            onClick={() => openStayDrawer()}
            className="la-btn la-btn-accent w-full"
          >
            Reserve
          </MagneticButton>
          <MagneticButton
            magnetic={false}
            onClick={openBagDrawer}
            className="la-btn la-btn-outline w-full tabular-nums"
          >
            {`Farm bag (${bagTotals.itemCount})`}
          </MagneticButton>
        </div>
      </div>
    </Dialog>
  );
}
