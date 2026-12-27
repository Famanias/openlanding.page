/** A roof on a string. The dot is the hand that pulls it. */
export function Logo() {
  return (
    <span className="hk-logo">
      <svg viewBox="0 0 40 34" aria-hidden="true">
        <path className="hk-logo-roof" d="M3 24 20 11 37 24" />
        <path d="M3 32h34" />
        <circle cx="20" cy="6" r="5" />
      </svg>
      Hoick
    </span>
  );
}
