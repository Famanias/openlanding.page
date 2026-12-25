import { afterEach, expect, it, vi } from "vitest";
import { loadBeacon } from "./WebAnalytics";

function visit(origin: string, navigation?: EventTarget) {
  const added: Record<string, string>[] = [];
  vi.stubGlobal("window", { location: { origin, pathname: "/" }, navigation });
  vi.stubGlobal("document", {
    querySelector: () => added.find(script => "data-cf-beacon" in script) ?? null,
    createElement: () => {
      const script: Record<string, unknown> = {};
      script.setAttribute = (name: string, value: string) => { script[name] = value; };
      return script;
    },
    body: { append: (script: Record<string, string>) => added.push(script) },
  });
  loadBeacon();
  loadBeacon();
  return added;
}

afterEach(() => vi.unstubAllGlobals());

it("loads the Cloudflare beacon once, and only on the real site", () => {
  const added = visit("https://www.openlanding.page");
  expect(added).toHaveLength(1);
  expect(added[0]).toMatchObject({ type: "module", src: "https://static.cloudflareinsights.com/beacon.min.js" });
  // No "spa": false, because the beacon itself counts page changes inside the app.
  expect(JSON.parse(added[0]["data-cf-beacon"])).toEqual({ token: "ecb8fe5454ba41d7b59ba3766f3e8265" });

  for (const origin of ["http://localhost:3000", "https://preview.openlanding.page", "https://openlanding-trial-test.haratayo.workers.dev"]) {
    expect(visit(origin), origin).toHaveLength(0);
  }
});

it("hides gallery search and filter changes from the beacon, but not page changes", () => {
  const navigation = new EventTarget();
  visit("https://www.openlanding.page", navigation);
  const counted: string[] = [];
  navigation.addEventListener("navigate", event => counted.push((event as Event & { destination: { url: string } }).destination.url));
  for (const path of ["/?q=saas", "/terms"]) {
    const destination = { sameDocument: true, url: `https://www.openlanding.page${path}` };
    navigation.dispatchEvent(Object.assign(new Event("navigate"), { destination }));
  }
  expect(counted).toEqual(["https://www.openlanding.page/terms"]);
});
