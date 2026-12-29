"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import {
  AUDIT_CHECKS,
  CIPHER_JSON,
  GATE_NODES,
  IMPORT_FORMATS,
  PLAIN_SAMPLE,
  SCORE_ROWS,
  TICKER_ITEMS,
  TIMELINE_STEPS,
  generatePassword,
} from "../data/voxvaultData";
import { HeroWebglCore } from "./HeroWebglCore";
import {
  addHostScrollListener,
  getElementScrollTop,
  getHostScrollRange,
  getHostScrollY,
  getHostViewportHeight,
} from "./hostScroll";

const SCRAMBLE_CHARS = "01ABCDEF#$%*X9";

export function VoxVaultApp() {
  const heroRef = useRef<HTMLElement | null>(null);
  const rootRef = useRef<HTMLDivElement | null>(null);
  const lenisRef = useRef<Lenis | null>(null);
  const scrollVelRef = useRef(0);
  const toastTimerRef = useRef<number | null>(null);
  const auditTimersRef = useRef<number[]>([]);
  const gateTimersRef = useRef<number[]>([]);

  // Scroll UI state
  const [scrolled, setScrolled] = useState(false);
  const [scrollPct, setScrollPct] = useState(0);
  const [activeNav, setActiveNav] = useState<string | null>(null);

  // Toast state
  const [toastMsg, setToastMsg] = useState("");
  const [toastOpen, setToastOpen] = useState(false);

  // 3-Factor Gate Sweep state
  const [activeNodes, setActiveNodes] = useState<boolean[]>([true, true, true]);
  const [barWidths, setBarWidths] = useState<string[]>(SCORE_ROWS.map((r) => r.width));
  const [scoreState, setScoreState] = useState("READY");
  const checkingGateRef = useRef(false);

  // Air-Gap Audit Terminal state
  const [auditStates, setAuditStates] = useState<("done" | "checking" | "pending")[]>(
    AUDIT_CHECKS.map(() => "done"),
  );
  const [auditLabels, setAuditLabels] = useState<string[]>(
    AUDIT_CHECKS.map((c) => c.finalLabel),
  );
  const [auditVerdict, setAuditVerdict] = useState("AIR-GAP VERIFIED · 0 BYTES SENT");
  const [auditScanning, setAuditScanning] = useState(false);
  const [auditProgress, setAuditProgress] = useState(100);
  const auditingRef = useRef(false);

  // Micro-widgets state
  const [formatIdx, setFormatIdx] = useState(0);
  const [showPlainCipher, setShowPlainCipher] = useState(false);
  const [forge, setForge] = useState({ password: "k9#mP4!xQ7@vR2$w", bits: "108.4" });
  const [peeking, setPeeking] = useState(false);
  const [activeStep, setActiveStep] = useState(0);

  // Image loaded states
  const [loadedImgs, setLoadedImgs] = useState<Record<string, boolean>>({});

  const showToast = useCallback((msg: string) => {
    setToastMsg(msg);
    setToastOpen(true);
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => setToastOpen(false), 2600);
  }, []);

  useEffect(() => {
    setForge(generatePassword(18));
  }, []);

  const markLoaded = useCallback((key: string) => {
    setLoadedImgs((prev) => (prev[key] ? prev : { ...prev, [key]: true }));
  }, []);

  // Gate sweep interaction
  const runLiveGateSweep = useCallback(() => {
    if (checkingGateRef.current) return;
    checkingGateRef.current = true;
    setScoreState("SCANNING...");
    setActiveNodes([false, false, false]);
    setBarWidths(["0%", "0%", "0%"]);

    gateTimersRef.current.forEach((t) => window.clearTimeout(t));
    gateTimersRef.current = [];

    GATE_NODES.forEach((_, idx) => {
      const id = window.setTimeout(() => {
        setActiveNodes((prev) => {
          const next = [...prev];
          next[idx] = true;
          return next;
        });
        setBarWidths((prev) => {
          const next = [...prev];
          next[idx] = SCORE_ROWS[idx].width;
          return next;
        });
      }, 240 + idx * 360);
      gateTimersRef.current.push(id);
    });

    const doneId = window.setTimeout(() => {
      setScoreState("UNLOCKED");
      showToast("3/3 Factors Verified · Vault Unlocked Locally");
      const resetId = window.setTimeout(() => {
        checkingGateRef.current = false;
      }, 900);
      gateTimersRef.current.push(resetId);
    }, 1480);
    gateTimersRef.current.push(doneId);
  }, [showToast]);

  // Air-gap audit interaction
  const runAirGapAudit = useCallback(() => {
    if (auditingRef.current) return;
    auditingRef.current = true;
    setAuditVerdict("AUDITING MERGED MANIFEST...");
    setAuditScanning(true);
    setAuditProgress(0);
    setAuditStates(AUDIT_CHECKS.map(() => "pending"));
    setAuditLabels(AUDIT_CHECKS.map(() => "QUEUED"));

    auditTimersRef.current.forEach((t) => window.clearTimeout(t));
    auditTimersRef.current = [];

    AUDIT_CHECKS.forEach((check, idx) => {
      const startId = window.setTimeout(() => {
        setAuditStates((prev) => {
          const next = [...prev];
          next[idx] = "checking";
          return next;
        });
        setAuditLabels((prev) => {
          const next = [...prev];
          next[idx] = "CHECK...";
          return next;
        });
      }, 120 + idx * 240);

      const finishId = window.setTimeout(() => {
        setAuditStates((prev) => {
          const next = [...prev];
          next[idx] = "done";
          return next;
        });
        setAuditLabels((prev) => {
          const next = [...prev];
          next[idx] = check.finalLabel;
          return next;
        });
        setAuditProgress(Math.round(((idx + 1) / AUDIT_CHECKS.length) * 100));
      }, 290 + idx * 240);

      auditTimersRef.current.push(startId, finishId);
    });

    const doneId = window.setTimeout(() => {
      setAuditScanning(false);
      setAuditVerdict("AIR-GAP VERIFIED · 0 BYTES SENT");
      showToast("Air-Gap Audit Passed · Zero Network Permissions Found");
      auditingRef.current = false;
    }, 380 + AUDIT_CHECKS.length * 240);
    auditTimersRef.current.push(doneId);
  }, [showToast]);

  const handleJumpStep = useCallback((idx: number) => {
    setActiveStep(idx);
    const target = rootRef.current?.querySelector(`[data-step="${idx}"]`) as HTMLElement | null;
    if (target) {
      if (lenisRef.current) {
        lenisRef.current.scrollTo(target, { offset: -140 });
      } else {
        target.scrollIntoView({ behavior: "smooth", block: "center" });
      }
    }
    const reticle = document.getElementById("vv-contour-reticle");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reticle && !reduced) {
      gsap.to(reticle, { rotation: idx * 45, duration: 0.9, ease: "power3.out" });
    }
  }, []);

  // Main motion & interaction effect (Lenis + GSAP ScrollTrigger + Cursor + Magnetic + Scramble + Tilt)
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

    gsap.registerPlugin(ScrollTrigger);

    // 1. Lenis smooth scroll
    let lenis: Lenis | null = null;
    let tickerFn: ((t: number) => void) | null = null;

    if (!reduced) {
      lenis = new Lenis({
        duration: 1.15,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
      });
      lenisRef.current = lenis;
      lenis.on("scroll", (e: { velocity?: number }) => {
        scrollVelRef.current = e.velocity || 0;
        ScrollTrigger.update();
      });
      tickerFn = (t: number) => lenis?.raf(t * 1000);
      gsap.ticker.add(tickerFn);
      gsap.ticker.lagSmoothing(0);
    }

    // Anchor smooth scroll via Lenis
    const anchorCleanups: Array<() => void> = [];
    if (lenis) {
      root.querySelectorAll('a[href^="#"]').forEach((a) => {
        const handler = (e: Event) => {
          const href = a.getAttribute("href");
          if (href && href.length > 1) {
            const target = root.querySelector(href) as HTMLElement | null;
            if (target) {
              e.preventDefault();
              lenis?.scrollTo(target, { offset: -12 });
            }
          }
        };
        a.addEventListener("click", handler);
        anchorCleanups.push(() => a.removeEventListener("click", handler));
      });
    }

    // 2. Scroll progress & nav spy
    const spyIds = ["bento", "airgap", "steps"];
    const onScroll = () => {
      const scrollY = getHostScrollY();
      const max = getHostScrollRange();
      const pct = max > 0 ? Math.min(Math.max(scrollY / max, 0), 1) : 0;
      setScrollPct(pct * 100);
      setScrolled(scrollY > 36);

      const triggerY = scrollY + getHostViewportHeight() * 0.36;
      let nextActive: string | null = null;
      for (const id of spyIds) {
        const el = document.getElementById(id);
        if (!el) continue;
        const top = getElementScrollTop(el);
        if (triggerY >= top && triggerY < top + el.offsetHeight) {
          nextActive = id;
          break;
        }
      }
      setActiveNav(nextActive);
    };
    const removeScroll = addHostScrollListener(onScroll, { passive: true });
    onScroll();

    // 3. GSAP animations scoped to root
    const ctx = gsap.context(() => {
      if (reduced) return;

      gsap
        .timeline({ defaults: { ease: "power4.out" } })
        .fromTo(
          ".vv-hero-title .vv-line-inner",
          { yPercent: 115, rotateX: -24, opacity: 0 },
          { yPercent: 0, rotateX: 0, opacity: 1, duration: 1.15, stagger: 0.12 },
        )
        .fromTo(
          ".vv-hero-fade",
          { y: 20, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.85, stagger: 0.08 },
          "-=0.7",
        );

      root.querySelectorAll<HTMLElement>(".vv-parallax-media").forEach((el) => {
        const speed = Number(el.dataset.parallax || 0.18);
        const trigger = el.closest("section, article, footer");
        if (!trigger) return;
        gsap.to(el, {
          yPercent: speed * 60,
          ease: "none",
          scrollTrigger: {
            trigger,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        });
      });

      const dialOuter = document.getElementById("vv-dial-outer");
      const dialInner = document.getElementById("vv-dial-inner");
      const bentoSec = document.getElementById("bento");
      if (dialOuter && dialInner && bentoSec) {
        gsap.to(dialOuter, {
          rotation: 42,
          ease: "none",
          scrollTrigger: { trigger: bentoSec, start: "top bottom", end: "bottom top", scrub: true },
        });
        gsap.to(dialInner, {
          rotation: -58,
          ease: "none",
          scrollTrigger: { trigger: bentoSec, start: "top bottom", end: "bottom top", scrub: true },
        });
      }

      root.querySelectorAll<HTMLElement>(".vv-reveal").forEach((el) => {
        gsap.fromTo(
          el,
          { y: 36, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.9,
            ease: "power3.out",
            scrollTrigger: { trigger: el, start: "top 86%", once: true },
          },
        );
      });

      const railWrap = document.getElementById("vv-timeline-rail-wrap");
      const railFill = document.getElementById("vv-timeline-rail-fill");
      if (railWrap && railFill) {
        gsap.to(railFill, {
          height: "calc(100% - 20px)",
          ease: "none",
          scrollTrigger: {
            trigger: railWrap,
            start: "top 68%",
            end: "bottom 58%",
            scrub: true,
          },
        });

        root.querySelectorAll<HTMLElement>(".vv-t-card").forEach((card, idx) => {
          ScrollTrigger.create({
            trigger: card,
            start: "top 62%",
            end: "bottom 42%",
            onEnter: () => setActiveStep(idx),
            onEnterBack: () => setActiveStep(idx),
          });
        });
      }
    }, root);

    // 4. Forest atmosphere pointer sheen
    const cleanups: Array<() => void> = [];
    if (finePointer && !reduced) {
      root.querySelectorAll<HTMLElement>(".vv-forest-atmosphere").forEach((sec) => {
        const handler = (e: PointerEvent) => {
          const r = sec.getBoundingClientRect();
          sec.style.setProperty("--gx", `${e.clientX - r.left}px`);
          sec.style.setProperty("--gy", `${e.clientY - r.top}px`);
        };
        sec.addEventListener("pointermove", handler);
        cleanups.push(() => sec.removeEventListener("pointermove", handler));
      });
    }

    // 5. Custom reticle cursor
    let cursorRaf = 0;
    if (finePointer && !reduced) {
      const dot = root.querySelector<HTMLElement>(".vv-c-dot");
      const ring = root.querySelector<HTMLElement>(".vv-c-ring");
      const lbl = root.querySelector<HTMLElement>(".vv-c-label");
      if (dot && ring && lbl) {
        const cursorTarget = root.closest<HTMLElement>(".vv-body") ?? document.body;
        cursorTarget.classList.add("cursor-active");
        let cx = -100;
        let cy = -100;
        let rx = -100;
        let ry = -100;
        let shown = false;

        const onMove = (e: PointerEvent) => {
          cx = e.clientX;
          cy = e.clientY;
          if (!shown) {
            shown = true;
            dot.style.opacity = "1";
            ring.style.opacity = "1";
          }
          dot.style.transform = `translate3d(${cx}px, ${cy}px, 0)`;
        };
        const onDown = () => cursorTarget.classList.add("cursor-down");
        const onUp = () => cursorTarget.classList.remove("cursor-down");

        window.addEventListener("pointermove", onMove, { passive: true });
        window.addEventListener("pointerdown", onDown);
        window.addEventListener("pointerup", onUp);

        const loop = () => {
          rx += (cx - rx) * 0.16;
          ry += (cy - ry) * 0.16;
          ring.style.transform = `translate3d(${rx}px, ${ry}px, 0)`;
          cursorRaf = requestAnimationFrame(loop);
        };
        cursorRaf = requestAnimationFrame(loop);

        root.querySelectorAll<HTMLElement>("a, button, [data-cursor]").forEach((el) => {
          const onEnter = () => {
            cursorTarget.classList.add("cursor-hover");
            lbl.textContent = el.dataset.cursor || "OPEN";
          };
          const onLeave = () => cursorTarget.classList.remove("cursor-hover");
          el.addEventListener("mouseenter", onEnter);
          el.addEventListener("mouseleave", onLeave);
          cleanups.push(() => {
            el.removeEventListener("mouseenter", onEnter);
            el.removeEventListener("mouseleave", onLeave);
          });
        });

        cleanups.push(() => {
          cancelAnimationFrame(cursorRaf);
          window.removeEventListener("pointermove", onMove);
          window.removeEventListener("pointerdown", onDown);
          window.removeEventListener("pointerup", onUp);
          cursorTarget.classList.remove("cursor-active", "cursor-hover", "cursor-down");
        });
      }
    }

    // 6. Magnetic buttons + ripple
    root.querySelectorAll<HTMLElement>("[data-magnetic]").forEach((btn) => {
      const onMove = (e: PointerEvent) => {
        const r = btn.getBoundingClientRect();
        const x = e.clientX - r.left;
        const y = e.clientY - r.top;
        btn.style.setProperty("--bx", `${x}px`);
        btn.style.setProperty("--by", `${y}px`);
        if (!reduced) {
          btn.style.transform = `translate3d(${(x - r.width / 2) * 0.22}px, ${(y - r.height / 2) * 0.22}px, 0)`;
        }
      };
      const onLeave = () => {
        btn.style.transform = "translate3d(0,0,0)";
      };
      const onClick = (e: MouseEvent) => {
        const r = btn.getBoundingClientRect();
        const rip = document.createElement("span");
        rip.className = "vv-ripple";
        const sz = Math.max(r.width, r.height);
        rip.style.width = `${sz}px`;
        rip.style.height = `${sz}px`;
        rip.style.left = `${e.clientX - r.left - sz / 2}px`;
        rip.style.top = `${e.clientY - r.top - sz / 2}px`;
        btn.appendChild(rip);
        window.setTimeout(() => rip.remove(), 650);
      };
      btn.addEventListener("pointermove", onMove);
      btn.addEventListener("pointerleave", onLeave);
      btn.addEventListener("click", onClick);
      cleanups.push(() => {
        btn.removeEventListener("pointermove", onMove);
        btn.removeEventListener("pointerleave", onLeave);
        btn.removeEventListener("click", onClick);
      });
    });

    // 7. Text scramble on hover
    root.querySelectorAll<HTMLElement>("[data-scramble]").forEach((el) => {
      const target = el.querySelector<HTMLElement>(".sc") || el;
      const orig = target.textContent || "";
      let raf = 0;
      const onEnter = () => {
        if (reduced) return;
        let step = 0;
        cancelAnimationFrame(raf);
        const tick = () => {
          step += 0.55;
          target.textContent = orig
            .split("")
            .map((c, i) =>
              c === " "
                ? " "
                : i < step
                  ? orig[i]
                  : SCRAMBLE_CHARS[Math.floor(Math.random() * SCRAMBLE_CHARS.length)],
            )
            .join("");
          if (step < orig.length) raf = requestAnimationFrame(tick);
          else target.textContent = orig;
        };
        raf = requestAnimationFrame(tick);
      };
      el.addEventListener("mouseenter", onEnter);
      cleanups.push(() => {
        cancelAnimationFrame(raf);
        el.removeEventListener("mouseenter", onEnter);
      });
    });

    // 8. 3D tilt cards
    root.querySelectorAll<HTMLElement>("[data-tilt]").forEach((card) => {
      const onMove = (e: PointerEvent) => {
        const r = card.getBoundingClientRect();
        const x = e.clientX - r.left;
        const y = e.clientY - r.top;
        card.style.setProperty("--mx", `${x}px`);
        card.style.setProperty("--my", `${y}px`);
        if (!reduced) {
          const ry = (x / r.width - 0.5) * 6;
          const rx = -(y / r.height - 0.5) * 6;
          card.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg)`;
        }
      };
      const onLeave = () => {
        card.style.transform = "perspective(900px) rotateX(0deg) rotateY(0deg)";
      };
      card.addEventListener("pointermove", onMove);
      card.addEventListener("pointerleave", onLeave);
      cleanups.push(() => {
        card.removeEventListener("pointermove", onMove);
        card.removeEventListener("pointerleave", onLeave);
      });
    });

    return () => {
      removeScroll();
      anchorCleanups.forEach((fn) => fn());
      cleanups.forEach((fn) => fn());
      ctx.revert();
      if (tickerFn) gsap.ticker.remove(tickerFn);
      if (lenis) {
        lenis.destroy();
        lenisRef.current = null;
      }
      if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
      gateTimersRef.current.forEach((t) => window.clearTimeout(t));
      auditTimersRef.current.forEach((t) => window.clearTimeout(t));
    };
  }, []);

  const currentFormat = IMPORT_FORMATS[formatIdx];

  return (
    <div ref={rootRef}>
      <div className="vv-grain" aria-hidden="true" />
      <div className="vv-scroll-rail" aria-hidden="true">
        <div className="vv-scroll-fill" style={{ width: `${scrollPct.toFixed(2)}%` }} />
      </div>

      {/* Custom Biometric Reticle Cursor */}
      <div className="vv-c-dot" aria-hidden="true" />
      <div className="vv-c-ring" aria-hidden="true">
        <span className="vv-c-label">LOCK</span>
      </div>

      {/* Floating Frosted-Glass Architectural Nav Bar */}
      <header className={`vv-topbar${scrolled ? " scrolled" : ""}`} id="topbar">
        <div className="vv-nav-left">
          <a href="#top" className="vv-brand" data-magnetic data-cursor="HOME">
            <span className="vv-brand-icon">
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M12 2L4 5v6c0 5.5 3.4 10.6 8 12 4.6-1.4 8-6.5 8-12V5l-8-3z" />
                <circle cx="12" cy="11" r="2.2" />
              </svg>
            </span>
            <span>VoxVault</span>
          </a>

          <span className="vv-nav-status-pill" aria-label="Offline zero-network status">
            <span className="vv-nav-status-dot" aria-hidden="true" />
            <span>OFFLINE · 0 NET</span>
          </span>
        </div>

        <nav className="vv-nav-links" aria-label="Primary sections">
          <a
            href="#bento"
            className={`vv-nav-link${activeNav === "bento" ? " is-active" : ""}`}
            data-scramble
            data-cursor="VAULT"
          >
            <span className="vv-nav-link-num">01</span>
            <span className="sc">Architecture</span>
          </a>
          <a
            href="#airgap"
            className={`vv-nav-link${activeNav === "airgap" ? " is-active" : ""}`}
            data-scramble
            data-cursor="AUDIT"
          >
            <span className="vv-nav-link-num">02</span>
            <span className="sc">Air-Gap</span>
          </a>
          <a
            href="#steps"
            className={`vv-nav-link${activeNav === "steps" ? " is-active" : ""}`}
            data-scramble
            data-cursor="FLOW"
          >
            <span className="vv-nav-link-num">03</span>
            <span className="sc">Lifecycle</span>
          </a>
        </nav>

        <div className="vv-topbar-right">
          <span className="vv-nav-divider" aria-hidden="true" />
          <div className="vv-topbar-actions">
            <a
              href="#airgap"
              className="vv-btn vv-btn-white"
              data-magnetic
              data-scramble
              data-cursor="AUDIT"
            >
              <span className="vv-btn-inner">
                <span className="sc">Air-Gap Check</span>
              </span>
            </a>
            <a
              href="#download"
              className="vv-btn vv-btn-emerald"
              data-magnetic
              data-scramble
              data-cursor="APK"
            >
              <span className="vv-btn-inner">
                <span className="sc">Get VoxVault</span>
              </span>
            </a>
          </div>
        </div>
      </header>

      <main id="top">
        {/* BAND 1: FULL-BLEED HERO + CENTERED BOTTOM-MIDDLE 3D CORE */}
        <section className="vv-hero" id="hero" ref={heroRef}>
          <div className="vv-media-bg vv-hero-procedural">
            <img
              src="/templates/voxvault/hero-bg.webp"
              alt="Obsidian biometric vault sanctuary glowing deep forest emerald"
              className={`vv-parallax-media${loadedImgs.hero ? " loaded" : ""}`}
              data-parallax="0.2"
              onLoad={() => markLoaded("hero")}
              ref={(el) => {
                if (el?.complete && el.naturalWidth > 0) markLoaded("hero");
              }}
            />
          </div>

          <div className="vv-hero-veil" aria-hidden="true" />
          <HeroWebglCore heroRef={heroRef} scrollVelRef={scrollVelRef} />

          <div className="vv-hero-center">
            <div className="vv-kicker vv-hero-fade">
              <span className="vv-kicker-sq" />
              <span>100% Offline Biometric Vault</span>
            </div>

            <h1 className="vv-hero-title">
              <span className="vv-line-mask">
                <span className="vv-line-inner">Your face, gesture,</span>
              </span>
              <span className="vv-line-mask">
                <span className="vv-line-inner vv-accent">and voice only.</span>
              </span>
            </h1>

            <div className="vv-hero-ctas vv-hero-fade">
              <a
                href="#bento"
                className="vv-btn vv-btn-emerald"
                data-magnetic
                data-scramble
                data-cursor="OPEN"
              >
                <span className="vv-btn-inner">
                  <span className="sc">Explore Vault</span>
                  <span className="vv-btn-arrow">→</span>
                </span>
              </a>
              <a
                href="#airgap"
                className="vv-btn vv-btn-link"
                data-magnetic
                data-scramble
                data-cursor="AUDIT"
              >
                <span className="vv-btn-inner">
                  <span className="sc">Verify Air-Gap</span>
                  <span className="vv-btn-arrow">→</span>
                </span>
              </a>
            </div>
          </div>

          <div className="vv-hero-3d-stage-spacer" aria-hidden="true" />

          <div className="vv-hero-caption-bottom vv-hero-fade">
            ON-DEVICE ENCLAVE · ZERO INTERNET · SCROLL TO INSPECT
          </div>
        </section>

        {/* BAND 2: OBSIDIAN DIAMOND-SEPARATED SECURITY TICKER MARQUEE */}
        <section className="vv-ticker-band" aria-label="Security Guarantees">
          <div className="vv-ticker-track">
            {[0, 1].map((dup) => (
              <div className="vv-ticker-group" key={dup} aria-hidden={dup === 1}>
                {TICKER_ITEMS.map((item) => (
                  <span className="vv-ticker-item" key={`${dup}-${item}`}>
                    <span className="vv-ticker-diamond" />
                    {item}
                  </span>
                ))}
              </div>
            ))}
          </div>
        </section>

        {/* BAND 3: #1E3B2F DEEP FOREST ASYMMETRIC BENTO STUDIO */}
        <section className="vv-forest-atmosphere vv-forest-band" id="bento">
          <div className="vv-forest-atmo-lighting" aria-hidden="true" />
          <div className="vv-forest-atmo-grid" aria-hidden="true" />
          <div className="vv-forest-atmo-svg" aria-hidden="true">
            <svg
              className="vv-vault-dial-svg"
              viewBox="0 0 700 700"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <g id="vv-dial-outer" style={{ transformOrigin: "350px 350px" }}>
                <circle
                  cx="350"
                  cy="350"
                  r="320"
                  stroke="currentColor"
                  strokeOpacity="0.22"
                  strokeWidth="1"
                  strokeDasharray="4 10"
                />
                <circle
                  cx="350"
                  cy="350"
                  r="272"
                  stroke="currentColor"
                  strokeOpacity="0.34"
                  strokeWidth="1"
                />
                <path
                  d="M350 42 A308 308 0 0 1 658 350"
                  stroke="currentColor"
                  strokeOpacity="0.55"
                  strokeWidth="1.5"
                />
                <path
                  d="M350 658 A308 308 0 0 1 42 350"
                  stroke="currentColor"
                  strokeOpacity="0.3"
                  strokeWidth="1"
                />
                <line x1="350" y1="18" x2="350" y2="56" stroke="currentColor" strokeOpacity="0.58" strokeWidth="1.2" />
                <line x1="350" y1="644" x2="350" y2="682" stroke="currentColor" strokeOpacity="0.58" strokeWidth="1.2" />
                <line x1="18" y1="350" x2="56" y2="350" stroke="currentColor" strokeOpacity="0.58" strokeWidth="1.2" />
                <line x1="644" y1="350" x2="682" y2="350" stroke="currentColor" strokeOpacity="0.58" strokeWidth="1.2" />
                <rect x="564" y="130" width="8" height="8" transform="rotate(45 568 134)" fill="currentColor" fillOpacity="0.65" />
                <rect x="128" y="562" width="8" height="8" transform="rotate(45 132 566)" fill="currentColor" fillOpacity="0.45" />
              </g>
              <g id="vv-dial-inner" style={{ transformOrigin: "350px 350px" }}>
                <circle
                  cx="350"
                  cy="350"
                  r="210"
                  stroke="currentColor"
                  strokeOpacity="0.28"
                  strokeWidth="1"
                  strokeDasharray="22 8 4 8"
                />
                <circle cx="350" cy="350" r="144" stroke="currentColor" strokeOpacity="0.4" strokeWidth="1" />
                <polygon
                  points="350,224 459,287 459,413 350,476 241,413 241,287"
                  stroke="currentColor"
                  strokeOpacity="0.28"
                  strokeWidth="1"
                />
                <line x1="206" y1="350" x2="494" y2="350" stroke="currentColor" strokeOpacity="0.16" strokeWidth="1" />
                <line x1="350" y1="206" x2="350" y2="494" stroke="currentColor" strokeOpacity="0.16" strokeWidth="1" />
                <circle cx="350" cy="350" r="12" stroke="currentColor" strokeOpacity="0.6" strokeWidth="1.2" />
              </g>
              <text
                x="458"
                y="102"
                fill="currentColor"
                fillOpacity="0.45"
                fontFamily="JetBrains Mono, monospace"
                fontSize="10"
                letterSpacing="2"
              >
                ENCLAVE // 256-BIT
              </text>
              <text
                x="108"
                y="616"
                fill="currentColor"
                fillOpacity="0.38"
                fontFamily="JetBrains Mono, monospace"
                fontSize="10"
                letterSpacing="2"
              >
                LOCAL ONNX · 0 NET
              </text>
            </svg>
          </div>
          <div className="vv-forest-atmo-cursor" aria-hidden="true" />

          <div className="vv-container">
            <div className="vv-band-header vv-reveal">
              <div>
                <div className="vv-band-kicker">On-device architecture</div>
                <h2 className="vv-serif-heading">
                  Built strictly for
                  <br />
                  your phone alone
                </h2>
              </div>
              <button
                type="button"
                className="vv-btn vv-btn-black"
                onClick={runLiveGateSweep}
                data-magnetic
                data-scramble
                data-cursor="VERIFY"
              >
                <span className="vv-btn-inner">
                  <span className="sc">Run Live Check</span>
                  <span className="vv-btn-arrow">→</span>
                </span>
              </button>
            </div>

            <div className="vv-asym-grid">
              {/* Tall Left Anchor Card */}
              <article
                className="vv-b-card vv-b-card-tall vv-reveal"
                onClick={runLiveGateSweep}
                data-tilt
                data-cursor="SCAN"
              >
                <div className="vv-media-bg vv-proc-gate-art">
                  <img
                    src="/templates/voxvault/bento-gate.webp"
                    alt="Moonlit obsidian basalt coastline in deep forest emerald"
                    className={`vv-parallax-media${loadedImgs.gate ? " loaded" : ""}`}
                    data-parallax="0.12"
                    onLoad={() => markLoaded("gate")}
                    ref={(el) => {
                      if (el?.complete && el.naturalWidth > 0) markLoaded("gate");
                    }}
                  />
                </div>
                <div className="vv-art-scrim" aria-hidden="true" />

                <div className="vv-b-card-content">
                  <div>
                    <div className="vv-sq-icon">
                      <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                        <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
                      </svg>
                    </div>
                    <h3>Simultaneous 3-Factor Gate</h3>
                    <p>Face, hand gesture, and spoken words verified together in one 30-second pass.</p>
                  </div>

                  <div className="vv-flow-stack">
                    {GATE_NODES.map((node, idx) => (
                      <div
                        className={`vv-flow-node${activeNodes[idx] ? " active" : ""}`}
                        key={node.title}
                      >
                        <div>
                          <strong>{node.title}</strong>
                          <span>{node.sub}</span>
                        </div>
                        <span className="vv-flow-status-dot" />
                      </div>
                    ))}
                  </div>
                </div>
              </article>

              {/* Right Column */}
              <div className="vv-asym-right">
                <article
                  className="vv-b-card vv-b-card-black vv-reveal"
                  onClick={runLiveGateSweep}
                  data-tilt
                  data-cursor="SCORE"
                >
                  <div className="vv-b-card-content">
                    <div>
                      <div className="vv-sq-icon">
                        <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                          <circle cx="12" cy="12" r="9" />
                          <path d="m9 12 2 2 4-4" />
                        </svg>
                      </div>
                      <h3>Instant Local Scoring</h3>
                      <p>Matched words highlight live and unlock the vault automatically—zero cloud calls.</p>
                    </div>

                    <div className="vv-score-panel">
                      <div className="vv-score-head">
                        <span>SESSION · LOCAL ONNX</span>
                        <span>{scoreState}</span>
                      </div>
                      {SCORE_ROWS.map((row, idx) => (
                        <div className="vv-score-row" key={row.label}>
                          <div className="vv-score-bar" style={{ width: barWidths[idx] }} />
                          <span>{row.label}</span>
                          <span className="vv-score-val">{row.value}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </article>

                <div className="vv-asym-subrow">
                  <article className="vv-b-card vv-b-card-deep vv-reveal" data-tilt data-cursor="IMPORT">
                    <div className="vv-b-card-content">
                      <div>
                        <div className="vv-sq-icon">
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                            <polyline points="17 8 12 3 7 8" />
                            <line x1="12" y1="3" x2="12" y2="15" />
                          </svg>
                        </div>
                        <h3>Zero-Permission Import</h3>
                        <p>Parse .txt, .env, or .md files cleanly with duplicate skip.</p>
                      </div>

                      <div
                        className="vv-micro-box"
                        onClick={() => setFormatIdx((prev) => (prev + 1) % IMPORT_FORMATS.length)}
                      >
                        <div className="vv-sync-row">
                          <button type="button" className="vv-chip-white">
                            {currentFormat.file}
                          </button>
                          <span style={{ color: "var(--vv-emerald-glow)", fontFamily: "var(--vv-mono)", fontSize: "12px" }}>
                            ⇄
                          </span>
                          <span className="vv-chip-white">Vault</span>
                        </div>
                        <div className="vv-micro-meta">{currentFormat.meta}</div>
                      </div>
                    </div>
                  </article>

                  <article className="vv-b-card vv-b-card-deep vv-reveal" data-tilt data-cursor="FORGE">
                    <div className="vv-b-card-content">
                      <div>
                        <div className="vv-sq-icon">
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                            <rect x="3" y="11" width="18" height="11" rx="2" />
                            <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                          </svg>
                        </div>
                        <h3>Live Password Forge</h3>
                        <p>High-entropy secrets with auto-clearing clipboard.</p>
                      </div>

                      <div className="vv-micro-box">
                        <div className="vv-forge-row">
                          <span className="vv-forge-secret">{forge.password}</span>
                          <div className="vv-forge-icons">
                            <button
                              type="button"
                              className="vv-mini-icon-btn"
                              aria-label="Regenerate password"
                              data-cursor="NEW"
                              onClick={(e) => {
                                e.stopPropagation();
                                setForge(generatePassword(18));
                              }}
                            >
                              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                                <path d="M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
                                <path d="M3 3v5h5" />
                                <path d="M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L21 16" />
                                <path d="M16 16h5v5" />
                              </svg>
                            </button>
                            <button
                              type="button"
                              className="vv-mini-icon-btn"
                              aria-label="Copy password"
                              data-cursor="COPY"
                              onClick={async (e) => {
                                e.stopPropagation();
                                try {
                                  await navigator.clipboard.writeText(forge.password);
                                  showToast("Copied · Auto-clears in 30s inside VoxVault");
                                } catch {
                                  showToast("Copy failed · clipboard access was denied");
                                }
                              }}
                            >
                              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                                <rect width="13" height="13" x="9" y="9" rx="2" />
                                <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
                              </svg>
                            </button>
                          </div>
                        </div>
                        <div className="vv-micro-meta" style={{ marginTop: "7px" }}>
                          {forge.bits} bits · Fortress
                        </div>
                      </div>
                    </div>
                  </article>
                </div>
              </div>
            </div>

            {/* Full-Width Horizontal Zero-Metadata Cipher Strip */}
            <article
              className="vv-b-card vv-b-card-strip vv-reveal"
              onClick={() => setShowPlainCipher((prev) => !prev)}
              data-tilt
              data-cursor="TOGGLE"
            >
              <div className="vv-media-bg vv-proc-cipher-art">
                <img
                  src="/templates/voxvault/bento-cipher.webp"
                  alt="Dark obsidian vault rib illuminated by subtle forest emerald edge"
                  className={loadedImgs.cipher ? "loaded" : ""}
                  onLoad={() => markLoaded("cipher")}
                  ref={(el) => {
                    if (el?.complete && el.naturalWidth > 0) markLoaded("cipher");
                  }}
                />
              </div>
              <div className="vv-art-scrim" aria-hidden="true" />

              <div className="vv-strip-layout">
                <div>
                  <div className="vv-sq-icon">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                      <polyline points="16 18 22 12 16 6" />
                      <polyline points="8 6 2 12 8 18" />
                    </svg>
                  </div>
                  <h3>Zero-Metadata AES-256-GCM Cipher</h3>
                  <p>
                    Even titles and categories stay encrypted on SQLite disk. Tap this strip to
                    toggle encrypted payload vs. RAM-only view.
                  </p>
                </div>

                <pre
                  className="vv-cipher-box"
                  style={{ color: showPlainCipher ? "#F3F7F5" : "#34D399" }}
                >
                  {showPlainCipher ? PLAIN_SAMPLE : CIPHER_JSON}
                </pre>
              </div>
            </article>
          </div>
        </section>

        {/* BAND 4: DEDICATED DARK OBSIDIAN AIR-GAP AUDIT BAND */}
        <section className="vv-airgap-band" id="airgap">
          <div className="vv-archway-media">
            <div className="vv-media-bg vv-proc-archway">
              <img
                src="/templates/voxvault/vault-arch.webp"
                alt="Monumental dark obsidian archway lit by restrained forest emerald light"
                className={`vv-parallax-media${loadedImgs.arch ? " loaded" : ""}`}
                data-parallax="0.16"
                onLoad={() => markLoaded("arch")}
                ref={(el) => {
                  if (el?.complete && el.naturalWidth > 0) markLoaded("arch");
                }}
              />
            </div>
            <div className="vv-archway-mask" aria-hidden="true" />
          </div>

          <div className="vv-container">
            <div className="vv-band-header vv-reveal">
              <div>
                <div className="vv-kicker">
                  <span className="vv-kicker-sq" />
                  <span>Build-time air-gap check</span>
                </div>
                <h2 className="vv-serif-heading" style={{ color: "var(--vv-white)" }}>
                  Zero network,
                  <br />
                  verified before release
                </h2>
              </div>

              <button
                type="button"
                className="vv-btn vv-btn-emerald"
                onClick={runAirGapAudit}
                data-magnetic
                data-scramble
                data-cursor="AUDIT"
              >
                <span className="vv-btn-inner">
                  <span className="sc">Run Air-Gap Audit</span>
                  <span className="vv-btn-arrow">→</span>
                </span>
              </button>
            </div>

            <div className="vv-audit-terminal vv-reveal" onClick={runAirGapAudit} data-cursor="RUN">
              <div className="vv-audit-bar">
                <div className="vv-audit-cmd">
                  <span className="vv-audit-cmd-prompt">$</span>
                  <span>./gradlew :app:verifyReleaseMergedManifest</span>
                </div>
                <span className={`vv-audit-verdict${auditScanning ? " scanning" : ""}`}>
                  {auditVerdict}
                </span>
              </div>

              <div className="vv-audit-progress-track">
                <div
                  className="vv-audit-progress-fill"
                  style={{ width: `${auditProgress}%` }}
                />
              </div>

              <div className="vv-audit-grid">
                {AUDIT_CHECKS.map((check, idx) => (
                  <div
                    className={`vv-audit-row${
                      auditStates[idx] === "checking"
                        ? " checking"
                        : auditStates[idx] === "pending"
                          ? " pending"
                          : ""
                    }`}
                    key={check.title}
                  >
                    <div>
                      <div className="vv-audit-row-title">{check.title}</div>
                      <div className="vv-audit-row-sub">{check.sub}</div>
                    </div>
                    <span className="vv-audit-pill">{auditLabels[idx]}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="vv-contrast-pair">
              <article className="vv-ed-card vv-ed-card-dark vv-reveal" data-tilt data-cursor="PEEK">
                <div>
                  <span className="vv-ed-tag">Daily Logins</span>
                  <h3>Every account offline</h3>
                  <p>Fast in-memory search, favorites, and weak-password alerts—never synced anywhere.</p>
                </div>
                <div
                  className="vv-ed-row"
                  onClick={() => setPeeking((prev) => !prev)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setPeeking((prev) => !prev);
                    }
                  }}
                >
                  <span>Facebook</span>
                  <span>{peeking ? "N9!xQ4#vR8@m" : "••••••••••••"}</span>
                </div>
              </article>

              <article className="vv-ed-card vv-ed-card-white vv-reveal" data-tilt data-cursor="VAULT">
                <div>
                  <span className="vv-ed-tag">Dev Secrets &amp; Recovery</span>
                  <h3>Import .env keys &amp; portable backups</h3>
                  <p>
                    Auto-sorts API keys, SSH keys, and encrypted .voxvault archives restored via
                    12-word phrase.
                  </p>
                </div>
                <div className="vv-ed-rows-stack">
                  <div className="vv-ed-row">
                    <span>STRIPE_SECRET_KEY</span>
                    <span style={{ color: "var(--vv-forest)", fontWeight: 700 }}>DEV_SECRET</span>
                  </div>
                  <div className="vv-ed-row">
                    <span>vault.voxvault</span>
                    <span style={{ color: "var(--vv-forest)", fontWeight: 700 }}>BIP-39 OK</span>
                  </div>
                </div>
              </article>
            </div>
          </div>
        </section>

        {/* BAND 5: VERTICAL SCROLL-SCRUBBED TIMELINE */}
        <section className="vv-forest-atmosphere vv-timeline-band" id="steps">
          <div className="vv-forest-atmo-lighting" aria-hidden="true" />
          <div className="vv-forest-atmo-grid" aria-hidden="true" />
          <div className="vv-forest-atmo-svg" aria-hidden="true">
            <svg
              className="vv-contour-art-svg"
              viewBox="0 0 920 520"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <g stroke="currentColor" strokeWidth="1">
                <path d="M-40 460 C 120 350, 260 470, 440 360 C 600 260, 740 330, 960 220" strokeOpacity="0.32" />
                <path d="M-40 420 C 135 305, 275 430, 455 315 C 620 212, 755 290, 960 175" strokeOpacity="0.25" />
                <path d="M-40 380 C 150 265, 290 390, 470 272 C 635 168, 770 250, 960 132" strokeOpacity="0.19" />
                <path d="M-40 340 C 165 225, 305 350, 485 230 C 650 124, 785 210, 960 92" strokeOpacity="0.14" />
                <path d="M-40 495 C 110 395, 250 510, 430 402 C 590 305, 730 370, 960 268" strokeOpacity="0.22" strokeDasharray="5 9" />
              </g>
              <g id="vv-contour-reticle" style={{ transformOrigin: "210px 330px" }}>
                <circle cx="210" cy="330" r="96" stroke="currentColor" strokeOpacity="0.32" strokeWidth="1" strokeDasharray="3 8" />
                <circle cx="210" cy="330" r="64" stroke="currentColor" strokeOpacity="0.45" strokeWidth="1" />
                <rect x="206" y="226" width="8" height="8" transform="rotate(45 210 230)" fill="currentColor" fillOpacity="0.72" />
                <line x1="110" y1="330" x2="134" y2="330" stroke="currentColor" strokeOpacity="0.5" strokeWidth="1.2" />
                <line x1="286" y1="330" x2="310" y2="330" stroke="currentColor" strokeOpacity="0.5" strokeWidth="1.2" />
                <line x1="210" y1="230" x2="210" y2="254" stroke="currentColor" strokeOpacity="0.5" strokeWidth="1.2" />
                <line x1="210" y1="406" x2="210" y2="430" stroke="currentColor" strokeOpacity="0.5" strokeWidth="1.2" />
              </g>
              <text
                x="116"
                y="458"
                fill="currentColor"
                fillOpacity="0.42"
                fontFamily="JetBrains Mono, monospace"
                fontSize="10"
                letterSpacing="2.2"
              >
                ZERO-TRACE LIFECYCLE // RAM WIPE
              </text>
            </svg>
          </div>
          <div className="vv-forest-atmo-cursor" aria-hidden="true" />

          <div className="vv-container">
            <div className="vv-timeline-layout">
              <div className="vv-timeline-sticky vv-reveal">
                <div className="vv-band-kicker">Zero-trace lifecycle</div>
                <h2 className="vv-serif-heading">
                  Four offline steps.
                  <br />
                  Zero cloud trace.
                </h2>

                <div className="vv-timeline-counter">
                  <span className="vv-kicker-sq" />
                  <span>
                    STEP 0{activeStep + 1} / 04 · {TIMELINE_STEPS[activeStep]?.label}
                  </span>
                </div>

                <div className="vv-timeline-jumps" aria-label="Jump to lifecycle step">
                  {TIMELINE_STEPS.map((step, idx) => (
                    <button
                      type="button"
                      key={step.num}
                      className={`vv-jump-pill${activeStep === idx ? " active" : ""}`}
                      onClick={() => handleJumpStep(idx)}
                    >
                      0{idx + 1}
                    </button>
                  ))}
                </div>
              </div>

              <div className="vv-timeline-rail-wrap" id="vv-timeline-rail-wrap">
                <div className="vv-timeline-rail-bg" aria-hidden="true" />
                <div className="vv-timeline-rail-fill" id="vv-timeline-rail-fill" aria-hidden="true" />

                {TIMELINE_STEPS.map((step, idx) => (
                  <article
                    className={`vv-t-card vv-reveal${activeStep === idx ? " active" : ""}`}
                    data-step={idx}
                    key={step.num}
                  >
                    <div className="vv-t-card-head">
                      <span className="vv-t-num">{step.num}</span>
                      <span className="vv-t-pill">{step.pill}</span>
                    </div>
                    <h4>{step.title}</h4>
                    <p>{step.desc}</p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* BAND 6: FULL-BLEED CINEMATIC FOOTER */}
      <footer className="vv-footer-bleed" id="download">
        <div className="vv-media-bg vv-proc-footer">
          <img
            src="/templates/voxvault/footer-bg.webp"
            alt="Minimalist obsidian sanctuary doorway glowing deep forest emerald"
            className={`vv-parallax-media${loadedImgs.footer ? " loaded" : ""}`}
            data-parallax="0.18"
            onLoad={() => markLoaded("footer")}
            ref={(el) => {
              if (el?.complete && el.naturalWidth > 0) markLoaded("footer");
            }}
          />
        </div>

        <div className="vv-footer-veil" aria-hidden="true" />

        <div className="vv-container">
          <div className="vv-footer-cta vv-reveal">
            <div className="vv-kicker" style={{ justifyContent: "center" }}>
              <span className="vv-kicker-sq" />
              <span>Android 8.0+ · Air-Gapped</span>
            </div>
            <h2 className="vv-footer-title">
              Take your vault
              <br />
              <span style={{ color: "var(--vv-emerald-glow)" }}>off the internet.</span>
            </h2>
            <div className="vv-hero-ctas">
              <a
                href="#top"
                className="vv-btn vv-btn-emerald"
                onClick={(e) => {
                  e.preventDefault();
                  showToast("Run ./gradlew :app:assembleRelease to build your offline APK");
                }}
                data-magnetic
                data-scramble
                data-cursor="APK"
              >
                <span className="vv-btn-inner">
                  <span className="sc">Build Android APK</span>
                  <span className="vv-btn-arrow">↓</span>
                </span>
              </a>
              <a
                href="#airgap"
                className="vv-btn vv-btn-white"
                data-magnetic
                data-scramble
                data-cursor="AUDIT"
              >
                <span className="vv-btn-inner">
                  <span className="sc">Verify Air-Gap</span>
                </span>
              </a>
            </div>
          </div>

          <div className="vv-footer-bottom">
            <strong style={{ color: "var(--vv-white)" }}>VoxVault</strong>
            <div className="vv-footer-nav">
              <a href="#bento">Architecture</a>
              <a href="#airgap">Air-Gap Check</a>
              <a href="#steps">Lifecycle</a>
              <a href="#top">Top ↑</a>
            </div>
            <span style={{ fontFamily: "var(--vv-mono)", fontSize: "10.5px" }}>
              ZERO NETWORK · AES-256-GCM
            </span>
          </div>
        </div>
      </footer>

      <div className={`vv-toast${toastOpen ? " show" : ""}`} role="status" aria-live="polite">
        {toastMsg}
      </div>
    </div>
  );
}
