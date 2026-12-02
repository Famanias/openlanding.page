'use client';

import React, { useEffect, useRef } from 'react';
import {
  HERO_WAVE_RIBBONS,
  REDUCED_MOTION_WAVE_TIME,
  clampWaveDpr,
  evaluateHorizontalEnvelope,
  evaluateWaveRibbonY,
  stepDampedValue,
} from '../lib/hero-wave-math';

interface HeroWaveBackdropProps {
  /** Intensifies wave velocity and luminous crest bloom during active local inference streaming. */
  isActive?: boolean;
  /** Incremented when an inference pass finishes to trigger a subtle harmonic surge. */
  pulseKey?: number;
}

const VERTEX_SHADER_SOURCE = `
attribute vec2 a_position;
void main() {
  gl_Position = vec4(a_position, 0.0, 1.0);
}
`;

const FRAGMENT_SHADER_SOURCE = `
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif

uniform vec2 u_resolution;
uniform float u_time;
uniform float u_energy;
uniform vec2 u_pointer;

float hash21(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

float valueNoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  float a = hash21(i);
  float b = hash21(i + vec2(1.0, 0.0));
  float c = hash21(i + vec2(0.0, 1.0));
  float d = hash21(i + vec2(1.0, 1.0));
  return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}

float fbm(vec2 p) {
  float value = 0.0;
  float amp = 0.5;
  mat2 rot = mat2(0.82, 0.57, -0.57, 0.82);
  for (int i = 0; i < 3; i++) {
    value += amp * valueNoise(p);
    p = rot * p * 2.03 + vec2(11.3, 7.1);
    amp *= 0.5;
  }
  return value;
}

/**
 * Computes an optical silk wave ribbon with a crisp glowing upper crest
 * and a translucent illuminated body trailing below or above it.
 */
vec3 computeSilkWave(
  float ax,
  float y,
  float t,
  float baseY,
  float freq,
  float speed,
  float phase,
  float amp,
  float sharpRim,
  float softSkirt,
  float skirtDir,
  float warp
) {
  float wave =
    sin(ax * freq - t * speed + phase) * 0.56 +
    sin(ax * freq * 1.72 + t * speed * 0.64 + phase * 1.45) * 0.28 +
    cos(ax * freq * 0.62 - t * speed * 1.18 - phase * 0.7) * 0.16;

  float crestY = baseY + (wave + warp * 0.42) * amp;
  float signedD = (y - crestY) * skirtDir;

  float crestCore = exp(-abs(signedD) * (sharpRim * 2.35));
  float bodyGlow = signedD >= 0.0
    ? exp(-signedD * sharpRim)
    : exp(signedD * softSkirt);
  float wideBloom = exp(-abs(signedD) * (softSkirt * 0.55));

  return vec3(crestCore, bodyGlow, wideBloom);
}

void main() {
  vec2 uv = gl_FragCoord.xy / max(u_resolution, vec2(1.0));
  float x = (uv.x - 0.5) * 2.0;
  float y = (uv.y - 0.5) * 2.0;

  float aspect = clamp(u_resolution.x / max(u_resolution.y, 1.0), 1.0, 3.6);
  float ax = x * aspect * 0.56;

  float energy = clamp(u_energy, 0.0, 1.0);
  float t = u_time;

  // Subtle pointer drift on desktop without breaking symmetry at rest
  float ptrX = u_pointer.x * 0.16;
  float ptrY = u_pointer.y * 0.07;

  // Delicate vertical fluted-glass refraction shimmer that lets waves glide smoothly underneath
  float fluteRib = sin((ax + ptrX * 0.3) * 8.5 - t * 0.16);
  float refractedAx = ax + ptrX + fluteRib * 0.020;

  // Low-frequency organic liquid domain warp
  float warpA = fbm(vec2(refractedAx * 0.54 - t * 0.16, y * 1.0 + t * 0.06)) - 0.5;
  float warpB = fbm(vec2(refractedAx * 0.82 + t * 0.12, y * 0.85 - t * 0.06)) - 0.5;

  // Slightly fuller vertical amplitude on narrow/mobile screens so waves clearly crest above & below the command box
  float narrowBoost = 1.0 + (1.0 - smoothstep(1.0, 2.2, aspect)) * 0.28;
  float ampLift = (1.0 + energy * 0.18) * narrowBoost;
  float yShifted = y - ptrY * 0.45;

  // 1. Deep midnight-cobalt undercurrent swell (broad sweeping horizon tide)
  vec3 w1 = computeSilkWave(
    refractedAx, yShifted, t,
    0.14, 1.12, 0.46, 0.35, 0.40 * ampLift,
    4.6, 1.85, 1.0, warpA
  );

  // 2. Primary electric-sapphire silk wave (sweeping left-to-right)
  vec3 w2 = computeSilkWave(
    refractedAx, yShifted, t,
    -0.01, 1.48, 0.70, 1.70, 0.34 * ampLift,
    6.8, 2.65, 1.0, warpA * 0.85 + warpB * 0.35
  );

  // 3. Counter-flowing liquid wave creating luminous crest interference nodes
  vec3 w3 = computeSilkWave(
    refractedAx, yShifted, t,
    -0.12, 1.84, -0.56, 3.05, 0.30 * ampLift,
    7.6, 2.95, -1.0, warpB
  );

  // 4. Crisp upper steel-sky crest ribbon
  vec3 w4 = computeSilkWave(
    refractedAx, yShifted, t,
    0.08, 2.24, 0.92, 4.45, 0.25 * ampLift,
    11.5, 4.1, 1.0, warpA * 0.65 - warpB * 0.45
  );

  // 5. Fine incandescent caustic filament weaving across the lower & upper crest
  vec3 w5 = computeSilkWave(
    refractedAx, yShifted, t,
    -0.09, 2.68, -0.82, 5.55, 0.21 * ampLift,
    14.5, 5.2, -1.0, warpB * 0.75
  );

  // Talus optical palette (deep cobalt -> sapphire -> steel sky -> ice-white crests)
  vec3 deepCobalt  = vec3(0.062, 0.172, 0.520);
  vec3 talusCobalt = vec3(0.145, 0.388, 0.922);
  vec3 steelSky    = vec3(0.376, 0.647, 0.980);
  vec3 iceCrest    = vec3(0.878, 0.949, 0.996);

  vec3 waveLight = vec3(0.0);

  // Atmospheric deep-cobalt underglow
  waveLight += deepCobalt * (w1.z * 0.74 + w2.z * 0.58 + w3.z * 0.50);

  // Luminous sapphire silk sheets
  waveLight += talusCobalt * (w1.y * 0.44 + w2.y * 0.70 + w3.y * 0.60 + w4.z * 0.38);

  // Steel-sky upper wave ridges & intersecting caustic nodes
  float intersectionGlow = (w2.y * w3.y + w4.y * w5.y) * 1.05;
  waveLight += steelSky * (w2.x * 0.40 + w3.x * 0.34 + w4.y * 0.62 + w5.y * 0.50 + intersectionGlow * 0.60);

  // Crisp ice-white specular filaments along wave crests
  float crestSpec = w2.x * 0.26 + w4.x * 0.66 + w5.x * 0.56 + intersectionGlow * 0.45;
  waveLight += iceCrest * crestSpec * (0.90 + energy * 0.32);

  // Subtle volumetric fluted light-curtain reflections along the left & right console shoulders
  float shoulderMask = exp(-pow((abs(x) - 0.44) / 0.30, 2.0));
  float curtainWave = 0.5 + 0.5 * sin(refractedAx * 4.8 - t * 0.58 + warpA * 2.2);
  float curtainRibs = 0.50 + 0.50 * pow(0.5 + 0.5 * fluteRib, 1.6);
  float curtainVert = exp(-y * y * 1.55);
  float curtainIntensity = shoulderMask * curtainVert * curtainRibs * (0.26 + 0.40 * curtainWave);
  waveLight += mix(talusCobalt, iceCrest, 0.38 + 0.28 * curtainWave) * curtainIntensity * (0.64 + energy * 0.26);

  // Soft wide horizon halo hugging the central command console
  float consoleHalo = exp(-(x * x * 1.05 + y * y * 2.4)) * (0.34 + energy * 0.16);
  waveLight += mix(deepCobalt, talusCobalt, 0.55) * consoleHalo;

  // Smooth stage framing envelope: vanishes cleanly to exact 0.0 before every canvas border
  float envY = smoothstep(1.0, 0.26, abs(y)) * smoothstep(0.98, 0.10, abs(y));
  float envX = smoothstep(1.0, 0.08, abs(x));
  float shoulderEmphasis = 0.84 + 0.34 * shoulderMask;
  float envelope = envY * envX * shoulderEmphasis;

  waveLight *= envelope;

  // Soft filmic highlight compression to preserve silky cobalt-to-ice-white transitions
  vec3 mapped = 1.0 - exp(-waveLight * (1.20 + energy * 0.18));

  // Subtle triangular micro-dither where light is present to eliminate 8-bit dark-blue banding
  float lum = max(mapped.r, max(mapped.g, mapped.b));
  float dither = step(0.004, lum) * ((hash21(gl_FragCoord.xy + fract(t * 7.13)) - 0.5) / 255.0);
  vec3 color = clamp(mapped + dither, 0.0, 1.0);

  // Output valid premultiplied alpha so dark borders are 100% transparent over #05070A
  float alpha = clamp(max(color.r, max(color.g, color.b)), 0.0, 1.0);
  gl_FragColor = vec4(color, alpha);
}
`;

