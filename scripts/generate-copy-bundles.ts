import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import fg from "fast-glob";
import { TEMPLATES, type TemplateSlug } from "./templates.config";
import { resolveRouteDir } from "./template-files";
import { RAW_TEMPLATES } from "../src/app/(index)/data/templates";
import {
  buildWebflowManifest,
  buildWebflowPromptMarkdown,
  type WebflowTemplateManifest,
} from "../src/lib/webflow/manifest";

const COPY_METADATA: Record<
  TemplateSlug,
  { name: string; dependencies: string[] }
> = {
  kivver: { name: "Kivver", dependencies: ["three", "lenis"] },
  hoick: { name: "Hoick", dependencies: ["three", "lenis"] },
  "metal-tv": { name: "Metal TV", dependencies: ["three", "lenis"] },
  marvo: { name: "Marvo", dependencies: ["lenis"] },
  aldercrumb: { name: "Alder & Crumb", dependencies: ["lucide-react","motion"] },
  kurotakifoundry: { name: "Kurotaki Foundry", dependencies: ["lucide-react","motion"] },
  voxvault: { name: "VoxVault", dependencies: ["three", "gsap", "lenis"] },
  latahbootworks: { name: "Latah Bootworks", dependencies: ["lucide-react","motion"] },
  panchro: { name: "PANCHRO", dependencies: ["lenis"] },
  ferrule: { name: "FERRULE", dependencies: ["lenis"] },
  crux: { name: "CRUX", dependencies: ["lenis"] },
  clearwater: { name: "Clearwater Plumbing", dependencies: [] },
  breaker: { name: "Breaker", dependencies: ["lenis"] },
  fleck: { name: "Fleck", dependencies: ["lenis"] },
  allhands: { name: "All Hands", dependencies: ["lenis"] },
  largo: { name: "Largo", dependencies: ["lenis"] },
  credence: { name: "Credence", dependencies: ["lucide-react"] },
  caleratileworks: { name: "Calera Tileworks", dependencies: ["lucide-react","motion"] },
  herbanium: { name: "Midnight Herbarium", dependencies: ["lucide-react","motion"] },
  baro: { name: "Baro", dependencies: ["lucide-react","motion"] },
  windward: { name: "WINDWARD", dependencies: ["lucide-react","motion"] },
  megacityhero: { name: "Cyberpunk Megacity", dependencies: ["lucide-react","motion"] },
  larkmoor: { name: "LARKMOOR", dependencies: ["lucide-react","motion"] },
  cairn: { name: "cairn", dependencies: ["lucide-react","motion"] },
  lylyalder: { name: "Löyly & Alder", dependencies: ["lucide-react","motion"] },
  axios: { name: "Axios Photography", dependencies: [] },
  sabinepanco: { name: "Sabine Pan Co.", dependencies: ["lucide-react","motion"] },
  flyleaf: { name: "flyleaf", dependencies: ["lucide-react","motion"] },
  headland: { name: "Headland", dependencies: ["lucide-react","motion"] },
  elevate: { name: "Elevate", dependencies: ["lucide-react","motion"] },
  meridian: { name: "Meridian", dependencies: [] },
  laalamosa: { name: "La Alamosa", dependencies: ["lucide-react", "motion"] },
  tidewell: { name: "Tidewell", dependencies: ["lucide-react", "motion"] },
  weft: { name: "weft", dependencies: ["lucide-react", "motion"] },
  solway: { name: "solway", dependencies: ["lucide-react", "motion"] },
  cinder: { name: "Cinder", dependencies: ["lenis"] },
  coursegrade: { name: "Course & Grade", dependencies: ["lucide-react", "motion"] },
  albedo: { name: "albedo", dependencies: ["lucide-react", "motion"] },
  corbel: { name: "corbel", dependencies: ["lucide-react", "motion"] },
  talus: { name: "talus", dependencies: ["lucide-react", "motion"] },
  sonde: { name: "Sonde", dependencies: ["lenis"] },
  "dither-city": { name: "DITHER//CITY", dependencies: ["lucide-react", "motion"] },
  asagiri: { name: "Asagiri", dependencies: ["lucide-react", "motion"] },
  kirigami: { name: "KIRIGAMI", dependencies: ["lucide-react", "motion"] },
  "bloom-decay": { name: "BLOOM//DECAY", dependencies: ["lucide-react", "motion"] },
  thelastlight: { name: "The Last Light", dependencies: ["lucide-react", "motion"] },
  "celestial-horizon": { name: "Celestial Horizon", dependencies: ["three", "@react-three/fiber", "@react-three/drei", "lucide-react", "motion"] },
  solstice: { name: "Solstice", dependencies: ["lucide-react", "motion"] },
  tolvar: { name: "TOLVAR EARTHWORKS", dependencies: ["lenis"] },
  snoot: { name: "Snoot", dependencies: ["lenis", "three"] },
  elsewhere: { name: "ELSEWHERE", dependencies: ["lenis"] },
  serraform: { name: "SERRAFORM", dependencies: ["lucide-react", "motion"] },
  mizunowa: { name: "MIZUNOWA", dependencies: ["lucide-react", "motion"] },
  afterwalk: { name: "AFTERWALK", dependencies: ["motion"] },
  surface08: { name: "SURFACE/08", dependencies: ["lucide-react", "motion"] },
  tessera: { name: "TESSERA", dependencies: ["lucide-react", "motion"] },
  mesamarket: { name: "MESA MARKET", dependencies: ["lucide-react", "motion", "three", "gsap"] },
  postmark: { name: "POSTMARK", dependencies: ["lucide-react", "motion"] },
  rooted: { name: "ROOTED", dependencies: [] },
  echolog: { name: "ECHOLOG", dependencies: ["three"] },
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
  patchbay: { name: "Patchbay", dependencies: ["lenis"] },
  kairok: { name: "KAIRO K", dependencies: ["lucide-react", "motion"] },
  auven: { name: "AUVEN", dependencies: [] },
  nema: { name: "NEMA", dependencies: [] },
  velora: { name: "VELORA", dependencies: [] },
  tourne: { name: "TOURNE", dependencies: ["three", "lenis"] },
  cirro: { name: "CIRRO", dependencies: [] },
  orova: { name: "OROVA", dependencies: [] },
  vyra: { name: "VYRA", dependencies: [] },
  aurel: { name: "AUREL", dependencies: ["lucide-react", "motion"] },
  waypoint: { name: "Waypoint", dependencies: ["gsap", "@gsap/react", "@phosphor-icons/react"] },
  lenus: { name: "LENUS", dependencies: ["three", "lucide-react"] },
  arcsignal: { name: "Arc & Signal", dependencies: ["lucide-react", "motion"] },
  khora: { name: "KHORA", dependencies: [] },
  pitchlane: { name: "Pitchlane", dependencies: [] },
  strata: { name: "STRATA", dependencies: [] },
  savepoint: { name: "SAVEPOINT.", dependencies: ["three", "@types/three", "gsap", "zustand"] },
  penumbra: { name: "PENUMBRA", dependencies: ["lucide-react", "motion"] },
  zeno: { name: "ZENO.", dependencies: ["lucide-react", "motion"] },
  halodesk: { name: "Halo Desk", dependencies: ["lucide-react", "motion"] },
  riff: { name: "Riff", dependencies: ["lucide-react", "motion"] },
  inesvale: { name: "Ines Vale", dependencies: ["lucide-react", "motion"] },
  nicopark: { name: "Nico Park", dependencies: ["lucide-react", "motion"] },
  poppypatch: { name: "Poppy Patch", dependencies: ["lucide-react", "motion"] },
  razorline: { name: "RAZORLINE", dependencies: ["lucide-react", "motion"] },
  nexus: { name: "nexus", dependencies: ["lucide-react", "motion"] },
  starriot: { name: "STAR RIOT", dependencies: ["lucide-react", "motion"] },

  stillwater: { name: "Stillwater", dependencies: [] },
  mercer: { name: "Jules Mercer", dependencies: ["three", "lucide-react"] },
  landingx: { name: "Landing X", dependencies: [] },
  avel: { name: "Avel", dependencies: [] },
  pello: { name: "Pello", dependencies: ["@phosphor-icons/react"] },
  noiseclub: { name: "NOISE CLUB", dependencies: ["gsap", "lenis", "lucide-react"] },
  warpwander: { name: "WARP & WANDER", dependencies: ["gsap"] },
  ctrlroom: { name: "CTRL/ROOM", dependencies: ["lucide-react", "motion"] },
  parallel: { name: "PARALLEL", dependencies: ["three", "zustand", "gsap", "lenis"] },
  lumen: { name: "LUMEN", dependencies: ["three", "gsap", "motion", "lucide-react", "lenis"] },
  morta: { name: "MORTA", dependencies: ["three"] },
  synapxe: { name: "Synapxe", dependencies: ["three"] },
  perigee: { name: "PERIGEE", dependencies: ["three", "gsap", "lenis"] },
  xibalba: { name: "XIBALBA", dependencies: [] },
  loam: { name: "LOAM", dependencies: ["three", "gsap", "lenis"] },
  lowtide: { name: "LOWTIDE", dependencies: ["three", "gsap", "lenis", "troika-three-text", "tone"] },
  nightline: { name: "NIGHTLINE", dependencies: [] },
  cullet: { name: "Cullet", dependencies: ["three", "lenis"] },
  amaoto: { name: "AMAOTO", dependencies: ["three", "gsap", "lenis"] },
  understudy: { name: "Understudy", dependencies: ["lenis"] },
  firstday: { name: "FIRSTDAY", dependencies: ["lenis"] },
  flori: { name: "Flori", dependencies: ["lenis"] },
  pipkin: { name: "Pipkin", dependencies: ["lenis"] },
  satoyama: { name: "Satoyama Biyori", dependencies: [] },
  fixture: { name: "FIXTURE", dependencies: ["lenis"] },
  chinagraph: { name: "CHINAGRAPH", dependencies: ["lenis"] },
  kazeko: {
    name: "Studio Kazeko",
    dependencies: ["lenis"],
  },
  orrery: {
    name: "Orrery",
    dependencies: ["gsap", "motion", "@phosphor-icons/react"],
  },
  keytu: {
    name: "KEYTU",
    dependencies: ["gsap", "lenis", "motion", "@phosphor-icons/react"],
  },
  koji: {
    name: "KŌJI",
    dependencies: ["three"],
  },
  trace: {
    name: "TRACE",
    dependencies: ["three"],
  },
  calder: {
    name: "CALDER & ROWE",
    dependencies: ["lenis"],
  },
  vector: {
    name: "VECTOR/90",
    dependencies: ["three"],
  },
  loophouse: {
    name: "LOOPHOUSE",
    dependencies: [],
  },
  wowflutter: {
    name: "WOWFLUTTER",
    dependencies: [],
  },
  verane: {
    name: "Maison Vérane",
    dependencies: [],
  },
  noctiluca: {
    name: "Noctiluca",
    dependencies: [],
  },
  iridia: {
    name: "IRIDIA",
    dependencies: [],
  },
  bathys: {
    name: "BATHYS",
    dependencies: [],
  },
  aubade: {
    name: "AUBADE",
    dependencies: ["lenis"],
  },
  satsuma: {
    name: "Satsuma",
    dependencies: ["lenis"],
  },
  kinetic: {
    name: "KINETIC",
    dependencies: ["three", "lenis"],
  },
  "volume-zero": {
    name: "VOLUME ZERO",
    dependencies: ["three"],
  },
  openhouse: {
    name: "OPENHOUSE",
    dependencies: [],
  },
  handoff: {
    name: "HANDOFF",
    dependencies: [],
  },
  truecut: {
    name: "TRUECUT Works",
    dependencies: [],
  },
  nomi: {
    name: "NOMI",
    dependencies: [],
  },
  "alpine-reel": {
    name: "Alpine Reel",
    dependencies: [],
  },
  rill: {
    name: "RILL",
    dependencies: [],
  },
  mio: { name: "Mio Hazuki", dependencies: ["lenis"] },
  hiyas: {
    name: "HIYAS",
    dependencies: [],
  },
tally: {
    name: "TALLY",
    dependencies: ["lenis"],
  },
  aftercart: {
    name: "AFTERCART",
    dependencies: [],
  },
  valence: {
    name: "VALENCE",
    dependencies: ["three", "lenis"],
  },
  serein: {
    name: "SEREIN Bureau",
    dependencies: [],
  },
  nulo: {
    name: "NULO",
    dependencies: ["lenis"],
  },
  assemblage: {
    name: "Assemblage",
    dependencies: ["three"],
  },
  datum: {
    name: "DATUM",
    dependencies: ["three", "lenis"],
  },
  "midcourt": {
    name: "Midcourt Circuit",
    dependencies: ["lenis"],
  },
};

