import type { DepartmentId } from "../team";

export type Job = { from: string; to: string; title: string; at: string; place: string; as: DepartmentId };

/** Newest first. Every employer here is invented. */
export const JOBS: Job[] = [
  { from: "2024", to: "Now", title: "Freelance full-stack developer", at: "Self-employed", place: "remote", as: "dev" },
  { from: "2022", to: "2024", title: "AI engineer", at: "Quiet Machines", place: "remote", as: "ai" },
  { from: "2021", to: "2022", title: "Search lead", at: "Fennel & Reed", place: "hybrid", as: "search" },
  { from: "2019", to: "2021", title: "Automation specialist", at: "Northgate Supply", place: "on site", as: "auto" },
  { from: "2018", to: "2019", title: "Product designer", at: "Studio Halfpast", place: "on site", as: "design" },
  { from: "2017", to: "2018", title: "Video editor", at: "Channel Eleven and a Half", place: "on site", as: "tv" },
  { from: "2016", to: "2017", title: "Junior web developer", at: "Papercup", place: "on site", as: "dev" },
];