function compileShader(
  gl: WebGLRenderingContext,
  type: number,
  source: string
): WebGLShader | null {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

function drawCanvas2DFallback(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  time: number,
  energy: number,
  pointerX: number
) {
  ctx.save();
  ctx.clearRect(0, 0, width, height);

  // Soft ambient cobalt shoulder bloom
  const shoulderOffset = width * 0.24;
  const shoulderRadius = Math.max(width * 0.32, height * 0.55);
  for (const dir of [-1, 1]) {
    const cx = width * 0.5 + dir * shoulderOffset + pointerX * width * 0.03;
    const cy = height * 0.5;
    const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, shoulderRadius);
    grad.addColorStop(0, `rgba(96, 165, 250, ${0.34 + energy * 0.12})`);
    grad.addColorStop(0.45, `rgba(37, 99, 235, ${0.26 + energy * 0.08})`);
    grad.addColorStop(1, 'rgba(37, 99, 235, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, width, height);
  }

  // Flowing blue silk ribbons using additive blending
  ctx.globalCompositeOperation = 'lighter';
  const segments = 72;

  for (const ribbon of HERO_WAVE_RIBBONS) {
    const bandHalfHeight = ribbon.thickness * height * 0.42;

    ctx.beginPath();
    for (let i = 0; i <= segments; i += 1) {
      const u = i / segments;
      const xNorm = u * 2 - 1;
      const px = u * width;
      const yNorm = evaluateWaveRibbonY(ribbon, xNorm + pointerX * 0.08, time, energy);
      const py = height * (0.5 + yNorm * 0.46);
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }

    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    // Outer cobalt bloom stroke
    ctx.strokeStyle = ribbon.color;
    ctx.lineWidth = bandHalfHeight;
    ctx.globalAlpha = ribbon.opacity * (0.44 + energy * 0.12);
    ctx.stroke();

    // Inner bright ice-blue crest filament
    ctx.strokeStyle = ribbon.coreColor;
    ctx.lineWidth = Math.max(1.5, bandHalfHeight * 0.18);
    ctx.globalAlpha = ribbon.opacity * (0.82 + energy * 0.16);
    ctx.stroke();
  }

  // Modulate subtle vertical optical ribs softly over the stage
  const ribCount = 16;
  ctx.globalCompositeOperation = 'screen';
  ctx.globalAlpha = 1;
  for (let i = 0; i < ribCount; i += 1) {
    const u = (i + 0.5) / ribCount;
    const xNorm = u * 2 - 1;
    const env = evaluateHorizontalEnvelope(xNorm);
    const shimmer = 0.5 + 0.5 * Math.sin(u * Math.PI * 5 - time * 0.75);
    const ribX = u * width;
    const ribWidth = (width / ribCount) * 0.9;
    const ribGrad = ctx.createLinearGradient(ribX - ribWidth * 0.5, 0, ribX + ribWidth * 0.5, 0);
    ribGrad.addColorStop(0, 'rgba(147, 197, 253, 0)');
    ribGrad.addColorStop(0.5, `rgba(147, 197, 253, ${env * shimmer * 0.08})`);
    ribGrad.addColorStop(1, 'rgba(147, 197, 253, 0)');
    ctx.fillStyle = ribGrad;
    ctx.fillRect(ribX - ribWidth * 0.5, 0, ribWidth, height);
  }

  // Seamless transparent alpha edge feathering (zero dark seam over #05070A)
  ctx.globalCompositeOperation = 'destination-in';
  const vertMask = ctx.createLinearGradient(0, 0, 0, height);
  vertMask.addColorStop(0, 'rgba(0, 0, 0, 0)');
  vertMask.addColorStop(0.24, 'rgba(0, 0, 0, 1)');
  vertMask.addColorStop(0.76, 'rgba(0, 0, 0, 1)');
  vertMask.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = vertMask;
  ctx.fillRect(0, 0, width, height);

  const horizMask = ctx.createLinearGradient(0, 0, width, 0);
  horizMask.addColorStop(0, 'rgba(0, 0, 0, 0)');
  horizMask.addColorStop(0.14, 'rgba(0, 0, 0, 1)');
  horizMask.addColorStop(0.86, 'rgba(0, 0, 0, 1)');
  horizMask.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = horizMask;
  ctx.fillRect(0, 0, width, height);

  ctx.restore();
}

export function HeroWaveBackdrop({
  isActive = false,
  pulseKey = 0,
}: HeroWaveBackdropProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const activeRef = useRef(isActive);
  const pulseBoostRef = useRef(0);

  useEffect(() => {
    activeRef.current = isActive;
  }, [isActive]);

  useEffect(() => {
    if (pulseKey > 0) {
      pulseBoostRef.current = 1;
    }
  }, [pulseKey]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const finePointerQuery = window.matchMedia('(pointer: fine)');

    const gl = canvas.getContext('webgl', {
      alpha: true,
      antialias: false,
      depth: false,
      stencil: false,
      premultipliedAlpha: true,
      powerPreference: 'high-performance',
      preserveDrawingBuffer: false,
    });

    let rendererMode: 'webgl' | 'canvas2d' = 'canvas2d';
    let program: WebGLProgram | null = null;
    let vertexShader: WebGLShader | null = null;
    let fragmentShader: WebGLShader | null = null;
    let buffer: WebGLBuffer | null = null;
    let uResolution: WebGLUniformLocation | null = null;
    let uTime: WebGLUniformLocation | null = null;
    let uEnergy: WebGLUniformLocation | null = null;
    let uPointer: WebGLUniformLocation | null = null;
    let ctx2d: CanvasRenderingContext2D | null = null;

    if (gl) {
      vertexShader = compileShader(gl, gl.VERTEX_SHADER, VERTEX_SHADER_SOURCE);
      fragmentShader = compileShader(gl, gl.FRAGMENT_SHADER, FRAGMENT_SHADER_SOURCE);
      program = gl.createProgram();
      buffer = gl.createBuffer();

      if (vertexShader && fragmentShader && program && buffer) {
        gl.attachShader(program, vertexShader);
        gl.attachShader(program, fragmentShader);
        gl.linkProgram(program);

        if (gl.getProgramParameter(program, gl.LINK_STATUS)) {
          gl.useProgram(program);
          gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
          gl.bufferData(
            gl.ARRAY_BUFFER,
            new Float32Array([-1, -1, 3, -1, -1, 3]),
            gl.STATIC_DRAW
          );

          const positionLoc = gl.getAttribLocation(program, 'a_position');
          gl.enableVertexAttribArray(positionLoc);
          gl.vertexAttribPointer(positionLoc, 2, gl.FLOAT, false, 0, 0);

          uResolution = gl.getUniformLocation(program, 'u_resolution');
          uTime = gl.getUniformLocation(program, 'u_time');
          uEnergy = gl.getUniformLocation(program, 'u_energy');
          uPointer = gl.getUniformLocation(program, 'u_pointer');
          rendererMode = 'webgl';
        }
      }
    }

    if (rendererMode !== 'webgl') {
      ctx2d = canvas.getContext('2d', { alpha: true });
      if (!ctx2d) return;
    }

    canvas.dataset.renderer = rendererMode;

    let rafId = 0;
    let isVisible = true;
    let lastTimestamp: number | null = null;
    let waveTime = REDUCED_MOTION_WAVE_TIME;
    let currentEnergy = 0;
    let pointerX = 0;
    let pointerY = 0;
    let targetPointerX = 0;
    let targetPointerY = 0;

    const renderFrame = (renderTime: number, energyValue: number, px: number, py: number) => {
      if (canvas.width < 1 || canvas.height < 1) return;

      if (rendererMode === 'webgl' && gl && program) {
        if (gl.isContextLost()) return;
        gl.viewport(0, 0, canvas.width, canvas.height);
        gl.clearColor(0, 0, 0, 0);
        gl.clear(gl.COLOR_BUFFER_BIT);
        gl.useProgram(program);
        if (uResolution) gl.uniform2f(uResolution, canvas.width, canvas.height);
        if (uTime) gl.uniform1f(uTime, renderTime);
        if (uEnergy) gl.uniform1f(uEnergy, energyValue);
        if (uPointer) gl.uniform2f(uPointer, px, py);
        gl.drawArrays(gl.TRIANGLES, 0, 3);
      } else if (ctx2d) {
        drawCanvas2DFallback(ctx2d, canvas.width, canvas.height, renderTime, energyValue, px);
      }
    };

    const resize = () => {
      const rect = container.getBoundingClientRect();
      const dpr = clampWaveDpr(window.devicePixelRatio || 1);
      const nextWidth = Math.max(1, Math.round(rect.width * dpr));
      const nextHeight = Math.max(1, Math.round(rect.height * dpr));
      if (canvas.width !== nextWidth || canvas.height !== nextHeight) {
        canvas.width = nextWidth;
        canvas.height = nextHeight;
      }
      renderFrame(
        reducedMotionQuery.matches ? REDUCED_MOTION_WAVE_TIME : waveTime,
        reducedMotionQuery.matches ? 0 : currentEnergy,
        reducedMotionQuery.matches ? 0 : pointerX,
        reducedMotionQuery.matches ? 0 : pointerY
      );
    };

    const tick = (now: number) => {
      if (!isVisible || document.hidden || reducedMotionQuery.matches) {
        rafId = 0;
        lastTimestamp = null;
        return;
      }

      const dt = lastTimestamp === null ? 0.016 : Math.min((now - lastTimestamp) / 1000, 0.1);
      lastTimestamp = now;

      pulseBoostRef.current = stepDampedValue(pulseBoostRef.current, 0, 2.2, dt);
      const targetEnergy = activeRef.current
        ? 1
        : Math.min(1, pulseBoostRef.current * 0.85);
      currentEnergy = stepDampedValue(currentEnergy, targetEnergy, 4.5, dt);

      pointerX = stepDampedValue(pointerX, targetPointerX, 3.2, dt);
      pointerY = stepDampedValue(pointerY, targetPointerY, 3.2, dt);

      const speedMultiplier = 1 + currentEnergy * 0.65;
      waveTime += dt * speedMultiplier;

      renderFrame(waveTime, currentEnergy, pointerX, pointerY);
      rafId = window.requestAnimationFrame(tick);
    };

    const syncLoop = () => {
      if (reducedMotionQuery.matches) {
        if (rafId) {
          window.cancelAnimationFrame(rafId);
          rafId = 0;
        }
        lastTimestamp = null;
        renderFrame(REDUCED_MOTION_WAVE_TIME, 0, 0, 0);
        return;
      }

      if (isVisible && !document.hidden) {
        if (!rafId) {
          lastTimestamp = null;
          rafId = window.requestAnimationFrame(tick);
        }
      } else if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
        lastTimestamp = null;
      }
    };

    const handlePointerMove = (event: PointerEvent) => {
      if (!finePointerQuery.matches || reducedMotionQuery.matches) return;
      const rect = container.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      const normX = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      const normY = ((event.clientY - rect.top) / rect.height) * 2 - 1;
      targetPointerX = Math.max(-1, Math.min(1, normX));
      targetPointerY = Math.max(-1, Math.min(1, -normY));
    };

    const handlePointerLeave = () => {
      targetPointerX = 0;
      targetPointerY = 0;
    };

    const handleContextLost = (event: Event) => {
      event.preventDefault();
      if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    const intersectionObserver = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry ? entry.isIntersecting : true;
        syncLoop();
      },
      { threshold: 0.01 }
    );

    const resizeObserver = new ResizeObserver(resize);

    resize();
    intersectionObserver.observe(container);
    resizeObserver.observe(container);
    document.addEventListener('visibilitychange', syncLoop);
    reducedMotionQuery.addEventListener('change', syncLoop);
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    document.addEventListener('pointerleave', handlePointerLeave);
    canvas.addEventListener('webglcontextlost', handleContextLost);

    syncLoop();

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      intersectionObserver.disconnect();
      resizeObserver.disconnect();
      document.removeEventListener('visibilitychange', syncLoop);
      reducedMotionQuery.removeEventListener('change', syncLoop);
      window.removeEventListener('pointermove', handlePointerMove);
      document.removeEventListener('pointerleave', handlePointerLeave);
      canvas.removeEventListener('webglcontextlost', handleContextLost);

      if (gl && rendererMode === 'webgl') {
        if (buffer) gl.deleteBuffer(buffer);
        if (program) gl.deleteProgram(program);
        if (vertexShader) gl.deleteShader(vertexShader);
        if (fragmentShader) gl.deleteShader(fragmentShader);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {/* SSR-safe instant deep-cobalt base halo so first paint is never blank */}
      <div
        className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-[300px]"
        style={{
          background:
            'radial-gradient(60% 48% at 50% 50%, rgba(37,99,235,0.22) 0%, rgba(30,58,138,0.14) 50%, rgba(5,7,10,0) 85%)',
        }}
      />

      {/* Procedural real-time WebGL (with Canvas 2D fallback) moving blue optical waves */}
      <canvas
        ref={canvasRef}
        data-testid="hero-wave-canvas"
        aria-hidden="true"
        className="absolute inset-0 h-full w-full block"
      />
    </div>
  );
}
