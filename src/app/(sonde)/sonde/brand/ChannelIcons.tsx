export type ChannelId = "cloud" | "code" | "schema" | "mail" | "chat" | "graph";

export function ChannelIcon({ id, className }: { id: ChannelId; className?: string }) {
  switch (id) {
    case "cloud":
      return (
        <svg viewBox="0 0 20 20" width="18" height="18" fill="none" aria-hidden="true" className={className}>
          <path
            d="M6.2 14.5h8a3.1 3.1 0 0 0 .4-6.17A4.6 4.6 0 0 0 5.7 7.1a3.4 3.4 0 0 0 .5 7.4Z"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "code":
      return (
        <svg viewBox="0 0 20 20" width="18" height="18" fill="none" aria-hidden="true" className={className}>
          <path
            d="M7.2 6.5L3.7 10l3.5 3.5M12.8 6.5l3.5 3.5-3.5 3.5M11 5.2l-2 9.6"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "schema":
      return (
        <svg viewBox="0 0 20 20" width="18" height="18" fill="none" aria-hidden="true" className={className}>
          <ellipse cx="10" cy="5.5" rx="5.5" ry="2.2" stroke="currentColor" strokeWidth="1.5" />
          <path
            d="M4.5 5.5v9c0 1.2 2.46 2.2 5.5 2.2s5.5-1 5.5-2.2v-9M4.5 10c0 1.2 2.46 2.2 5.5 2.2s5.5-1 5.5-2.2"
            stroke="currentColor"
            strokeWidth="1.5"
          />
        </svg>
      );
    case "mail":
      return (
        <svg viewBox="0 0 20 20" width="18" height="18" fill="none" aria-hidden="true" className={className}>
          <rect x="3.5" y="5" width="13" height="10" rx="2" stroke="currentColor" strokeWidth="1.5" />
          <path
            d="M4.2 6.3 10 10.7l5.8-4.4"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "chat":
      return (
        <svg viewBox="0 0 20 20" width="18" height="18" fill="none" aria-hidden="true" className={className}>
          <path
            d="M4.2 5.5h11.6a1.2 1.2 0 0 1 1.2 1.2v6.6a1.2 1.2 0 0 1-1.2 1.2H8.6L5 16.8v-2.3h-.8A1.2 1.2 0 0 1 3 13.3V6.7a1.2 1.2 0 0 1 1.2-1.2Z"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path d="M6.8 9.2h6.4M6.8 11.7h4.1" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
        </svg>
      );
    case "graph":
      return (
        <svg viewBox="0 0 20 20" width="18" height="18" fill="none" aria-hidden="true" className={className}>
          <circle cx="5.5" cy="6" r="2" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="14.5" cy="6" r="2" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="10" cy="14.2" r="2" stroke="currentColor" strokeWidth="1.5" />
          <path
            d="M7.3 6h5.4M6.6 7.7l2.4 4.8M13.4 7.7L11 12.5"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
        </svg>
      );
  }
}
