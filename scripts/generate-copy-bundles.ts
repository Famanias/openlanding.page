import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import fg from "fast-glob";
import { TEMPLATES, type TemplateSlug } from "./templates.config";
import { RAW_TEMPLATES } from "../src/app/(index)/data/templates";
import {
  buildWebflowManifest,
  buildWebflowPromptMarkdown,
  type WebflowTemplateManifest,
} from "../src/lib/webflow/manifest";

const COPY_METADATA: Record<
  TemplateSlug,
  { name: string; dependencies: string[]; includeDownload?: boolean }
> = {
  weft: { name: "weft", dependencies: ["lucide-react", "motion"] },
  solway: { name: "solway", dependencies: ["lucide-react", "motion"] },
  cinder: { name: "Cinder", dependencies: ["lenis"] },
  coursegrade: { name: "Course & Grade", dependencies: ["lucide-react", "motion"] },
  albedo: { name: "albedo", dependencies: ["lucide-react", "motion"] },
  corbel: { name: "corbel", dependencies: ["lucide-react", "motion"] },
  talus: { name: "talus", dependencies: ["lucide-react", "motion"] },
  sonde: { name: "Sonde", dependencies: ["lenis"], includeDownload: true },
  "dither-city": { name: "DITHER//CITY", dependencies: ["lucide-react", "motion"], includeDownload: true },
  asagiri: { name: "Asagiri", dependencies: ["lucide-react", "motion"], includeDownload: true },
  kirigami: { name: "KIRIGAMI", dependencies: ["lucide-react", "motion"], includeDownload: true },
  "bloom-decay": { name: "BLOOM//DECAY", dependencies: ["lucide-react", "motion"], includeDownload: true },
  thelastlight: { name: "The Last Light", dependencies: ["lucide-react", "motion"], includeDownload: true },
  "celestial-horizon": { name: "Celestial Horizon", dependencies: ["three", "@react-three/fiber", "@react-three/drei", "lucide-react", "motion"], includeDownload: true },
  solstice: { name: "Solstice", dependencies: ["lucide-react", "motion"], includeDownload: true },
  tolvar: { name: "TOLVAR EARTHWORKS", dependencies: ["lenis"], includeDownload: true },
  snoot: { name: "Snoot", dependencies: ["lenis", "three"], includeDownload: true },
  elsewhere: { name: "ELSEWHERE", dependencies: ["lenis"], includeDownload: true },
  serraform: { name: "SERRAFORM", dependencies: ["lucide-react", "motion"], includeDownload: true },
  mizunowa: { name: "MIZUNOWA", dependencies: ["lucide-react", "motion"], includeDownload: true },
  afterwalk: { name: "AFTERWALK", dependencies: ["motion"], includeDownload: true },
  surface08: { name: "SURFACE/08", dependencies: ["lucide-react", "motion"] },
  tessera: { name: "TESSERA", dependencies: ["lucide-react", "motion"] },
  mesamarket: { name: "MESA MARKET", dependencies: ["lucide-react", "motion", "three", "gsap"], includeDownload: true },
  postmark: { name: "POSTMARK", dependencies: ["lucide-react", "motion"], includeDownload: true },
  rooted: { name: "ROOTED", dependencies: [], includeDownload: true },
  echolog: { name: "ECHOLOG", dependencies: ["three"], includeDownload: true },
  aerune: { name: "AERUNE", dependencies: ["lenis"] },
  orbitbeyond: { name: "ORBIT & BEYOND", dependencies: ["lucide-react", "motion"] },
  forum: { name: "FORUM", dependencies: ["lucide-react", "motion", "three"] },
  frameone: { name: "FRAME/ONE", dependencies: [] },
  kinfield: { name: "KINFIELD", dependencies: ["gsap", "@animate-ui/react", "motion"] },
  grandstand: { name: "GRANDSTAND", dependencies: [] },
  daymark: { name: "DAYMARK", dependencies: [] },
  holloway: { name: "HOLLOWAY", dependencies: ["lucide-react", "motion"] },
  glyphwork: { name: "GLYPHWORK", dependencies: ["lucide-react", "motion"] },
  radius: { name: "RADIUS", dependencies: [] },
  patchbay: { name: "Patchbay", dependencies: ["lenis"], includeDownload: true },
  kairok: { name: "KAIRO K", dependencies: ["lucide-react", "motion"], includeDownload: true },
  auven: { name: "AUVEN", dependencies: [], includeDownload: true },
  nema: { name: "NEMA", dependencies: [], includeDownload: true },
  velora: { name: "VELORA", dependencies: [], includeDownload: true },
  tourne: { name: "TOURNE", dependencies: ["three", "lenis"], includeDownload: true },
  cirro: { name: "CIRRO", dependencies: [], includeDownload: true },
  orova: { name: "OROVA", dependencies: [], includeDownload: true },
  vyra: { name: "VYRA", dependencies: [], includeDownload: true },
  aurel: { includeDownload: true, name: "AUREL", dependencies: ["lucide-react", "motion"] },
  waypoint: { name: "Waypoint", dependencies: ["gsap", "@gsap/react", "@phosphor-icons/react"], includeDownload: true },
  lenus: { includeDownload: true, name: "LENUS", dependencies: ["three", "lucide-react"] },
  arcsignal: { includeDownload: true, name: "Arc & Signal", dependencies: ["lucide-react", "motion"] },
  khora: { name: "KHORA", dependencies: [], includeDownload: true },
  pitchlane: { name: "Pitchlane", dependencies: [], includeDownload: true },
  strata: { name: "STRATA", dependencies: [], includeDownload: true },
  savepoint: { includeDownload: true, name: "SAVEPOINT.", dependencies: ["three", "@types/three", "gsap", "zustand"] },
  penumbra: { includeDownload: true, name: "PENUMBRA", dependencies: ["lucide-react", "motion"] },
  zeno: { includeDownload: true, name: "ZENO.", dependencies: ["lucide-react", "motion"] },
  halodesk: { name: "Halo Desk", dependencies: ["lucide-react", "motion"] },
  riff: { name: "Riff", dependencies: ["lucide-react", "motion"] },
  inesvale: { name: "Ines Vale", dependencies: ["lucide-react", "motion"] },
  nicopark: { name: "Nico Park", dependencies: ["lucide-react", "motion"] },
  poppypatch: { name: "Poppy Patch", dependencies: ["lucide-react", "motion"] },
  razorline: { name: "RAZORLINE", dependencies: ["lucide-react", "motion"] },
  nexus: { name: "nexus", dependencies: ["lucide-react", "motion"] },
  starriot: { name: "STAR RIOT", dependencies: ["lucide-react", "motion"] },

  stillwater: { name: "Stillwater", dependencies: [], includeDownload: true },
  mercer: { includeDownload: true, name: "Jules Mercer", dependencies: ["three", "lucide-react"] },
  landingx: { name: "Landing X", dependencies: [] },
  avel: { name: "Avel", dependencies: [] },
  pello: { includeDownload: true, name: "Pello", dependencies: ["@phosphor-icons/react"] },
  noiseclub: { includeDownload: true, name: "NOISE CLUB", dependencies: ["gsap", "lenis", "lucide-react"] },
  warpwander: { includeDownload: true, name: "WARP & WANDER", dependencies: ["gsap"] },
  ctrlroom: { includeDownload: true, name: "CTRL/ROOM", dependencies: ["lucide-react", "motion"] },
  parallel: { includeDownload: true, name: "PARALLEL", dependencies: ["three", "zustand", "gsap", "lenis"] },
  lumen: { includeDownload: true, name: "LUMEN", dependencies: ["three", "gsap", "motion", "lucide-react", "lenis"] },
  morta: { includeDownload: true, name: "MORTA", dependencies: ["three"] },
  synapxe: { includeDownload: true, name: "Synapxe", dependencies: ["three"] },
  perigee: { includeDownload: true, name: "PERIGEE", dependencies: ["three", "gsap", "lenis"] },
  xibalba: { includeDownload: true, name: "XIBALBA", dependencies: [] },
  loam: { includeDownload: true, name: "LOAM", dependencies: ["three", "gsap", "lenis"] },
  lowtide: { includeDownload: true, name: "LOWTIDE", dependencies: ["three", "gsap", "lenis", "troika-three-text", "tone"] },
  nightline: { includeDownload: true, name: "NIGHTLINE", dependencies: [] },
  cullet: { includeDownload: true, name: "Cullet", dependencies: ["three", "lenis"] },
  amaoto: { includeDownload: true, name: "AMAOTO", dependencies: ["three", "gsap", "lenis"] },
  understudy: { includeDownload: true, name: "Understudy", dependencies: ["lenis"] },
  firstday: { includeDownload: true, name: "FIRSTDAY", dependencies: ["lenis"] },
  flori: { includeDownload: true, name: "Flori", dependencies: ["lenis"] },
  pipkin: { includeDownload: true, name: "Pipkin", dependencies: ["lenis"] },
  satoyama: { includeDownload: true, name: "Satoyama Biyori", dependencies: [] },
  fixture: { includeDownload: true, name: "FIXTURE", dependencies: ["lenis"] },
  chinagraph: { includeDownload: true, name: "CHINAGRAPH", dependencies: ["lenis"] },
  kazeko: {
    includeDownload: true,
    name: "Studio Kazeko",
    dependencies: ["lenis"],
  },
  orrery: {
    includeDownload: true,
    name: "Orrery",
    dependencies: ["gsap", "motion", "@phosphor-icons/react"],
  },
  keytu: { includeDownload: true,
    name: "KEYTU",
    dependencies: ["gsap", "lenis", "motion", "@phosphor-icons/react"],
  },
  koji: {
    includeDownload: true,
    name: "KŌJI",
    dependencies: ["three"],
  },
  trace: {
    includeDownload: true,
    name: "TRACE",
    dependencies: ["three"],
  },
  calder: {
    includeDownload: true,
    name: "CALDER & ROWE",
    dependencies: ["lenis"],
  },
  vector: {
    includeDownload: true,
    name: "VECTOR/90",
    dependencies: ["three"],
  },
  loophouse: { includeDownload: true,
    name: "LOOPHOUSE",
    dependencies: [],
  },
  wowflutter: { includeDownload: true,
    name: "WOWFLUTTER",
    dependencies: [],
  },
  verane: {
    includeDownload: true,
    name: "Maison Vérane",
    dependencies: [],
  },
  noctiluca: {
    includeDownload: true,
    name: "Noctiluca",
    dependencies: [],
  },
  iridia: {
    includeDownload: true,
    name: "IRIDIA",
    dependencies: [],
  },
  bathys: {
    includeDownload: true,
    name: "BATHYS",
    dependencies: [],
  },
  aubade: { includeDownload: true,
    name: "AUBADE",
    dependencies: ["lenis"],
  },
  satsuma: { includeDownload: true,
    name: "Satsuma",
    dependencies: ["lenis"],
  },
  kinetic: { includeDownload: true,
    name: "KINETIC",
    dependencies: ["three", "lenis"],
  },
  "volume-zero": {
    includeDownload: true,
    name: "VOLUME ZERO",
    dependencies: ["three"],
  },
  openhouse: {
    includeDownload: true,
    name: "OPENHOUSE",
    dependencies: [],
  },
  handoff: {
    includeDownload: true,
    name: "HANDOFF",
    dependencies: [],
  },
  truecut: {
    includeDownload: true,
    name: "TRUECUT Works",
    dependencies: [],
  },
  nomi: {
    includeDownload: true,
    name: "NOMI",
    dependencies: [],
  },
  "alpine-reel": {
    name: "Alpine Reel",
    dependencies: [],
  },
  rill: {
    includeDownload: true,
    name: "RILL",
    dependencies: [],
  },
  mio: { includeDownload: true, name: "Mio Hazuki", dependencies: ["lenis"] },
  hiyas: { includeDownload: true,
    name: "HIYAS",
    dependencies: [],
  },
tally: { includeDownload: true,
    name: "TALLY",
    dependencies: ["lenis"],
  },
  aftercart: {
    includeDownload: true,
    name: "AFTERCART",
    dependencies: [],
  },
  valence: { includeDownload: true,
    name: "VALENCE",
    dependencies: ["three", "lenis"],
  },
  serein: {
    includeDownload: true,
    name: "SEREIN Bureau",
    dependencies: [],
  },
  nulo: {
    includeDownload: true,
    name: "NULO",
    dependencies: ["lenis"],
  },
  assemblage: { includeDownload: true,
    name: "Assemblage",
    dependencies: ["three"],
  },
  datum: {
    name: "DATUM",
    dependencies: ["three", "lenis"],
    includeDownload: true,
  },
};

