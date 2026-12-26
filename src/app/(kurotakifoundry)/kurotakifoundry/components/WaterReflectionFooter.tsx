'use client';

import { useEffect, useRef, useState } from 'react';
import { ArrowUp, Check, Download, Droplets } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  addWaterRipple,
  formatKanazawaTime,
  sampleRippleDisplacement,
  stepWaterRipples,
  validateDispatchEmail,
  type WaterRipple,
} from '../lib/motion-physics';
import { MagneticButton, TactileLink } from './MotionPrimitives';

interface WaterReflectionFooterProps {
  onOpenDossier: () => void;
}

interface FloatingPetal {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  rot: number;
  spin: number;
}

const DISPATCH_KEY = 'kurotaki_dispatch_email_v1';

function readStoredEmail(): string | null {
  if (typeof window === 'undefined') return null;
  try {
    return window.localStorage.getItem(DISPATCH_KEY);
  } catch {
    return null;
  }
}

export default function WaterReflectionFooter({
  onOpenDossier,
}: WaterReflectionFooterProps) {
  const prefersReducedMotion = useReducedMotion();
  const poolRef = useRef<HTMLCanvasElement>(null);
  const ripplesRef = useRef<WaterRipple[]>([]);
  const lastWakeRef = useRef<number>(0);

  const [email, setEmail] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [subscribedEmail, setSubscribedEmail] = useState<string | null>(() =>
    readStoredEmail()
  );
  const [kanazawaTime, setKanazawaTime] = useState<string>('--:--:--');
  const [rippleCount, setRippleCount] = useState<number>(0);

  // Live Kanazawa JST clock ticking cleanly on client
  useEffect(() => {
    const updateClock = () => setKanazawaTime(formatKanazawaTime(new Date()));
    const initTimer = window.setTimeout(updateClock, 0);
    const interval = window.setInterval(updateClock, 1000);
    return () => {
      window.clearTimeout(initTimer);
      window.clearInterval(interval);
    };
  }, []);

  // Cursor-reactive water reflection pool canvas
  useEffect(() => {
    const canvas = poolRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = canvas.clientWidth || 1200;
    let height = canvas.clientHeight || 380;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = canvas.clientWidth || 1200;
      height = canvas.clientHeight || 380;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize, { passive: true });

    const petals: FloatingPetal[] = Array.from({ length: 16 }).map((_, i) => {
      const s = Math.sin(i * 41.3 + 7.1) * 43758.5;
      const r = s - Math.floor(s);
      const s2 = Math.sin(i * 19.7 + 3.4) * 29384.2;
      const r2 = s2 - Math.floor(s2);
      return {
        x: r * width,
        y: (0.18 + r2 * 0.74) * height,
        vx: (r - 0.5) * 8,
        vy: (r2 - 0.5) * 2.5,
        size: 4.5 + r * 4,
        rot: r2 * Math.PI * 2,
        spin: (r - 0.5) * 0.25,
      };
    });

    // Seed gentle initial ambient ripple so reflection breathes on arrival
    ripplesRef.current = addWaterRipple(
      ripplesRef.current,
      width * 0.52,
      height * 0.58,
      Math.min(260, width * 0.28),
      0.72
    );

    const drawStaticReflection = () => {
      const waterGrad = ctx.createLinearGradient(0, 0, 0, height);
      waterGrad.addColorStop(0, '#0c0b0a');
      waterGrad.addColorStop(0.28, '#100e0d');
      waterGrad.addColorStop(1, '#08090b');
      ctx.fillStyle = waterGrad;
      ctx.fillRect(0, 0, width, height);

      // Warm bronze lantern reflection shimmer band
      const lantern = ctx.createRadialGradient(
        width * 0.5,
        height * 0.24,
        12,
        width * 0.5,
        height * 0.45,
        Math.max(width * 0.36, 260)
      );
      lantern.addColorStop(0, 'rgba(196, 106, 43, 0.22)');
      lantern.addColorStop(0.45, 'rgba(140, 82, 42, 0.08)');
      lantern.addColorStop(1, 'rgba(8, 9, 11, 0)');
      ctx.fillStyle = lantern;
      ctx.fillRect(0, 0, width, height);

      // Subtle horizon waterline
      ctx.strokeStyle = 'rgba(242, 237, 228, 0.14)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(0, height * 0.14);
      ctx.lineTo(width, height * 0.14);
      ctx.stroke();

      // Resting petals
      for (const p of petals) {
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = 'rgba(235, 198, 190, 0.46)';
        ctx.beginPath();
        ctx.ellipse(0, 0, p.size, p.size * 0.52, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    };

    if (prefersReducedMotion) {
      drawStaticReflection();
      return () => window.removeEventListener('resize', resize);
    }

    let rafId = 0;
    let lastTime = performance.now();
    let elapsed = 0;
    let ambientTimer = 0;

    const frame = (now: number) => {
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;
      elapsed += dt;
      ambientTimer += dt;

      // Quiet periodic drop keeps water subtly alive even without mouse movement
      if (ambientTimer > 3.6) {
        ambientTimer = 0;
        ripplesRef.current = addWaterRipple(
          ripplesRef.current,
          width * (0.2 + Math.random() * 0.6),
          height * (0.34 + Math.random() * 0.48),
          Math.min(220, width * 0.24),
          0.55
        );
      }

      ripplesRef.current = stepWaterRipples(ripplesRef.current, dt);

      const waterGrad = ctx.createLinearGradient(0, 0, 0, height);
      waterGrad.addColorStop(0, '#0c0b0a');
      waterGrad.addColorStop(0.24, '#110f0d');
      waterGrad.addColorStop(1, '#07080a');
      ctx.fillStyle = waterGrad;
      ctx.fillRect(0, 0, width, height);

      // Breathing warm lantern reflection column
      const pulse = 0.88 + Math.sin(elapsed * 1.1) * 0.12;
      const lantern = ctx.createRadialGradient(
        width * 0.5,
        height * 0.16,
        10,
        width * 0.5,
        height * 0.46,
        Math.max(width * 0.42, 300)
      );
      lantern.addColorStop(0, `rgba(214, 128, 62, ${0.22 * pulse})`);
      lantern.addColorStop(0.42, `rgba(130, 74, 34, ${0.09 * pulse})`);
      lantern.addColorStop(1, 'rgba(7, 8, 10, 0)');
      ctx.fillStyle = lantern;
      ctx.fillRect(0, 0, width, height);

      // Distorted reflected wordmark rendered across horizontal water scanlines
      const reflectionText = 'KUROTAKI';
      const fontSize = Math.max(44, Math.min(138, width * 0.115));
      ctx.font = `400 ${fontSize}px Georgia, serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';

      const textCenterY = height * 0.72;
      const lineStep = 5;
      const bandTop = textCenterY - fontSize * 0.56;
      const bandBottom = textCenterY + fontSize * 0.56;

      for (let y = bandTop; y < bandBottom; y += lineStep) {
        const wave =
          Math.sin(elapsed * 1.7 + y * 0.11) * 3.2 +
          sampleRippleDisplacement(ripplesRef.current, width * 0.5, y);
        const fade = Math.max(0, 1 - (y - bandTop) / (bandBottom - bandTop));
        ctx.save();
        ctx.beginPath();
        ctx.rect(0, y, width, lineStep - 1.2);
        ctx.clip();
        ctx.translate(width * 0.5 + wave, textCenterY);
        ctx.scale(1, -0.78);
        ctx.fillStyle = `rgba(232, 198, 162, ${0.075 + fade * 0.16})`;
        ctx.fillText(reflectionText, 0, 0);
        ctx.restore();
      }

      // Draw expanding foreshortened concentric water ripple ellipses
      for (const ripple of ripplesRef.current) {
        ctx.save();
        ctx.translate(ripple.x, ripple.y);
        ctx.scale(1, 0.46);
        ctx.beginPath();
        ctx.arc(0, 0, ripple.radius, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(235, 168, 114, ${ripple.strength * 0.68})`;
        ctx.lineWidth = 1.35;
        ctx.stroke();

        // Inner soft echo ring
        if (ripple.radius > 18) {
          ctx.beginPath();
          ctx.arc(0, 0, ripple.radius - 14, 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(242, 237, 228, ${ripple.strength * 0.3})`;
          ctx.lineWidth = 0.9;
          ctx.stroke();
        }
        ctx.restore();
      }

      // Drifting sakura petals resting on water, pushed gently by nearby ripples
      for (const p of petals) {
        const disp = sampleRippleDisplacement(ripplesRef.current, p.x, p.y);
        p.x += (p.vx + disp * 0.9) * dt;
        p.y += (p.vy + Math.sin(elapsed + p.rot) * 1.4) * dt;
        p.rot += p.spin * dt;

        if (p.x < -20) p.x = width + 18;
        if (p.x > width + 20) p.x = -18;
        if (p.y < height * 0.12) p.y = height - 16;
        if (p.y > height + 16) p.y = height * 0.2;

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = 'rgba(242, 206, 198, 0.62)';
        ctx.beginPath();
        ctx.ellipse(0, 0, p.size, p.size * 0.48, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = 'rgba(215, 143, 86, 0.22)';
        ctx.lineWidth = 0.5;
        ctx.stroke();
        ctx.restore();
      }

      rafId = requestAnimationFrame(frame);
    };

    rafId = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, [prefersReducedMotion]);

  const spawnRippleAt = (clientX: number, clientY: number, strong = false) => {
    const canvas = poolRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const x = clientX - rect.left;
    const y = clientY - rect.top;
    ripplesRef.current = addWaterRipple(
      ripplesRef.current,
      x,
      y,
      strong ? Math.min(310, rect.width * 0.34) : 165,
      strong ? 0.98 : 0.62
    );
    if (strong) {
      setRippleCount((c) => c + 1);
    }
  };

  const handlePoolMove = (event: React.PointerEvent<HTMLElement>) => {
    const now = performance.now();
    if (now - lastWakeRef.current < 90) return;
    lastWakeRef.current = now;
    spawnRippleAt(event.clientX, event.clientY, false);
  };

  const handlePoolClick = (event: React.MouseEvent<HTMLElement>) => {
    const target = event.target as HTMLElement;
    if (target.closest('button, a, input, label, form')) return;
    spawnRippleAt(event.clientX, event.clientY, true);
  };

  const stirPool = () => {
    const canvas = poolRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    ripplesRef.current = addWaterRipple(
      ripplesRef.current,
      rect.width * 0.35,
      rect.height * 0.56,
      Math.min(320, rect.width * 0.36),
      0.95
    );
    ripplesRef.current = addWaterRipple(
      ripplesRef.current,
      rect.width * 0.68,
      rect.height * 0.62,
      Math.min(280, rect.width * 0.32),
      0.88
    );
    setRippleCount((c) => c + 1);
  };

  const handleDispatchSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const result = validateDispatchEmail(email);
    if (!result.valid) {
      setError(result.error ?? 'Invalid email');
      return;
    }
    const clean = email.trim();
    try {
      window.localStorage.setItem(DISPATCH_KEY, clean);
    } catch {
      // Ignore storage limits
    }
    setSubscribedEmail(clean);
    setError(null);
    setEmail('');
    stirPool();
  };

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    });
  };

  return (
    <footer
      data-testid="water-footer"
      onPointerMove={handlePoolMove}
      onClick={handlePoolClick}
      className="relative overflow-hidden border-t border-[#f2ede4]/14 bg-[#07080a] text-[#d5cdc0]"
    >
      {/* Interactive cursor-reactive water reflection pool canvas */}
      <canvas
        ref={poolRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full"
      />

      {/* Quiet scrim ensuring crisp text readability above shimmering reflections */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#0c0b0a]/80 via-[#0a0b0d]/42 to-[#07080a]/72"
      />

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 pb-12 pt-16 sm:px-8 sm:pt-20 lg:px-12 lg:pb-14">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Brand, Kanazawa Live Clock & Interactive Water Controls */}
          <div className="lg:col-span-5">
            <p className="font-display text-3xl font-normal tracking-tight text-[#f2ede4] sm:text-4xl">
              Kurotaki Foundry
            </p>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-[#c9c0b2]">
              Move or click the water.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-4">
              <MagneticButton
                type="button"
                onClick={stirPool}
                className="border border-[#f2ede4]/25 bg-[#0c0b0a]/60 px-4 py-2.5 text-xs font-medium tracking-wide text-[#f2ede4] transition-colors hover:border-[#c46a2b] hover:bg-[#c46a2b] hover:text-[#0c0b0a] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c46a2b]"
                rippleColor="rgba(196, 106, 43, 0.55)"
              >
                <Droplets className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Stir the Pool</span>
              </MagneticButton>

              <span className="font-mono text-xs text-[#b5aa9a] tabular-nums">
                Kanazawa JST · {kanazawaTime}
              </span>
            </div>
            {rippleCount > 0 && (
              <p
                data-testid="ripple-counter"
                className="mt-3 font-mono text-[11px] text-[#e39b64] tabular-nums"
              >
                {rippleCount} {rippleCount === 1 ? 'ripple wave' : 'ripple waves'} cast
              </p>
            )}
          </div>

          {/* Site Navigation & Foundry Inquiry */}
          <div className="flex flex-col gap-8 sm:flex-row sm:gap-14 lg:col-span-3">
            <div>
              <p className="text-xs font-medium tracking-[0.14em] text-[#a99f91] uppercase">
                Navigate
              </p>
              <nav
                aria-label="Footer navigation"
                className="mt-4 flex flex-col items-start gap-2.5 text-sm text-[#e5ddd0]"
              >
                <TactileLink href="#craft">Craft</TactileLink>
                <TactileLink href="#aperture">Aperture</TactileLink>
                <TactileLink href="#patina">Patina</TactileLink>
                <TactileLink href="#archive">Archive</TactileLink>
              </nav>
            </div>

            <div>
              <p className="text-xs font-medium tracking-[0.14em] text-[#a99f91] uppercase">
                Studio
              </p>
              <div className="mt-4 flex flex-col items-start space-y-2.5 text-sm text-[#c9c0b2]">
                <p>2-14-8 Higashiyama</p>
                <p>Kanazawa, Ishikawa</p>
                <button
                  type="button"
                  onClick={onOpenDossier}
                  className="border-b border-[#c46a2b]/65 pb-0.5 text-left text-sm text-[#f2ede4] transition-colors hover:border-[#e39b64] hover:text-[#e39b64] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c46a2b]"
                >
                  Order sample plates
                </button>
                <a
                  href="/kurotaki-foundry-standalone.html"
                  download="kurotaki-foundry.html"
                  data-testid="download-standalone-html"
                  className="inline-flex items-center gap-1.5 border-b border-[#f2ede4]/25 pb-0.5 text-left text-xs text-[#d5cdc0] transition-colors hover:border-[#e39b64] hover:text-[#e39b64] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c46a2b]"
                >
                  <Download className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Download offline HTML</span>
                </a>
              </div>
            </div>
          </div>

          {/* Quarterly Foundry Dispatch Form */}
          <div className="lg:col-span-4">
            <p className="text-xs font-medium tracking-[0.14em] text-[#a99f91] uppercase">
              Quarterly Dispatch
            </p>
            <p className="mt-3 text-sm leading-relaxed text-[#c9c0b2]">
              Quarterly kiln notes.
            </p>

            <AnimatePresence mode="wait">
              {subscribedEmail ? (
                <motion.div
                  key="subscribed"
                  data-testid="dispatch-confirmation"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="mt-4 flex items-center gap-3 border border-[#c46a2b]/45 bg-[#c46a2b]/12 px-4 py-3 text-sm text-[#f2ede4]"
                >
                  <Check className="h-4 w-4 shrink-0 text-[#e39b64]" aria-hidden="true" />
                  <span>Subscribed {subscribedEmail}.</span>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  onSubmit={handleDispatchSubmit}
                  noValidate
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="mt-4"
                >
                  <div className="flex flex-col gap-2.5 sm:flex-row">
                    <label htmlFor="dispatch-email" className="sr-only">
                      Email address for quarterly dispatch
                    </label>
                    <input
                      id="dispatch-email"
                      type="email"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (error) setError(null);
                      }}
                      placeholder="studio@practice.jp"
                      className="min-w-0 flex-1 border border-[#f2ede4]/22 bg-[#0c0b0a]/75 px-3.5 py-2.5 text-sm text-[#f2ede4] placeholder:text-[#8a8072] focus:border-[#c46a2b] focus:outline-none focus:ring-2 focus:ring-[#c46a2b]/40"
                    />
                    <MagneticButton
                      type="submit"
                      className="bg-[#c46a2b] px-5 py-2.5 text-xs font-semibold tracking-wide text-[#0c0b0a] whitespace-nowrap shrink-0 transition-colors hover:bg-[#d87b39] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f2ede4]"
                      rippleColor="rgba(12, 11, 10, 0.35)"
                    >
                      Join
                    </MagneticButton>
                  </div>
                  {error && (
                    <p
                      role="alert"
                      className="mt-2 text-xs font-medium text-[#ef9f75]"
                    >
                      {error}
                    </p>
                  )}
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Interactive Reflection Space — clear viewing window for water pool & wordmark */}
        <div className="mt-24 flex min-h-[140px] items-end justify-between pt-6 text-xs text-[#a59b8d] sm:mt-28 sm:min-h-[175px]">
          <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:gap-3">
            <span>© 2026 Kurotaki Foundry</span>
            <span className="hidden sm:inline" aria-hidden="true">
              ·
            </span>
            <span>Fictional brand concept created for editorial showcase.</span>
          </div>

          <MagneticButton
            type="button"
            onClick={scrollToTop}
            ariaLabel="Scroll back to top"
            className="border border-[#f2ede4]/20 bg-[#0c0b0a]/65 px-3.5 py-2 text-xs font-medium text-[#f2ede4] whitespace-nowrap shrink-0 transition-colors hover:border-[#c46a2b] hover:text-[#e39b64] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c46a2b]"
            rippleColor="rgba(196, 106, 43, 0.45)"
          >
            <span>Top</span>
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </MagneticButton>
        </div>
      </div>
    </footer>
  );
}
