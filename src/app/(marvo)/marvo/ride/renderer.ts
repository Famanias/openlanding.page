import { isTall, placeWriting, write } from "./letters";
import { FRAGMENT, VERTEX } from "./shaders";
import { cover, rideAt, type Ride } from "./stage";

const BASE = "/templates/marvo/ride";
/** Everything the first frame needs, then everything the tunnel needs. */
const FIRST = { wide: ["world-0", "dust", "car"], tall: ["world-0-tall", "dust", "car-tall"] };
const LATER = ["world-1", "world-2", "foam", "brush-a", "brush-b"];
const SAMPLERS = ["uW0", "uDust", "uCock", "uW1", "uW2", "uFoam", "uBrushA", "uBrushB", "uMask"];
const FLOATS = ["uTime", "uAspect", "uSoak", "uFoamAmt", "uGap", "uWiped", "uRinse", "uDrops", "uDry", "uFlash", "uSettle"] as const;

/** Focal points in the three photographs, and where they land on the glass. */
const VIEWS = {
  wide: [
    { aspect: 16 / 9, focus: [0.501, 0.57] as [number, number], pull: 1 },
    { aspect: 16 / 9, focus: [0.5, 0.51] as [number, number], pull: 1 },
    { aspect: 16 / 9, focus: [0.498, 0.52] as [number, number], pull: 1 },
  ],
  // On a phone the wide photographs are already cropped to the middle, so they need less zoom.
  tall: [
    { aspect: 9 / 16, focus: [0.505, 0.53] as [number, number], pull: 1 },
    { aspect: 16 / 9, focus: [0.5, 0.51] as [number, number], pull: 0.4 },
    { aspect: 16 / 9, focus: [0.498, 0.52] as [number, number], pull: 1 },
  ],
};
const CAR = {
  wide: { w: 2048, h: 1152, slice: [0.45, 0.85, 0.3, 0.62], anchor: [0.5, 0.5] as [number, number] },
  tall: { w: 1080, h: 1920, slice: [0.648, 0.678, 0.25, 0.7], anchor: [0.5, 0.47] as [number, number] },
};

export type Renderer = {
  resize: () => void;
  draw: (u: number, time: number) => Ride;
  /** Rubs the dust between two points, in fractions of the stage. */
  rub: (from: [number, number], to: [number, number]) => void;
  /** Writes the headline up to `progress` (0..1). */
  writeTo: (progress: number) => void;
  ready: () => boolean;
  /** Draws fewer pixels, for machines that cannot keep up. */
  ease: () => void;
  destroy: () => void;
};

const load = async (name: string) => {
  const image = new Image();
  image.crossOrigin = "anonymous";
  image.src = `${BASE}/${name}.webp`;
  await image.decode();
  return image;
};

