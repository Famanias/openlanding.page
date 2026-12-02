"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { Logo } from "../brand/Logo";
import { useFire } from "../fire/FireContext";
import { NAV } from "./content";

export function Header() {
  const { temp, activeSection } = useFire();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);
  const [pill, setPill] = useState<{ x: number; w: number; show: boolean }>({ x: 0, w: 0, show: false });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const syncIndicator = () => {
      const nav = navRef.current;
      if (!nav || !activeSection) {
        setPill((p) => (p.show ? { ...p, show: false } : p));
        return;
      }
      const link = nav.querySelector<HTMLAnchorElement>(`a[data-section="${activeSection}"]`);
      if (!link) return;
      setPill({ x: link.offsetLeft, w: link.offsetWidth, show: true });
    };
    syncIndicator();
    window.addEventListener("resize", syncIndicator, { passive: true });
    return () => window.removeEventListener("resize", syncIndicator);
  }, [activeSection]);

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <header className="cin-header" data-scrolled={scrolled} data-open={open}>
      <div className="cin-progress-bar" aria-hidden="true" />
      <div className="cin-wrap cin-header-row">
        <a href="#top" className="cin-header-logo" onClick={() => setOpen(false)}>
          <span className="cin-sr-only">Cinder, back to top</span>
          <Logo decorative />
        </a>
        <nav ref={navRef} aria-label="Primary" className="cin-nav" id="cin-nav">
          {NAV.map((item, i) => (
            <a
              key={item.href}
              href={item.href}
              data-section={item.id}
              data-active={activeSection === item.id || undefined}
              className="cin-link cin-nav-link"
              style={{ "--i": i } as CSSProperties}
              onClick={() => setOpen(false)}
            >
              {item.label}
            </a>
          ))}
          <span
            className="cin-nav-indicator"
            aria-hidden="true"
            data-show={pill.show}
            style={{ "--px": `${pill.x}px`, "--pw-num": pill.w } as CSSProperties}
          />
        </nav>
        <p className="cin-heat-chip cin-mono">
          <span className="cin-sr-only">Hearth at {temp} degrees</span>
          <span className="cin-heat-dot" aria-hidden="true" />
          <span aria-hidden="true">{temp}&#8201;°C</span>
        </p>
        <a href="#reserve" className="cin-btn cin-btn-ember cin-header-cta">
          <span>Reserve</span>
        </a>
        <button
          type="button"
          className="cin-menu-btn"
          aria-expanded={open}
          aria-controls="cin-nav"
          onClick={() => setOpen((o) => !o)}
        >
          <span className="cin-mono">{open ? "Close" : "Menu"}</span>
        </button>
      </div>
    </header>
  );
}
