import type { TECHNOLOGY_TAGS } from "./technology-tags";
import type { TemplateSlug } from "./templates";

export type CategoryId =
  | "all"
  | "3d"
  | "editorial"
  | "commerce"
  | "deck"
  | "ai"
  | "saas"
  | "app"
  | "marketing"
  | "portfolio"
  | "gradient"
  | "glass"
  | "minimalistic"
  | "brutalist"
  | "studio"
  | "food"
  | "hospitality"
  | "hero-background"
  | keyof typeof TECHNOLOGY_TAGS;

export type TemplateCategory = Exclude<CategoryId, "all">;

export interface Category {
  id: CategoryId;
  label: string;
}

export interface TemplateDetails {
  bestFor: string;
  sections: readonly string[];
  visualNotes: string;
}

export interface TemplateItem {
  slug: TemplateSlug;
  createdAt: string;
  /** Derived from append order; later registrations win same-day ties. */
  registrationOrder: number;
  hasDownload?: boolean;
  title: string;
  description: string;
  category: TemplateCategory;
  categories: TemplateCategory[];
  industry: string;
  stack: string;
  badges: string[];
  previewImage: string;
  promptMarkdown: string;
  model: string;
  archived?: boolean;
  details?: TemplateDetails;
}

/** Slim gallery projection sent from Server Components to client islands without promptMarkdown or editorial details. */
export type GalleryTemplate = Omit<TemplateItem, "promptMarkdown" | "details">;

export function toGalleryTemplate(template: TemplateItem): GalleryTemplate {
  return {
    slug: template.slug,
    createdAt: template.createdAt,
    registrationOrder: template.registrationOrder,
    title: template.title,
    description: template.description,
    category: template.category,
    categories: template.categories,
    industry: template.industry,
    stack: template.stack,
    badges: template.badges,
    previewImage: template.previewImage,
    model: template.model,
    ...(template.hasDownload !== undefined ? { hasDownload: template.hasDownload } : {}),
    ...(template.archived !== undefined ? { archived: template.archived } : {}),
  };
}

export function getTemplateCategories(template: Pick<TemplateItem, "category" | "categories">): TemplateCategory[] {
  if (template.categories && template.categories.length > 0) {
    return template.categories;
  }
  return [template.category];
}

export const CATEGORIES: Category[] = [
  { id: "all", label: "All" },
  { id: "3d", label: "3D" },
  { id: "hero-background", label: "Hero Background" },
  { id: "editorial", label: "Editorial" },
  { id: "commerce", label: "Commerce" },
  { id: "deck", label: "Deck" },
  { id: "ai", label: "AI" },
  { id: "saas", label: "SaaS" },
  { id: "app", label: "App" },
  { id: "marketing", label: "Marketing" },
  { id: "portfolio", label: "Portfolio" },
  { id: "gradient", label: "Gradient" },
  { id: "glass", label: "Glass" },
  { id: "minimalistic", label: "Minimalistic" },
  { id: "brutalist", label: "Brutalist" },
  { id: "studio", label: "Studio" },
  { id: "food", label: "Food & Drink" },
  { id: "hospitality", label: "Hospitality" },
  { id: "threejs", label: "Three.js" },
  { id: "gsap", label: "GSAP" },
  { id: "motion", label: "Motion / Framer Motion" },
  { id: "shaders", label: "Shaders" },
  { id: "interactive-backgrounds", label: "Interactive Backgrounds" },
];
