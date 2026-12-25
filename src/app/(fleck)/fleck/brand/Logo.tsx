/** Four dots growing into a picture. */
export function Mark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      <circle cx="5" cy="27" r="2" />
      <circle cx="12" cy="17" r="3.6" />
      <circle cx="17.5" cy="28" r="3.2" />
      <circle cx="24" cy="9.5" r="7.5" />
    </svg>
  );
}
