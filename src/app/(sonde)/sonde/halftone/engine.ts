import type { FieldUniforms, HalftoneVariant } from "./channels";
import { clamp, lerp } from "../motion/math";

const VERTEX_SHADER = `#version 300 es
precision highp float;
in vec2 aPos;
out vec2 vUv;
void main() {
  vUv = aPos * 0.5 + 0.5;
  gl_Position = vec4(aPos, 0.0, 1.0);
}
`;

const FRAGMENT_SHADER = `#version 300 es
precision highp float;

in vec2 vUv;
out vec4 outColor;

uniform vec2 uResolution;
uniform float uTime;
uniform float uPitch;
uniform float uDensity;
uniform float uCobaltMix;
uniform float uDawnLift;
uniform float uSeed;
uniform float uMode;
uniform vec2 uPointer;
uniform float uPointerStrength;
uniform float uScrollShift;

// Registered Sonde palette stops (normalized sRGB):
// Ink, Atmosphere, Silver, Cloud, Surface
const vec3 COL_INK        = vec3(0.0392, 0.0431, 0.0549);
const vec3 COL_ATMOSPHERE = vec3(0.1686, 0.2549, 0.4078);
const vec3 COL_SILVER     = vec3(0.6431, 0.6667, 0.7216);
const vec3 COL_CLOUD      = vec3(0.9373, 0.9255, 0.8784);
const vec3 COL_SURFACE    = vec3(1.0, 1.0, 1.0);

float hash21(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

float valueNoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
  float a = hash21(i);
  float b = hash21(i + vec2(1.0, 0.0));
  float c = hash21(i + vec2(0.0, 1.0));
  float d = hash21(i + vec2(1.0, 1.0));
  return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}

float fbm(vec2 p) {
  float value = 0.0;
  float amp = 0.52;
  mat2 rot = mat2(0.80, -0.60, 0.60, 0.80);
  for (int i = 0; i < 5; i++) {
    value += amp * valueNoise(p);
    p = rot * p * 2.03 + vec2(1.7, 9.2);
    amp *= 0.5;
  }
  return value;
}

float bayer4x4(vec2 cell) {
  int x = int(mod(cell.x, 4.0));
  int y = int(mod(cell.y, 4.0));
  int idx = y * 4 + x;
  if (idx == 0)  return 0.0 / 16.0;
  if (idx == 1)  return 8.0 / 16.0;
  if (idx == 2)  return 2.0 / 16.0;
  if (idx == 3)  return 10.0 / 16.0;
  if (idx == 4)  return 12.0 / 16.0;
  if (idx == 5)  return 4.0 / 16.0;
  if (idx == 6)  return 14.0 / 16.0;
  if (idx == 7)  return 6.0 / 16.0;
  if (idx == 8)  return 3.0 / 16.0;
  if (idx == 9)  return 11.0 / 16.0;
  if (idx == 10) return 1.0 / 16.0;
  if (idx == 11) return 9.0 / 16.0;
  if (idx == 12) return 15.0 / 16.0;
  if (idx == 13) return 7.0 / 16.0;
  if (idx == 14) return 13.0 / 16.0;
  return 5.0 / 16.0;
}

float sampleCloudField(vec2 uv, float t) {
  float aspect = uResolution.x / max(uResolution.y, 1.0);
  // Flip Y so 0 is top of frame and 1 is bottom edge
  float yDown = 1.0 - uv.y;
  vec2 p = vec2((uv.x - 0.5) * aspect, yDown);

  // Gentle pointer atmospheric parting
  vec2 pDiff = vec2((uv.x - uPointer.x) * aspect, yDown - uPointer.y);
  float pDist = length(pDiff);
  float pointerPart = exp(-pDist * pDist * 9.5) * uPointerStrength;
  vec2 warpedP = p + normalize(pDiff + vec2(0.0001)) * pointerPart * 0.11;

  vec2 drift = vec2(t * 0.032 + uSeed * 0.37, -uScrollShift * 0.14);
  float warp = fbm(warpedP * 1.45 + drift * 0.65);
  float primary = fbm(warpedP * 2.15 + vec2(warp * 0.75, -warp * 0.45) + drift);
  float billows = 1.0 - abs(fbm(warpedP * 3.4 - drift * 0.8 + uSeed) * 2.0 - 1.0);
  float cloud = mix(primary, primary * 0.72 + billows * 0.36, 0.55);

  float envelope = 0.0;
  if (uMode < 0.5) {
    // Hero: clear obsidian top ~38%, dramatic cumulus shoulders rising left and right below
    float leftBank = exp(-pow((uv.x - 0.15) * 2.7, 2.0)) * 0.46;
    float rightBank = exp(-pow((uv.x - 0.84) * 2.4, 2.0)) * 0.56;
    float midShoulder = exp(-pow((uv.x - 0.46) * 3.2, 2.0)) * 0.24;
    float riseStart = 0.38 - leftBank * 0.34 - rightBank * 0.44 - uScrollShift * 0.05;
    float vMask = smoothstep(riseStart, 0.96, yDown);
    envelope = vMask * (0.76 + leftBank + rightBank + midShoulder);
  } else if (uMode < 1.5) {
    // Aperture band: bright billowing cloud crests cutting cleanly edge to edge
    float sweep = 0.52 + 0.48 * cos((uv.x * 2.8 + uSeed * 0.42 + t * 0.04) * 3.14159);
    float bandCore = 0.72 + 0.35 * exp(-pow((yDown - 0.52) * 2.0, 2.0));
    envelope = mix(0.45, 1.15, sweep) * bandCore;
  } else if (uMode < 2.5) {
    // Overnight watch: left-to-right midnight cobalt -> dawn ivory progression
    float horizon = smoothstep(0.08, 0.92, yDown);
    float dawnGrad = mix(0.46, 1.12, clamp(uv.x * 0.52 + uDawnLift * 0.88, 0.0, 1.0));
    envelope = horizon * dawnGrad;
  } else {
    // Demo base: soft low cloud horizon along lower 58%
    float vMask = smoothstep(0.32, 0.96, yDown);
    float swell = 0.82 + 0.26 * sin(uv.x * 4.8 + uSeed);
    envelope = vMask * swell;
  }

  float rawLum = cloud * envelope * (0.78 + uDensity * 0.65);
  // Pointer gently clears mist directly under cursor while rim-lighting its edge
  rawLum = rawLum - pointerPart * 0.18 + exp(-pow((pDist - 0.24) * 7.5, 2.0)) * pointerPart * 0.14;
  return clamp(rawLum, 0.0, 1.0);
}

void main() {
  float pitchPx = max(4.0, uPitch);
  vec2 fragCoord = vUv * uResolution;
  vec2 cellIdx = floor(fragCoord / pitchPx);
  vec2 cellCenterPx = (cellIdx + 0.5) * pitchPx;
  vec2 cellUv = cellCenterPx / uResolution;
  vec2 local = (fragCoord - cellCenterPx) / pitchPx;

  float lum = sampleCloudField(cellUv, uTime);
  float bayer = (bayer4x4(cellIdx) - 0.5) * 0.11;
  float screened = clamp(lum + bayer, 0.0, 1.0);

  // Crisp ordered circular halftone screen
  float dotRadius = smoothstep(0.11, 0.94, screened) * 0.52;
  float dist = length(local);
  float aa = max(0.06, 1.1 / pitchPx);
  float dotMask = smoothstep(dotRadius + aa, dotRadius - aa, dist);

  // Palette-faithful atmospheric ramp: obsidian -> midnight cobalt -> silver -> warm ivory -> white
  vec3 cDeep = mix(COL_ATMOSPHERE, COL_SILVER, smoothstep(0.32, 0.70, screened) * (1.0 - uCobaltMix * 0.45));
  vec3 cBright = mix(cDeep, COL_CLOUD, smoothstep(0.56 - uDawnLift * 0.14, 0.87, screened));
  vec3 dotColor = mix(cBright, COL_SURFACE, smoothstep(0.86, 0.98, screened));

  // Subtle midnight-cobalt atmospheric wash behind dense cumulus crests
  vec3 bg = mix(COL_INK, COL_ATMOSPHERE, smoothstep(0.30, 0.92, lum) * (0.28 + uCobaltMix * 0.22));
  vec3 finalCol = mix(bg, dotColor, dotMask);

  outColor = vec4(finalCol, 1.0);
}
`;