export const TEMPLATE_METADATA = Object.fromEntries(Object.entries(COPY_METADATA).map(([slug, meta]) => [slug, {
  ...meta,
  createdAt: TEMPLATES[slug as TemplateSlug]?.createdAt ?? "",
  downloadPath: TEMPLATES[slug as TemplateSlug]?.hasDownload ? `/downloads/${slug}.html` : null,
}])) as Record<TemplateSlug, { name: string; dependencies: string[]; createdAt: string; downloadPath: string | null; includeDownload?: boolean }>;

export function getPackageDependencies(packageJsonPath?: string): Record<string, string> {
  try {
    const targetPath = packageJsonPath ?? path.resolve(process.cwd(), "package.json");
    if (fs.existsSync(targetPath)) {
      const raw = fs.readFileSync(targetPath, "utf8");
      const parsed = JSON.parse(raw);
      return { ...(parsed.dependencies || {}), ...(parsed.devDependencies || {}) };
    }
  } catch {
    // fallback
  }
  return {};
}

export function resolveDependencyVersions(
  dependencies: string[] | Record<string, string>,
  packageJsonPath?: string
): Record<string, string> {
  if (!Array.isArray(dependencies)) {
    return dependencies;
  }
  const pkgDeps = getPackageDependencies(packageJsonPath);
  const resolved: Record<string, string> = {};
  for (const dep of dependencies) {
    resolved[dep] = pkgDeps[dep] ?? "*";
  }
  return resolved;
}

