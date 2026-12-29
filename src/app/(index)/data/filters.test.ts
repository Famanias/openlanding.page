import { describe, expect, it } from "vitest";
import { filterTemplates, modelFamily, readFilters, sortTemplates, stemWord } from "./filters";
import { CATEGORIES, TEMPLATES } from "./templates";

describe("gallery discovery", () => {
  it("filters overlapping technology and effect categories and preserves URL selections", () => {
    for (const category of ["threejs", "gsap", "motion", "shaders", "interactive-backgrounds"] as const) {
      expect(readFilters(`?category=${category}`).category).toBe(category);
      expect(filterTemplates(TEMPLATES, { category, model: "all", query: "" }).length).toBeGreaterThan(0);
    }
    for (const category of ["threejs", "shaders", "interactive-backgrounds"] as const) {
      expect(filterTemplates(TEMPLATES, { category, model: "all", query: "surface" }).some(t => t.slug === "surface08")).toBe(true);
    }
    expect(readFilters("?category=webgl").category).toBe("all");
    expect(readFilters("?category=webgpu").category).toBe("all");
  });
  it("groups the catalog's model names by provider", () => {
    expect(modelFamily("Claude Opus 5.5 High")).toBe("claude");
    expect(modelFamily("GPT-6 Astra Max")).toBe("openai");
    expect(modelFamily("Gemini 3.8 Flash High")).toBe("gemini");
    expect(modelFamily("MiMo v2.6 Flash Free")).toBe("other");
  });
  it("intersects search, category, and model", () => {
    expect(filterTemplates(TEMPLATES, { query: "trace", category: "3d", model: "openai" }).map((item) => item.slug)).toEqual(["trace"]);
    expect(filterTemplates(TEMPLATES, { query: "trace", category: "3d", model: "claude" })).toEqual([]);
  });
  it("searches multiword descriptions and provider aliases without case sensitivity", () => {
    const matches = filterTemplates(TEMPLATES, { query: " OPENAI spatial ", category: "all", model: "all" });
    expect(matches.some((item) => item.slug === "trace")).toBe(true);
  });
  it("validates URL enums, preserves literal search text, and limits its length", () => {
    expect(readFilters("?model=invalid&category=invalid&q=%3Cscript%3E")).toEqual({ model: "all", category: "all", query: "<script>", sort: "date", dir: "desc" });
    expect(readFilters(`?q=${"a".repeat(300)}`).query).toHaveLength(160);
  });
  it("filters brutalist, glass, gradient, and studio according to re-categorization specifications", () => {
    const brutalistSlugs = filterTemplates(TEMPLATES, { category: "brutalist", model: "all", query: "" }).map((t) => t.slug);
    expect(brutalistSlugs).toEqual(["datum", "glyphwork", "riff", "noiseclub", "chinagraph"]);

    const glassSlugs = filterTemplates(TEMPLATES, { category: "glass", model: "all", query: "" }).map((t) => t.slug);
    expect(glassSlugs).toEqual(["lumen", "lowtide", "cullet", "valence", "orrery"]);
    expect(glassSlugs).not.toContain("starriot");
    expect(glassSlugs).not.toContain("trace");

    const gradientSlugs = filterTemplates(TEMPLATES, { category: "gradient", model: "all", query: "" }).map((t) => t.slug);
    expect(gradientSlugs).toContain("starriot");
    expect(gradientSlugs).toContain("iridia");
    expect(gradientSlugs).not.toContain("wowflutter");
    expect(gradientSlugs).not.toContain("kinetic");
    expect(gradientSlugs).not.toContain("xibalba");
    expect(gradientSlugs).not.toContain("landingx");
    expect(gradientSlugs).not.toContain("lumen");
    expect(gradientSlugs).not.toContain("valence");
    expect(gradientSlugs).not.toContain("tally");

    const studioSlugs = filterTemplates(TEMPLATES, { category: "studio", model: "all", query: "" }).map((t) => t.slug);
    expect(studioSlugs).toContain("volume-zero");
    expect(studioSlugs).toContain("tessera");
    expect(studioSlugs).toContain("noiseclub");
    expect(studioSlugs).toContain("understudy");
    expect(studioSlugs).toContain("holloway");
    expect(studioSlugs).not.toContain("calder");
    expect(studioSlugs).not.toContain("koji");
    expect(studioSlugs).not.toContain("kinetic");
    for (const removedFromStudio of [
      "weft",
      "flyleaf",
      "meridian",
      "talus",
      "corbel",
      "albedo",
      "tidewell",
      "cairn",
      "baro",
      "sabinepanco",
      "kairok",
      "caleratileworks",
      "latahbootworks",
      "headland",
      "aldercrumb",
      "laalamosa",
      "solway",
      "lylyalder",
      "larkmoor",
      "megacityhero",
      "windward",
      "herbanium",
      "mizunowa",
    ]) {
      expect(studioSlugs, removedFromStudio).not.toContain(removedFromStudio);
    }

    const foodSlugs = filterTemplates(TEMPLATES, { category: "food", model: "all", query: "" }).map((t) => t.slug);
    expect(foodSlugs).toEqual(["aldercrumb", "baro", "cinder", "mesamarket", "poppypatch", "pipkin", "koji"]);

    expect(readFilters("?category=hospitality").category).toBe("hospitality");
    const hospitalitySlugs = filterTemplates(TEMPLATES, { category: "hospitality", model: "all", query: "" }).map((t) => t.slug);
    expect(hospitalitySlugs).toEqual([
      "aldercrumb",
      "larkmoor",
      "lylyalder",
      "laalamosa",
      "solway",
      "cinder",
      "elsewhere",
      "khora",
      "stillwater",
      "nightline",
      "aubade",
      "koji",
    ]);
  });
  it("removes the specified templates from the commerce category without deleting them", () => {
    const removedSlugs = ["loophouse", "iridia", "satsuma", "volume-zero", "openhouse", "nomi", "aftercart", "fixture", "valence", "halodesk", "avel", "pello", "cullet", "chinagraph"] as const;
    const commerceSlugs = filterTemplates(TEMPLATES, { category: "commerce", model: "all", query: "" }).map((t) => t.slug);
    for (const slug of removedSlugs) {
      expect(commerceSlugs).not.toContain(slug);
      expect(TEMPLATES.some((t) => t.slug === slug)).toBe(true);
    }
  });
  it("files Chinagraph and Alpine Reel under portfolio", () => {
    const portfolioSlugs = filterTemplates(TEMPLATES, { category: "portfolio", model: "all", query: "" }).map((t) => t.slug);
    expect(portfolioSlugs).toContain("chinagraph");
    expect(portfolioSlugs).toContain("alpine-reel");
  });
  it("removes showcase and scroll-animation categories entirely", () => {
    expect(CATEGORIES.map((category) => category.id)).not.toContain("showcase");
    expect(CATEGORIES.map((category) => category.id)).not.toContain("scroll-animation");
    expect(readFilters("?category=showcase").category).toBe("all");
    expect(readFilters("?category=scroll-animation").category).toBe("all");
    for (const template of TEMPLATES) {
      expect(template.category).not.toBe("showcase");
      expect(template.categories).not.toContain("showcase");
      expect(template.categories).not.toContain("scroll-animation");
    }
  });
  it("renames minimal to minimalistic and removes the specified templates", () => {
    expect(readFilters("?category=minimal").category).toBe("all");
    expect(readFilters("?category=minimalistic").category).toBe("minimalistic");
    const removedSlugs = ["loam", "rill", "volume-zero", "chinagraph", "pipkin", "understudy", "amaoto", "hiyas"] as const;
    const minimalisticSlugs = filterTemplates(TEMPLATES, { category: "minimalistic", model: "all", query: "" }).map((t) => t.slug);
    for (const slug of removedSlugs) {
      expect(minimalisticSlugs).not.toContain(slug);
      expect(TEMPLATES.some((t) => t.slug === slug)).toBe(true);
    }
  });
});

