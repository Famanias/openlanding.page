import type { Rect } from "./director";
import { ANGLES, visibleCells } from "./lattice";
import { DOT_FRAGMENT, DOT_VERTEX, INK_FRAGMENT, INK_VERTEX } from "./shaders";

export type Slot = { plate: string; rect: Rect; reveal: number };
export type Point = { x: number; y: number };
export type Ripple = Point & { age: number; strength: number };

export type Sheet = {
  a: Slot;
  b: Slot;
  /** 0 shows slot a, 1 shows slot b. */
  mix: number;
  pitch: number;
  zoom: number;
  focus: Point;
  focusTo: Point;
  others: number;
  /** One orange dot drawn on its own, outside the grid. */
  solo: (Point & { r: number }) | null;
  pointer: Point & { on: number };
  ripples: Ripple[];
  /** Boxes the dots keep out of, so words stay readable. At most four. */
  clear: Rect[];
  /** A bare circle around one picked dot. */
  spot: (Point & { r: number }) | null;
  time: number;
  intro: number;
  wave: number;
};

export const INKS = { paper: "#FFF1A6", orange: "#FF5A1F", blue: "#1C3FE0", navy: "#14144A" };

const rgb = (hex: string) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255) as [number, number, number];

function link(gl: WebGL2RenderingContext, vertex: string, fragment: string) {
  const program = gl.createProgram();
  for (const [type, source] of [[gl.VERTEX_SHADER, vertex], [gl.FRAGMENT_SHADER, fragment]] as const) {
    const shader = gl.createShader(type);
    if (!shader) throw new Error("Fleck: no shader");
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program); // Not checked here: asking would make the page wait for the compiler.
  const cache = new Map<string, WebGLUniformLocation | null>();
  const at = (name: string) => {
    if (!cache.has(name)) cache.set(name, gl.getUniformLocation(program, name));
    return cache.get(name) ?? null;
  };
  return { program, at };
}

/** Prints halftone sheets with WebGL2. Throws if the browser can't. */
export class Press {
  private gl: WebGL2RenderingContext;
  private dots: ReturnType<typeof link>;
  private inks: ReturnType<typeof link>;
  private plates = new Map<string, WebGLTexture>();
  private blank: WebGLTexture;
  private target: WebGLTexture;
  private frame: WebGLFramebuffer;
  private grids: { vao: WebGLVertexArrayObject; buffer: WebGLBuffer; count: number }[] = [];
  private width = 1;
  private height = 1;
  private dpr = 1;
  private linked = false;
  private parallel: { COMPLETION_STATUS_KHR: number } | null;

  private last = 0;
  private late = 0;

