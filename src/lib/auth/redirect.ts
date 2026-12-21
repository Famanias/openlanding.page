import type { DownloadAction } from "./types";

const CONTROL_CHARS_RE = /[\u0000-\u001f\u007f]/;
const TEMPLATE_ACTION_RE = /^(html|wp-theme|elementor|shopify):([a-z0-9-]+)$/;
const COMMUNITY_ACTION_RE = /^community:([A-Za-z0-9_-]{1,64})$/;

export function sanitizeNextPath(
  raw: string | null | undefined,
  fallback = "/",
): string {
  if (!raw || typeof raw !== "string") {
    return fallback;
  }
  if (raw.length > 512 || CONTROL_CHARS_RE.test(raw) || raw.includes("\\")) {
    return fallback;
  }
  if (!raw.startsWith("/") || raw.startsWith("//")) {
    return fallback;
  }

  try {
    const parsed = new URL(raw, "https://openlanding.invalid");
    if (parsed.origin !== "https://openlanding.invalid") {
      return fallback;
    }
    if (
      parsed.pathname === "/login" ||
      parsed.pathname.startsWith("/login/") ||
      parsed.pathname === "/api/auth" ||
      parsed.pathname.startsWith("/api/auth/")
    ) {
      return fallback;
    }
    return `${parsed.pathname}${parsed.search}${parsed.hash}`;
  } catch {
    return fallback;
  }
}

export function parseDownloadAction(
  raw: string | null | undefined,
  knownSlugs?: ReadonlySet<string>,
): DownloadAction | null {
  if (!raw || typeof raw !== "string") {
    return null;
  }

  const templateMatch = TEMPLATE_ACTION_RE.exec(raw);
  if (templateMatch) {
    const kind = templateMatch[1] as
      | "html"
      | "wp-theme"
      | "elementor"
      | "shopify";
    const id = templateMatch[2];
    if (knownSlugs && !knownSlugs.has(id)) {
      return null;
    }
    return { kind, id };
  }

  const communityMatch = COMMUNITY_ACTION_RE.exec(raw);
  if (communityMatch) {
    return { kind: "community", id: communityMatch[1] };
  }

  return null;
}

export function serializeDownloadAction(action: DownloadAction): string {
  return `${action.kind}:${action.id}`;
}

export function appendDownloadResumeParam(
  nextPath: string,
  dl: string | null,
): string {
  const safeNext = sanitizeNextPath(nextPath, "/");
  if (!dl) {
    return safeNext;
  }
  const parsed = new URL(safeNext, "https://openlanding.invalid");
  parsed.searchParams.set("olp_dl", dl);
  return `${parsed.pathname}${parsed.search}${parsed.hash}`;
}

export function mapDownloadPathToAction(
  pathname: string,
): { dl: string; fallbackNext: string } | null {
  const htmlMatch =
    /^\/(?:api\/downloads\/([a-z0-9]+(?:-[a-z0-9]+)*)|downloads\/([a-z0-9]+(?:-[a-z0-9]+)*)\.html)$/.exec(
      pathname,
    );
  if (htmlMatch) {
    const slug = htmlMatch[1] ?? htmlMatch[2];
    return {
      dl: `html:${slug}`,
      fallbackNext: `/landing-page-templates/${slug}`,
    };
  }

  const wpThemeMatch = /^\/api\/wordpress\/([a-z0-9-]+)\/theme$/.exec(
    pathname,
  );
  if (wpThemeMatch) {
    const slug = wpThemeMatch[1];
    return {
      dl: `wp-theme:${slug}`,
      fallbackNext: `/landing-page-templates/${slug}`,
    };
  }

  const elementorMatch = /^\/api\/wordpress\/([a-z0-9-]+)\/elementor$/.exec(
    pathname,
  );
  if (elementorMatch) {
    const slug = elementorMatch[1];
    return {
      dl: `elementor:${slug}`,
      fallbackNext: `/landing-page-templates/${slug}`,
    };
  }

  const shopifyMatch = /^\/api\/shopify\/([a-z0-9-]+)\/bundle$/.exec(pathname);
  if (shopifyMatch) {
    const slug = shopifyMatch[1];
    return {
      dl: `shopify:${slug}`,
      fallbackNext: `/landing-page-templates/${slug}`,
    };
  }

  return null;
}

export function resolveDownloadTarget(
  action: DownloadAction,
  communityApiUrl?: string,
): { href: string; filename: string; label: string } | null {
  switch (action.kind) {
    case "html":
      return {
        href: `/api/downloads/${action.id}`,
        filename: `${action.id}.html`,
        label: "Standalone HTML",
      };
    case "wp-theme":
      return {
        href: `/api/wordpress/${action.id}/theme`,
        filename: `openlanding-${action.id}-wp-theme.zip`,
        label: "WordPress Block Theme (.zip)",
      };
    case "elementor":
      return {
        href: `/api/wordpress/${action.id}/elementor?download=1`,
        filename: `${action.id}-elementor.json`,
        label: "Elementor Template (.json)",
      };
    case "shopify":
      return {
        href: `/api/shopify/${action.id}/bundle`,
        filename: `openlanding-${action.id}-shopify.zip`,
        label: "Shopify OS 2.0 (.zip)",
      };
    case "community": {
      const base = communityApiUrl?.trim().replace(/\/+$/, "");
      if (!base) {
        return null;
      }
      return {
        href: `${base}/v1/community/${encodeURIComponent(action.id)}/download`,
        filename: `${action.id}.html`,
        label: "Community HTML",
      };
    }
    default:
      return null;
  }
}