/** `changed` is called when pictures that were loaded later are ready, and `failed` when they can't be. */
export async function createRenderer(canvas: HTMLCanvasElement, stage: HTMLElement, changed: () => void, failed: () => void): Promise<Renderer | null> {
  const gl = canvas.getContext("webgl2", { alpha: false, antialias: false, powerPreference: "high-performance" });
  if (!gl) return null;
  const program = gl.createProgram()!;
  for (const [type, source] of [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, FRAGMENT]] as const) {
    const shader = gl.createShader(type)!;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS) && !gl.isContextLost()) throw new Error(gl.getShaderInfoLog(shader) ?? "shader");
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  gl.useProgram(program);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const corner = gl.getAttribLocation(program, "a");
  gl.enableVertexAttribArray(corner);
  gl.vertexAttribPointer(corner, 2, gl.FLOAT, false, 0, 0);
  const at = (name: string) => gl.getUniformLocation(program, name);
  const u = Object.fromEntries([...FLOATS, "uView", "uSlice", "uBrush", "uCabin", "uCockSize", "uBrushSize", "uWorld"].map((n) => [n, at(n)]));
  gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);

  const textures = SAMPLERS.map((name, unit) => {
    const texture = gl.createTexture();
    gl.activeTexture(gl.TEXTURE0 + unit);
    gl.bindTexture(gl.TEXTURE_2D, texture);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array(4));
    gl.uniform1i(at(name), unit);
    return texture;
  });
  const upload = (unit: number, image: TexImageSource, wrap: number = gl.CLAMP_TO_EDGE, mips = true) => {
    gl.activeTexture(gl.TEXTURE0 + unit);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, image);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, wrap);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, wrap);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, mips ? gl.LINEAR_MIPMAP_LINEAR : gl.LINEAR);
    if (mips) gl.generateMipmap(gl.TEXTURE_2D);
  };

  let destroyed = false;
  let later = false;
  let effort = 1;
  let shape: "wide" | "tall" = isTall(stage.offsetWidth / stage.offsetHeight) ? "tall" : "wide";
  let size = { w: 1, h: 1, aspect: 1 };

  const loadFirst = async (which: "wide" | "tall") => {
    const images = await Promise.all(FIRST[which].map(load));
    // The visitor may have turned the phone back in the meantime.
    if (destroyed || which !== shape) return;
    images.forEach((image, unit) => upload(unit, image));
  };
  await loadFirst(shape);

  // What the finger has written or the sponge has rubbed: red is clean glass, green is the ridge of dust beside it.
  const mask = document.createElement("canvas");
  const ink = mask.getContext("2d")!;
  const probe = document.createElementNS("http://www.w3.org/2000/svg", "path");
  let writing: { path: Path2D; length: number }[] = [];
  let pen = { scaleX: 1, scaleY: 1, x: 0, y: 0, width: 1 };
  let written = 0;
  let stale = true;

  const prepareMask = () => {
    mask.width = shape === "tall" ? 640 : 1280;
    mask.height = Math.round(mask.width / size.aspect);
    const place = placeWriting(size.aspect);
    const { strokes, width } = write(place.lines);
    const scaleX = (place.width * mask.width) / width;
    pen = { scaleX, scaleY: scaleX * place.stretch, x: place.left * mask.width, y: place.top * mask.height, width: scaleX * 15 };
    writing = strokes.map(({ d, x, y }) => {
      const path = new Path2D();
      path.addPath(new Path2D(d), new DOMMatrix([pen.scaleX, 0, 0, pen.scaleY, pen.x + x * pen.scaleX, pen.y + y * pen.scaleY]));
      probe.setAttribute("d", d);
      return { path, length: probe.getTotalLength() * pen.scaleY * 1.02 };
    });
    ink.fillStyle = "rgb(0,0,0)";
    ink.fillRect(0, 0, mask.width, mask.height);
    ink.lineCap = "round";
    ink.lineJoin = "round";
    const done = written;
    written = 0;
    writeTo(done);
    stale = true;
  };
  const press = (trace: () => void, width: number) => {
    ink.globalCompositeOperation = "lighten";
    ink.strokeStyle = "rgb(0,255,0)";
    ink.lineWidth = width * 1.45;
    trace();
    ink.strokeStyle = "rgb(255,0,0)";
    ink.lineWidth = width;
    trace();
    stale = true;
  };
  const writeTo = (progress: number) => {
    if (progress <= written && progress < 1) return;
    written = progress;
    const total = writing.reduce((sum, s) => sum + s.length, 0);
    let left = total * progress;
    for (const { path, length } of writing) {
      if (left <= 0) break;
      const shown = Math.min(left, length);
      ink.setLineDash([shown, length * 2]);
      press(() => ink.stroke(path), pen.width);
      left -= length;
    }
    ink.setLineDash([]);
  };

  const resize = () => {
    const w = stage.offsetWidth;
    const h = stage.offsetHeight;
    if (!w || !h) return;
    const density = Math.min(window.devicePixelRatio || 1, w < 700 ? 2 : 1.5, Math.sqrt(3_200_000 / (w * h))) * effort;
    canvas.width = Math.round(w * density);
    canvas.height = Math.round(h * density);
    gl.viewport(0, 0, canvas.width, canvas.height);
    const next = isTall(w / h) ? "tall" : "wide";
    const reshaped = !writing.length || Math.abs(w / h - size.aspect) > 0.01;
    size = { w, h, aspect: w / h };
    if (next !== shape) {
      shape = next;
      loadFirst(next).then(changed, failed);
    }
    // A phone's address bar changes the height a little; keep what has been rubbed unless the shape really changed.
    if (reshaped) prepareMask();
  };
  resize();

  Promise.all(LATER.map(load)).then((images) => {
    if (destroyed) return;
    images.forEach((image, i) => upload(3 + i, image, LATER[i] === "foam" ? gl.MIRRORED_REPEAT : gl.CLAMP_TO_EDGE));
    later = true;
    changed();
  }).catch(failed);

  return {
    resize,
    writeTo,
    ready: () => later,
    ease() {
      if (effort < 0.45) return;
      effort *= 0.75;
      resize();
    },
    rub(from, to) {
      const line = new Path2D();
      line.moveTo(from[0] * mask.width, from[1] * mask.height);
      line.lineTo(to[0] * mask.width + 0.01, to[1] * mask.height);
      press(() => ink.stroke(line), mask.width * (shape === "tall" ? 0.13 : 0.062));
    },
    draw(position, time) {
      // Until the tunnel has loaded, wait at the mouth of it.
      const at = later ? position : Math.min(position, 1.7);
      const ride = rideAt(at);
      const { aspect } = size;
      const car = CAR[shape];
      const photo = VIEWS[shape][ride.world];
      if (stale) {
        stale = false;
        upload(8, mask, gl.CLAMP_TO_EDGE, false);
      }
      const fit = Math.min(size.w / car.w, size.h / car.h);
      const values = {
        uTime: time % 600, uAspect: aspect, uSoak: ride.soak, uFoamAmt: ride.foam, uGap: ride.gap, uWiped: ride.wiped,
        uRinse: ride.rinse, uDrops: ride.drops, uDry: ride.dry, uFlash: ride.flash, uSettle: at,
      };
      for (const name of FLOATS) gl.uniform1f(u[name], values[name]);
      gl.uniform1i(u.uWorld, ride.world);
      gl.uniform4fv(u.uView, cover(photo.aspect, aspect, ride.zoom ** photo.pull, photo.focus, car.anchor));
      gl.uniform4fv(u.uSlice, car.slice);
      gl.uniform2f(u.uCockSize, (car.w * fit) / size.w, (car.h * fit) / size.h);
      gl.uniform3fv(u.uCabin, ride.cabin);
      const brushH = shape === "tall" ? 1.12 : 1.55;
      gl.uniform2f(u.uBrushSize, (brushH * 0.5625) / aspect, brushH);
      gl.uniform4f(u.uBrush, ride.brushes ? 1 : 0, 0, Math.floor(time * 13) % 4, Math.sin(time * 21) * 0.5 + 0.5);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      return ride;
    },
    destroy() {
      destroyed = true;
      textures.forEach((texture) => gl.deleteTexture(texture));
      gl.deleteProgram(program);
    },
  };
}