export function formatRepomixBundle(
  slug: string,
  name: string,
  files: Array<{ path: string; source: string }>,
  dependencies: string[] | Record<string, string>
): string {
  const resolvedDeps = resolveDependencyVersions(dependencies);
  const depsJson = JSON.stringify({ dependencies: resolvedDeps }, null, 2);
  const indentedDeps = depsJson
    .split("\n")
    .map((line) => `    ${line}`)
    .join("\n");

  const filesXml = files
    .map((file) => {
      const posixPath = file.path.replace(/\\/g, "/");
      const escaped = file.source.replace(/\]\]>/g, "]]]]><![CDATA[>");
      return `    <file path="${posixPath}">\n<![CDATA[${escaped}]]>\n    </file>`;
    })
    .join("\n");

  return `<template slug="${slug}" name="${name}">
  <dependencies>
${indentedDeps}
  </dependencies>
  <instructions>
    Recreate the following files in your Next.js App Router project preserving relative paths.
  </instructions>
  <files>
${filesXml}
  </files>
</template>
`;
}

export function readTemplatePrompt(slug: string): string {
  const directPath = path.join(process.cwd(), "src", "app", `(${slug})`, slug, "PROMPT.md");
  if (fs.existsSync(directPath)) {
    return fs.readFileSync(directPath, "utf8");
  }
  const matches = fg.sync(`src/app/\\(${slug}\\)/**/PROMPT.md`, { dot: false });
  if (matches.length > 0) {
    return fs.readFileSync(matches[0], "utf8");
  }
  const inMemory = RAW_TEMPLATES.find((t) => t.slug === slug)?.promptMarkdown;
  return inMemory ?? "";
}

