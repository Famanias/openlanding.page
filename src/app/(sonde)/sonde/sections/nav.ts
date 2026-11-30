export type NavItem = {
  id: string;
  label: string;
  href: string;
};

export const NAV_ITEMS: readonly NavItem[] = [
  { id: "overview", label: "Overview", href: "#overview" },
  { id: "channels", label: "Channels", href: "#channels" },
  { id: "modalities", label: "Modalities", href: "#modalities" },
  { id: "watch", label: "Watch", href: "#watch" },
  { id: "plans", label: "Plans", href: "#plans" },
];
