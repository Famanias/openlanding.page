export function LogoMark({ size = 28 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
      className="pn-logo-mark"
    >
      <rect x="2" y="5" width="28" height="22" rx="2" stroke="currentColor" strokeWidth="2" />
      <rect x="5.5" y="8.2" width="3.2" height="2.4" rx="0.4" fill="#F28C28" />
      <rect x="14.4" y="8.2" width="3.2" height="2.4" rx="0.4" fill="#F28C28" />
      <rect x="23.3" y="8.2" width="3.2" height="2.4" rx="0.4" fill="#F28C28" />
      <rect x="5.5" y="21.4" width="3.2" height="2.4" rx="0.4" fill="#F28C28" />
      <rect x="14.4" y="21.4" width="3.2" height="2.4" rx="0.4" fill="#F28C28" />
      <rect x="23.3" y="21.4" width="3.2" height="2.4" rx="0.4" fill="#F28C28" />
      <circle cx="16" cy="16" r="3.4" fill="#C82114" />
    </svg>
  );
}
