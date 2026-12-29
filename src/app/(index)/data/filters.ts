import { CATEGORIES, type CategoryId, type GalleryTemplate, getTemplateCategories } from "./categories";

export const MODEL_FILTERS = [
  { id: "all", label: "All models" },
  { id: "claude", label: "Claude" },
  { id: "openai", label: "OpenAI" },
  { id: "gemini", label: "Gemini" },
  { id: "other", label: "Other" },
] as const;
export type ModelFilter = (typeof MODEL_FILTERS)[number]["id"];
export type SortKey = "date" | "likes" | "downloads" | "recent";
export type SortDirection = "desc" | "asc";
export interface GalleryFilters { category: CategoryId; model: ModelFilter; query: string; sort: SortKey; dir: SortDirection }

const CATEGORY_LABEL_MAP: ReadonlyMap<CategoryId, string> = new Map(
  CATEGORIES.map((item) => [item.id, item.label]),
);

const NON_PLURAL_RE =
  /(?:ss|us|is|ics|js|css|saas|lens|news|atlas|canvas|series|species|process|wellness|business|fitness|access|express|address|progress|wireless|headless|serverless)$/;

function foldText(value: string): string {
  return value
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLocaleLowerCase();
}

export function stemWord(word: string): string {
  if (word.length < 4 || NON_PLURAL_RE.test(word)) return word;
  if (word.length >= 5 && word.endsWith("ies")) return `${word.slice(0, -3)}y`;
  if (word.length >= 5 && /(?:sh|ch|x|z|o)es$/.test(word)) return word.slice(0, -2);
  if (word.endsWith("s")) return word.slice(0, -1);
  return word;
}

const SYNONYM_GROUPS: readonly (readonly string[])[] = [
  ["bakery", "bread", "pastry", "sourdough", "cafe", "coffee", "espresso", "roaster"],
  ["hospitality", "hotel", "inn", "resort", "stay", "retreat", "lodge", "villa", "cabin", "restaurant", "dining", "spa", "sauna"],
  ["food", "restaurant", "dining", "kitchen", "grocery", "produce", "culinary"],
  ["spa", "sauna", "wellness", "sanctuary"],
  ["law", "lawyer", "attorney", "legal", "advisory", "counsel"],
  ["commerce", "ecommerce", "shop", "store", "storefront", "dtc", "retail", "shopify"],
  ["saas", "software", "b2b", "platform", "devtools", "crm", "productivity"],
  ["ai", "agent", "agentic", "llm", "copilot", "automation", "robotics"],
  ["studio", "agency", "consultancy", "collective", "foundry", "atelier"],
  ["portfolio", "photographer", "photography", "director", "artist", "developer", "designer"],
  ["fintech", "finance", "payments", "credit", "savings", "money"],
  ["gym", "fitness", "bouldering", "climbing", "golf", "basketball", "sports", "athletics"],
  ["plumber", "plumbing", "hvac", "contractor", "trades"],
  ["excavation", "earthworks", "masonry", "stonework", "hardscape"],
  ["mover", "removals", "piano"],
  ["apparel", "fashion", "clothing", "footwear", "shoe", "boot", "techwear"],
  ["jewelry", "jewellery", "silver"],
  ["watchmaking", "horology", "timepiece"],
  ["perfume", "parfumerie", "fragrance"],
  ["music", "audio", "sound", "record", "vinyl", "synth"],
  ["gaming", "game", "console", "handheld"],
  ["3d", "webgl", "webgpu", "threejs", "r3f", "shader", "glsl"],
  ["minimal", "minimalistic", "minimalist"],
  ["brutalist", "brutalism", "swiss"],
  ["deck", "pitch", "slide", "presentation", "keynote"],
  ["train", "railway", "sleeper"],
  ["travel", "expedition", "luggage"],
  ["architecture", "architectural", "interior", "furniture", "ceramics", "pottery", "tile", "lighting", "acoustic"],
  ["vet", "veterinary", "pet", "dog", "clinic"],
];

// 1-hop group union only (never transitive closure) to avoid cross-domain leakage.
const SYNONYM_MAP: ReadonlyMap<string, ReadonlySet<string>> = (() => {
  const map = new Map<string, Set<string>>();
  for (const group of SYNONYM_GROUPS) {
    for (const word of group) {
      let peers = map.get(word);
      if (!peers) {
        peers = new Set<string>();
        map.set(word, peers);
      }
      for (const other of group) {
        if (other !== word) peers.add(other);
      }
    }
  }
  return map;
})();

interface SearchIndex {
  fingerprint: string;
  haystack: string;
  tokens: ReadonlySet<string>;
}

const searchIndexCache = new WeakMap<GalleryTemplate, SearchIndex>();

