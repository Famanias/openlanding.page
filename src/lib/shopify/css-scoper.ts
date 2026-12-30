import { SITE_URL } from "../site";
import { sanitizeFontFallback } from "../wordpress/manifest";

export interface ScopeShopifyCssOptions {
  slug: string;
  fonts?: ReadonlyArray<{ cssVar: string; googleFont?: string; fallback: string }>;
  staticOnlyCss?: string;
  includeHostNeutralizer?: boolean;
  includeVisibilityFloor?: boolean;
}

type CssNode =
  | { type: "rule"; selector: string; body: string }
  | { type: "at-rule"; name: string; prelude: string; children?: CssNode[]; raw?: string };

const LAYER_ORDER = ["properties", "theme", "base", "components", "utilities"] as const;
const RAW_AT_RULES = new Set(["keyframes", "-webkit-keyframes", "property", "font-face"]);
const RECURSIVE_AT_RULES = new Set(["media", "supports", "container"]);

function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

/**
 * Replace complete url("data:..."), url('data:...'), and url(data:...) tokens using a balanced
 * string/paren scanner so SVG XML data URLs with spaces or viewBox='...' never leave stray fragments.
 */
export function sanitizeCssDataUrls(css: string): string {
  // Remove @font-face blocks referencing data:font/ or inaccessible Next.js media paths (../media/ or /_next/static/media/).
  let out = css
    .replace(/@font-face\s*\{[^}]*(?:data:font\/|\/_next\/static\/media\/|\.\.\/media\/)[^}]*\}/gi, "")
    .replace(/@charset\s+[^;]+;/gi, "")
    .replace(/@import\s+[^;]+;/gi, "");

  // Balanced scanner for url(...) containing data:
  let result = "";
  let i = 0;
  const len = out.length;

  while (i < len) {
    if (
      (out[i] === "u" || out[i] === "U") &&
      out.slice(i, i + 4).toLowerCase() === "url(" &&
      (i === 0 || !/[a-z0-9_-]/i.test(out[i - 1]))
    ) {
      let j = i + 4;
      while (j < len && /\s/.test(out[j])) j += 1;
      const quote = out[j] === '"' || out[j] === "'" ? out[j] : null;
      const startContent = quote ? j + 1 : j;
      if (out.slice(startContent, startContent + 5).toLowerCase() === "data:") {
        if (quote) {
          j = startContent;
          while (j < len) {
            if (out[j] === "\\" && j + 1 < len) {
              j += 2;
              continue;
            }
            if (out[j] === quote) {
              j += 1;
              break;
            }
            j += 1;
          }
          while (j < len && out[j] !== ")") j += 1;
          if (j < len && out[j] === ")") j += 1;
        } else {
          let depth = 1;
          j = startContent;
          while (j < len && depth > 0) {
            if (out[j] === "(") depth += 1;
            else if (out[j] === ")") depth -= 1;
            j += 1;
          }
        }
        const before = result.slice(-40).toLowerCase();
        if (/(?:background-image|mask-image|-webkit-mask-image)\s*:\s*$/.test(before)) {
          result += "none";
        } else {
          result += 'url("about:blank")';
        }
        i = j;
        continue;
      }
    }
    result += out[i];
    i += 1;
  }

  // Rewrite root-relative url('/...') (preserving //...) to canonical SITE_URL.
  out = result.replace(
    /url\(\s*(['"]?)(\/(?!\/)[^)'"\s][^)'"]*?)\1\s*\)/g,
    (_m, quote: string, assetPath: string) => `url(${quote}${SITE_URL}${assetPath}${quote})`
  );

  return out;
}

function skipComment(css: string, start: number): number {
  const end = css.indexOf("*/", start + 2);
  return end === -1 ? css.length : end + 2;
}

function skipString(css: string, start: number): number {
  const quote = css[start];
  let i = start + 1;
  while (i < css.length) {
    if (css[i] === "\\" && i + 1 < css.length) {
      i += 2;
      continue;
    }
    if (css[i] === quote) return i + 1;
    i += 1;
  }
  return css.length;
}