  /** `onSlow` is called when frames keep coming late, so the caller can ask for a smaller print. */
  constructor(private canvas: HTMLCanvasElement | OffscreenCanvas, private onSlow: () => void) {
    const gl = canvas.getContext("webgl2", { alpha: false, antialias: false, depth: false }) as WebGL2RenderingContext | null;
    if (!gl) throw new Error("Fleck: WebGL2 is not available");
    this.gl = gl;
    this.parallel = gl.getExtension("KHR_parallel_shader_compile");
    this.dots = link(gl, DOT_VERTEX, DOT_FRAGMENT);
    this.inks = link(gl, INK_VERTEX, INK_FRAGMENT);
    gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1);
    this.blank = this.texture();
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.R8, 1, 1, 0, gl.RED, gl.UNSIGNED_BYTE, new Uint8Array([0]));
    this.target = this.texture(gl.NEAREST);
    this.frame = gl.createFramebuffer();
    for (let n = 0; n < 2; n++) {
      const vao = gl.createVertexArray();
      const buffer = gl.createBuffer();
      gl.bindVertexArray(vao);
      gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
      gl.enableVertexAttribArray(0);
      gl.vertexAttribPointer(0, 2, gl.SHORT, false, 0, 0);
      gl.vertexAttribDivisor(0, 1);
      this.grids.push({ vao, buffer, count: 0 });
    }
  }

  private texture(filter?: number) {
    const { gl } = this;
    const tex = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, filter ?? gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, filter ?? gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    return tex;
  }

  /** Takes the bitmap over and frees it once it is on the GPU. */
  addPlate(name: string, source: ImageBitmap) {
    const { gl } = this;
    const old = this.plates.get(name);
    if (old) gl.deleteTexture(old);
    this.plates.set(name, this.texture());
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.R8, gl.RED, gl.UNSIGNED_BYTE, source);
    source.close();
  }

  /** True once the shaders have compiled in the background. Throws if they failed. */
  ready() {
    if (this.linked) return true;
    const { gl } = this;
    const programs = [this.dots.program, this.inks.program];
    if (this.parallel && !programs.every((p) => gl.getProgramParameter(p, this.parallel!.COMPLETION_STATUS_KHR))) return false;
    for (const p of programs) if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(`Fleck: ${gl.getProgramInfoLog(p)}`);
    return (this.linked = true);
  }

  resize(width: number, height: number, dpr: number, finestPitch: number) {
    const { gl, canvas } = this;
    this.width = width;
    this.height = height;
    this.dpr = dpr;
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    gl.bindTexture(gl.TEXTURE_2D, this.target);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, canvas.width, canvas.height, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
    gl.bindFramebuffer(gl.FRAMEBUFFER, this.frame);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, this.target, 0);
    [ANGLES.orange, ANGLES.blue].forEach((angle, n) => {
      const cells = visibleCells(finestPitch, angle, width, height);
      gl.bindBuffer(gl.ARRAY_BUFFER, this.grids[n].buffer);
      gl.bufferData(gl.ARRAY_BUFFER, cells, gl.STATIC_DRAW);
      this.grids[n].count = cells.length / 2;
    });
  }

  print(s: Sheet) {
    const now = performance.now();
    const gap = now - this.last;
    this.last = now;
    this.late = gap > 26 && gap < 400 ? this.late + 1 : Math.max(0, this.late - 0.5);
    if (this.late > 14) {
      this.late = 0;
      this.onSlow();
    }
    const { gl, width, height } = this;
    const { program, at } = this.dots;
    gl.viewport(0, 0, this.canvas.width, this.canvas.height);
    gl.bindFramebuffer(gl.FRAMEBUFFER, this.frame);
    gl.clearColor(0, 0, 0, 1);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.useProgram(program);
    gl.enable(gl.BLEND);
    gl.blendEquation(gl.MAX);

    [s.a, s.b].forEach((slot, n) => {
      gl.activeTexture(gl.TEXTURE0 + n);
      gl.bindTexture(gl.TEXTURE_2D, this.plates.get(slot.plate) ?? this.blank);
      gl.uniform4f(at(n ? "uRectB" : "uRectA"), slot.rect.x, slot.rect.y, slot.rect.w, slot.rect.h);
    });
    gl.uniform1i(at("uA"), 0);
    gl.uniform1i(at("uB"), 1);
    gl.uniform2f(at("uReveal"), s.a.reveal, s.b.reveal);
    gl.uniform2f(at("uRes"), width, height);
    gl.uniform2f(at("uFocus"), s.focus.x, s.focus.y);
    gl.uniform2f(at("uFocusTo"), s.focusTo.x, s.focusTo.y);
    gl.uniform3f(at("uPointer"), s.pointer.x, s.pointer.y, s.pointer.on);
    const ripples = new Float32Array(12);
    s.ripples.slice(-3).forEach((r, i) => ripples.set([r.x, r.y, r.age, r.strength], i * 4));
    gl.uniform4fv(at("uRipple[0]"), ripples);
    const clear = new Float32Array(16);
    s.clear.slice(0, 4).forEach((r, i) => clear.set([r.x, r.y, r.w, r.h], i * 4));
    gl.uniform4fv(at("uClear[0]"), clear);
    gl.uniform3f(at("uSpot"), s.spot?.x ?? 0, s.spot?.y ?? 0, s.spot?.r ?? 0);
    gl.uniform1f(at("uPitch"), s.pitch);
    gl.uniform1f(at("uMix"), s.mix);
    gl.uniform1f(at("uScatter"), 1);
    gl.uniform1f(at("uZoom"), s.zoom);
    gl.uniform1f(at("uOthers"), s.others);
    gl.uniform1f(at("uTime"), s.time);
    gl.uniform1f(at("uIntro"), s.intro);
    gl.uniform1f(at("uWave"), s.wave);
    gl.uniform1f(at("uDpr"), this.dpr);

    [ANGLES.orange, ANGLES.blue].forEach((angle, ink) => {
      gl.bindVertexArray(this.grids[ink].vao);
      gl.uniform1f(at("uInk"), ink);
      gl.uniform2f(at("uRot"), Math.cos(angle), Math.sin(angle));
      gl.uniform2f(at("uShift"), ink ? 0.7 : 0, ink ? -0.5 : 0); // Real presses never line up perfectly.
      gl.uniform1f(at("uIsSolo"), 0);
      if (s.others > 0) gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, this.grids[ink].count);
      if (!ink && s.solo) {
        gl.uniform1f(at("uIsSolo"), 1);
        gl.uniform3f(at("uSolo"), s.solo.x, s.solo.y, s.solo.r);
        gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, 1);
      }
    });

    gl.disable(gl.BLEND);
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    gl.useProgram(this.inks.program);
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, this.target);
    gl.uniform1i(this.inks.at("uInks"), 0);
    gl.uniform3fv(this.inks.at("uPaper"), rgb(INKS.paper));
    gl.uniform3fv(this.inks.at("uOrange"), rgb(INKS.orange));
    gl.uniform3fv(this.inks.at("uBlue"), rgb(INKS.blue));
    gl.uniform3fv(this.inks.at("uNavy"), rgb(INKS.navy));
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  }

  destroy() {
    const { gl } = this;
    this.plates.forEach((tex) => gl.deleteTexture(tex));
    this.grids.forEach((g) => {
      gl.deleteBuffer(g.buffer);
      gl.deleteVertexArray(g.vao);
    });
    gl.deleteTexture(this.blank);
    gl.deleteTexture(this.target);
    gl.deleteFramebuffer(this.frame);
    gl.deleteProgram(this.dots.program);
    gl.deleteProgram(this.inks.program);
  }
}