function getSearchIndex(template: GalleryTemplate): SearchIndex {
  const templateCategories = getTemplateCategories(template);
  const fingerprint = [
    template.slug,
    template.title,
    template.description,
    template.industry,
    template.stack,
    template.model,
    template.category,
    templateCategories.join(","),
    template.badges.join(","),
  ].join("\x1f");
  const cached = searchIndexCache.get(template);
  if (cached && cached.fingerprint === fingerprint) return cached;
  const categoryLabels = templateCategories
    .map((catId) => CATEGORY_LABEL_MAP.get(catId) ?? "")
    .join(" ");
  const haystack = foldText([
    template.slug,
    template.title,
    template.description,
    template.industry,
    template.stack,
    template.model,
    modelFamily(template.model),
    categoryLabels,
    ...templateCategories,
    ...template.badges,
  ].join(" ")).replace(/\be-?commerce\b/g, "e-commerce ecommerce");
  const tokens = new Set<string>();
  for (const token of haystack.split(/[^a-z0-9]+/)) {
    if (!token) continue;
    tokens.add(token);
    tokens.add(stemWord(token));
  }
  const index: SearchIndex = { fingerprint, haystack, tokens };
  searchIndexCache.set(template, index);
  return index;
}

export function modelFamily(model: string): Exclude<ModelFilter, "all"> {
  if (/claude/i.test(model)) return "claude";
  if (/openai|gpt|codex|^o[1-9](?:\b|\s)/i.test(model)) return "openai";
  if (/gemini/i.test(model)) return "gemini";
  return "other";
}

export function readFilters(search: string): GalleryFilters {
  const params = new URLSearchParams(search);
  const rawSort = params.get("sort");
  const sort: SortKey =
    rawSort === "likes" || rawSort === "downloads" || rawSort === "recent" ? rawSort : "date";
  return {
    category: CATEGORIES.find((item) => item.id === params.get("category"))?.id ?? "all",
    model: MODEL_FILTERS.find((item) => item.id === params.get("model"))?.id ?? "all",
    query: (params.get("q") ?? "").slice(0, 160),
    sort,
    dir: sort === "recent" ? "desc" : params.get("dir") === "asc" ? "asc" : "desc",
  };
}

export function filterTemplates<T extends GalleryTemplate>(templates: readonly T[], filters: Pick<GalleryFilters, "category" | "model" | "query">): T[] {
  const terms = foldText(filters.query)
    .replace(/\be-commerce\b/g, "ecommerce")
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  return templates.filter((template) => {
    const templateCategories = getTemplateCategories(template);
    if (filters.category !== "all" && !templateCategories.includes(filters.category)) return false;
    if (filters.model !== "all" && filters.model !== modelFamily(template.model)) return false;
    if (terms.length === 0) return true;
    const { haystack, tokens } = getSearchIndex(template);
    return terms.every((term) => {
      const clean = term.replace(/^[^a-z0-9]+|[^a-z0-9]+$/g, "");
      const stem = clean ? stemWord(clean) : term;
      const synonyms = SYNONYM_MAP.get(stem) ?? SYNONYM_MAP.get(clean);
      const directMatch = synonyms && stem.length <= 3
        ? tokens.has(clean) || tokens.has(stem)
        : haystack.includes(term) || (stem !== term && haystack.includes(stem));
      if (directMatch) return true;
      if (!synonyms) return false;
      for (const syn of synonyms) {
        if (tokens.has(syn)) return true;
      }
      return false;
    });
  });
}

export function sortTemplates<T extends GalleryTemplate>(templates: readonly T[], sort: SortKey, dir: SortDirection,
  counts?: Record<string, { up: number; down: number }>,
  downloadCounts?: Record<string, number>,
  lastDownloadedAt?: Record<string, string>): T[] {
  const newest = (a: T, b: T) =>
    b.createdAt.localeCompare(a.createdAt) || b.registrationOrder - a.registrationOrder;
  const recentMs =
    sort === "recent" && lastDownloadedAt
      ? (() => {
          const map = new Map<string, number>();
          for (const [slug, timestamp] of Object.entries(lastDownloadedAt)) {
            if (typeof timestamp !== "string" || !timestamp.trim()) continue;
            const ms = Date.parse(timestamp);
            if (Number.isFinite(ms)) map.set(slug, ms);
          }
          return map;
        })()
      : null;
  return templates.slice().sort((a, b) => {
    if (sort === "recent" && recentMs) {
      const aTime = recentMs.get(a.slug);
      const bTime = recentMs.get(b.slug);
      if (aTime !== undefined && bTime !== undefined) return (bTime - aTime) || newest(a, b);
      if (aTime !== undefined) return -1;
      if (bTime !== undefined) return 1;
      return newest(a, b);
    }
    if (sort === "likes" && counts) {
      const delta = (counts[a.slug]?.up ?? 0) - (counts[b.slug]?.up ?? 0);
      return (dir === "asc" ? delta : -delta) || newest(a, b);
    }
    if (sort === "downloads" && downloadCounts) {
      const delta = (downloadCounts[a.slug] ?? 0) - (downloadCounts[b.slug] ?? 0);
      return (dir === "asc" ? delta : -delta) || newest(a, b);
    }
    return newest(a, b) * (sort === "date" && dir === "asc" ? -1 : 1);
  });
}
