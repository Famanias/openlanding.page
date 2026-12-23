export type Project = {
  id: string;
  name: string;
  line: string;
  kind: string;
  /** Job titles for the credit list. The name next to each is always the same. */
  credits: string[];
  /** Leave out for private work, and the button goes away. */
  url?: string;
  label?: string;
  alt: string;
};

/** Sample work. Every company and product here is invented, and the links go to example.com. */
export const PROJECTS: Project[] = [
  {
    id: "tidewright",
    name: "Tidewright",
    line: "Runs a ferry company, from ticket to tide.",
    kind: "Client work",
    credits: ["Product design", "Full-stack development", "Timetable engine", "Deployment"],
    url: "https://example.com",
    label: "tidewright.example",
    alt: "Tidewright booking page with a small ferry crossing a wide channel",
  },
  {
    id: "plotwise",
    name: "Plotwise",
    line: "1,900 allotments, one waiting list.",
    kind: "Client work",
    credits: ["Design", "Full-stack development", "Maps", "Access control"],
    alt: "Plotwise map of an allotment site with free and taken plots",
  },
  {
    id: "loosesorts",
    name: "Loose Sorts",
    line: "Forty open-source typefaces. Take one.",
    kind: "Open source",
    credits: ["Design", "Front end", "Motion", "SEO, AEO, GEO"],
    url: "https://example.com",
    label: "loosesorts.example",
    alt: "Loose Sorts type gallery showing a giant letter R on yellow",
  },
  {
    id: "hushnote",
    name: "Hushnote",
    line: "Meetings in, notes out. Nothing leaves the building.",
    kind: "Self-hosted AI",
    credits: ["Transcription", "Local models", "API", "Design"],
    url: "https://example.com",
    label: "hushnote.example",
    alt: "Hushnote transcript with a waveform and a short list of decisions",
  },
  {
    id: "paychaser",
    name: "Paychaser",
    line: "Invoices that know when to stop asking.",
    kind: "Automation",
    credits: ["Workflows", "Safety limits", "Dashboard", "Email delivery"],
    url: "https://example.com",
    label: "paychaser.example",
    alt: "Paychaser dashboard listing invoices as paid, reminded or paused",
  },
  {
    id: "fernlens",
    name: "Fernlens",
    line: "Point it at a leaf.",
    kind: "Computer vision",
    credits: ["Image model", "Mobile app", "Dataset", "Benchmarking"],
    url: "https://example.com",
    label: "fernlens.example",
    alt: "Fernlens naming a fern growing out of a stone wall",
  },
];

export const ALSO: { name: string; what: string; url?: string }[] = [
  { name: "Small Hours", what: "a radio for night shifts", url: "https://example.com" },
  { name: "Breadline", what: "bakery orders by text" },
  { name: "Lost Gloves", what: "a city-wide lost and found" },
  { name: "Kerning Cat", what: "a type game" },
];

/** Which board is up, and how far through its turn it is. */
export function boardAt(progress: number, count = PROJECTS.length): { index: number; local: number } {
  const p = Math.min(0.99999, Math.max(0, progress)) * count;
  const index = Math.floor(p);
  return { index, local: p - index };
}

/** 0 = arms down out of sight, 1 = board held up. Each board lands in front of the last, which then drops away. */
export function raise(i: number, progress: number, count = PROJECTS.length): number {
  const p = Math.min(1, Math.max(0, progress)) * count - i;
  const up = i === 0 ? 1 : Math.min(1, Math.max(0, (p + 0.24) / 0.26));
  const down = i === count - 1 ? 0 : Math.min(1, Math.max(0, (p - 1.02) / 0.2));
  return Math.max(0, up - down);
}
