import type React from 'react';

export function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return false;
  }
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function smoothScrollToHash(href: string): boolean {
  if (typeof window === 'undefined' || !href.startsWith('#')) {
    return false;
  }

  const behavior: ScrollBehavior = prefersReducedMotion() ? 'auto' : 'smooth';
  const id = href.slice(1);

  if (!id || id === 'top') {
    window.scrollTo({ top: 0, behavior });
    if (window.location.hash !== '#top') {
      try {
        window.history.replaceState(null, '', '#top');
      } catch {
        // Ignore history restrictions on sandboxed file:// origins
      }
    }
    return true;
  }

  const target = document.getElementById(id);
  if (!target) {
    return false;
  }

  target.scrollIntoView({ behavior, block: 'start' });
  if (window.location.hash !== href) {
    try {
      window.history.replaceState(null, '', href);
    } catch {
      // Ignore history restrictions on sandboxed file:// origins
    }
  }
  return true;
}

export function handleSmoothAnchorClick(
  event: React.MouseEvent<HTMLAnchorElement>,
  href: string
): void {
  if (
    event.defaultPrevented ||
    event.button !== 0 ||
    event.metaKey ||
    event.ctrlKey ||
    event.shiftKey ||
    event.altKey
  ) {
    return;
  }

  if (smoothScrollToHash(href)) {
    event.preventDefault();
  }
}
