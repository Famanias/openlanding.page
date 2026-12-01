'use client';

import { useEffect, useRef } from 'react';
import {
  SOLWAY_DITHER_PALETTE,
  quantizeDitherLevel,
  sampleAtmosphereField,
} from '../lib/footerDither';

/**
 * Live Bayer-dithered & tonal halftone North Atlantic horizon canvas
 * rendered behind the editorial footer. Pauses off-screen and honors
 * prefers-reduced-motion.
 */
export default function FooterAtmosphereCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const pointerRef = useRef<{
    targetX: number;
    targetY: number;
    x: number;
    y: number;
  }>({
    targetX: 0.5,
    targetY: 0.72,
    x: 0.5,
    y: 0.72,
  });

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
    let dpr = 1;
    let rafId = 0;
    let isVisible = true;
    let lastDrawMs = 0;
    let frameCount = 0;
    const startMs = performance.now();

    const CELL = 7; // Crisp architectural lithographic halftone cell pitch (CSS px)
    const FRAME_INTERVAL_MS = 42; // ~24fps calm editorial cadence

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = Math.max(1, Math.floor(rect.width));
      height = Math.max(1, Math.floor(rect.height));
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const drawFrame = (timeSeconds: number) => {
      if (width <= 0 || height <= 0) return;

      // Smoothly ease pointer drift
      const p = pointerRef.current;
      p.x += (p.targetX - p.x) * 0.06;
      p.y += (p.targetY - p.y) * 0.06;

      ctx.clearRect(0, 0, width, height);

      const cols = Math.ceil(width / CELL);
      const rows = Math.ceil(height / CELL);
      const half = CELL * 0.5;

      // Batch geometry draws per palette tonal step for ultra-low CPU cost
      for (let step = 1; step < SOLWAY_DITHER_PALETTE.length; step += 1) {
        const swatch = SOLWAY_DITHER_PALETTE[step];
        ctx.fillStyle = swatch.fill;
        ctx.beginPath();

        const radius = Math.max(0.85, half * swatch.radiusScale);

        for (let row = 0; row < rows; row += 1) {
          const ny = (row + 0.5) / rows;
          const cy = row * CELL + half;

          for (let col = 0; col < cols; col += 1) {
            const nx = (col + 0.5) / cols;
            const intensity = sampleAtmosphereField(
              nx,
              ny,
              timeSeconds,
              p.x,
              p.y
            );
            const level = quantizeDitherLevel(intensity, col, row);
            if (level !== step) continue;

            const cx = col * CELL + half;

            if (swatch.glyph === 'dot') {
              ctx.moveTo(cx + radius, cy);
              ctx.arc(cx, cy, radius, 0, Math.PI * 2);
            } else if (swatch.glyph === 'square') {
              const size = radius * 1.75;
              ctx.rect(cx - size * 0.5, cy - size * 0.5, size, size);
            } else if (swatch.glyph === 'cross') {
              // Subtle architectural crosshair / stipple mark at brightest horizon ridges
              const arm = radius * 1.6;
              const thick = 1.15;
              ctx.rect(cx - arm, cy - thick * 0.5, arm * 2, thick);
              ctx.rect(cx - thick * 0.5, cy - arm, thick, arm * 2);
            }
          }
        }

        ctx.fill();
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
        const elapsedSec = (nowMs - startMs) / 1000;
        drawFrame(elapsedSec);
      }
      rafId = window.requestAnimationFrame(tick);
    };

    const startLoop = () => {
      if (reducedMotionQuery.matches) {
        drawFrame(2.4);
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
    drawFrame(0);

    const resizeObserver = new ResizeObserver(() => {
      resize();
      if (reducedMotionQuery.matches) {
        drawFrame(2.4);
      }
    });
    resizeObserver.observe(canvas);

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        isVisible = Boolean(entry?.isIntersecting);
        if (isVisible) {
          startLoop();
        } else {
          stopLoop();
        }
      },
      { threshold: 0.02 }
    );
    intersectionObserver.observe(canvas);

    const parentFooter = canvas.parentElement;
    const handlePointerMove = (e: PointerEvent) => {
      if (!parentFooter) return;
      const rect = parentFooter.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      pointerRef.current.targetX = Math.max(
        0,
        Math.min(1, (e.clientX - rect.left) / rect.width)
      );
      pointerRef.current.targetY = Math.max(
        0,
        Math.min(1, (e.clientY - rect.top) / rect.height)
      );
    };
    const handlePointerLeave = () => {
      pointerRef.current.targetX = 0.5;
      pointerRef.current.targetY = 0.72;
    };

    parentFooter?.addEventListener('pointermove', handlePointerMove, {
      passive: true,
    });
    parentFooter?.addEventListener('pointerleave', handlePointerLeave, {
      passive: true,
    });

    const handleMotionPrefChange = () => {
      stopLoop();
      startLoop();
    };
    reducedMotionQuery.addEventListener('change', handleMotionPrefChange);

    startLoop();

    return () => {
      stopLoop();
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      parentFooter?.removeEventListener('pointermove', handlePointerMove);
      parentFooter?.removeEventListener('pointerleave', handlePointerLeave);
      reducedMotionQuery.removeEventListener('change', handleMotionPrefChange);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
    >
      <canvas
        ref={canvasRef}
        data-testid="footer-dither-canvas"
        className="h-full w-full opacity-95"
      />
      {/* Top obsidian blend so the border seam stays calm & text stays high-contrast */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#070807] via-[#070807]/45 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#070807]/70 to-transparent" />
    </div>
  );
}