function findMatchingBrace(css: string, openIndex: number): number {
  let depth = 1;
  let i = openIndex + 1;
  while (i < css.length && depth > 0) {
    const ch = css[i];
    if (ch === "/" && css[i + 1] === "*") {
      i = skipComment(css, i);
      continue;
    }
    if (ch === '"' || ch === "'") {
      i = skipString(css, i);
      continue;
    }
    if (ch === "\\" && i + 1 < css.length) {
      i += 2;
      continue;
    }
    if (ch === "{") depth += 1;
    else if (ch === "}") depth -= 1;
    i += 1;
  }
  return i - 1;
}

function parseCssNodes(css: string): CssNode[] {
  const nodes: CssNode[] = [];
  let i = 0;
  const len = css.length;

  while (i < len) {
    while (i < len && /\s/.test(css[i])) i += 1;
    if (i >= len) break;

    if (css[i] === "/" && css[i + 1] === "*") {
      i = skipComment(css, i);
      continue;
    }

    if (css[i] === "@") {
      const start = i;
      let j = i + 1;
      while (j < len && /[a-z0-9_-]/i.test(css[j])) j += 1;
      const name = css.slice(i + 1, j).toLowerCase();

      // Scan prelude until ';' or '{'
      let k = j;
      let parenDepth = 0;
      while (k < len) {
        const ch = css[k];
        if (ch === "/" && css[k + 1] === "*") {
          k = skipComment(css, k);
          continue;
        }
        if (ch === '"' || ch === "'") {
          k = skipString(css, k);
          continue;
        }
        if (ch === "(") parenDepth += 1;
        else if (ch === ")" && parenDepth > 0) parenDepth -= 1;
        else if (parenDepth === 0 && (ch === ";" || ch === "{")) break;
        k += 1;
      }

      const prelude = css.slice(j, k).trim();
      if (k >= len || css[k] === ";") {
        const raw = css.slice(start, Math.min(len, k + 1)).trim();
        nodes.push({ type: "at-rule", name, prelude, raw });
        i = k + 1;
        continue;
      }

      const closeBrace = findMatchingBrace(css, k);
      const inner = css.slice(k + 1, closeBrace);
      const raw = css.slice(start, closeBrace + 1);

      if (RAW_AT_RULES.has(name) || name === "theme") {
        nodes.push({ type: "at-rule", name, prelude, raw });
      } else if (RECURSIVE_AT_RULES.has(name) || name === "layer") {
        nodes.push({ type: "at-rule", name, prelude, children: parseCssNodes(inner) });
      } else {
        nodes.push({ type: "at-rule", name, prelude, raw });
      }
      i = closeBrace + 1;
      continue;
    }

    // Standard rule: scan selector until '{'
    const selStart = i;
    let j = i;
    let parenDepth = 0;
    let bracketDepth = 0;
    while (j < len) {
      const ch = css[j];
      if (ch === "/" && css[j + 1] === "*") {
        j = skipComment(css, j);
        continue;
      }
      if (ch === '"' || ch === "'") {
        j = skipString(css, j);
        continue;
      }
      if (ch === "\\" && j + 1 < len) {
        j += 2;
        continue;
      }
      if (ch === "(") parenDepth += 1;
      else if (ch === ")" && parenDepth > 0) parenDepth -= 1;
      else if (ch === "[") bracketDepth += 1;
      else if (ch === "]" && bracketDepth > 0) bracketDepth -= 1;
      else if (parenDepth === 0 && bracketDepth === 0 && ch === "{") break;
      else if (parenDepth === 0 && bracketDepth === 0 && ch === "}") {
        // Stray closing brace
        j += 1;
        break;
      }
      j += 1;
    }

    if (j >= len || css[j] !== "{") {
      i = j + 1;
      continue;
    }

    const selector = css.slice(selStart, j).replace(/\/\*[\s\S]*?\*\//g, "").trim();
    const closeBrace = findMatchingBrace(css, j);
    const body = css.slice(j + 1, closeBrace).trim();
    if (selector && body) {
      nodes.push({ type: "rule", selector, body });
    }
    i = closeBrace + 1;
  }

  return nodes;
}

function splitTopLevelCommas(selectorList: string): string[] {
  const parts: string[] = [];
  let current = "";
  let parenDepth = 0;
  let bracketDepth = 0;
  let i = 0;

  while (i < selectorList.length) {
    const ch = selectorList[i];
    if (ch === "\\" && i + 1 < selectorList.length) {
      current += ch + selectorList[i + 1];
      i += 2;
      continue;
    }
    if (ch === '"' || ch === "'") {
      const end = skipString(selectorList, i);
      current += selectorList.slice(i, end);
      i = end;
      continue;
    }
    if (ch === "(") parenDepth += 1;
    else if (ch === ")" && parenDepth > 0) parenDepth -= 1;
    else if (ch === "[") bracketDepth += 1;
    else if (ch === "]" && bracketDepth > 0) bracketDepth -= 1;
    else if (ch === "," && parenDepth === 0 && bracketDepth === 0) {
      if (current.trim()) parts.push(current.trim());
      current = "";
      i += 1;
      continue;
    }
    current += ch;
    i += 1;
  }
  if (current.trim()) parts.push(current.trim());
  return parts;
}

function scopeSingleSelector(sel: string, scopeClass: string): { scoped: string; targetsRoot: boolean } {
  const s = sel.trim();
  const alreadyScopedRe = new RegExp(`^${escapeRegExp(scopeClass)}(?:$|[\\s.#:[>+~])`);
  if (alreadyScopedRe.test(s)) {
    return { scoped: s, targetsRoot: s === scopeClass };
  }

  // Leading :root, html, body, :host
  const rootRe = /^(?::root|:host|html|body)(?=$|[\s.#:[>+~])/i;
  if (rootRe.test(s)) {
    const replaced = s.replace(rootRe, scopeClass);
    const targetsRoot = replaced === scopeClass || /^[^\s>+~]+$/.test(replaced);
    return { scoped: replaced, targetsRoot };
  }

  // Standalone pseudo-elements
  if (s.startsWith("::")) {
    return { scoped: `${scopeClass} ${s}`, targetsRoot: false };
  }

  // Bare universal selector *
  if (s === "*") {
    return { scoped: `${scopeClass}, ${scopeClass} *`, targetsRoot: false };
  }

  return { scoped: `${scopeClass} ${s}`, targetsRoot: false };
}

function rewriteRootOverflow(body: string, selector: string): string {
  if (/\.is-locked\b/i.test(selector)) return body;
  return body
    .replace(/\boverflow-x\s*:\s*hidden\b/gi, "overflow-x: clip")
    .replace(/(^|[;\s])overflow\s*:\s*hidden\b/gi, "$1overflow-x: clip");
}

function emitScopedNodes(nodes: CssNode[], scopeClass: string): string {
  const chunks: string[] = [];

  for (const node of nodes) {
    if (node.type === "rule") {
      const parts = splitTopLevelCommas(node.selector);
      let anyTargetsRoot = false;
      const scopedParts = parts.map((p) => {
        const res = scopeSingleSelector(p, scopeClass);
        if (res.targetsRoot) anyTargetsRoot = true;
        return res.scoped;
      });
      const selector = scopedParts.join(", ");
      const body = anyTargetsRoot ? rewriteRootOverflow(node.body, selector) : node.body;
      chunks.push(`${selector} { ${body} }`);
      continue;
    }

    if (node.name === "theme" && node.raw) {
      const braceIdx = node.raw.indexOf("{");
      if (braceIdx !== -1) {
        const inner = node.raw.slice(braceIdx + 1, node.raw.lastIndexOf("}")).trim();
        if (inner) chunks.push(`${scopeClass} { ${inner} }`);
      }
      continue;
    }

    if (RAW_AT_RULES.has(node.name) && node.raw) {
      chunks.push(node.raw);
      continue;
    }

    if (RECURSIVE_AT_RULES.has(node.name) && node.children) {
      const inner = emitScopedNodes(node.children, scopeClass);
      if (inner.trim()) {
        chunks.push(`@${node.name} ${node.prelude} {\n${inner}\n}`);
      }
      continue;
    }

    // Any nested @layer inside @media/@supports is unwrapped inline
    if (node.name === "layer" && node.children) {
      const inner = emitScopedNodes(node.children, scopeClass);
      if (inner.trim()) chunks.push(inner);
    }
  }

  return chunks.join("\n");
}

function buildHostNeutralizer(scopeClass: string): string {
  return `${scopeClass} .grid {
  display: grid;
  grid-template-columns: none;
  grid-template-rows: none;
  grid-template-areas: none;
  gap: 0;
  --centered-column-number: initial;
  --full-width-column-number: initial;
  --centered: initial;
  --full-width: initial;
}
${scopeClass} .section {
  display: block;
  grid-template-columns: none;
  min-height: 0;
  width: auto;
}
${scopeClass} .page-width {
  max-width: none;
  padding-inline: 0;
}`;
}

function buildVisibilityFloor(scopeClass: string, hasScrollP: boolean): string {
  const staticScope = `${scopeClass}:not([data-ol-live-ready="true"])`;
  const base = `${staticScope} .reveal,
${staticScope} .reveal-item,
${staticScope} .contour-rule,
${staticScope} [data-reveal],
${staticScope} [data-reveal] .reveal-line,
${staticScope} [data-reveal] .photo-wipe-inner,
${staticScope} [data-reveal] .clip-media,
${staticScope} [data-reveal] .reveal-img,
${staticScope} [data-hf-reveal],
${staticScope} [data-sx-reveal],
${staticScope} [data-cr-reveal],
${staticScope} [data-anim-reveal],
${staticScope} [class*="reveal-hidden"],
${staticScope} [data-ol-static-reveal] {
  opacity: 1 !important;
  transform: none !important;
  clip-path: none !important;
  visibility: visible !important;
}
${staticScope} .ol-static-canvas-stage {
  position: relative !important;
  width: 100% !important;
  min-height: 75svh;
  overflow: hidden;
}
${staticScope} .ol-static-canvas-fallback {
  position: absolute;
  inset: 0;
  z-index: 1;
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
}
${scopeClass}[data-ol-runtime-mounted="true"] .ol-static-canvas-fallback,
${scopeClass}[data-ol-live-ready="true"] .ol-static-canvas-fallback {
  display: none !important;
}
${scopeClass} [data-ol-ssr-superseded="true"] {
  display: none !important;
}
${scopeClass} ${scopeClass}-live-root[data-ol-hide-chrome="true"] > ${scopeClass}-canvas > header,
${scopeClass} ${scopeClass}-live-root[data-ol-hide-chrome="true"] > ${scopeClass}-canvas > footer,
${scopeClass} ${scopeClass}-live-root[data-ol-hide-chrome="true"] > ${scopeClass}-canvas > div > header,
${scopeClass} ${scopeClass}-live-root[data-ol-hide-chrome="true"] > ${scopeClass}-canvas > div > footer {
  display: none !important;
}
${scopeClass} .loader,
${scopeClass} .preloader {
  display: none !important;
}`;

  if (!hasScrollP) return base;

  return `${base}
${staticScope} section:not(.hero):not([id="top"]) {
  --p: 0.85;
}
@media (prefers-reduced-motion: reduce) {
  ${scopeClass} section[class] {
    height: auto;
    min-height: 85svh;
  }
  ${scopeClass} .sticky,
  ${scopeClass} .hero-sticky {
    position: relative;
  }
}`;
}

export function scopeShopifyCss(rawCss: string, options: ScopeShopifyCssOptions): string {
  const scopeClass = `.ol-${options.slug}`;
  const sanitized = sanitizeCssDataUrls(rawCss);
  const ast = parseCssNodes(sanitized);

  // Bucket top-level @layer blocks in strict Tailwind v4 cascade order, then unlayered rules.
  const layerBuckets = new Map<string, CssNode[]>();
  const otherLayerNodes: CssNode[] = [];
  const unlayeredNodes: CssNode[] = [];

  for (const node of ast) {
    if (node.type === "at-rule" && node.name === "layer") {
      if (!node.children) continue; // Drop bare `@layer properties, theme, base, components, utilities;`
      const layerName = node.prelude.split(/\s+/)[0]?.toLowerCase() ?? "";
      if ((LAYER_ORDER as readonly string[]).includes(layerName)) {
        const list = layerBuckets.get(layerName) ?? [];
        list.push(...node.children);
        layerBuckets.set(layerName, list);
      } else {
        otherLayerNodes.push(...node.children);
      }
    } else {
      unlayeredNodes.push(node);
    }
  }

  const parts: string[] = [];

  if (options.includeHostNeutralizer !== false) {
    parts.push(buildHostNeutralizer(scopeClass));
  }

  for (const layerName of LAYER_ORDER) {
    const bucket = layerBuckets.get(layerName);
    if (bucket && bucket.length > 0) {
      const emitted = emitScopedNodes(bucket, scopeClass);
      if (emitted.trim()) parts.push(emitted);
    }
  }
  if (otherLayerNodes.length > 0) {
    const emitted = emitScopedNodes(otherLayerNodes, scopeClass);
    if (emitted.trim()) parts.push(emitted);
  }
  if (unlayeredNodes.length > 0) {
    const emitted = emitScopedNodes(unlayeredNodes, scopeClass);
    if (emitted.trim()) parts.push(emitted);
  }

  if (options.includeVisibilityFloor !== false) {
    parts.push(buildVisibilityFloor(scopeClass, /var\(\s*--p\b/.test(sanitized)));
  }

  if (options.staticOnlyCss?.trim()) {
    const sanitizedStatic = sanitizeCssDataUrls(options.staticOnlyCss);
    const staticNodes = parseCssNodes(sanitizedStatic);
    const staticScope = `${scopeClass}:not([data-ol-runtime-mounted="true"])`;
    const emittedStatic = emitScopedNodes(staticNodes, staticScope);
    if (emittedStatic.trim()) {
      parts.push(emittedStatic);
    }
  }

  // Append resolved Google Font variable bindings inside .ol-<slug>
  if (options.fonts && options.fonts.length > 0) {
    const combinedSoFar = parts.join("\n\n");
    const seenVars = new Set<string>();
    const fontDeclarations: string[] = [];
    for (const font of options.fonts) {
      const googleFont = font.googleFont?.trim();
      if (!googleFont || seenVars.has(font.cssVar)) continue;
      const varRefRe = new RegExp(`var\\(\\s*${escapeRegExp(font.cssVar)}\\s*(?:,|\\))`);
      if (!varRefRe.test(combinedSoFar)) continue;
      seenVars.add(font.cssVar);
      const fallback = sanitizeFontFallback(font.fallback);
      fontDeclarations.push(`  ${font.cssVar}: "${googleFont}", ${fallback};`);
    }
    if (fontDeclarations.length > 0) {
      parts.push(`${scopeClass} {\n${fontDeclarations.join("\n")}\n}`);
    }
  }

  return parts.join("\n\n").trim();
}

/**
 * Parse emitted CSS and return any non-at-rule selector outside @keyframes/@font-face/@property
 * that does NOT start with `.ol-<slug>`.
 */
export function hasUnscopedCssSelectors(css: string, slug: string): string[] {
  const scopeClass = `.ol-${slug}`;
  const scopedRe = new RegExp(`^${escapeRegExp(scopeClass)}(?:$|[\\s.#:[>+~-])`);
  const offenders: string[] = [];

  function walk(nodes: CssNode[]): void {
    for (const node of nodes) {
      if (node.type === "rule") {
        for (const sel of splitTopLevelCommas(node.selector)) {
          if (!scopedRe.test(sel)) {
            offenders.push(sel);
          }
        }
      } else if (node.children && !RAW_AT_RULES.has(node.name)) {
        walk(node.children);
      }
    }
  }

  walk(parseCssNodes(css));
  return offenders;
}