function writeIfChanged(filePath: string, content: string): void {
  if (!fs.existsSync(filePath) || fs.readFileSync(filePath, "utf8") !== content) {
    fs.writeFileSync(filePath, content, "utf8");
  }
}

export function buildTemplateWebflowArtifacts(slug: TemplateSlug): {
  manifest: WebflowTemplateManifest;
  promptMarkdown: string;
} {
  const raw = RAW_TEMPLATES.find((t) => t.slug === slug);
  const config = TEMPLATES[slug];
  const copyMeta = COPY_METADATA[slug];
  const promptContent = readTemplatePrompt(slug);

  const cssPaths = fg.sync(`src/app/\\(${slug}\\)/**/*.css`, { dot: false });
  const cssSources = cssPaths.map((p) => fs.readFileSync(p, "utf8"));

  const layoutPath = path.join(process.cwd(), "src", "app", `(${slug})`, "layout.tsx");
  const layoutSource = fs.existsSync(layoutPath) ? fs.readFileSync(layoutPath, "utf8") : undefined;

  const publicAssetFiles = fg.sync(
    [
      `public/templates/${slug}/**/*.{svg,webp,png,jpg,jpeg,avif,mp4,webm,glb}`,
      `public/assets/${slug}/**/*.{svg,webp,png,jpg,jpeg,avif,mp4,webm,glb}`,
      `public/${slug}/**/*.{svg,webp,png,jpg,jpeg,avif,mp4,webm,glb}`,
    ],
    { dot: false }
  );
  const assetPaths = [
    `/gallery/${slug}.webp`,
    ...publicAssetFiles.map((p) => `/${p.replace(/\\/g, "/").replace(/^public\//, "")}`),
  ];

  const manifest = buildWebflowManifest({
    template: {
      slug,
      title: raw?.title ?? copyMeta?.name ?? slug,
      industry: raw?.industry ?? "Landing Page",
      description: raw?.description ?? "",
      stack: raw?.stack ?? "Next.js 16 · Tailwind v4 · React 19",
      hasDownload: Boolean(config?.hasDownload),
      promptMarkdown: promptContent,
    },
    palette: config?.palette ?? [],
    dependencies: copyMeta?.dependencies ?? [],
    cssSources,
    layoutSource,
    assetPaths,
  });

  return {
    manifest,
    promptMarkdown: buildWebflowPromptMarkdown(manifest),
  };
}

export function generateCopyBundles(
  outputDir = path.resolve(process.cwd(), "public/copy"),
  slugs: readonly TemplateSlug[] = Object.keys(TEMPLATES) as TemplateSlug[]
): void {
  fs.mkdirSync(outputDir, { recursive: true });

  for (const slug of slugs) {
    const promptContent = readTemplatePrompt(slug);
    writeIfChanged(path.join(outputDir, `${slug}-prompt.md`), promptContent);

    const { manifest, promptMarkdown } = buildTemplateWebflowArtifacts(slug);
    writeIfChanged(path.join(outputDir, `${slug}-webflow.json`), `${JSON.stringify(manifest, null, 2)}\n`);
    writeIfChanged(path.join(outputDir, `${slug}-webflow-prompt.md`), promptMarkdown);
  }
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? "").href) {
  generateCopyBundles();
  console.log("copy bundles: generated");
}