describe("gallery search stemming, synonyms, and diacritics", () => {
  const searchSlugs = (query: string) =>
    filterTemplates(TEMPLATES, { category: "all", model: "all", query }).map((t) => t.slug);

  it("stems plurals without corrupting short or non-plural domain words", () => {
    expect(stemWord("bakeries")).toBe("bakery");
    expect(stemWord("pastries")).toBe("pastry");
    expect(stemWord("watches")).toBe("watch");
    expect(stemWord("boxes")).toBe("box");
    expect(stemWord("hotels")).toBe("hotel");
    expect(stemWord("inns")).toBe("inn");
    expect(stemWord("spas")).toBe("spa");
    expect(stemWord("lawyers")).toBe("lawyer");
    expect(stemWord("stores")).toBe("store");
    expect(stemWord("plumbers")).toBe("plumber");

    for (const keep of [
      "ai",
      "3d",
      "spa",
      "inn",
      "vet",
      "saas",
      "css",
      "js",
      "glass",
      "lens",
      "canvas",
      "wellness",
      "ceramics",
      "robotics",
      "talus",
      "nexus",
    ]) {
      expect(stemWord(keep), keep).toBe(keep);
    }
  });

  it("matches bakery, hospitality, law, and commerce synonym groups accurately", () => {
    for (const q of ["bakery", "bakeries", "bread", "pastry", "pastries", "cafe", "cafes", "coffee", "espresso"]) {
      expect(searchSlugs(q), q).toEqual(["aldercrumb", "baro"]);
    }

    const expectedHospitality = [
      "aldercrumb",
      "larkmoor",
      "lylyalder",
      "laalamosa",
      "solway",
      "cinder",
      "elsewhere",
      "khora",
      "stillwater",
      "nightline",
      "aubade",
      "koji",
    ];
    for (const q of ["hotel", "hotels", "inn", "inns", "resort", "resorts", "spa", "spas", "retreat", "retreats", "hospitality"]) {
      const slugs = searchSlugs(q);
      for (const expectedSlug of expectedHospitality) {
        expect(slugs, `${q} should include ${expectedSlug}`).toContain(expectedSlug);
      }
      for (const excludedSlug of ["sonde", "celestial-horizon", "megacityhero", "headland"]) {
        expect(slugs, `${q} should exclude ${excludedSlug}`).not.toContain(excludedSlug);
      }
    }

    for (const q of ["law", "lawyer", "lawyers", "attorney", "attorneys", "legal"]) {
      expect(searchSlugs(q), q).toEqual(["calder"]);
    }

    for (const q of ["commerce", "ecommerce", "e-commerce", "dtc", "store", "stores", "shop", "shops"]) {
      const slugs = searchSlugs(q);
      for (const expectedSlug of ["baro", "sabinepanco", "caleratileworks", "latahbootworks", "headland", "holloway", "kairok", "pipkin"]) {
        expect(slugs, `${q} should include ${expectedSlug}`).toContain(expectedSlug);
      }
    }
  });

  it("matches incomplete hyphenated e-commerce prefixes as well as completed aliases", () => {
    for (const prefix of ["e-comm", "e-commerc"]) {
      const slugs = searchSlugs(prefix);
      expect(slugs, `${prefix} should include pipkin`).toContain("pipkin");
      expect(slugs, `${prefix} should include fixture`).toContain("fixture");
    }

    const hyphenated = searchSlugs("e-commerce");
    const collapsed = searchSlugs("ecommerce");
    expect(hyphenated).toEqual(collapsed);
    expect(hyphenated).toContain("pipkin");
    expect(hyphenated).toContain("fixture");
    expect(hyphenated).toContain("baro");
  });

  it("folds diacritics, handles short-token precision, preserves live prefix typing, and intersects multi-term queries", () => {
    expect(searchSlugs("loyly")).toEqual(["lylyalder"]);
    expect(searchSlugs("koji")).toEqual(["koji"]);
    expect(searchSlugs("verane")).toEqual(["verane"]);
    expect(searchSlugs("jewelry")).toEqual(["morta"]);
    expect(searchSlugs("jewellery")).toEqual(["morta"]);
    expect(searchSlugs("plumbers")).toEqual(["clearwater"]);
    expect(searchSlugs("vet")).toEqual(["snoot"]);
    expect(searchSlugs("vet")).not.toContain("sabinepanco");

    const aiSlugs = searchSlugs("ai");
    expect(aiSlugs).toContain("weft");
    expect(aiSlugs).not.toContain("clearwater");
    expect(aiSlugs).not.toContain("largo");
    expect(aiSlugs).not.toContain("aldercrumb");

    expect(searchSlugs("bak")).toContain("aldercrumb");
    expect(searchSlugs("bakery seattle")).toContain("aldercrumb");
    expect(searchSlugs("hotel train")).toEqual(["nightline", "aubade"]);
    expect(searchSlugs("   ")).toHaveLength(TEMPLATES.length);
  });

  it("rebuilds the search index when categories or badges are mutated in place", () => {
    const clone = {
      ...TEMPLATES[0],
      categories: [...TEMPLATES[0].categories],
      badges: [...TEMPLATES[0].badges],
    };
    expect(filterTemplates([clone], { category: "all", model: "all", query: "zxqbadge" })).toEqual([]);
    clone.badges.push("zxqbadge");
    expect(filterTemplates([clone], { category: "all", model: "all", query: "zxqbadge" })).toEqual([clone]);
    clone.categories.push("food");
    expect(filterTemplates([clone], { category: "all", model: "all", query: "culinary" })).toEqual([clone]);
  });
});

