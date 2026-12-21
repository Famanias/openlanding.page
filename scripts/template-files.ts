import { readFileSync } from "node:fs";
import fg from "fast-glob";
import type { SourceFile } from "./templates.config";

export const ROUTE_DIR_ALIASES: Record<string, string> = {
  lylyalder: "loyly-and-alder",
  megacityhero: "mega-city",
};

export function resolveRouteDir(slug: string): string {
  return ROUTE_DIR_ALIASES[slug] ?? slug;
}

/** Every source file in a template's route group, with POSIX paths relative to the repo root. */
export function readTemplateFiles(slug: string, includeData = false): SourceFile[] {
  const dir = resolveRouteDir(slug);
  const pattern = `src/app/\\(${dir}\\)/**/*.{ts,tsx,js,jsx,css,svg${includeData ? ",json" : ""}}`;
  return fg
    .sync(pattern, { dot: false })
    .filter((p) => !/\.test\.[cm]?[jt]sx?$/.test(p))
    .map((p) => ({ path: p, source: readFileSync(p, "utf8") }));
}
