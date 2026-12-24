export type DepartmentId = "design" | "dev" | "auto" | "search" | "ai" | "tv";

export type Department = {
  id: DepartmentId;
  name: string;
  /** What is hiding his face. */
  alt: string;
  tools: string[];
};

/** Left to right, as they stand in the staff photo. */
export const TEAM: Department[] = [
  { id: "design", name: "Design", alt: "holding a fan of paint swatches in front of his face", tools: ["Interface design", "Prototypes", "Design systems", "Brand and type"] },
  { id: "dev", name: "Development", alt: "holding an open laptop in front of his face", tools: ["TypeScript, React", "Node, Python", "Databases", "Tests and deploys"] },
  { id: "auto", name: "Automation", alt: "holding a large tin robot in front of his face", tools: ["Workflows", "Webhooks", "Queues and retries", "CRM and email"] },
  { id: "search", name: "Search", alt: "holding a giant magnifying glass in front of his face", tools: ["SEO, AEO, GEO", "Structured data", "Site speed", "Content plans"] },
  { id: "ai", name: "AI", alt: "holding a mirror ball in front of his face", tools: ["Retrieval", "Agents", "Local models", "Evaluation"] },
  { id: "tv", name: "Video", alt: "holding a small television in front of his face", tools: ["Editing", "Motion graphics", "Captions", "Live streams"] },
];
