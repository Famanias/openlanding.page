"use client";

import { useEffect, useState } from "react";
import { BrandLockup } from "../brand/Logo";
import { CloseIcon, MenuIcon } from "../brand/Icons";
import { useTournamentContext } from "./TournamentContext";

const NAV_LINKS = [
  { href: "#events", label: "Events & Bracket" },
  { href: "#register", label: "Register" },
  { href: "#sponsors", label: "Sponsors" },
  { href: "#media", label: "Media" },
  { href: "#about", label: "About" },
  { href: "#vendors", label: "Vendors" },
  { href: "#contact", label: "Contact" },
] as const;

export function Header() {
  const { activeNavHash, setActiveNavHash } = useTournamentContext();
  const [scrolled, setScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!drawerOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setDrawerOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [drawerOpen]);

  return (
    <header
      data-state={scrolled ? "scrolled" : "top"}
      className={`sticky top-0 z-50 border-b border-[var(--mc-border-dark)] transition-colors duration-200 ${
        scrolled
          ? "bg-[var(--mc-arena)]/95 backdrop-blur-md"
          : "bg-[var(--mc-arena)]"
      }`}
    >
      <div className="mc-container flex h-16 items-center justify-between gap-4">
        <a
          href="#home"
          onClick={() => setActiveNavHash("#home")}
          className="mc-focus shrink-0 rounded-md text-[var(--mc-white)]"
          aria-label="Midcourt Circuit home"
        >
          <BrandLockup />
        </a>

        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-1 min-w-0">
          {NAV_LINKS.map((link) => {
            const isActive = activeNavHash === link.href;
            return (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setActiveNavHash(link.href)}
                className={`mc-focus whitespace-nowrap rounded-md px-2.5 xl:px-3 py-2 mc-mono text-xs uppercase transition-colors ${
                  isActive
                    ? "bg-[var(--mc-tunnel)] text-[var(--mc-orange)]"
                    : "text-[var(--mc-white)] hover:text-[var(--mc-orange)]"
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
          <span
            data-testid="header-status-pill"
            className="hidden sm:inline-flex lg:hidden xl:inline-flex mc-pill mc-pill-open whitespace-nowrap shrink-0"
          >
            OPEN · 2026
          </span>
          <a
            href="#register"
            data-testid="header-register-cta"
            className="hidden md:inline-flex mc-btn mc-btn-primary whitespace-nowrap shrink-0"
          >
            Register Team
          </a>
          <button
            type="button"
            aria-label={drawerOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={drawerOpen}
            onClick={() => setDrawerOpen((prev) => !prev)}
            className="lg:hidden mc-btn mc-btn-secondary-dark px-2.5 shrink-0"
          >
            {drawerOpen ? <CloseIcon className="w-5 h-5" /> : <MenuIcon className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {drawerOpen && (
        <div
          className="lg:hidden border-t border-[var(--mc-border-dark)] bg-[var(--mc-tunnel)] px-4 py-4"
          role="region"
          aria-label="Mobile navigation"
        >
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => {
                  setActiveNavHash(link.href);
                  setDrawerOpen(false);
                }}
                className="mc-focus flex min-h-[44px] items-center rounded-md px-3 mc-mono text-sm text-[var(--mc-white)] hover:bg-[var(--mc-arena)] hover:text-[var(--mc-orange)]"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
