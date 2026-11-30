type Partner = {
  id: string;
  name: string;
  renderGlyph: () => React.ReactNode;
};

export const PARTNERS: readonly Partner[] = [
  {
    id: "kestrel",
    name: "KESTREL",
    renderGlyph: () => (
      <svg viewBox="0 0 24 24" width="18" height="18" fill="none" aria-hidden="true">
        <path d="M4 17L12 5L20 17H14.5L12 12.8L9.5 17H4Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    id: "meridian",
    name: "MERIDIAN",
    renderGlyph: () => (
      <svg viewBox="0 0 24 24" width="18" height="18" fill="none" aria-hidden="true">
        <circle cx="12" cy="12" r="7.5" stroke="currentColor" strokeWidth="1.6" />
        <path d="M12 4.5V19.5M4.5 12H19.5" stroke="currentColor" strokeWidth="1.4" />
      </svg>
    ),
  },
  {
    id: "boreal",
    name: "BOREAL",
    renderGlyph: () => (
      <svg viewBox="0 0 24 24" width="18" height="18" fill="none" aria-hidden="true">
        <rect x="4.5" y="5.5" width="6" height="13" rx="1.5" stroke="currentColor" strokeWidth="1.6" />
        <rect x="13.5" y="9" width="6" height="9.5" rx="1.5" stroke="currentColor" strokeWidth="1.6" />
      </svg>
    ),
  },
  {
    id: "caravel",
    name: "CARAVEL",
    renderGlyph: () => (
      <svg viewBox="0 0 24 24" width="18" height="18" fill="none" aria-hidden="true">
        <path d="M5 16.5C8 10 13 6.5 19 6.5C18.5 12.5 15 16.5 8.5 18L5 16.5Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
      </svg>
    ),
  },
];
