// Layer A: Sky, monumental vermilion sun, procedural print grain, and drifting organic FBM cloud bands.
// Uses a lightweight WebGL GLSL fragment shader with automatic Canvas 2D fallback if WebGL is unavailable
// or if software rendering needs to stay ultra-lightweight.

import { IntroProgress } from './introTimeline';
import { PALETTE, rgba, SCENE_HEIGHT, SCENE_WIDTH, ViewportTransform } from './palette';

const VERT_SRC = `
attribute vec2 aPos;
varying vec2 vUv;
void main() {
  vUv = aPos * 0.5 + 0.5;
  gl_Position = vec4(aPos, 0.0, 1.0);
}
`;

const FRAG_SRC = `
precision mediump float;
varying vec2 vUv;

uniform vec2 uResolution;
uniform vec4 uViewport; // offsetX, offsetY, scale, time
uniform vec4 uIntro;    // sunStroke, sunFill, cloudsReveal, blueprintAlpha
uniform vec2 uPointer;  // -1..1

float hash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  float a = hash(i);
  float b = hash(i + vec2(1.0, 0.0));
  float c = hash(i + vec2(0.0, 1.0));
  float d = hash(i + vec2(1.0, 1.0));
  return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}

float fbm(vec2 p) {
  float v = 0.0;
  float amp = 0.52;
  for (int i = 0; i < 4; i++) {
    v += amp * noise(p);
    p = p * 2.04 + vec2(13.7, 7.3);
    amp *= 0.5;
  }
  return v;
}

void main() {
  // Convert pixel coordinate (top-down CSS space) into canonical 1920x1080 scene space
  vec2 cssPx = vec2(vUv.x * uResolution.x, (1.0 - vUv.y) * uResolution.y);
  vec2 scene = (cssPx - uViewport.xy) / uViewport.z;
  vec2 sn = scene / vec2(1920.0, 1080.0);

  float time = uViewport.w;
  float sunStroke = uIntro.x;
  float sunFill = uIntro.y;
  float cloudsReveal = uIntro.z;

  // Sky base: warm parchment transitioning smoothly to atmospheric amber/peach at horizon
  vec3 parchment = vec3(0.953, 0.898, 0.761); // #F3E5C2
  vec3 warmCream = vec3(0.933, 0.843, 0.678); // #EED7AD
  vec3 peachHaze = vec3(0.894, 0.659, 0.439); // #E4A870
  vec3 amberLow  = vec3(0.851, 0.545, 0.306); // #D98B4E

  float h = clamp(sn.y, 0.0, 1.0);
  vec3 col = mix(parchment, warmCream, smoothstep(0.05, 0.36, h));
  col = mix(col, peachHaze, smoothstep(0.32, 0.60, h));
  col = mix(col, amberLow, smoothstep(0.56, 0.88, h));

  // Subtle radial solar atmosphere glow around upper-center sun
  vec2 sunCenter = vec2(960.0 - uPointer.x * 10.0, 336.0 - uPointer.y * 6.0);
  float sunRadius = 248.0;
  vec2 dSun = scene - sunCenter;
  float dist = length(dSun);

  float halo = exp(-dist / 420.0) * 0.22 * sunFill;
  col = mix(col, vec3(0.95, 0.69, 0.43), halo);

  // Monumental vermilion sun disc with subtle print grain & vertical warm gradient
  float aa = 2.2;
  float discMask = 1.0 - smoothstep(sunRadius - aa, sunRadius + aa, dist);
  vec3 vermilionTop = vec3(0.906, 0.278, 0.114); // #E7471D
  vec3 vermilionBot = vec3(0.835, 0.243, 0.102); // #D53E1A
  float sunGrad = clamp((scene.y - (sunCenter.y - sunRadius)) / (sunRadius * 2.0), 0.0, 1.0);
  vec3 sunCol = mix(vermilionTop, vermilionBot, sunGrad);

  // Organic screen-print paper grain on the sun surface
  float sunGrain = noise(scene * 0.11) * 0.06 + noise(scene * 0.38) * 0.04;
  sunCol -= vec3(sunGrain * 0.8, sunGrain * 0.5, sunGrain * 0.3);

  // Progressive ink fill during Phase 1 (rises smoothly from bottom of sun)
  float fillReveal = smoothstep(0.0, 1.0, sunFill);
  col = mix(col, sunCol, discMask * fillReveal);

  // Phase 1 architectural compass ink outline of sun circle
  float angle = atan(dSun.y, dSun.x);
  float normAngle = (angle + 3.14159265) / 6.2831853;
  float ring = (1.0 - smoothstep(1.2, 3.2, abs(dist - sunRadius))) * step(normAngle, sunStroke);
  float ringFade = 1.0 - smoothstep(0.65, 1.0, sunFill) * 0.82;
  col = mix(col, vec3(0.42, 0.17, 0.11), ring * ringFade * 0.85);

  // Organic drifting cloud bands partially obscuring the lower third of the sun
  if (cloudsReveal > 0.01) {
    vec2 cUv1 = vec2(sn.x * 4.8 - time * 0.014 + uPointer.x * 0.025, sn.y * 6.2);
    float n1 = fbm(cUv1);
    float band1Top = 0.27 + n1 * 0.11 + sin(sn.x * 5.2 - time * 0.04) * 0.02;
    float band1Mask = smoothstep(band1Top - 0.014, band1Top + 0.012, sn.y)
                    * (1.0 - smoothstep(0.46, 0.58, sn.y));

    vec2 cUv2 = vec2(sn.x * 6.2 + time * 0.011 + 3.1 - uPointer.x * 0.02, sn.y * 7.8);
    float n2 = fbm(cUv2);
    float band2Top = 0.33 + n2 * 0.105 + cos(sn.x * 6.8 + time * 0.03) * 0.018;
    float band2Mask = smoothstep(band2Top - 0.01, band2Top + 0.01, sn.y)
                    * (1.0 - smoothstep(0.51, 0.65, sn.y));

    vec2 cUv3 = vec2(sn.x * 8.4 - time * 0.018 + 7.4, sn.y * 9.5);
    float n3 = fbm(cUv3);
    float band3Top = 0.40 + n3 * 0.085;
    float band3Mask = smoothstep(band3Top - 0.008, band3Top + 0.01, sn.y)
                    * (1.0 - smoothstep(0.58, 0.72, sn.y));

    // Stylized illustrated stepped cloud shading (screen-print layered look)
    vec3 cloudCream = vec3(0.953, 0.863, 0.730); // #F3DCBA
    vec3 cloudAmber = vec3(0.914, 0.725, 0.541); // #E9B98A
    vec3 cloudRust  = vec3(0.843, 0.533, 0.322); // #D78852

    col = mix(col, cloudCream, band1Mask * 0.54 * cloudsReveal);
    col = mix(col, cloudAmber, band2Mask * 0.62 * cloudsReveal);
    col = mix(col, cloudRust,  band3Mask * 0.52 * cloudsReveal);
  }

  // Subtle dithering & fine print paper grain across entire sky to prevent any gradient banding
  float fineGrain = (hash(floor(scene * 0.75) + 0.13) - 0.5) * 0.042;
  float paperTex = (noise(scene * 0.065) - 0.5) * 0.028;
  col += vec3(fineGrain + paperTex);

  gl_FragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
}
`;

