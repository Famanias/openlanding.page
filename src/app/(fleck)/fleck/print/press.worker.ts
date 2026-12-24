import { Press, type Sheet } from "./press";

export type ToWorker =
  | { type: "start"; canvas: OffscreenCanvas }
  | { type: "resize"; width: number; height: number; dpr: number; finestPitch: number }
  | { type: "plate"; name: string; bitmap: ImageBitmap }
  | { type: "print"; sheet: Sheet };
export type FromWorker = "ready" | "failed" | "lost" | "slow";

const port = self as unknown as {
  onmessage: ((e: MessageEvent<ToWorker>) => void) | null;
  postMessage(message: FromWorker): void;
};

let press: Press | null = null;
let ready = false;
let next: Sheet | null = null;
let waiting = false;

function warmUp() {
  try {
    if (press?.ready()) {
      ready = true;
      port.postMessage("ready");
    } else setTimeout(warmUp, 8);
  } catch {
    port.postMessage("failed");
  }
}

port.onmessage = ({ data }) => {
  switch (data.type) {
    case "start":
      try {
        press = new Press(data.canvas, () => port.postMessage("slow"));
        data.canvas.addEventListener("webglcontextlost", () => port.postMessage("lost"));
        warmUp();
      } catch {
        port.postMessage("failed");
      }
      break;
    case "resize":
      press?.resize(data.width, data.height, data.dpr, data.finestPitch);
      break;
    case "plate":
      press?.addPlate(data.name, data.bitmap);
      break;
    case "print":
      // Only the newest sheet matters, so a slow frame never builds up a queue.
      next = data.sheet;
      if (waiting || !ready) return;
      waiting = true;
      requestAnimationFrame(() => {
        waiting = false;
        if (next) press?.print(next);
      });
  }
};
