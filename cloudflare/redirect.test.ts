import { describe, expect, it } from "vitest";
import { matchRedirect, type RedirectRule } from "./redirect";

const TAIL = "(?:/((?:[^/]+?)(?:/(?:[^/]+?))*))?(?:/)?$";
const rules: RedirectRule[] = [
  { source: "/:path+/", regex: "^(?:/((?:[^/]+?)(?:/(?:[^/]+?))*))/$", keys: ["path"], destination: "/:path+", status: 308 },
  {
    source: "/templates/riff/:folder(phones|sleeves)/:file",
    regex: "^(?!/_next)/templates/riff(?:/(phones|sleeves))(?:/([^/]+?))(?:/)?$",
    keys: ["folder", "file"], destination: "/assets/riff/:folder/:file", status: 308,
  },
  { source: "/auven/:path*", regex: `^(?!/_next)/auven${TAIL}`, keys: ["path"], destination: "/templates/auven/:path*", status: 308 },
  { source: "/megacityhero", regex: "^(?!/_next)/megacityhero(?:/)?$", keys: [], destination: "/mega-city", status: 308 },
];
const go = (path: string) => {
  const response = matchRedirect(new URL(path, "https://x.test"), rules);
  return response && `${response.status} ${response.headers.get("location")}`;
};

describe("matchRedirect", () => {
  it("fills names in and keeps the query", () => {
    expect(go("/auven/a/b.png?utm_source=x")).toBe("308 /templates/auven/a/b.png?utm_source=x");
    expect(go("/templates/riff/phones/a.webp")).toBe("308 /assets/riff/phones/a.webp");
    expect(go("/auven/$&")).toBe("308 /templates/auven/$&");
  });
  it("ignores capitals in the rule but keeps them in the rest of the address", () => {
    expect(go("/Auven?q=1")).toBe("308 /templates/auven?q=1");
    expect(go("/AUVEN/Hero.PNG")).toBe("308 /templates/auven/Hero.PNG");
    expect(go("/MegaCityHero")).toBe("308 /mega-city");
    expect(go("/Templates/Riff/Phones/A.webp")).toBe("308 /assets/riff/Phones/A.webp");
  });
  it("drops a trailing slash without ever leaving the site", () => {
    expect(go("/auven/")).toBe("308 /auven");
    expect(go("https://x.test//evil.test/")).toBeNull();
  });
  it("ignores addresses without a rule", () => {
    expect(go("/templates/riff/other/a.webp")).toBeNull();
    expect(go("/nope")).toBeNull();
  });
});
