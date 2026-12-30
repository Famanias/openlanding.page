import fs from "node:fs";
import path from "node:path";
import type { Plugin } from "esbuild";
import { SITE_URL } from "../../src/lib/site";

function buildCaleraMediaMap(): Record<string, string> {
  const allowed = [".webp", ".jpg", ".jpeg", ".png"];
  const imagesDir = path.join(process.cwd(), "public", "templates", "caleratileworks", "images");
  const map: Record<string, string> = {};
  if (!fs.existsSync(imagesDir)) return map;
  let entries: string[] = [];
  try {
    entries = fs.readdirSync(imagesDir);
  } catch {
    return map;
  }
  for (const file of entries) {
    const ext = path.extname(file).toLowerCase();
    if (!allowed.includes(ext)) continue;
    const baseId = path.basename(file, path.extname(file));
    if (!baseId) continue;
    const existing = map[baseId];
    if (!existing) {
      map[baseId] = `${SITE_URL}/templates/caleratileworks/images/${file}`;
    } else {
      const existingExt = path.extname(existing).toLowerCase();
      if (allowed.indexOf(ext) < allowed.indexOf(existingExt)) {
        map[baseId] = `${SITE_URL}/templates/caleratileworks/images/${file}`;
      }
    }
  }
  return map;
}

export function shopifyNextAdapters(slug: string): Plugin {
  const siteBase = JSON.stringify(SITE_URL);
  const slugLiteral = JSON.stringify(slug);

  const virtualModules: Record<string, string> = {
    "next/link": `
      import { jsx } from "react/jsx-runtime";
      export default function Link(props) {
        const { href, as, replace, scroll, prefetch, shallow, locale, passHref, legacyBehavior, onNavigate, transitionTypes, ...anchor } = props;
        const resolved = typeof href === "string" && href.startsWith("/") && !href.startsWith("//")
          ? (href === "/" ? ${siteBase} + "/" : ${siteBase} + href)
          : href;
        return jsx("a", { ...anchor, href: resolved });
      }
    `,
    "next/image": `
      import { jsx } from "react/jsx-runtime";
      function resolveImgSrc(raw) {
        if (typeof raw !== "string") return raw;
        if (raw.startsWith("/") && !raw.startsWith("//")) {
          const base = (typeof window !== "undefined" && window.__olAssetBase && window.__olAssetBase[${slugLiteral}]) || ${siteBase};
          return base + raw;
        }
        return raw;
      }
      export default function Image(props) {
        const { src, fill, priority, preload, quality, loader, placeholder, blurDataURL, unoptimized, overrideSrc, onLoadingComplete, layout, lazyBoundary, lazyRoot, objectFit, objectPosition, ...image } = props;
        const source = typeof src === "object" && src !== null ? (src.default || src) : null;
        const style = {
          ...(fill ? { position: "absolute", width: "100%", height: "100%", top: 0, left: 0, right: 0, bottom: 0 } : {}),
          ...(objectFit ? { objectFit } : {}),
          ...(objectPosition ? { objectPosition } : {}),
          ...image.style,
        };
        return jsx("img", {
          ...image,
          src: resolveImgSrc(overrideSrc || (source ? source.src : src)),
          width: fill ? undefined : image.width ?? source?.width,
          height: fill ? undefined : image.height ?? source?.height,
          loading: priority || preload ? "eager" : image.loading ?? "lazy",
          decoding: image.decoding ?? "async",
          style,
        });
      }
    `,
    "next/dynamic": `
      import { useEffect, useState } from "react";
      import { jsx } from "react/jsx-runtime";
      export default function dynamic(loader, options = {}) {
        return function Dynamic(props) {
          const [state, setState] = useState({ Component: null, error: null });
          useEffect(() => {
            let active = true;
            Promise.resolve().then(() => loader()).then(
              (mod) => { if (active) setState({ Component: mod.default || mod, error: null }); },
              (error) => { if (active) setState({ Component: null, error }); }
            );
            return () => { active = false; };
          }, []);
          if (state.Component) return jsx(state.Component, props);
          if (options.loading) return jsx(options.loading, { error: state.error, isLoading: !state.error, pastDelay: true, timedOut: false });
          return null;
        };
      }
    `,
    "next/navigation": `
      export function usePathname() { return "/"; }
      export function useSearchParams() { return new URLSearchParams(); }
      export function useParams() { return {}; }
      export function useRouter() {
        return {
          push: (url) => { if (typeof window !== "undefined" && typeof url === "string") window.location.assign(url); },
          replace: (url) => { if (typeof window !== "undefined" && typeof url === "string") window.location.replace(url); },
          back: () => { if (typeof window !== "undefined") window.history.back(); },
          forward: () => { if (typeof window !== "undefined") window.history.forward(); },
          refresh: () => {},
          prefetch: () => Promise.resolve(),
        };
      }
      export function redirect(url) { if (typeof window !== "undefined") window.location.assign(url); }
      export function notFound() {}
    `,
    "next/font/google": `
      const proxy = new Proxy({}, {
        get: (_t, prop) => (opts = {}) => ({
          className: "",
          variable: opts.variable || "",
          style: { fontFamily: String(prop).replace(/_/g, " ") },
        }),
      });
      export default proxy;
    `,
  };

  return {
    name: "shopify-next-adapters",
    setup(build) {
      build.onResolve({ filter: /^next\/(?:link|image|dynamic|navigation|font\/google)$/ }, ({ path }) => ({
        path,
        namespace: "shopify-next",
      }));
      build.onLoad({ filter: /.*/, namespace: "shopify-next" }, ({ path }) => ({
        contents: virtualModules[path],
        loader: "js",
        resolveDir: process.cwd(),
      }));

      // Strip CSS imports inside template TSX since AST-scoped CSS is shipped in assets/ol-<slug>.css
      build.onResolve({ filter: /\.css$/ }, ({ path }) => ({
        path,
        namespace: "shopify-empty-css",
      }));
      build.onLoad({ filter: /.*/, namespace: "shopify-empty-css" }, () => ({
        contents: "",
        loader: "js",
      }));

      // Replace server-side fs image discovery in Calera Tileworks with a static bundle-time media map.
      if (slug === "caleratileworks") {
        build.onResolve({ filter: /mediaRegistry(?:\.ts)?$/ }, (args) => ({
          path: args.path,
          namespace: "shopify-calera-media",
        }));
        build.onLoad({ filter: /.*/, namespace: "shopify-calera-media" }, () => ({
          contents: `export function discoverUploadedMedia() { return ${JSON.stringify(buildCaleraMediaMap())}; }`,
          loader: "js",
        }));
      }
    },
  };
}