export class AtmosphereRenderer {
  private gl: WebGLRenderingContext | null = null;
  private program: WebGLProgram | null = null;
  private vbo: WebGLBuffer | null = null;
  private uResolution: WebGLUniformLocation | null = null;
  private uViewport: WebGLUniformLocation | null = null;
  private uIntro: WebGLUniformLocation | null = null;
  private uPointer: WebGLUniformLocation | null = null;
  private isSoftware = false;
  private fallback2d: CanvasRenderingContext2D | null = null;
  private disposed = false;

  constructor(canvas: HTMLCanvasElement) {
    try {
      const gl = canvas.getContext('webgl', {
        alpha: false,
        antialias: false,
        depth: false,
        stencil: false,
        preserveDrawingBuffer: false,
        powerPreference: 'default',
      });
      if (gl) {
        const dbg = gl.getExtension('WEBGL_debug_renderer_info');
        if (dbg) {
          const rendererStr = String(gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL) || '');
          this.isSoftware = /swiftshader|llvmpipe|software|mesa/i.test(rendererStr);
        }
        this.initWebGL(gl);
      }
    } catch {
      this.gl = null;
    }

    if (!this.gl) {
      this.fallback2d = canvas.getContext('2d');
    }
  }

  get isSoftwareGl(): boolean {
    return this.isSoftware;
  }

  private initWebGL(gl: WebGLRenderingContext): void {
    const compile = (type: number, src: string): WebGLShader | null => {
      const shader = gl.createShader(type);
      if (!shader) return null;
      gl.shaderSource(shader, src);
      gl.compileShader(shader);
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
        gl.deleteShader(shader);
        return null;
      }
      return shader;
    };

    const vs = compile(gl.VERTEX_SHADER, VERT_SRC);
    const fs = compile(gl.FRAGMENT_SHADER, FRAG_SRC);
    if (!vs || !fs) return;

    const prog = gl.createProgram();
    if (!prog) return;
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    gl.deleteShader(vs);
    gl.deleteShader(fs);

    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
      gl.deleteProgram(prog);
      return;
    }

    const vbo = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, vbo);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]),
      gl.STATIC_DRAW
    );

    const loc = gl.getAttribLocation(prog, 'aPos');
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

    this.gl = gl;
    this.program = prog;
    this.vbo = vbo;
    this.uResolution = gl.getUniformLocation(prog, 'uResolution');
    this.uViewport = gl.getUniformLocation(prog, 'uViewport');
    this.uIntro = gl.getUniformLocation(prog, 'uIntro');
    this.uPointer = gl.getUniformLocation(prog, 'uPointer');
  }

  render(
    cssWidth: number,
    cssHeight: number,
    pixelWidth: number,
    pixelHeight: number,
    vt: ViewportTransform,
    timeSec: number,
    intro: IntroProgress,
    pointerX: number,
    pointerY: number
  ): void {
    if (this.disposed) return;

    if (this.gl && this.program) {
      const gl = this.gl;
      gl.viewport(0, 0, pixelWidth, pixelHeight);
      gl.useProgram(this.program);
      gl.uniform2f(this.uResolution, cssWidth, cssHeight);
      gl.uniform4f(this.uViewport, vt.offsetX, vt.offsetY, vt.scale, timeSec);
      gl.uniform4f(
        this.uIntro,
        intro.sunStroke,
        intro.sunFill,
        intro.cloudsReveal,
        intro.blueprintAlpha
      );
      gl.uniform2f(this.uPointer, pointerX, pointerY);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      return;
    }

    // Crisp Canvas 2D fallback (exact same composition & organic cloud silhouette bands)
    const ctx = this.fallback2d;
    if (!ctx) return;

    const dprX = pixelWidth / Math.max(1, cssWidth);
    const dprY = pixelHeight / Math.max(1, cssHeight);

    ctx.save();
    ctx.setTransform(dprX, 0, 0, dprY, 0, 0);
    ctx.translate(vt.offsetX, vt.offsetY);
    ctx.scale(vt.scale, vt.scale);

    // Sky gradient
    const skyGrad = ctx.createLinearGradient(0, 0, 0, SCENE_HEIGHT);
    skyGrad.addColorStop(0, PALETTE.parchmentSky);
    skyGrad.addColorStop(0.36, PALETTE.parchmentWarm);
    skyGrad.addColorStop(0.6, PALETTE.horizonPeach);
    skyGrad.addColorStop(1, PALETTE.atmosphericAmber);
    ctx.fillStyle = skyGrad;
    ctx.fillRect(0, 0, SCENE_WIDTH, SCENE_HEIGHT);

    // Enormous circular vermilion sun
    const sx = 960 - pointerX * 10;
    const sy = 336 - pointerY * 6;
    const sr = 248;

    if (intro.sunFill > 0.01) {
      ctx.save();
      ctx.globalAlpha = intro.sunFill;
      const sunGrad = ctx.createLinearGradient(sx, sy - sr, sx, sy + sr);
      sunGrad.addColorStop(0, PALETTE.vermilionSun);
      sunGrad.addColorStop(1, PALETTE.vermilionDeep);
      ctx.fillStyle = sunGrad;
      ctx.beginPath();
      ctx.arc(sx, sy, sr, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    if (intro.sunStroke > 0.01 && intro.sunFill < 0.99) {
      ctx.strokeStyle = rgba(PALETTE.rustRed, (1 - intro.sunFill * 0.8) * 0.9);
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.arc(sx, sy, sr, -Math.PI * 0.5, -Math.PI * 0.5 + Math.PI * 2 * intro.sunStroke);
      ctx.stroke();
    }

    // Drifting billowing cloud bands across lower sun
    if (intro.cloudsReveal > 0.01) {
      ctx.save();
      ctx.globalAlpha = intro.cloudsReveal;
      this.drawFallbackCloudBand(ctx, 355, 520, timeSec * 7, 0.55, PALETTE.cloudLight, 0);
      this.drawFallbackCloudBand(ctx, 410, 565, -timeSec * 5.5, 0.62, PALETTE.cloudMid, 1.7);
      this.drawFallbackCloudBand(ctx, 465, 620, timeSec * 8.5, 0.5, PALETTE.cloudShadow, 3.4);
      ctx.restore();
    }

    ctx.restore();
  }

  private drawFallbackCloudBand(
    ctx: CanvasRenderingContext2D,
    baseY: number,
    bottomY: number,
    shift: number,
    alpha: number,
    color: string,
    seed: number
  ): void {
    ctx.fillStyle = rgba(color, alpha);
    ctx.beginPath();
    ctx.moveTo(-40, bottomY);
    for (let x = -40; x <= SCENE_WIDTH + 40; x += 28) {
      const wave =
        Math.sin((x + shift) * 0.008 + seed) * 26 +
        Math.cos((x - shift * 0.6) * 0.019 + seed * 2) * 14 +
        Math.sin((x + shift * 1.4) * 0.041 + seed) * 7;
      ctx.lineTo(x, baseY + wave);
    }
    ctx.lineTo(SCENE_WIDTH + 40, bottomY);
    ctx.closePath();
    ctx.fill();
  }

  dispose(): void {
    this.disposed = true;
    if (this.gl) {
      if (this.program) this.gl.deleteProgram(this.program);
      if (this.vbo) this.gl.deleteBuffer(this.vbo);
      this.gl = null;
      this.program = null;
      this.vbo = null;
    }
  }
}
