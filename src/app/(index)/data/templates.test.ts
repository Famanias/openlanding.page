import { describe, it, expect } from "vitest";
import { TEMPLATES, ARCHIVED_TEMPLATES, CATEGORIES, type TemplateSlug } from "./templates";
import fs from "node:fs";
import path from "node:path";

const DOWNLOAD_SLUG_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const SHORT_PROMPT_SLUGS = [
  "glyphwork",
  "mizunowa",
  "arcsignal",
  "aurel",
  "tessera",
  "corbel",
  "forum",
  "postmark",
  "holloway",
  "zeno",
  "albedo",
  "asagiri",
  "penumbra",
  "kairok",
  "celestial-horizon",
  "coursegrade",
  "orbitbeyond",
  "solstice",
  "talus",
  "bloom-decay",
  "kirigami",
  "solway",
  "weft",
  "thelastlight",
  "serraform",
  "dither-city",
  "surface08",
  "poppypatch",
  "stillwater",
  "handoff",
  "nightline",
  "vector",
  "daymark",
  "alpine-reel",
  "waypoint",
  "trace",
  "mercer",
  "pitchlane",
  "openhouse",
] as const satisfies readonly TemplateSlug[];

describe("gallery template data", () => {
  it("has real ISO creation dates for active and archived templates", () => {
    for (const template of [...TEMPLATES, ...ARCHIVED_TEMPLATES]) {
      expect(template.createdAt).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      expect(new Date(`${template.createdAt}T00:00:00Z`).toISOString().slice(0, 10)).toBe(template.createdAt);
    }
    for (let i = 1; i < TEMPLATES.length; i++) {
      const previous = TEMPLATES[i - 1], current = TEMPLATES[i];
      expect(previous.createdAt >= current.createdAt).toBe(true);
      if (previous.createdAt === current.createdAt) expect(previous.registrationOrder).toBeGreaterThan(current.registrationOrder);
    }
  });
  it("contains all templates with required metadata", () => {
    expect(TEMPLATES).toHaveLength(156);
    const slugs = TEMPLATES.map((t) => t.slug);
    expect(slugs).toEqual(["kivver", "hoick", "metal-tv", "marvo", "aldercrumb", "kurotakifoundry", "voxvault", "latahbootworks", "panchro", "ferrule", "crux", "clearwater", "breaker", "fleck", "allhands", "largo", "credence", "caleratileworks", "herbanium", "baro", "windward", "megacityhero", "larkmoor", "cairn", "lylyalder", "midcourt", "axios", "sabinepanco", "flyleaf", "headland", "elevate", "meridian", "laalamosa", "tidewell", "weft", "solway", "cinder", "coursegrade", "albedo", "corbel", "talus", "sonde", "dither-city", "asagiri", "kirigami", "bloom-decay", "thelastlight", "celestial-horizon", "solstice", "snoot", "tolvar", "elsewhere", "serraform", "mizunowa", "afterwalk", "datum", "surface08", "tessera", "mesamarket", "postmark", "rooted", "echolog", "aerune", "orbitbeyond", "forum", "frameone", "kinfield", "grandstand", "daymark", "holloway", "glyphwork", "radius", "patchbay", "kairok", "tourne", "velora", "nema", "auven", "vyra", "orova", "cirro", "aurel", "arcsignal", "waypoint", "khora", "pitchlane", "strata", "savepoint", "lenus", "penumbra", "zeno", "starriot","nexus","razorline","poppypatch","nicopark","inesvale","riff","halodesk","stillwater","mercer","landingx","avel","pello","ctrlroom","noiseclub","parallel","warpwander","lumen","morta","synapxe","xibalba","perigee","loam","lowtide","firstday","assemblage","cullet","nightline","understudy","flori","amaoto","nulo","serein","pipkin","valence","chinagraph","fixture","aftercart","tally","satoyama","mio","hiyas","rill","alpine-reel","kazeko","nomi","truecut","handoff","openhouse","volume-zero","kinetic","satsuma","aubade","bathys","iridia","noctiluca","verane","wowflutter","loophouse","vector","calder","trace","keytu","koji","orrery"]);
  });

  it("archives the specified templates and hides them from the gallery", () => {
    expect(ARCHIVED_TEMPLATES).toHaveLength(0);
    const archivedSlugs = ARCHIVED_TEMPLATES.map((t) => t.slug);
    expect(archivedSlugs).toEqual([]);
    for (const slug of archivedSlugs) {
      expect(TEMPLATES.map((t) => t.slug)).not.toContain(slug);
    }
  });

  it("has valid categories matching CATEGORIES constant", () => {
    const validCategoryIds = CATEGORIES.filter((c) => c.id !== "all").map((c) => c.id);
    for (const t of TEMPLATES) {
      expect(t.category, t.slug).not.toBe("all");
      expect(validCategoryIds, t.slug).toContain(t.category);
      expect(t.categories.length, t.slug).toBeGreaterThan(0);
      expect(t.categories, t.slug).toContain(t.category);
      for (const cat of t.categories) {
        expect(validCategoryIds, `${t.slug}:${cat}`).toContain(cat);
      }
    }
  });

  it("inlines non-empty prompt markdown for instant clipboard copy", () => {
    for (const t of TEMPLATES) {
      expect(t.promptMarkdown).toBeDefined();
      expect(t.promptMarkdown.length).toBeGreaterThan(100);
      expect(t.promptMarkdown).toContain("# ");
    }
  });

  it("keeps the FRAME/ONE gallery brief in sync with its source", () => {
    const frameone = TEMPLATES.find((template) => template.slug === "frameone");
    expect(frameone?.promptMarkdown.trim()).toBe(
      fs.readFileSync(path.join(process.cwd(), "src/app/(frameone)/frameone/PROMPT.md"), "utf8").replace(/\r\n/g, "\n").trim(),
    );
  });

  it("keeps all 39 enriched rebuild prompts in sync between templates.ts and PROMPT.md", () => {
    for (const slug of SHORT_PROMPT_SLUGS) {
      const template = TEMPLATES.find((t) => t.slug === slug);
      const diskPrompt = fs
        .readFileSync(path.join(process.cwd(), `src/app/(${slug})/${slug}/PROMPT.md`), "utf8")
        .replace(/\r\n/g, "\n");
      expect(template?.promptMarkdown.replace(/\r\n/g, "\n"), slug).toBe(diskPrompt);
    }
  });

  it("references preview images that exist in public folder", () => {
    for (const t of TEMPLATES) {
      const publicPath = path.join(process.cwd(), "public", t.previewImage);
      expect(fs.existsSync(publicPath), `Missing image at ${publicPath}`).toBe(true);
    }
  });

  it("has a static gallery screenshot for every template", () => {
    for (const template of TEMPLATES) {
      expect(fs.existsSync(path.join(process.cwd(), "public", "gallery", `${template.slug}.webp`)), template.slug).toBe(true);
    }
  });

  it("defines all expected metadata fields for each template item and has zero generic industries", () => {
    for (const t of TEMPLATES) {
      expect(t.title).toBeTruthy();
      expect(t.description).toBeTruthy();
      expect(t.industry).toBeTruthy();
      expect(t.industry, t.slug).not.toBe("Digital Experience & Technology");
      expect(t.stack).toBeTruthy();
      expect(Array.isArray(t.badges)).toBe(true);
      expect(t.badges.length).toBeGreaterThan(0);
      expect(t.model).toBeTruthy();
    }
    const enriched = TEMPLATES.filter((t) => Boolean(t.details));
    expect(enriched).toHaveLength(44);
    expect(new Set(enriched.map((t) => t.details!.bestFor)).size).toBe(44);
    expect(new Set(enriched.map((t) => t.details!.visualNotes)).size).toBe(44);
    expect(new Set(enriched.map((t) => t.details!.sections.join("\n"))).size).toBe(44);
    for (const slug of [
      "aurel",
      "dither-city",
      "elsewhere",
      "midcourt",
      "nicopark",
      "voxvault",
      "orbitbeyond",
      "tidewell",
      "windward",
    ] as const) {
      expect(TEMPLATES.find((t) => t.slug === slug)?.details, slug).toBeDefined();
    }
  });

  it("registers Stillwater with its standalone download and matching rebuild prompt", () => {
    const stillwater = TEMPLATES.find((template) => template.slug === "stillwater");
    expect(stillwater?.hasDownload).toBe(true);
    expect(stillwater?.category).toBe("minimalistic");
    expect(stillwater?.promptMarkdown.trim()).toBe(
      fs.readFileSync(path.join(process.cwd(), "src/app/(stillwater)/stillwater/PROMPT.md"), "utf8").replace(/\r\n/g, "\n").trim(),
    );
  });

  it("registers imported standalone templates with downloads and matching rebuild prompts", () => {
    for (const slug of ["khora", "pitchlane", "strata", "cirro", "orova", "vyra", "auven", "nema", "velora", "echolog", "rooted"] as const) {
      const template = TEMPLATES.find((t) => t.slug === slug);
      expect(template?.hasDownload).toBe(true);
      expect(template?.promptMarkdown.trim()).toBe(
        fs.readFileSync(path.join(process.cwd(), `src/app/(${slug})/${slug}/PROMPT.md`), "utf8").replace(/\r\n/g, "\n").trim(),
      );
    }
  });

  it("verifies public/downloads contains zero HTML files", () => {
    const dir = path.join(process.cwd(), "public", "downloads");
    const htmlFiles = fs.existsSync(dir)
      ? fs.readdirSync(dir).filter((file) => file.toLowerCase().endsWith(".html"))
      : [];
    expect(htmlFiles).toEqual([]);
  });

  it("verifies all downloadable templates have valid slugs", () => {
    for (const template of TEMPLATES) {
      if (!template.hasDownload) continue;
      expect(DOWNLOAD_SLUG_RE.test(template.slug), template.slug).toBe(true);
    }
  });

  it("exports the complete SAVEPOINT rebuild prompt in the gallery", () => {
    const savepoint = TEMPLATES.find((template) => template.slug === "savepoint");
    expect(savepoint?.promptMarkdown.trim()).toBe(
      fs.readFileSync(path.join(process.cwd(), "src/app/(savepoint)/savepoint/PROMPT.md"), "utf8").replace(/\r\n/g, "\n").trim(),
    );
  });

  it("exports the complete Snoot rebuild prompt in the gallery", () => {
    const snoot = TEMPLATES.find((template) => template.slug === "snoot");
    expect(snoot?.promptMarkdown.trim()).toBe(
      fs.readFileSync(path.join(process.cwd(), "src/app/(snoot)/snoot/PROMPT.md"), "utf8").replace(/\r\n/g, "\n").trim(),
    );
  });

  it("exports the complete RADIUS rebuild prompt in the gallery", () => {
    const radius = TEMPLATES.find((template) => template.slug === "radius");
    expect(radius?.promptMarkdown.trim()).toBe(
      fs.readFileSync(path.join(process.cwd(), "src/app/(radius)/radius/PROMPT.md"), "utf8").replace(/\r\n/g, "\n").trim(),
    );
  });

  it("assigns the exact specified model tag to each template", () => {
    const opusSlugs = ["lowtide", "orrery", "keytu", "koji", "verane", "noctiluca", "kinetic", "fixture", "chinagraph", "understudy", "cullet"];
    const hydrogenSlugs = ["serraform", "mizunowa"];
    const neonSlugs = ["breaker", "lylyalder", "axios", "sabinepanco", "flyleaf", "headland", "elevate", "meridian", "laalamosa", "tidewell", "weft", "solway", "cinder", "coursegrade", "albedo", "corbel", "talus", "sonde", "dither-city", "asagiri", "kirigami", "bloom-decay", "thelastlight", "celestial-horizon", "solstice", "cairn", "megacityhero", "windward", "baro", "herbanium"];
    const argonSlugs = ["rooted", "mesamarket", "echolog", "tessera", "cirro", "orova", "vyra", "auven", "nema", "velora", "orbitbeyond", "forum", "holloway", "glyphwork", "kairok", "aurel", "arcsignal", "penumbra", "zeno", "loam", "tally", "perigee", "valence", "ctrlroom", "noiseclub", "parallel", "warpwander", "lumen", "morta", "synapxe", "xibalba", "halodesk", "riff", "inesvale", "nicopark", "poppypatch", "razorline", "nexus", "starriot"];
    const terraSlugs = ["aerune", "frameone", "kinfield", "grandstand", "daymark", "radius", "pello", "avel", "landingx", "afterwalk"];
    for (const t of [...TEMPLATES, ...ARCHIVED_TEMPLATES]) {
      if (t.slug === "snoot") {
        expect(t.model).toBe("Claude Opus 5.5 High");
      } else if (t.slug === "tolvar") {
        expect(t.model).toBe("Claude Fable 5.2 High");
      } else if (t.slug === "elsewhere") {
        expect(t.model).toBe("Claude Fable 5.2 High");
      } else if (t.slug === "larkmoor") {
        expect(t.model).toBe("Gemini 4 Helium High");
      } else if (t.slug === "kivver" || t.slug === "hoick" || t.slug === "metal-tv" || t.slug === "marvo" || t.slug === "largo" || t.slug === "allhands" || t.slug === "fleck" || t.slug === "credence") {
        expect(t.model).toBe("Claude Opus 5.6 High");
      } else if (t.slug === "caleratileworks" || t.slug === "crux" || t.slug === "ferrule" || t.slug === "panchro" || t.slug === "kurotakifoundry" || t.slug === "aldercrumb") {
        expect(t.model).toBe("Gemini 4 Helium xHigh");
      } else if (neonSlugs.includes(t.slug)) {
        expect(t.model).toBe("Gemini 4 Neon xHigh");
      } else if (t.slug === "midcourt") {
        expect(t.model).toBe("Gemini 4 Hydrogen Low");
      } else if (hydrogenSlugs.includes(t.slug) || t.slug === "datum") {
        expect(t.model).toBe("Gemini 4 Hydrogen xHigh");
      } else if (terraSlugs.includes(t.slug)) {
        expect(t.model).toBe("GPT-6.1 Terra Max");
      } else if (t.slug === "postmark" || t.slug === "surface08") {
        expect(t.model).toBe("Gemini 4 Carbon High");
      } else if (t.slug === "lenus") {
        expect(t.model).toBe("GPT-6.1 Sol");
      } else if (t.slug === "mercer") {
        expect(t.model).toBe("GPT-6.1 Sol Max");
      } else if (t.slug === "stillwater") {
        expect(t.model).toBe("GPT-6");
      } else if (argonSlugs.includes(t.slug)) {
        expect(t.model).toBe("Gemini 4 Argon High");
      } else if (t.slug === "voxvault") {
        expect(t.model).toBe("Gemini 4 Helium xHigh");
      } else if (t.slug === "latahbootworks") {
        expect(t.model).toBe("Gemini 4 Helium High");
      } else if (t.slug === "clearwater") {
        expect(t.model).toBe("GPT-6.3 Astra High");
      } else if (t.slug === "firstday") {
        expect(t.model).toBe("GPT-6 Astra Max");
      } else if (t.slug === "savepoint" || t.slug === "amaoto" || t.slug === "flori" || t.slug === "kazeko" || t.slug === "satoyama" || t.slug === "mio") {
        expect(t.model).toBe("GPT-6.1 Sol High");
      } else if (t.slug === "iridia" || t.slug === "bathys" || t.slug === "loophouse" || t.slug === "waypoint") {
        expect(t.model).toBe("Gemini 3.8 Flash High");
      } else if (t.slug === "aubade") {
        expect(t.model).toBe("Claude Opus 5.5 Medium");
      } else if (t.slug === "satsuma" || t.slug === "calder" || t.slug === "nomi" || t.slug === "pipkin") {
        expect(t.model).toBe("Claude Sonnet 5.5 High");
      } else if (opusSlugs.includes(t.slug)) {
        expect(t.model).toBe("Claude Opus 5.5 High");
      } else if (t.slug === "wowflutter") {
        expect(t.model).toBe("Claude Sonnet 5.5 High");
      } else if (t.slug === "tourne" || t.slug === "patchbay") {
        expect(t.model).toBe("Claude Sonnet 5.5 Low");
      } else if (t.slug === "alpine-reel") {
        expect(t.model).toBe("GPT-6 Astra Max");
      } else {
        expect(t.model).toBe("GPT-6 Astra Max");
      }
    }
  });

  it("contains the expected categories including 'all'", () => {
    const categoryIds = CATEGORIES.map((c) => c.id);
    expect(categoryIds).toContain("all");
    expect(categoryIds).toContain("3d");
    expect(categoryIds).toContain("editorial");
    expect(categoryIds).toContain("commerce");
    expect(categoryIds).toContain("deck");
    expect(categoryIds).toContain("ai");
    expect(categoryIds).toContain("saas");
    expect(categoryIds).toContain("app");
    expect(categoryIds).toContain("marketing");
    expect(categoryIds).toContain("portfolio");
    expect(categoryIds).toContain("gradient");
    expect(categoryIds).toContain("glass");
    expect(categoryIds).toContain("minimalistic");
    expect(categoryIds).toContain("brutalist");
    expect(categoryIds).toContain("studio");
    expect(categoryIds).toContain("food");
    expect(categoryIds).toContain("hospitality");
    expect(categoryIds).not.toContain("showcase");
    expect(categoryIds).not.toContain("scroll-animation");
  });

  it("files WOWFLUTTER under Editorial with its rebuild prompt inlined", () => {
    const wowflutter = TEMPLATES.find((t) => t.slug === "wowflutter");
    expect(wowflutter?.category).toBe("editorial");
    expect(wowflutter?.promptMarkdown).toContain('rebuild "WOWFLUTTER"');
    expect(wowflutter?.promptMarkdown).toContain("#FF3D8B");
  });

  it("files Maison Vérane under Editorial with its rebuild prompt inlined", () => {
    const verane = TEMPLATES.find((t) => t.slug === "verane");
    expect(verane?.category).toBe("editorial");
    expect(verane?.promptMarkdown).toContain('rebuild "MAISON VÉRANE"');
    expect(verane?.promptMarkdown).toContain("#2A1E22");
  });

  it("files Noctiluca under 3D with its rebuild prompt inlined", () => {
    const noctiluca = TEMPLATES.find((t) => t.slug === "noctiluca");
    expect(noctiluca?.category).toBe("3d");
    expect(noctiluca?.promptMarkdown).toContain('rebuild "Noctiluca"');
    expect(noctiluca?.promptMarkdown).toContain("#C9B8FF");
  });

  it("files IRIDIA under 3D with its rebuild prompt inlined", () => {
    const iridia = TEMPLATES.find((t) => t.slug === "iridia");
    expect(iridia?.category).toBe("3d");
    expect(iridia?.promptMarkdown).toContain('rebuild "IRIDIA"');
    expect(iridia?.promptMarkdown).toContain("#00F0FF");
  });

  it("files BATHYS under Editorial with its rebuild prompt inlined", () => {
    const bathys = TEMPLATES.find((t) => t.slug === "bathys");
    expect(bathys?.category).toBe("editorial");
    expect(bathys?.promptMarkdown).toContain('rebuild "BATHYS"');
    expect(bathys?.promptMarkdown).toContain("#00E5FF");
  });

  it("files AUBADE under Marketing with its rebuild prompt inlined", () => {
    const aubade = TEMPLATES.find((t) => t.slug === "aubade");
    expect(aubade?.category).toBe("marketing");
    expect(aubade?.promptMarkdown).toContain('rebuild "AUBADE"');
    expect(aubade?.promptMarkdown).toContain("#8E1F3A");
  });

  it("files Satsuma under App with its rebuild prompt inlined", () => {
    const satsuma = TEMPLATES.find((t) => t.slug === "satsuma");
    expect(satsuma?.category).toBe("app");
    expect(satsuma?.promptMarkdown).toContain('rebuild "Satsuma"');
    expect(satsuma?.promptMarkdown).toContain("#FF7A2F");
  });

  it("files CALDER & ROWE under Editorial with its rebuild prompt inlined", () => {
    const calder = TEMPLATES.find((t) => t.slug === "calder");
    expect(calder?.category).toBe("editorial");
    expect(calder?.promptMarkdown).toContain('rebuild "CALDER & ROWE"');
    expect(calder?.promptMarkdown).toContain("#C9A55A");
  });

  it("files KINETIC under Three.js with its rebuild prompt inlined", () => {
    const kinetic = TEMPLATES.find((t) => t.slug === "kinetic");
    expect(kinetic?.category).toBe("threejs");
    expect(kinetic?.promptMarkdown).toContain('rebuild "KINETIC"');
    expect(kinetic?.promptMarkdown).toContain("#FF6B2B");
  });

  it("files RILL under Editorial with its rebuild prompt inlined", () => {
    const rill = TEMPLATES.find((t) => t.slug === "rill");
    expect(rill?.category).toBe("editorial");
    expect(rill?.promptMarkdown).toContain('rebuild "RILL"');
    expect(rill?.promptMarkdown).toContain("#14231E");
  });

  it("files HIYAS under App with its rebuild prompt inlined", () => {
    const hiyas = TEMPLATES.find((t) => t.slug === "hiyas");
    expect(hiyas?.category).toBe("app");
    expect(hiyas?.promptMarkdown).toContain('rebuild "HIYAS"');
    expect(hiyas?.promptMarkdown).toContain("#0B2A4A");
  });

  it("files SEREIN under Minimal with its fold-out prompt inlined", () => {
    const serein = TEMPLATES.find((t) => t.slug === "serein");
    expect(serein?.category).toBe("minimalistic");
    expect(serein?.promptMarkdown).toContain('rebuild "SEREIN Bureau"');
    expect(serein?.promptMarkdown).toContain("#A8D6CC");
  });

  it("files PERIGEE under 3D with its rebuild prompt inlined", () => {
    const perigee = TEMPLATES.find((t) => t.slug === "perigee");
    expect(perigee?.category).toBe("3d");
    expect(perigee?.promptMarkdown).toContain('rebuild "PERIGEE"');
    expect(perigee?.promptMarkdown).toContain("#FFB36B");
  });

  it("files LOAM under 3D with its rebuild prompt inlined", () => {
    const loam = TEMPLATES.find((t) => t.slug === "loam");
    expect(loam?.category).toBe("3d");
    expect(loam?.promptMarkdown).toContain('rebuild "LOAM"');
    expect(loam?.promptMarkdown).toContain("#C8E64C");
  });

  it("files PARALLEL under AI with its rebuild prompt inlined", () => {
    const parallel = TEMPLATES.find((t) => t.slug === "parallel");
    expect(parallel?.category).toBe("ai");
    expect(parallel?.promptMarkdown).toContain("PARALLEL");
    expect(parallel?.promptMarkdown).toContain("#E85D36");
  });

  it("files Jules Mercer under Portfolio with its rebuild prompt inlined", () => {
    const mercer = TEMPLATES.find((t) => t.slug === "mercer");
    expect(mercer?.category).toBe("portfolio");
    expect(mercer?.promptMarkdown).toContain("Jules Mercer");
    expect(mercer?.promptMarkdown).toContain("#0A0D10");
  });

  it("files DATUM under 3D with its rebuild prompt inlined", () => {
    const datum = TEMPLATES.find((t) => t.slug === "datum");
    expect(datum?.category).toBe("3d");
    expect(datum?.promptMarkdown.trim()).toBe(
      fs.readFileSync(path.join(process.cwd(), "src/app/(datum)/datum/PROMPT.md"), "utf8").replace(/\r\n/g, "\n").trim(),
    );
  });

  it("files Sonde under AI with its rebuild prompt inlined", () => {
    const sonde = TEMPLATES.find((t) => t.slug === "sonde");
    expect(sonde?.category).toBe("ai");
    expect(sonde?.promptMarkdown.trim()).toBe(
      fs.readFileSync(path.join(process.cwd(), "src/app/(sonde)/sonde/PROMPT.md"), "utf8").replace(/\r\n/g, "\n").trim(),
    );
  });

  it("files PANCHRO under Commerce and Editorial with its rebuild prompt inlined", () => {
    const panchro = TEMPLATES.find((t) => t.slug === "panchro");
    expect(panchro?.category).toBe("commerce");
    expect(panchro?.categories).toContain("editorial");
    expect(panchro?.promptMarkdown.trim()).toBe(
      fs.readFileSync(path.join(process.cwd(), "src/app/(panchro)/panchro/PROMPT.md"), "utf8").replace(/\r\n/g, "\n").trim(),
    );
  });

  it("files FERRULE under Commerce and Editorial with its rebuild prompt inlined", () => {
    const ferrule = TEMPLATES.find((t) => t.slug === "ferrule");
    expect(ferrule?.category).toBe("commerce");
    expect(ferrule?.categories).toContain("editorial");
    expect(ferrule?.promptMarkdown.trim()).toBe(
      fs.readFileSync(path.join(process.cwd(), "src/app/(ferrule)/ferrule/PROMPT.md"), "utf8").replace(/\r\n/g, "\n").trim(),
    );
  });

  it("files CRUX under Marketing and Studio with its rebuild prompt inlined", () => {
    const crux = TEMPLATES.find((t) => t.slug === "crux");
    expect(crux?.category).toBe("marketing");
    expect(crux?.categories).toContain("studio");
    expect(crux?.promptMarkdown.trim()).toBe(
      fs.readFileSync(path.join(process.cwd(), "src/app/(crux)/crux/PROMPT.md"), "utf8").replace(/\r\n/g, "\n").trim(),
    );
  });

  it("files Clearwater Plumbing under Marketing with its rebuild prompt inlined", () => {
    const clearwater = TEMPLATES.find((t) => t.slug === "clearwater");
    expect(clearwater?.category).toBe("marketing");
    expect(clearwater?.promptMarkdown.trim()).toBe(
      fs.readFileSync(path.join(process.cwd(), "src/app/(clearwater)/clearwater/PROMPT.md"), "utf8").replace(/\r\n/g, "\n").trim(),
    );
  });

  it("files Breaker under AI and SaaS with its rebuild prompt inlined", () => {
    const breaker = TEMPLATES.find((t) => t.slug === "breaker");
    expect(breaker?.category).toBe("ai");
    expect(breaker?.categories).toContain("saas");
    expect(breaker?.promptMarkdown.trim()).toBe(
      fs.readFileSync(path.join(process.cwd(), "src/app/(breaker)/breaker/PROMPT.md"), "utf8").replace(/\r\n/g, "\n").trim(),
    );
  });

  it("files Fleck under App and Gradient with its rebuild prompt inlined", () => {
    const fleck = TEMPLATES.find((t) => t.slug === "fleck");
    expect(fleck?.category).toBe("app");
    expect(fleck?.categories).toContain("gradient");
    expect(fleck?.promptMarkdown.trim()).toBe(
      fs.readFileSync(path.join(process.cwd(), "src/app/(fleck)/fleck/PROMPT.md"), "utf8").replace(/\r\n/g, "\n").trim(),
    );
  });

  it("files All Hands under Portfolio with its rebuild prompt inlined", () => {
    const allhands = TEMPLATES.find((t) => t.slug === "allhands");
    expect(allhands?.category).toBe("portfolio");
    expect(allhands?.promptMarkdown.trim()).toBe(
      fs.readFileSync(path.join(process.cwd(), "src/app/(allhands)/allhands/PROMPT.md"), "utf8").replace(/\r\n/g, "\n").trim(),
    );
  });

  it("files Largo under Marketing with its rebuild prompt inlined", () => {
    const largo = TEMPLATES.find((t) => t.slug === "largo");
    expect(largo?.category).toBe("marketing");
    expect(largo?.promptMarkdown.trim()).toBe(
      fs.readFileSync(path.join(process.cwd(), "src/app/(largo)/largo/PROMPT.md"), "utf8").replace(/\r\n/g, "\n").trim(),
    );
  });

  it("files Credence under Marketing with its rebuild prompt inlined", () => {
    const credence = TEMPLATES.find((t) => t.slug === "credence");
    expect(credence?.category).toBe("marketing");
    expect(credence?.promptMarkdown.trim()).toBe(
      fs.readFileSync(path.join(process.cwd(), "src/app/(credence)/credence/PROMPT.md"), "utf8").replace(/\r\n/g, "\n").trim(),
    );
  });

  it("files Midcourt Circuit under Marketing with its rebuild prompt inlined", () => {
    const midcourt = TEMPLATES.find((t) => t.slug === "midcourt");
    expect(midcourt?.category).toBe("marketing");
    expect(midcourt?.promptMarkdown.trim()).toBe(
      fs.readFileSync(path.join(process.cwd(), "src/app/(midcourt)/midcourt/PROMPT.md"), "utf8").replace(/\r\n/g, "\n").trim(),
    );
  });

  it("applies the audited category reclassifications across all 41 updated templates", () => {
    const expected: Record<string, { category: string; includes: string[]; excludes?: string[] }> = {
      weft: { category: "ai", includes: ["ai", "saas"], excludes: ["studio"] },
      flyleaf: { category: "saas", includes: ["saas", "marketing"], excludes: ["studio"] },
      meridian: { category: "ai", includes: ["ai", "saas"], excludes: ["studio"] },
      talus: { category: "ai", includes: ["ai", "saas"], excludes: ["studio"] },
      corbel: { category: "ai", includes: ["ai", "saas"], excludes: ["studio"] },
      albedo: { category: "ai", includes: ["ai", "saas"], excludes: ["studio"] },
      tidewell: { category: "saas", includes: ["saas", "ai", "marketing"], excludes: ["studio"] },
      cairn: { category: "ai", includes: ["ai", "saas"], excludes: ["studio"] },
      baro: { category: "commerce", includes: ["commerce", "food"], excludes: ["studio"] },
      sabinepanco: { category: "commerce", includes: ["commerce", "editorial"], excludes: ["studio"] },
      kairok: { category: "commerce", includes: ["commerce", "editorial"], excludes: ["studio"] },
      holloway: { category: "commerce", includes: ["commerce", "studio"] },
      caleratileworks: { category: "commerce", includes: ["commerce", "editorial"], excludes: ["studio"] },
      latahbootworks: { category: "commerce", includes: ["commerce", "editorial"], excludes: ["studio"] },
      headland: { category: "commerce", includes: ["commerce", "editorial"], excludes: ["studio"] },
      serraform: { category: "commerce", includes: ["commerce", "studio", "3d"] },
      aldercrumb: { category: "food", includes: ["food", "hospitality"], excludes: ["studio"] },
      laalamosa: { category: "hospitality", includes: ["hospitality", "editorial"], excludes: ["studio"] },
      solway: { category: "hospitality", includes: ["hospitality", "editorial"], excludes: ["studio"] },
      lylyalder: { category: "hospitality", includes: ["hospitality", "commerce", "editorial"], excludes: ["studio"] },
      larkmoor: { category: "hospitality", includes: ["hospitality", "editorial"], excludes: ["studio"] },
      megacityhero: { category: "hero-background", includes: ["hero-background"], excludes: ["studio"] },
      windward: { category: "hero-background", includes: ["hero-background"], excludes: ["studio"] },
      herbanium: { category: "hero-background", includes: ["hero-background"], excludes: ["studio"] },
      mizunowa: { category: "3d", includes: ["3d", "editorial"], excludes: ["studio"] },
      coursegrade: { category: "marketing", includes: ["marketing", "studio"] },
      elevate: { category: "studio", includes: ["studio", "marketing"] },
      kurotakifoundry: { category: "studio", includes: ["studio", "editorial"] },
      cinder: { category: "food", includes: ["food", "hospitality"] },
      elsewhere: { category: "hospitality", includes: ["hospitality", "editorial"] },
      stillwater: { category: "minimalistic", includes: ["minimalistic", "editorial", "hospitality"] },
      koji: { category: "3d", includes: ["3d", "commerce", "food", "hospitality"] },
      khora: { category: "editorial", includes: ["editorial", "minimalistic", "hospitality"] },
      aubade: { category: "marketing", includes: ["marketing", "editorial", "hospitality"] },
      nightline: { category: "editorial", includes: ["editorial", "minimalistic", "hospitality"] },
      forum: { category: "saas", includes: ["saas", "gsap", "motion"] },
      postmark: { category: "app", includes: ["app", "gsap", "motion"] },
      aurel: { category: "editorial", includes: ["editorial", "commerce", "gsap"] },
      orbitbeyond: { category: "editorial", includes: ["editorial", "gsap", "motion"] },
      truecut: { category: "marketing", includes: ["marketing"], excludes: ["commerce"] },
      mio: { category: "editorial", includes: ["editorial", "portfolio"] },
    };

    for (const [slug, spec] of Object.entries(expected)) {
      const template = TEMPLATES.find((t) => t.slug === slug);
      expect(template, slug).toBeDefined();
      expect(template?.category, slug).toBe(spec.category);
      for (const cat of spec.includes) {
        expect(template?.categories, `${slug} missing ${cat}`).toContain(cat);
      }
      for (const cat of spec.excludes ?? []) {
        expect(template?.categories, `${slug} should not contain ${cat}`).not.toContain(cat);
      }
    }
  });
});
