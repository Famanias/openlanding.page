import type { Sheet } from "./press";
import type { FromWorker, ToWorker } from "./press.worker";

export type PressHandle = {
  canvas: HTMLCanvasElement;
  /** False while the graphics are still starting up. Everything can be called before then. */
  ready(): boolean;
  resize(width: number, height: number, dpr: number, finestPitch: number): void;
  /** Takes the bitmap over; don't use it afterwards. */
  addPlate(name: string, bitmap: ImageBitmap): void;
  print(sheet: Sheet): void;
  /** Called when frames keep coming late. */
  onSlow: (() => void) | null;
  destroy(): void;
};

function newCanvas(holder: HTMLElement) {
  const canvas = document.createElement("canvas");
  holder.replaceChildren(canvas);
  return canvas;
}

export const canUseWorker = () =>
  process.env.NEXT_PUBLIC_SHOPIFY_RUNTIME !== "1" &&
  typeof Worker !== "undefined" &&
  "transferControlToOffscreen" in HTMLCanvasElement.prototype;

/** The press in a worker. Starting WebGL can take a quarter of a second, and here nobody has to wait for it. */
export function openInWorker(holder: HTMLElement, onFailed: () => void, onLost: () => void): PressHandle {
  const canvas = newCanvas(holder);
  const worker = new Worker(new URL("./press.worker.ts", import.meta.url), { type: "module" });
  const send = (message: ToWorker, transfer: Transferable[] = []) => worker.postMessage(message, transfer);
  let ready = false;
  const handle: PressHandle = {
    canvas,
    ready: () => ready,
    resize: (width, height, dpr, finestPitch) => send({ type: "resize", width, height, dpr, finestPitch }),
    addPlate: (name, bitmap) => send({ type: "plate", name, bitmap }, [bitmap]),
    print: (sheet) => send({ type: "print", sheet }),
    onSlow: null,
    destroy: () => worker.terminate(),
  };
  worker.onerror = onFailed;
  worker.onmessage = ({ data }: MessageEvent<FromWorker>) => {
    if (data === "ready") ready = true;
    else if (data === "failed") onFailed();
    else if (data === "lost") onLost();
    else handle.onSlow?.();
  };
  const offscreen = canvas.transferControlToOffscreen();
  send({ type: "start", canvas: offscreen }, [offscreen]);
  return handle;
}

/** For browsers that can't draw WebGL2 from a worker. Throws if they can't draw it at all. */
export async function openOnPage(holder: HTMLElement, onLost: () => void): Promise<PressHandle> {
  const { Press } = await import("./press");
  const canvas = newCanvas(holder);
  const press = new Press(canvas, () => handle.onSlow?.());
  const handle: PressHandle = {
    canvas,
    ready: () => press.ready(),
    resize: (...size) => press.resize(...size),
    addPlate: (name, bitmap) => press.addPlate(name, bitmap),
    print: (sheet) => press.ready() && press.print(sheet),
    onSlow: null,
    destroy: () => press.destroy(),
  };
  while (!press.ready()) await new Promise(requestAnimationFrame);
  canvas.addEventListener("webglcontextlost", onLost);
  return handle;
}
