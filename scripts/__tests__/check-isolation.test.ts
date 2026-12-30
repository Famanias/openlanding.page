import { describe, expect, test } from "vitest";
import { findIsolationViolations } from "../check-isolation";

describe("findIsolationViolations", () => {
  test("flags alias imports and imports that leave the template folder", () => {
    expect(
      findIsolationViolations("keytu", [
        {
          path: "src/app/(keytu)/keytu/page.tsx",
          source: `import x from '@/lib/x'; import y from '../../(orrery)/a'; import z from './z'; import gsap from 'gsap'`,
        },
      ]),
    ).toEqual([
      { path: "src/app/(keytu)/keytu/page.tsx", specifier: "@/lib/x" },
      { path: "src/app/(keytu)/keytu/page.tsx", specifier: "../../(orrery)/a" },
    ]);
  });

  test("allows relative imports that stay inside the route group, including from its layout", () => {
    expect(
      findIsolationViolations("keytu", [
        { path: "src/app/(keytu)/layout.tsx", source: `import "./keytu/keytu.css"; import { Logo } from "./keytu/brand/Logo";` },
        { path: "src/app/(keytu)/keytu/ascent/Stage.tsx", source: `import { CAMPS } from "../route";` },
      ]),
    ).toEqual([]);
  });

  test("checks dynamic imports and export-from too", () => {
    expect(
      findIsolationViolations("koji", [
        {
          path: "src/app/(koji)/koji/page.tsx",
          source: `const D = await import("../../(index)/x"); export { y } from "@/y";`,
        },
      ]),
    ).toEqual([
      { path: "src/app/(koji)/koji/page.tsx", specifier: "../../(index)/x" },
      { path: "src/app/(koji)/koji/page.tsx", specifier: "@/y" },
    ]);
  });

  test("flags unscoped or escaping Tailwind CSS imports while allowing local source() scopes", () => {
    expect(
      findIsolationViolations("aerune", [
        { path: "src/app/(aerune)/aerune/bad.css", source: `@import "tailwindcss";` },
        { path: "src/app/(aerune)/aerune/escape.css", source: `@import "tailwindcss" source("../..");` },
        { path: "src/app/(aerune)/aerune/good.css", source: `@import "tailwindcss" source("..");` },
        { path: "src/app/(aerune)/aerune/none.css", source: `@import "tailwindcss" source(none);` },
      ]),
    ).toEqual([
      { path: "src/app/(aerune)/aerune/bad.css", specifier: `@import "tailwindcss"` },
      { path: "src/app/(aerune)/aerune/escape.css", specifier: `@import "tailwindcss" source("../..")` },
    ]);
  });

  test("allows only src/app/(<slug>)/<slug>/route.ts to import src/lib/downloads/imported-html", () => {
    expect(
      findIsolationViolations("auven", [
        {
          path: "src/app/(auven)/auven/route.ts",
          source: `import { serveImportedTemplateHtml } from "../../../lib/downloads/imported-html";`,
        },
      ]),
    ).toEqual([]);

    expect(
      findIsolationViolations("auven", [
        {
          path: "src/app/(auven)/auven/page.tsx",
          source: `import { serveImportedTemplateHtml } from "../../../lib/downloads/imported-html";`,
        },
      ]),
    ).toEqual([
      {
        path: "src/app/(auven)/auven/page.tsx",
        specifier: "../../../lib/downloads/imported-html",
      },
    ]);

    expect(
      findIsolationViolations("auven", [
        {
          path: "src/app/(auven)/auven/route.ts",
          source: `import { x } from "../../../lib/other";`,
        },
      ]),
    ).toEqual([
      {
        path: "src/app/(auven)/auven/route.ts",
        specifier: "../../../lib/other",
      },
    ]);
  });

  test("knows the templates whose folder is not named after their slug, and still guards them", () => {
    for (const [slug, dir] of [["megacityhero", "mega-city"], ["lylyalder", "loyly-and-alder"]]) {
      const page = `src/app/(${dir})/${dir}/page.tsx`;
      expect(findIsolationViolations(slug, [
        { path: page, source: 'import { App } from "./App";' },
        { path: `src/app/(${dir})/${dir}/app.css`, source: '@import "tailwindcss" source("..");' },
      ])).toEqual([]);
      expect(findIsolationViolations(slug, [{ path: page, source: 'import { x } from "../../(keytu)/keytu/x";' }])).toEqual([
        { path: page, specifier: "../../(keytu)/keytu/x" },
      ]);
    }
  });
});
