import { afterEach, describe, expect, it, vi } from "vitest";
import { loadTurnstileScript } from "./TurnstileWidget";

type Listener = () => void;

function createFakeScript() {
  const listeners = new Map<string, Listener[]>();
  const script = {
    src: "",
    async: false,
    defer: false,
    removed: false,
    addEventListener(type: string, cb: Listener) {
      listeners.set(type, [...(listeners.get(type) ?? []), cb]);
    },
    dispatch(type: string) {
      for (const cb of listeners.get(type) ?? []) cb();
    },
    remove() {
      script.removed = true;
    },
  };
  return script;
}

describe("loadTurnstileScript", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("clears a failed load promise and removes the failed script so retries succeed", async () => {
    const scripts: ReturnType<typeof createFakeScript>[] = [];
    const fakeWindow: { turnstile?: { render: () => string; reset: () => void; remove: () => void } } = {};
    const fakeDocument = {
      querySelector: () => scripts.find((s) => !s.removed) ?? null,
      createElement: () => createFakeScript(),
      head: {
        appendChild: (s: ReturnType<typeof createFakeScript>) => {
          scripts.push(s);
          return s;
        },
      },
    };
    vi.stubGlobal("window", fakeWindow);
    vi.stubGlobal("document", fakeDocument);

    // 1. First load fails via script error
    const first = loadTurnstileScript();
    expect(scripts).toHaveLength(1);
    scripts[0].dispatch("error");
    expect(await first).toBeNull();
    expect(scripts[0].removed).toBe(true);

    // 2. Second load finishes without attaching window.turnstile
    const second = loadTurnstileScript();
    expect(scripts).toHaveLength(2);
    scripts[1].dispatch("load");
    expect(await second).toBeNull();
    expect(scripts[1].removed).toBe(true);

    // 3. Third load succeeds and resolves to window.turnstile
    const api = { render: () => "w1", reset: () => {}, remove: () => {} };
    const third = loadTurnstileScript();
    expect(scripts).toHaveLength(3);
    fakeWindow.turnstile = api;
    scripts[2].dispatch("load");
    expect(await third).toBe(api);
  });
});