export const TEMPLATE_METADATA = Object.fromEntries(Object.entries(COPY_METADATA).map(([slug, meta]) => [slug, {
  ...meta,
  createdAt: TEMPLATES[slug as TemplateSlug]?.createdAt ?? "",
  downloadPath: TEMPLATES[slug as TemplateSlug]?.hasDownload ? `/api/downloads/${slug}` : null,
}])) as Record<TemplateSlug, { name: string; dependencies: string[]; createdAt: string; downloadPath: string | null }>;

export function readTemplatePrompt(slug: string): string {
  const routeDir = resolveRouteDir(slug);
  const directPath = path.join(process.cwd(), "src", "app", `(${routeDir})`, routeDir, "PROMPT.md");
  if (fs.existsSync(directPath)) {
    return fs.readFileSync(directPath, "utf8");
  }
  const matches = fg.sync(`src/app/\\(${routeDir}\\)/**/PROMPT.md`, { dot: false });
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
  const routeDir = resolveRouteDir(slug);
  const raw = RAW_TEMPLATES.find((t) => t.slug === slug);
  const config = TEMPLATES[slug];
  const copyMeta = COPY_METADATA[slug];
  const promptContent = readTemplatePrompt(slug);

  const cssPaths = fg.sync(`src/app/\\(${routeDir}\\)/**/*.css`, { dot: false });
  const cssSources = cssPaths.map((p) => fs.readFileSync(p, "utf8"));

  const layoutPath = path.join(process.cwd(), "src", "app", `(${routeDir})`, "layout.tsx");
  const layoutSource = fs.existsSync(layoutPath) ? fs.readFileSync(layoutPath, "utf8") : undefined;

  const assetDirs = routeDir === slug ? [slug] : [slug, routeDir];
  const publicAssetFiles = fg.sync(
    assetDirs.flatMap((dir) => [
      `public/templates/${dir}/**/*.{svg,webp,png,jpg,jpeg,avif,mp4,webm,glb}`,
      `public/assets/${dir}/**/*.{svg,webp,png,jpg,jpeg,avif,mp4,webm,glb}`,
      `public/${dir}/**/*.{svg,webp,png,jpg,jpeg,avif,mp4,webm,glb}`,
    ]),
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