describe("gallery sorting", () => {
  const older = { ...TEMPLATES[0], slug: "orrery" as const, createdAt: "2026-10-20", registrationOrder: 1 };
  const newer = { ...TEMPLATES[0], slug: "koji" as const, createdAt: "2026-10-21", registrationOrder: 2 };
  const latest = { ...TEMPLATES[0], slug: "keytu" as const, createdAt: "2026-10-21", registrationOrder: 3 };
  const items = [newer, older, latest];
  it("validates URL sort values and defaults to latest added", () => {
    expect(readFilters("?sort=likes&dir=asc")).toMatchObject({ sort: "likes", dir: "asc" });
    expect(readFilters("?sort=downloads")).toMatchObject({ sort: "downloads", dir: "desc" });
    expect(readFilters("?sort=bad&dir=bad")).toMatchObject({ sort: "date", dir: "desc" });
  });
  it("sorts dates and append-order ties in both directions without mutating input", () => {
    expect(sortTemplates(items, "date", "desc")).toEqual([latest, newer, older]);
    expect(sortTemplates(items, "date", "asc")).toEqual([older, newer, latest]);
    expect(items).toEqual([newer, older, latest]);
  });
  it("sorts likes both ways, breaks ties by latest added, and ignores dislikes", () => {
    const counts = { orrery: { up: 9, down: 99 }, koji: { up: 2, down: 0 }, keytu: { up: 2, down: 5 } };
    expect(sortTemplates(items, "likes", "desc", counts)).toEqual([older, latest, newer]);
    expect(sortTemplates(items, "likes", "asc", counts)).toEqual([latest, newer, older]);
  });
  it("sorts downloads descending, breaks ties by latest added, and falls back to latest added while loading", () => {
    const downloadCounts = { orrery: 4, koji: 1 };
    expect(sortTemplates(items, "downloads", "desc", undefined, downloadCounts)).toEqual([older, newer, latest]);
    expect(sortTemplates(items, "downloads", "desc")).toEqual([latest, newer, older]);
    expect(sortTemplates(items, "downloads", "desc", undefined, {})).toEqual([latest, newer, older]);
  });
  it("uses latest-added order while counts load, and treats missing counts as zero", () => {
    expect(sortTemplates(items, "likes", "asc")).toEqual([latest, newer, older]);
    expect(sortTemplates(items, "likes", "desc", {})).toEqual([latest, newer, older]);
  });
  it("normalizes recent sort URLs to desc", () => {
    expect(readFilters("?sort=recent")).toMatchObject({ sort: "recent", dir: "desc" });
    expect(readFilters("?sort=recent&dir=asc")).toMatchObject({ sort: "recent", dir: "desc" });
  });
  it("sorts recent downloads by epoch ms, ties by latest added, and degrades cleanly", () => {
    // Fractional seconds verify numeric epoch-ms comparison (ASCII 'Z' > '.' would invert localeCompare).
    expect(
      sortTemplates(items, "recent", "desc", undefined, undefined, {
        orrery: "2026-12-22T12:00:00.500Z",
        koji: "2026-12-22T12:00:00Z",
      }),
    ).toEqual([older, newer, latest]);

    // Exact timestamp ties break by latest added; invalid strings are treated as never-downloaded; epoch 0 beats never-downloaded.
    expect(
      sortTemplates(items, "recent", "desc", undefined, undefined, {
        orrery: "2026-12-22T12:00:00.000Z",
        koji: "2026-12-22T12:00:00Z",
        keytu: "not-a-date",
      }),
    ).toEqual([newer, older, latest]);

    expect(
      sortTemplates(items, "recent", "desc", undefined, undefined, {
        orrery: "1970-01-01T00:00:00.000Z",
        koji: "",
      }),
    ).toEqual([older, latest, newer]);

    expect(sortTemplates(items, "recent", "desc")).toEqual([latest, newer, older]);
    expect(sortTemplates(items, "recent", "desc", undefined, undefined, {})).toEqual([latest, newer, older]);
    expect(items).toEqual([newer, older, latest]);
  });
});
