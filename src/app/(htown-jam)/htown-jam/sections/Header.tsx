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
      className={`sticky top-0 z-50 border-b border-[var(--hj-border-dark)] transition-colors duration-200 ${
        scrolled
          ? "bg-[var(--hj-arena)]/95 backdrop-blur-md"
          : "bg-[var(--hj-arena)]"
      }`}
    >
      <div className="hj-container flex h-16 items-center justify-between gap-4">
        <a
          href="#home"
          onClick={() => setActiveNavHash("#home")}
          className="hj-focus rounded-md text-[var(--hj-white)]"
          aria-label="H-Town Jam home"
        >
          <BrandLockup />
        </a>

        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-1">
          {NAV_LINKS.map((link) => {
            const isActive = activeNavHash === link.href;
            return (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setActiveNavHash(link.href)}
                className={`hj-focus rounded-md px-3 py-2 hj-mono text-xs uppercase transition-colors ${
                  isActive
                    ? "bg-[var(--hj-tunnel)] text-[var(--hj-orange)]"
                    : "text-[var(--hj-white)] hover:text-[var(--hj-orange)]"
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <span className="hidden sm:inline-flex hj-pill hj-pill-open">OPEN · 2026</span>
          <a href="#register" className="hidden md:inline-flex hj-btn hj-btn-primary">
            Register Team
          </a>
          <button
            type="button"
            aria-label={drawerOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={drawerOpen}
            onClick={() => setDrawerOpen((prev) => !prev)}
            className="lg:hidden hj-btn hj-btn-secondary-dark px-2.5"
          >
            {drawerOpen ? <CloseIcon className="w-5 h-5" /> : <MenuIcon className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {drawerOpen && (
        <div
          className="lg:hidden border-t border-[var(--hj-border-dark)] bg-[var(--hj-tunnel)] px-4 py-4"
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
                className="hj-focus flex min-h-[44px] items-center rounded-md px-3 hj-mono text-sm text-[var(--hj-white)] hover:bg-[var(--hj-arena)] hover:text-[var(--hj-orange)]"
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
