'use client';

import { useEffect, useRef } from 'react';
import { useReducedMotion } from 'motion/react';
import { addHostScrollListener } from '../lib/hostScroll';
import {
  createParticleField,
  resolveBackgroundZone,
  type AmbientParticleSpec,
  type SectionBoundaries,
} from '../lib/motion-physics';

/**
 * True background layer (fixed z-0) sitting strictly behind all photography,
 * interactive chambers, cards, and typography. Paints exact obsidian/stone/sand
 * backdrop bands synced to section positions and drifts molten bronze embers
 * in dark zones and notched sakura petals in sunlit stone zones.
 */
export default function LiveAtmosphere() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize, { passive: true });

    const readBounds = (): SectionBoundaries => {
      const patinaEl = document.getElementById('patina');
      const proofEl = document.getElementById('proof');
      const inquireEl = document.getElementById('inquire');
      return {
        stoneStartY: patinaEl ? patinaEl.getBoundingClientRect().top : height * 3,
        sandStartY: proofEl ? proofEl.getBoundingClientRect().top : height * 5,
        darkResumeY: inquireEl ? inquireEl.getBoundingClientRect().top : height * 6,
      };
    };

    const drawBands = (bounds: SectionBoundaries) => {
      // Base volcanic obsidian canvas
      ctx.fillStyle = '#0c0b0a';
      ctx.fillRect(0, 0, width, height);

      // Warm gallery limestone band (#patina + #archive)
      const stoneTop = Math.max(0, bounds.stoneStartY);
      const stoneBottom = Math.min(height, bounds.sandStartY);
      if (stoneBottom > stoneTop) {
        ctx.fillStyle = '#f3f0ea';
        ctx.fillRect(0, stoneTop, width, stoneBottom - stoneTop);
      }

      // Archival sand band (#proof)
      const sandTop = Math.max(0, bounds.sandStartY);
      const sandBottom = Math.min(height, bounds.darkResumeY);
      if (sandBottom > sandTop) {
        ctx.fillStyle = '#eae5db';
        ctx.fillRect(0, sandTop, width, sandBottom - sandTop);
      }
    };

    if (prefersReducedMotion) {
      const drawStatic = () => drawBands(readBounds());
      drawStatic();
      const removeScroll = addHostScrollListener(drawStatic, { passive: true });
      window.addEventListener('resize', drawStatic, { passive: true });
      return () => {
        removeScroll();
        window.removeEventListener('resize', drawStatic);
      };
    }

    const particleCount = width < 768 ? 22 : 46;
    const particles: AmbientParticleSpec[] = createParticleField(
      particleCount,
      width,
      height
    );

    const pointer = { x: width * 0.5, y: height * 0.5, vx: 0 };
    const onPointerMove = (e: PointerEvent) => {
      pointer.vx = Math.max(-22, Math.min(22, (e.clientX - pointer.x) * 0.12));
      pointer.x = e.clientX;
      pointer.y = e.clientY;
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    let rafId = 0;
    let lastTime = performance.now();
    let elapsed = 0;

    const renderFrame = (now: number) => {
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;
      elapsed += dt;
      pointer.vx *= 0.94;

      const bounds = readBounds();
      drawBands(bounds);

      for (const p of particles) {
        const zone = resolveBackgroundZone(p.y, bounds);
        const isStone = zone === 'stone' || zone === 'sand';
        const driftDir = isStone ? 1 : -0.45;
        const sway = Math.sin(elapsed * 0.85 + p.swayPhase) * p.swayAmp;

        p.x += (p.vx + sway * 0.34 + pointer.vx * 0.4 * p.depth) * dt;
        p.y += p.vy * p.depth * driftDir * dt;
        p.rotation += p.spin * (isStone ? 1.15 : 0.45) * dt;

        if (p.x < -30) p.x = width + 24;
        if (p.x > width + 30) p.x = -24;
        if (p.y < -30) p.y = height + 24;
        if (p.y > height + 30) p.y = -24;

        const baseAlpha =
          (0.32 + p.depth * 0.46) * (0.76 + Math.sin(elapsed * 1.9 + p.swayPhase) * 0.24);

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation);

        if (!isStone) {
          // Molten bronze ember floating gently in obsidian open canvas
          const r = p.size * 0.48;
          const glow = ctx.createRadialGradient(0, 0, 0, 0, 0, r * 3.4);
          glow.addColorStop(0, `rgba(255, 198, 128, ${baseAlpha * 0.85})`);
          glow.addColorStop(0.45, `rgba(196, 106, 43, ${baseAlpha * 0.48})`);
          glow.addColorStop(1, 'rgba(196, 106, 43, 0)');
          ctx.fillStyle = glow;
          ctx.beginPath();
          ctx.arc(0, 0, r * 3.4, 0, Math.PI * 2);
          ctx.fill();

          ctx.fillStyle = `rgba(255, 224, 178, ${baseAlpha * 0.92})`;
          ctx.beginPath();
          ctx.ellipse(0, 0, r * 1.15, r * 0.62, 0, 0, Math.PI * 2);
          ctx.fill();
        } else {
          // Delicate notched sakura petal drifting behind limestone & sand content
          const w = p.size * 2.15;
          const h = p.size * 1.24;
          ctx.scale(1, 0.58 + Math.abs(Math.cos(elapsed * 1.1 + p.swayPhase)) * 0.42);
          ctx.beginPath();
          ctx.moveTo(0, -h * 0.65);
          ctx.bezierCurveTo(w * 0.55, -h * 1.15, w * 1.15, -h * 0.15, 0, h * 0.98);
          ctx.bezierCurveTo(-w * 1.15, -h * 0.15, -w * 0.55, -h * 1.15, 0, -h * 0.65);
          ctx.closePath();

          const petalAlpha = Math.min(0.88, baseAlpha * 1.15);
          const petalGrad = ctx.createLinearGradient(0, -h, 0, h);
          petalGrad.addColorStop(0, `rgba(244, 206, 200, ${petalAlpha})`);
          petalGrad.addColorStop(0.55, `rgba(222, 162, 155, ${petalAlpha})`);
          petalGrad.addColorStop(1, `rgba(176, 108, 102, ${petalAlpha * 0.92})`);
          ctx.fillStyle = petalGrad;
          ctx.fill();

          ctx.strokeStyle = `rgba(128, 72, 68, ${petalAlpha * 0.36})`;
          ctx.lineWidth = 0.7;
          ctx.stroke();
        }

        ctx.restore();
      }

      rafId = requestAnimationFrame(renderFrame);
    };

    rafId = requestAnimationFrame(renderFrame);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointerMove);
    };
  }, [prefersReducedMotion]);

  return (
    <canvas
      ref={canvasRef}
      data-testid="live-atmosphere"
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0"
    />
  );
}
