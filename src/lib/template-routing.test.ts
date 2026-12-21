import fs from "node:fs";
import { describe, expect, it } from "vitest";
import { createTemplateRouting } from "./template-routing";

describe("createTemplateRouting", () => {
  it("redirects root legacy slugs and both root & /templates aliases without trailing slashes before wildcard rules", () => {
    const { redirects, rewrites } = createTemplateRouting(["orrery", "synapxe", "keytu"]);
    const orreryExact = redirects.find((r) => r.source === "/orrery");
    const kinetixExact = redirects.find((r) => r.source === "/kinetix");
    const templatesKinetixExact = redirects.find((r) => r.source === "/templates/kinetix");
    const templatesCairnExact = redirects.find((r) => r.source === "/templates/cairn");
    const orreryWildcard = redirects.find((r) => r.source === "/orrery/:path*");
    const templatesKinetixWildcard = redirects.find((r) => r.source === "/templates/kinetix/:path*");

    expect(orreryExact).toEqual({ source: "/orrery", destination: "/templates/orrery", permanent: true });
    expect(kinetixExact).toEqual({ source: "/kinetix", destination: "/templates/synapxe", permanent: true });
    expect(templatesKinetixExact).toEqual({ source: "/templates/kinetix", destination: "/templates/synapxe", permanent: true });
    expect(templatesCairnExact).toEqual({ source: "/templates/cairn", destination: "/templates/keytu", permanent: true });
    expect(redirects.indexOf(orreryExact!)).toBeLessThan(redirects.indexOf(orreryWildcard!));
    expect(redirects.indexOf(templatesKinetixExact!)).toBeLessThan(redirects.indexOf(templatesKinetixWildcard!));
    expect(rewrites).toContainEqual({ source: "/templates/orrery/:path*", destination: "/orrery/:path*" });
  });

  it("lets a registered cairn slug override the legacy cairn -> keytu alias", () => {
    const { redirects, rewrites } = createTemplateRouting(["keytu", "cairn"]);
    expect(redirects.filter((r) => r.source.startsWith("/templates/cairn"))).toEqual([]);
    expect(redirects.filter((r) => r.source === "/cairn")).toEqual([
      { source: "/cairn", destination: "/templates/cairn", permanent: true },
    ]);
    expect(redirects.filter((r) => r.source === "/cairn/:path*")).toEqual([
      { source: "/cairn/:path*", destination: "/templates/cairn/:path*", permanent: true },
    ]);
    expect(rewrites).toContainEqual({ source: "/templates/cairn/:path*", destination: "/cairn/:path*" });
  });

  it("ships a valid public/favicon.ico file", () => {
    const buf = fs.readFileSync("public/favicon.ico");
    expect(buf.subarray(0, 4)).toEqual(Buffer.from([0x00, 0x00, 0x01, 0x00]));
    expect(buf.readUInt16LE(4)).toBeGreaterThanOrEqual(1);
  });
});
