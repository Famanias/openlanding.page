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
  const terms = filters.query.trim().toLocaleLowerCase().split(/\s+/).filter(Boolean);
  return templates.filter((template) => {
    const templateCategories = getTemplateCategories(template);
    if (filters.category !== "all" && !templateCategories.includes(filters.category)) return false;
    if (filters.model !== "all" && filters.model !== modelFamily(template.model)) return false;
    const categoryLabels = templateCategories
      .map((catId) => CATEGORIES.find((item) => item.id === catId)?.label ?? "")
      .join(" ");
    const haystack = [template.title, template.description, template.industry, template.stack,
      template.model, modelFamily(template.model), categoryLabels, ...template.badges].join(" ").toLocaleLowerCase();
    return terms.every((term) => haystack.includes(term));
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
