export interface SponsorCrestProps {
  id: string;
  name: string;
  tier: string;
}

export function SponsorCrest({ id, name, tier }: SponsorCrestProps) {
  return (
    <div className="flex items-center gap-3 px-4 py-3 rounded-lg border border-[var(--mc-border-dark)] bg-[var(--mc-tunnel)]">
      <svg viewBox="0 0 36 36" className="w-9 h-9 shrink-0 text-[var(--mc-orange)]" fill="none" aria-hidden="true">
        <rect x="2" y="2" width="32" height="32" rx="6" stroke="currentColor" strokeWidth="1.6" />
        <path d="M9 24L18 10L27 24H9Z" stroke="#FFFFFF" strokeWidth="1.6" />
        <circle cx="18" cy="20" r="2.2" fill="currentColor" />
      </svg>
      <div className="min-w-0">
        <div className="font-semibold text-sm text-[var(--mc-white)] truncate" data-sponsor-id={id}>
          {name}
        </div>
        <div className="mc-mono text-[11px] text-[var(--mc-muted-dark)]">{tier}</div>
      </div>
    </div>
  );
}
