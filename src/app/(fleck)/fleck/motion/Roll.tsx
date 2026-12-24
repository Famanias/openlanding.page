/** Text that rolls over when it changes: the new value rises as a fresh element, so it can be interrupted at any point. */
export function Roll({ children }: { children: string }) {
  return (
    <span className="fk-roll">
      <span key={children}>{children}</span>
    </span>
  );
}
