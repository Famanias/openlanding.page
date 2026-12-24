export interface RedirectRule {
  source: string;
  /** The pattern Next.js compiled for `source`, with one capture group per key. */
  regex: string;
  keys: string[];
  destination: string;
  status: number;
}

/** First matching rule wins and capitals do not matter, as in Next.js. */
export function matchRedirect(url: URL, rules: readonly RedirectRule[]): Response | null {
  for (const rule of rules) {
    const match = new RegExp(rule.regex, "i").exec(url.pathname);
    if (!match) continue;
    const target = rule.keys.reduce(
      (path, key, index) => path.replace(new RegExp(`/:${key}[*+]?`), () => (match[index + 1] ? `/${match[index + 1]}` : "")),
      rule.destination,
    );
    return new Response(null, { status: rule.status, headers: { Location: target + url.search } });
  }
  return null;
}