function modeToFloat(variant: HalftoneVariant): number {
  switch (variant) {
    case "hero":
      return 0;
    case "aperture":
      return 1;
    case "watch":
      return 2;
    case "demo":
      return 3;
  }
}

export type HalftoneEngineController = {
  setTargetUniforms: (uniforms: FieldUniforms) => void;
  setPointer: (nx: number, ny: number, active: boolean) => void;
  setScrollShift: (value: number) => void;
  setPaused: (paused: boolean) => void;
  resize: () => void;
  dispose: () => void;
};

export function createHalftoneEngine(
  canvas: HTMLCanvasElement,
  variant: HalftoneVariant,
  initialUniforms: FieldUniforms,
  callbacks?: { onContextLost?: () => void; onContextRestored?: () => void },
): HalftoneEngineController | null {
  const gl = canvas.getContext("webgl2", {
    alpha: false,
    antialias: false,
    depth: false,
    stencil: false,
    powerPreference: "low-power",
    preserveDrawingBuffer: false,
  });

  if (!gl) return null;

  const compile = (type: number, source: string): WebGLShader | null => {
    const shader = gl.createShader(type);
    if (!shader) return null;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
      gl.deleteShader(shader);
      return null;
    }
    return shader;
  };

  let program: WebGLProgram | null = null;
  let buffer: WebGLBuffer | null = null;
  let vao: WebGLVertexArrayObject | null = null;
  let locs: Record<string, WebGLUniformLocation | null> = {};

  const buildPipeline = (): boolean => {
    const vs = compile(gl.VERTEX_SHADER, VERTEX_SHADER);
    const fs = compile(gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
    if (!vs || !fs) {
      if (vs) gl.deleteShader(vs);
      if (fs) gl.deleteShader(fs);
      return false;
    }
    const prog = gl.createProgram();
    if (!prog) {
      gl.deleteShader(vs);
      gl.deleteShader(fs);
      return false;
    }
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    gl.deleteShader(vs);
    gl.deleteShader(fs);

    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
      gl.deleteProgram(prog);
      return false;
    }

    program = prog;
    vao = gl.createVertexArray();
    gl.bindVertexArray(vao);

    buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW,
    );

    const posLoc = gl.getAttribLocation(prog, "aPos");
    gl.enableVertexAttribArray(posLoc);
    gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

    locs = {
      uResolution: gl.getUniformLocation(prog, "uResolution"),
      uTime: gl.getUniformLocation(prog, "uTime"),
      uPitch: gl.getUniformLocation(prog, "uPitch"),
      uDensity: gl.getUniformLocation(prog, "uDensity"),
      uCobaltMix: gl.getUniformLocation(prog, "uCobaltMix"),
      uDawnLift: gl.getUniformLocation(prog, "uDawnLift"),
      uSeed: gl.getUniformLocation(prog, "uSeed"),
      uMode: gl.getUniformLocation(prog, "uMode"),
      uPointer: gl.getUniformLocation(prog, "uPointer"),
      uPointerStrength: gl.getUniformLocation(prog, "uPointerStrength"),
      uScrollShift: gl.getUniformLocation(prog, "uScrollShift"),
    };
    return true;
  };

  if (!buildPipeline()) return null;

  let disposed = false;
  let contextLost = false;
  let paused = false;
  let rafId = 0;
  let lastFrame = performance.now();
  let elapsed = 0;
  let dpr = 1;

  const current: FieldUniforms = { ...initialUniforms };
  let target: FieldUniforms = { ...initialUniforms };

  let pointerX = 0.5;
  let pointerY = 0.65;
  let targetPointerX = 0.5;
  let targetPointerY = 0.65;
  let pointerStrength = 0;
  let targetPointerStrength = 0;
  let scrollShift = 0;
  let targetScrollShift = 0;

  const resize = () => {
    if (disposed || contextLost) return;
    dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    const width = Math.max(1, Math.floor(canvas.clientWidth * dpr));
    const height = Math.max(1, Math.floor(canvas.clientHeight * dpr));
    if (canvas.width !== width || canvas.height !== height) {
      canvas.width = width;
      canvas.height = height;
    }
    gl.viewport(0, 0, canvas.width, canvas.height);
  };

  const renderFrame = (now: number) => {
    rafId = 0;
    if (disposed || contextLost || !program) return;

    const dt = clamp((now - lastFrame) / 1000, 0, 0.05);
    lastFrame = now;

    if (!paused) {
      elapsed += dt * Math.max(0.12, current.driftSpeed * 3.8);
    }

    const alpha = 1 - Math.exp(-dt * 6.5);
    current.pitch = lerp(current.pitch, target.pitch, alpha);
    current.density = lerp(current.density, target.density, alpha);
    current.cobaltMix = lerp(current.cobaltMix, target.cobaltMix, alpha);
    current.dawnLift = lerp(current.dawnLift, target.dawnLift, alpha);
    current.seedOffset = lerp(current.seedOffset, target.seedOffset, alpha);
    current.driftSpeed = lerp(current.driftSpeed, target.driftSpeed, alpha);

    pointerX = lerp(pointerX, targetPointerX, alpha);
    pointerY = lerp(pointerY, targetPointerY, alpha);
    pointerStrength = lerp(pointerStrength, targetPointerStrength, alpha);
    scrollShift = lerp(scrollShift, targetScrollShift, alpha);

    gl.useProgram(program);
    gl.bindVertexArray(vao);
    gl.uniform2f(locs.uResolution, canvas.width, canvas.height);
    gl.uniform1f(locs.uTime, elapsed);
    gl.uniform1f(locs.uPitch, current.pitch * dpr);
    gl.uniform1f(locs.uDensity, current.density);
    gl.uniform1f(locs.uCobaltMix, current.cobaltMix);
    gl.uniform1f(locs.uDawnLift, current.dawnLift);
    gl.uniform1f(locs.uSeed, current.seedOffset);
    gl.uniform1f(locs.uMode, modeToFloat(variant));
    gl.uniform2f(locs.uPointer, pointerX, pointerY);
    gl.uniform1f(locs.uPointerStrength, pointerStrength);
    gl.uniform1f(locs.uScrollShift, scrollShift);
    gl.drawArrays(gl.TRIANGLES, 0, 6);

    const settling =
      Math.abs(current.pitch - target.pitch) > 0.02 ||
      Math.abs(current.dawnLift - target.dawnLift) > 0.004 ||
      Math.abs(current.seedOffset - target.seedOffset) > 0.01 ||
      Math.abs(pointerStrength - targetPointerStrength) > 0.005;

    if (!paused || settling) {
      rafId = window.requestAnimationFrame(renderFrame);
    }
  };

  const kick = () => {
    if (disposed || contextLost || rafId) return;
    lastFrame = performance.now();
    rafId = window.requestAnimationFrame(renderFrame);
  };

  const onContextLost = (e: Event) => {
    e.preventDefault();
    contextLost = true;
    if (rafId) {
      window.cancelAnimationFrame(rafId);
      rafId = 0;
    }
    callbacks?.onContextLost?.();
  };

  const onContextRestored = () => {
    contextLost = false;
    if (buildPipeline()) {
      resize();
      callbacks?.onContextRestored?.();
      kick();
    }
  };

  canvas.addEventListener("webglcontextlost", onContextLost);
  canvas.addEventListener("webglcontextrestored", onContextRestored);

  resize();
  kick();

  return {
    setTargetUniforms(u) {
      target = { ...u };
      kick();
    },
    setPointer(nx, ny, active) {
      targetPointerX = clamp(nx, 0, 1);
      targetPointerY = clamp(ny, 0, 1);
      targetPointerStrength = active ? 1 : 0;
      kick();
    },
    setScrollShift(value) {
      targetScrollShift = clamp(value, 0, 1);
      kick();
    },
    setPaused(nextPaused) {
      paused = nextPaused;
      if (!paused) kick();
    },
    resize() {
      resize();
      kick();
    },
    dispose() {
      disposed = true;
      if (rafId) window.cancelAnimationFrame(rafId);
      canvas.removeEventListener("webglcontextlost", onContextLost);
      canvas.removeEventListener("webglcontextrestored", onContextRestored);
      if (buffer) gl.deleteBuffer(buffer);
      if (vao) gl.deleteVertexArray(vao);
      if (program) gl.deleteProgram(program);
    },
  };
}
