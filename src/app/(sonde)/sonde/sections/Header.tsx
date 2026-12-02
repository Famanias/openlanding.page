"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { SondeLogo } from "../brand/Logo";
import { NAV_ITEMS } from "./nav";

export function Header() {
  const [activeId, setActiveId] = useState<string>("overview");
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const navListRef = useRef<HTMLDivElement | null>(null);
  const linkRefs = useRef<Record<string, HTMLAnchorElement | null>>({});
  const toggleRef = useRef<HTMLButtonElement | null>(null);
  const drawerRef = useRef<HTMLDivElement | null>(null);
  const lastScrollY = useRef(0);

  const updatePill = useCallback((id: string) => {
    const list = navListRef.current;
    const link = linkRefs.current[id];
    if (!list || !link) return;
    const listW = list.offsetWidth;
    if (listW <= 0) return;
    const left = link.offsetLeft;
    const right = Math.max(0, listW - (left + link.offsetWidth));
    list.style.setProperty("--pill-left", `${left}px`);
    list.style.setProperty("--pill-right", `${right}px`);
    list.style.setProperty("--pill-ready", "1");
  }, []);

  useEffect(() => {
    updatePill(activeId);
    const onResize = () => updatePill(activeId);
    window.addEventListener("resize", onResize, { passive: true });
    return () => window.removeEventListener("resize", onResize);
  }, [activeId, updatePill]);

  // Track active section and header compress/hide states cleanly
  useEffect(() => {
    const ids = NAV_ITEMS.map((item) => item.id);
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    let obs: IntersectionObserver | null = null;
    if (elements.length && typeof IntersectionObserver !== "undefined") {
      obs = new IntersectionObserver(
        (entries) => {
          const visible = entries
            .filter((entry) => entry.isIntersecting)
            .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
          if (visible[0]?.target.id) {
            setActiveId(visible[0].target.id);
          }
        },
        { rootMargin: "-25% 0px -55% 0px", threshold: [0.1, 0.35, 0.6] },
      );
      for (const el of elements) obs.observe(el);
    }

    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 64);
      const delta = y - lastScrollY.current;
      if (!menuOpen && y > 240 && delta > 10) {
        setHidden(true);
      } else if (delta < -6 || y <= 140) {
        setHidden(false);
      }
      lastScrollY.current = y;
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    return () => {
      obs?.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, [menuOpen]);

  // Accessible mobile drawer keyboard Escape, focus trap, and body scroll lock
  useEffect(() => {
    if (!menuOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const focusables = drawerRef.current?.querySelectorAll<HTMLElement>("a, button");
    focusables?.[0]?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenuOpen(false);
        toggleRef.current?.focus();
        return;
      }
      if (e.key === "Tab" && focusables && focusables.length > 0) {
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen]);

  return (
    <>
      <div className="snd-progress-bar" aria-hidden="true" />
      <header
        className="snd-header"
        data-scrolled={scrolled ? "true" : "false"}
        data-hidden={hidden && !menuOpen ? "true" : "false"}
      >
        <div className="snd-container snd-header-inner">
          <a href="#overview" className="snd-brand-link" aria-label="Sonde home">
            <SondeLogo />
          </a>

          <nav aria-label="Primary navigation" className="snd-nav-desktop">
            <div ref={navListRef} className="snd-nav-track">
              <span className="snd-nav-pill" aria-hidden="true" />
              {NAV_ITEMS.map((item, idx) => (
                <a
                  key={item.id}
                  ref={(el) => {
                    linkRefs.current[item.id] = el;
                  }}
                  href={item.href}
                  className="snd-nav-link"
                  data-active={activeId === item.id ? "true" : "false"}
                  style={{ "--nav-i": idx } as React.CSSProperties}
                  onClick={() => setActiveId(item.id)}
                >
                  {item.label}
                </a>
              ))}
            </div>
          </nav>

          <div className="snd-header-actions">
            <a href="#demo" className="snd-btn-dark snd-btn-sm">
              <span className="snd-btn-label">Book a Demo</span>
            </a>

            <button
              ref={toggleRef}
              type="button"
              className="snd-menu-toggle"
              aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={menuOpen}
              aria-controls="snd-mobile-drawer"
              data-open={menuOpen ? "true" : "false"}
              onClick={() => setMenuOpen((prev) => !prev)}
            >
              <span className="snd-toggle-bar" aria-hidden="true" />
              <span className="snd-toggle-bar" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      <div
        id="snd-mobile-drawer"
        ref={drawerRef}
        className="snd-drawer"
        data-open={menuOpen ? "true" : "false"}
        aria-hidden={!menuOpen}
        role="dialog"
        aria-modal="true"
        aria-label="Mobile navigation"
      >
        <div className="snd-drawer-top">
          <SondeLogo tone="light" />
          <button
            type="button"
            className="snd-drawer-close"
            onClick={() => {
              setMenuOpen(false);
              toggleRef.current?.focus();
            }}
            aria-label="Close navigation menu"
          >
            Close
          </button>
        </div>

        <nav className="snd-drawer-links" aria-label="Mobile sections">
          {NAV_ITEMS.map((item, idx) => (
            <a
              key={item.id}
              href={item.href}
              className="snd-drawer-link"
              style={{ "--i": idx } as React.CSSProperties}
              tabIndex={menuOpen ? 0 : -1}
              onClick={() => {
                setActiveId(item.id);
                setMenuOpen(false);
              }}
            >
              <span className="snd-mono snd-drawer-idx">0{idx + 1}</span>
              <span>{item.label}</span>
            </a>
          ))}
        </nav>

        <div className="snd-drawer-footer">
          <a
            href="#demo"
            className="snd-btn-light snd-drawer-cta"
            tabIndex={menuOpen ? 0 : -1}
            onClick={() => setMenuOpen(false)}
          >
            <span>Book a Demo</span>
            <span aria-hidden="true">→</span>
          </a>
          <p className="snd-mono snd-drawer-meta">FIELD 01 · 04:00 UTC MORNING BRIEF</p>
        </div>
      </div>
    </>
  );
}
