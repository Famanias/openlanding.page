'use client';

import { useEffect, useRef } from 'react';

interface MistBank {
  baseY: number;
  amplitudeY: number;
  rxFactor: number;
  ryFactor: number;
  speed: number;
  phase: number;
  alpha: number;
  tint: string;
}

const MIST_BANKS: readonly MistBank[] = [
  {
    baseY: 0.56,
    amplitudeY: 0.03,
    rxFactor: 0.42,
    ryFactor: 0.14,
    speed: 0.022,
    phase: 0.12,
    alpha: 0.22,
    tint: '164, 173, 158',
  },
  {
    baseY: 0.64,
    amplitudeY: 0.026,
    rxFactor: 0.52,
    ryFactor: 0.16,
    speed: -0.017,
    phase: 0.58,
    alpha: 0.18,
    tint: '132, 142, 126',
  },
  {
    baseY: 0.48,
    amplitudeY: 0.022,
    rxFactor: 0.36,
    ryFactor: 0.11,
    speed: 0.014,
    phase: 0.78,
    alpha: 0.15,
    tint: '192, 198, 189',
  },
  {
    baseY: 0.72,
    amplitudeY: 0.024,
    rxFactor: 0.58,
    ryFactor: 0.15,
    speed: 0.027,
    phase: 0.34,
    alpha: 0.16,
    tint: '112, 122, 104',
  },
  {
    baseY: 0.59,
    amplitudeY: 0.018,
    rxFactor: 0.3,
    ryFactor: 0.1,
    speed: -0.024,
    phase: 0.91,
    alpha: 0.14,
    tint: '176, 184, 171',
  },
];

/**
 * Ambient organic drifting Highland sea-mist canvas rendered softly over
 * the twilight hero landscape. Pauses off-screen and honors reduced motion.
 */
export default function HeroMistCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reducedMotionQuery = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    );

    let width = 0;
    let height = 0;
    let rafId = 0;
    let isVisible = true;
    let lastDrawMs = 0;
    let frameCount = 0;
    const startMs = performance.now();
    const FRAME_INTERVAL_MS = 38; // ~26fps gentle weather drift

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = Math.max(1, Math.floor(rect.width));
      height = Math.max(1, Math.floor(rect.height));
      // Render mist at 0.5x backing scale for ultra-soft optical feathering & negligible GPU/CPU cost
      canvas.width = Math.max(1, Math.floor(width * 0.5));
      canvas.height = Math.max(1, Math.floor(height * 0.5));
      ctx.setTransform(0.5, 0, 0, 0.5, 0, 0);
    };

    const drawMist = (elapsedSec: number) => {
      if (width <= 0 || height <= 0) return;
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < MIST_BANKS.length; i += 1) {
        const bank = MIST_BANKS[i];
        // Wrap smoothly across [-0.35, 1.35] so banks drift endlessly without popping
        const rawProgress = (bank.phase + elapsedSec * bank.speed) % 1;
        const normalized = rawProgress < 0 ? rawProgress + 1 : rawProgress;
        const cx = (normalized * 1.7 - 0.35) * width;
        const cy =
          (bank.baseY +
            Math.sin(elapsedSec * 0.25 + bank.phase * Math.PI * 2) *
              bank.amplitudeY) *
          height;
        const rx = Math.max(220, width * bank.rxFactor);
        const ry = Math.max(85, height * bank.ryFactor);
        const breathingAlpha =
          bank.alpha *
          (0.86 + 0.14 * Math.sin(elapsedSec * 0.35 + bank.phase * 6.28));

        ctx.save();
        ctx.translate(cx, cy);
        ctx.scale(1, ry / rx);
        const grad = ctx.createRadialGradient(0, 0, rx * 0.04, 0, 0, rx);
        grad.addColorStop(0, `rgba(${bank.tint}, ${breathingAlpha.toFixed(3)})`);
        grad.addColorStop(
          0.45,
          `rgba(${bank.tint}, ${(breathingAlpha * 0.45).toFixed(3)})`
        );
        grad.addColorStop(1, `rgba(${bank.tint}, 0)`);
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(0, 0, rx, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      frameCount += 1;
      canvas.dataset.frame = String(frameCount);
    };

    const tick = (nowMs: number) => {
      if (!isVisible) {
        rafId = 0;
        return;
      }
      if (nowMs - lastDrawMs >= FRAME_INTERVAL_MS) {
        lastDrawMs = nowMs;
        drawMist((nowMs - startMs) / 1000);
      }
      rafId = window.requestAnimationFrame(tick);
    };

    const startLoop = () => {
      if (reducedMotionQuery.matches) {
        drawMist(4.0);
        return;
      }
      if (!rafId && isVisible) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const stopLoop = () => {
      if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    resize();
    drawMist(0);

    const resizeObserver = new ResizeObserver(() => {
      resize();
      if (reducedMotionQuery.matches) drawMist(4.0);
    });
    resizeObserver.observe(canvas);

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        isVisible = Boolean(entries[0]?.isIntersecting);
        if (isVisible) startLoop();
        else stopLoop();
      },
      { threshold: 0.01 }
    );
    intersectionObserver.observe(canvas);

    const onMotionPref = () => {
      stopLoop();
      startLoop();
    };
    reducedMotionQuery.addEventListener('change', onMotionPref);

    startLoop();

    return () => {
      stopLoop();
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      reducedMotionQuery.removeEventListener('change', onMotionPref);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      data-testid="hero-mist-canvas"
      className="pointer-events-none absolute inset-0 z-[2] h-full w-full mix-blend-screen opacity-80"
    />
  );
}
