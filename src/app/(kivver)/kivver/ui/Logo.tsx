/** A patch with one corner turned over. */
export function Logo() {
  return (
    <span className="kv-logo">
      <svg viewBox="0 0 40 40" width="40" height="40" aria-hidden="true">
        <path d="M3 6a3 3 0 0 1 3-3h28a3 3 0 0 1 3 3v17L23 37H6a3 3 0 0 1-3-3Z" fill="#C13244" />
        <path className="kv-logo-corner" d="M37 23 23 37V26a3 3 0 0 1 3-3Z" fill="#F0CF77" />
        <path d="M7.5 7.5h25v11.2M18.5 32.500h-11v-25" fill="none" stroke="#FFF8EC" strokeWidth="1.9" strokeDasharray="3.6 2.6" strokeLinecap="round" />
        <path d="M13 24v-6.500l5.5-4.8 5.5 4.800V21" fill="none" stroke="#FFF8EC" strokeWidth="2.6" strokeLinejoin="round" strokeLinecap="round" />
      </svg>
      <b>Kivver</b>
    </span>
  );
}
