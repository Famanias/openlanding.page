export function CruxMark({ sent = false, className }: { sent?: boolean; className?: string }) {
  return (
    <svg viewBox="0 0 28 28" width="24" height="24" fill="none" aria-hidden="true" className={className}>
      {/* Asymmetric climbing hold silhouette with recessed hex bolt */}
      <path
        d="M5 17.5C4.5 11.2 9.2 6.2 15.8 5.5C20.9 5 24 8.7 23.2 14.3C22.4 19.6 17.4 23 11.4 22.8C7.4 22.7 5.3 20.8 5 17.5Z"
        fill={sent ? "#1F7A4F" : "#1D56D1"}
      />
      <circle cx="14.5" cy="14" r="3" fill="#FAF9F6" />
      <circle cx="14.5" cy="14" r="1.4" fill="#16181A" />
    </svg>
  );
}

export function CruxLockup({ sent = false }: { sent?: boolean }) {
  return (
    <span className="cx-lockup">
      <CruxMark sent={sent} className="cx-mark" />
      <span className="cx-wordmark">CRUX</span>
    </span>
  );
}
