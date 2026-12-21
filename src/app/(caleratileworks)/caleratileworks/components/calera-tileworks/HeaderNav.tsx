'use client';

import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Menu, Search, ShoppingBag, X } from 'lucide-react';
import { CaleraMark } from './CaleraMark';
import {
  DigitTick,
  KILN_EASE,
  ScrollProgressRail,
} from './KilnMotion';
import { useOverlayA11y } from './useOverlayA11y';

interface HeaderNavProps {
  sampleCount: number;
  onOpenSearch: () => void;
  onOpenBag: () => void;
  isMobileMenuOpen: boolean;
  onOpenMobileMenu: () => void;
  onCloseMobileMenu: () => void;
}

const MOBILE_NAV_LINKS = [
  { label: 'Glazes', href: '#glazes' },
  { label: 'Specifier', href: '#specifier' },
  { label: 'Kiln process', href: '#kiln' },
  { label: 'Installations', href: '#installations' },
  { label: 'Trade', href: '#trade' },
  { label: 'FAQ', href: '#faq' },
];

export function HeaderNav({
  sampleCount,
  onOpenSearch,
  onOpenBag,
  isMobileMenuOpen,
  onOpenMobileMenu,
  onCloseMobileMenu,
}: HeaderNavProps) {
  const menuPanelRef = useRef<HTMLDivElement | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const [isScrolled, setIsScrolled] = useState(false);

  useOverlayA11y(isMobileMenuOpen, menuPanelRef, onCloseMobileMenu, closeBtnRef);

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 12);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <ScrollProgressRail />

      <a className="skip-link" href="#main">
        Skip to content
      </a>

      <header className={`calera-header ${isScrolled ? 'is-scrolled' : ''}`.trim()}>
        <div className="container-calera calera-header-inner">
          <a href="#top" className="brand-link">
            <CaleraMark />
            <span>Calera Tileworks</span>
          </a>

          <button
            type="button"
            className="search-pill-desktop"
            aria-label="Search glazes, shapes, and specifications"
            onClick={onOpenSearch}
          >
            <span className="inline-flex items-center gap-2">
              <Search size={16} strokeWidth={1.5} aria-hidden="true" />
              <span>Search glazes</span>
            </span>
            <kbd className="kbd-chip" aria-hidden="true">
              ⌘K
            </kbd>
          </button>

          <nav aria-label="Primary navigation" className="nav-desktop-cluster">
            <a href="#glazes" className="nav-link">
              Glazes
            </a>
            <a href="#specifier" className="nav-link">
              Specifier
            </a>
            <a href="#trade" className="nav-link">
              Trade
            </a>
            <button
              type="button"
              className="btn btn-outline-light tabular"
              onClick={onOpenBag}
              aria-label={`Open sample box, ${sampleCount} of 5 complimentary samples selected`}
            >
              <motion.span
                key={`bag-icon-${sampleCount}`}
                className="inline-flex"
                initial={{ rotate: -14, scale: 0.9 }}
                animate={{ rotate: 0, scale: 1 }}
                transition={{ duration: 0.34, ease: KILN_EASE }}
              >
                <ShoppingBag size={16} strokeWidth={1.5} aria-hidden="true" />
              </motion.span>
              <span className="inline-flex items-center">
                Box (<DigitTick value={sampleCount} />/5)
              </span>
            </button>
          </nav>

          <div className="nav-tablet-cluster">
            <button
              type="button"
              className="btn btn-outline-light btn-lg"
              aria-label="Search glazes, shapes, and specifications"
              onClick={onOpenSearch}
            >
              <Search size={16} strokeWidth={1.5} aria-hidden="true" />
              <span>Search</span>
            </button>
            <button
              type="button"
              className="btn btn-outline-light btn-lg tabular"
              onClick={onOpenBag}
              aria-label={`Open sample box, ${sampleCount} of 5 complimentary samples selected`}
            >
              <ShoppingBag size={16} strokeWidth={1.5} aria-hidden="true" />
              <span className="inline-flex items-center">
                Box (<DigitTick value={sampleCount} />/5)
              </span>
            </button>
            <button
              type="button"
              className="btn btn-outline-light btn-lg"
              onClick={onOpenMobileMenu}
              aria-expanded={isMobileMenuOpen}
              aria-label="Open navigation menu"
            >
              <Menu size={16} strokeWidth={1.5} aria-hidden="true" />
              <span>Menu</span>
            </button>
          </div>

          <div className="nav-mobile-cluster">
            <button
              type="button"
              className="btn btn-outline-light btn-icon-sq"
              onClick={onOpenSearch}
              aria-label="Search glazes and shapes"
            >
              <Search size={16} strokeWidth={1.5} aria-hidden="true" />
            </button>
            <button
              type="button"
              className="btn btn-outline-light btn-icon-sq"
              onClick={onOpenMobileMenu}
              aria-expanded={isMobileMenuOpen}
              aria-label="Open navigation menu"
            >
              <Menu size={16} strokeWidth={1.5} aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <React.Fragment key="mobile-menu-overlay">
            <motion.div
              className="overlay-scrim"
              aria-hidden="true"
              onClick={onCloseMobileMenu}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.24, ease: KILN_EASE }}
            />
            <div className="drawer-root">
              <motion.div
                ref={menuPanelRef}
                role="dialog"
                aria-modal="true"
                aria-label="Navigation menu"
                className="mobile-menu-panel"
                initial={{ x: '100%' }}
                animate={{ x: '0%' }}
                exit={{ x: '100%' }}
                transition={{ duration: 0.36, ease: KILN_EASE }}
              >
                <div
                  className="flex items-center justify-between gap-3 px-4 py-3"
                  style={{ borderBottom: '1px solid var(--color-rule-light)' }}
                >
                  <span className="inline-flex items-center gap-2 font-medium" style={{ fontFamily: 'var(--font-display)' }}>
                    <CaleraMark />
                    <span>Calera Tileworks</span>
                  </span>
                  <button
                    ref={closeBtnRef}
                    type="button"
                    className="btn btn-outline-light btn-icon-sq"
                    onClick={onCloseMobileMenu}
                    aria-label="Close navigation menu"
                  >
                    <X size={16} strokeWidth={1.5} aria-hidden="true" />
                  </button>
                </div>

                <div className="flex flex-col gap-1 p-4 flex-1">
                  <button
                    type="button"
                    className="btn btn-outline-light btn-lg justify-between w-full mb-2 tabular"
                    onClick={() => {
                      onCloseMobileMenu();
                      onOpenBag();
                    }}
                  >
                    <span className="inline-flex items-center gap-2">
                      <ShoppingBag size={16} strokeWidth={1.5} aria-hidden="true" />
                      <span>Sample box ({sampleCount}/5)</span>
                    </span>
                  </button>

                  {MOBILE_NAV_LINKS.map((item, idx) => (
                    <motion.a
                      key={item.href}
                      href={item.href}
                      onClick={onCloseMobileMenu}
                      initial={{ x: 14, opacity: 0 }}
                      animate={{ x: 0, opacity: 1 }}
                      transition={{
                        duration: 0.3,
                        delay: 0.08 + idx * 0.04,
                        ease: KILN_EASE,
                      }}
                      className="flex items-center px-3 rounded text-base font-medium"
                      style={{
                        minHeight: '2.75rem',
                        color: 'var(--color-ink)',
                        textDecoration: 'none',
                        borderBottom: '1px solid var(--color-rule-light)',
                      }}
                    >
                      {item.label}
                    </motion.a>
                  ))}
                </div>

                <div
                  className="p-4"
                  style={{ borderTop: '1px solid var(--color-rule-light)' }}
                >
                  <button
                    type="button"
                    className="btn btn-primary-light btn-lg w-full"
                    onClick={() => {
                      onCloseMobileMenu();
                      onOpenBag();
                    }}
                  >
                    Order free samples
                  </button>
                </div>
              </motion.div>
            </div>
          </React.Fragment>
        )}
      </AnimatePresence>
    </>
  );
}
