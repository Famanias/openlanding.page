import fs from "node:fs";
import path from "node:path";
import { inflateSync } from "node:zlib";

export type FaviconMime = "image/svg+xml" | "image/png" | "image/x-icon";

export interface ResolvedFavicon {
  sourcePath: string; // POSIX path relative to repo root
  mime: FaviconMime;
  bytes: Buffer;
  dataUri: string; // "data:<mime>;base64,<b64>"
  linkTag: string; // '<link rel="icon" type="<mime>" href="data:<mime>;base64,...">'
}

const PNG_SIGNATURE = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
const ICO_SIGNATURE = Buffer.from([0x00, 0x00, 0x01, 0x00]);
const OLP_CHEVRON_SIGNATURE = "M90.12,46.44,38.22,128";
const MAX_SVG_BYTES = 16_384;
const MAX_RASTER_BYTES = 100_000;
// 256x256 16-bit RGBA with filter bytes is ~525 KiB; 1 MiB bounds zip-bomb expansion safely.
const MAX_PNG_DECOMPRESSED_BYTES = 1024 * 1024;

const CRC32_TABLE = (() => {
  const table = new Uint32Array(256);
  for (let i = 0; i < 256; i++) {
    let c = i;
    for (let k = 0; k < 8; k++) c = (c & 1) !== 0 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    table[i] = c >>> 0;
  }
  return table;
})();

export function crc32(bytes: Buffer): number {
  let crc = 0xffffffff;
  for (let i = 0; i < bytes.length; i++) {
    crc = CRC32_TABLE[(crc ^ bytes[i]) & 0xff] ^ (crc >>> 8);
  }
  return (crc ^ 0xffffffff) >>> 0;
}

const ROUTE_ICON_CANDIDATES = ["icon.svg", "icon.png", "icon.ico", "favicon.ico"] as const;
const LAYOUT_FILES = ["layout.tsx", "layout.ts", "layout.jsx", "layout.js"] as const;

function findTagEnd(html: string, start: number): number {
  let quote: string | null = null;
  for (let i = start + 1; i < html.length; i++) {
    const ch = html[i];
    if (quote) {
      if (ch === quote) quote = null;
      continue;
    }
    if (ch === '"' || ch === "'") {
      quote = ch;
    } else if (ch === ">") {
      return i + 1;
    }
  }
  return html.length;
}

function readAttribute(attrsSlice: string, targetName: string): { found: boolean; value: string } {
  let i = 0;
  const len = attrsSlice.length;
  const targetLower = targetName.toLowerCase();
  while (i < len) {
    while (i < len && /[\s/]/.test(attrsSlice[i])) i++;
    if (i >= len) break;
    const nameStart = i;
    while (i < len && !/[\s=/>]/.test(attrsSlice[i])) i++;
    const name = attrsSlice.slice(nameStart, i).toLowerCase();
    while (i < len && /\s/.test(attrsSlice[i])) i++;
    let value = "";
    if (i < len && attrsSlice[i] === "=") {
      i++;
      while (i < len && /\s/.test(attrsSlice[i])) i++;
      if (i < len && (attrsSlice[i] === '"' || attrsSlice[i] === "'")) {
        const q = attrsSlice[i++];
        const valStart = i;
        while (i < len && attrsSlice[i] !== q) i++;
        value = attrsSlice.slice(valStart, i);
        if (i < len) i++;
      } else {
        const valStart = i;
        while (i < len && !/[\s>]/.test(attrsSlice[i])) i++;
        value = attrsSlice.slice(valStart, i);
      }
    }
    if (name === targetLower) return { found: true, value };
  }
  return { found: false, value: "" };
}

function isTagNameTerminator(ch: string | undefined): boolean {
  return ch === ">" || ch === "/" || (ch !== undefined && /\s/.test(ch));
}

function findTitleClose(html: string, from: number): number {
  let idx = from;
  while (idx < html.length) {
    const found = html.indexOf("</", idx);
    if (found === -1) return html.length;
    const candidate = html.slice(found + 2, found + 7).toLowerCase();
    const after = html[found + 7];
    if (candidate === "title" && isTagNameTerminator(after)) {
      return findTagEnd(html, found);
    }
    idx = found + 2;
  }
  return html.length;
}

function findRawTextClose(html: string, from: number, tagName: "script" | "style"): number {
  let idx = from;
  while (idx < html.length) {
    const found = html.indexOf("</", idx);
    if (found === -1) return html.length;
    const candidate = html.slice(found + 2, found + 2 + tagName.length).toLowerCase();
    const after = html[found + 2 + tagName.length];
    if (candidate === tagName && isTagNameTerminator(after)) {
      return findTagEnd(html, found);
    }
    idx = found + 2;
  }
  return html.length;
}

function findHeadRange(
  html: string,
): { openStart: number; openEnd: number; closeStart: number; closeEnd: number } | null {
  let pos = 0;
  let openStart = -1;
  let openEnd = -1;

  while (pos < html.length) {
    const lt = html.indexOf("<", pos);
    if (lt === -1) break;
    if (html.startsWith("<!--", lt)) {
      const commentEnd = html.indexOf("-->", lt + 4);
      pos = commentEnd === -1 ? html.length : commentEnd + 3;
      continue;
    }
    if (html[lt + 1] === "!" || html[lt + 1] === "?") {
      pos = findTagEnd(html, lt);
      continue;
    }
    if (html[lt + 1] === "/") {
      const tagEnd = findTagEnd(html, lt);
      if (openStart !== -1 && /^<\/head\s*>/i.test(html.slice(lt, tagEnd))) {
        return { openStart, openEnd, closeStart: lt, closeEnd: tagEnd };
      }
      pos = tagEnd;
      continue;
    }
    const nameMatch = html.slice(lt + 1, lt + 32).match(/^([a-zA-Z][a-zA-Z0-9:-]*)(?=[\s/>])/);
    const tagEnd = findTagEnd(html, lt);
    if (!nameMatch) {
      pos = tagEnd;
      continue;
    }
    const tagName = nameMatch[1].toLowerCase();
    if (openStart === -1 && tagName === "head") {
      openStart = lt;
      openEnd = tagEnd;
    } else if (openStart === -1 && tagName === "body") {
      return null;
    } else if (tagName === "script" || tagName === "style") {
      pos = findRawTextClose(html, tagEnd, tagName);
      continue;
    } else if (tagName === "title") {
      pos = findTitleClose(html, tagEnd);
      continue;
    }
    pos = tagEnd;
  }
  return null;
}

function toPosixRelative(root: string, filePath: string): string {
  return path.relative(root, filePath).replace(/\\/g, "/");
}

function isInsideDir(targetPath: string, parentDir: string): boolean {
  const resolvedParent = path.resolve(parentDir);
  const resolvedTarget = path.resolve(targetPath);
  const rel = path.relative(resolvedParent, resolvedTarget);
  return rel !== "" && rel !== ".." && !rel.startsWith(`..${path.sep}`) && !path.isAbsolute(rel);
}

export function detectFaviconMime(bytes: Buffer): FaviconMime | null {
  if (bytes.length >= 8 && bytes.subarray(0, 8).equals(PNG_SIGNATURE)) {
    return "image/png";
  }
  if (bytes.length >= 4 && bytes.subarray(0, 4).equals(ICO_SIGNATURE)) {
    return "image/x-icon";
  }
  const headText = bytes.subarray(0, Math.min(bytes.length, 1024)).toString("utf8");
  if (/<svg[\s>]/i.test(headText)) {
    return "image/svg+xml";
  }
  return null;
}

function buildResolvedFavicon(sourcePath: string, bytes: Buffer): ResolvedFavicon {
  const mime = detectFaviconMime(bytes);
  if (!mime) {
    throw new Error(`Unrecognized favicon format in ${sourcePath}`);
  }
  const dataUri = `data:${mime};base64,${bytes.toString("base64")}`;
  const linkTag = `<link rel="icon" type="${mime}" href="${dataUri}">`;
  return { sourcePath, mime, bytes, dataUri, linkTag };
}

function hasIconRelToken(relValue: string): boolean {
  return relValue
    .trim()
    .toLowerCase()
    .split(/\s+/)
    .includes("icon");
}

interface HeadIconLink {
  start: number;
  end: number;
  href: string;
  rel: string;
}

function scanHeadIconLinks(headInner: string): HeadIconLink[] {
  const links: HeadIconLink[] = [];
  let pos = 0;

  while (pos < headInner.length) {
    const lt = headInner.indexOf("<", pos);
    if (lt === -1) break;
    if (headInner.startsWith("<!--", lt)) {
      const commentEnd = headInner.indexOf("-->", lt + 4);
      pos = commentEnd === -1 ? headInner.length : commentEnd + 3;
      continue;
    }
    if (headInner[lt + 1] === "!" || headInner[lt + 1] === "?" || headInner[lt + 1] === "/") {
      pos = findTagEnd(headInner, lt);
      continue;
    }
    const nameMatch = headInner.slice(lt + 1, lt + 32).match(/^([a-zA-Z][a-zA-Z0-9:-]*)(?=[\s/>])/);
    const tagEnd = findTagEnd(headInner, lt);
    if (!nameMatch) {
      pos = tagEnd;
      continue;
    }
    const tagName = nameMatch[1].toLowerCase();
    const attrsSlice = headInner.slice(lt + 1 + tagName.length, tagEnd - 1);
    if (tagName === "script" || tagName === "style") {
      pos = findRawTextClose(headInner, tagEnd, tagName);
      continue;
    }
    if (tagName === "title") {
      pos = findTitleClose(headInner, tagEnd);
      continue;
    }
    if (tagName === "link") {
      const relAttr = readAttribute(attrsSlice, "rel");
      if (relAttr.found && hasIconRelToken(relAttr.value)) {
        const hrefAttr = readAttribute(attrsSlice, "href");
        links.push({
          start: lt,
          end: tagEnd,
          href: hrefAttr.value.trim(),
          rel: relAttr.value.trim(),
        });
      }
    }
    pos = tagEnd;
  }

  return links;
}

function extractLocalIconHrefFromHtml(html: string): string | null {
  const head = findHeadRange(html);
  if (!head) return null;
  const headInner = html.slice(head.openEnd, head.closeStart);
  const links = scanHeadIconLinks(headInner);
  for (const link of links) {
    const cleanHref = link.href.split(/[?#]/)[0];
    if (cleanHref.startsWith("/templates/") || cleanHref.startsWith("/assets/")) {
      return cleanHref;
    }
  }
  return null;
}

function extractLocalIconHrefFromLayout(routeDir: string, root: string): string | null {
  const groupDir = path.join(root, "src", "app", `(${routeDir})`);
  const layoutPath = LAYOUT_FILES.map((file) => path.join(groupDir, file)).find(
    (candidate) => fs.existsSync(candidate) && fs.statSync(candidate).isFile(),
  );
  if (!layoutPath) return null;
  const source = fs.readFileSync(layoutPath, "utf8");
  const iconsBlockMatch = source.match(/\bicons\s*:\s*(\{[\s\S]*?\}|\[[\s\S]*?\]|["'`][^"'`]+["'`])/);
  if (!iconsBlockMatch) return null;
  const block = iconsBlockMatch[1];
  const pathMatch = block.match(/["'`]((?:\/templates\/|\/assets\/|\.\.?\/)[^"'`]+)["'`]/);
  if (!pathMatch) return null;
  return pathMatch[1].split(/[?#]/)[0];
}

function resolvePublicIconPath(href: string, root: string, slug: string): string {
  const publicDir = path.resolve(root, "public");
  const stripped = href.replace(/^\/+/, "");
  const resolved = path.resolve(publicDir, stripped);
  if (!isInsideDir(resolved, publicDir)) {
    throw new Error(`Invalid favicon path for ${slug}: "${href}" escapes public/`);
  }
  if (!fs.existsSync(resolved) || !fs.statSync(resolved).isFile()) {
    throw new Error(`Favicon referenced by ${slug} does not exist at public/${stripped}`);
  }
  const realPublic = fs.realpathSync(publicDir);
  const realTarget = fs.realpathSync(resolved);
  if (!isInsideDir(realTarget, realPublic)) {
    throw new Error(`Invalid favicon symlink for ${slug}: "${href}" escapes public/`);
  }
  return resolved;
}

export function resolveTemplateFavicon(
  slug: string,
  routeDir: string,
  root: string,
  builtRouteHtml?: string,
): ResolvedFavicon {
  const routeFolder = path.join(root, "src", "app", `(${routeDir})`, routeDir);
  const found = ROUTE_ICON_CANDIDATES.map((name) => path.join(routeFolder, name)).filter(
    (candidate) => fs.existsSync(candidate) && fs.statSync(candidate).isFile(),
  );

  if (found.length > 1) {
    const names = found.map((f) => path.basename(f)).join(", ");
    throw new Error(
      `Multiple favicon files found for ${slug} in src/app/(${routeDir})/${routeDir}/ (${names}). Keep only one icon file.`,
    );
  }

  if (found.length === 1) {
    const bytes = fs.readFileSync(found[0]);
    return buildResolvedFavicon(toPosixRelative(root, found[0]), bytes);
  }

  const fallbackHref =
    builtRouteHtml !== undefined
      ? extractLocalIconHrefFromHtml(builtRouteHtml)
      : extractLocalIconHrefFromLayout(routeDir, root);

  if (fallbackHref) {
    const resolved = resolvePublicIconPath(fallbackHref, root, slug);
    const bytes = fs.readFileSync(resolved);
    return buildResolvedFavicon(toPosixRelative(root, resolved), bytes);
  }

  throw new Error(
    `No favicon found for ${slug} in src/app/(${routeDir})/${routeDir}/ or metadata.icons`,
  );
}

export function validateFaviconBytes(
  slug: string,
  mime: FaviconMime,
  bytes: Buffer,
): { ok: boolean; errors: string[] } {
  const errors: string[] = [];

  if (bytes.length === 0) {
    errors.push(`${slug}: favicon file is empty`);
    return { ok: false, errors };
  }

  if (mime === "image/svg+xml") {
    if (bytes.length > MAX_SVG_BYTES) {
      errors.push(`${slug}: SVG favicon exceeds ${MAX_SVG_BYTES} bytes (${bytes.length} bytes)`);
    }
    const text = bytes.toString("utf8");
    if (!/<svg[\s>]/i.test(text)) {
      errors.push(`${slug}: SVG favicon missing <svg> root element`);
    }
    if (text.includes(OLP_CHEVRON_SIGNATURE)) {
      errors.push(`${slug}: favicon uses OpenLandingPage fallback chevron`);
    }
    if (/currentColor/i.test(text)) {
      errors.push(`${slug}: SVG favicon must not use currentColor`);
    }
    if (/var\(--/i.test(text)) {
      errors.push(`${slug}: SVG favicon must not use CSS var(--...) tokens`);
    }

    const textMatches = [...text.matchAll(/<text\b[^>]*>([\s\S]*?)<\/text>/gi)];
    if (textMatches.length > 0) {
      const hasGenericShortAsciiText = textMatches.some((m) => {
        const inner = m[1].replace(/<[^>]+>/g, "").trim();
        return inner.length >= 1 && inner.length <= 2 && /^[\x20-\x7E]{1,2}$/.test(inner);
      });
      if (hasGenericShortAsciiText) {
        const nonRectShapes = (
          text.match(/<(?:path|circle|ellipse|polygon|polyline|line)\b/gi) ?? []
        ).length;
        if (nonRectShapes <= 1) {
          errors.push(
            `${slug}: generic 1-2 char ASCII <text> placeholder favicon (non-rect shapes: ${nonRectShapes})`,
          );
        }
      }
    }
  } else if (mime === "image/png") {
    if (bytes.length > MAX_RASTER_BYTES) {
      errors.push(`${slug}: PNG favicon exceeds ${MAX_RASTER_BYTES} bytes (${bytes.length} bytes)`);
    }
    if (bytes.length < 8 || !bytes.subarray(0, 8).equals(PNG_SIGNATURE)) {
      errors.push(`${slug}: invalid PNG signature`);
    } else {
      let offset = 8;
      let chunkIndex = 0;
      let seenIhdr = false;
      let hasNonEmptyIdat = false;
      let seenIend = false;
      let chunkError = false;
      const idatChunks: Buffer[] = [];

      while (offset < bytes.length) {
        if (offset + 12 > bytes.length) {
          errors.push(`${slug}: truncated PNG chunk header at offset ${offset}`);
          chunkError = true;
          break;
        }
        const length = bytes.readUInt32BE(offset);
        if (length > 0x7fffffff || length > bytes.length - offset - 12) {
          errors.push(`${slug}: PNG chunk length ${length} at offset ${offset} exceeds buffer bounds`);
          chunkError = true;
          break;
        }
        const type = bytes.toString("ascii", offset + 4, offset + 8);
        const dataOffset = offset + 8;
        const expectedCrc = bytes.readUInt32BE(dataOffset + length);
        const actualCrc = crc32(bytes.subarray(offset + 4, dataOffset + length));
        if (actualCrc !== expectedCrc) {
          errors.push(`${slug}: PNG ${type} chunk failed CRC32 check at offset ${offset}`);
          chunkError = true;
          break;
        }

        if (chunkIndex === 0) {
          if (type !== "IHDR" || length !== 13) {
            errors.push(`${slug}: PNG must begin with a 13-byte IHDR chunk (got ${type} length ${length})`);
            chunkError = true;
            break;
          }
          seenIhdr = true;
          const width = bytes.readUInt32BE(dataOffset);
          const height = bytes.readUInt32BE(dataOffset + 4);
          const compression = bytes[dataOffset + 10];
          const filter = bytes[dataOffset + 11];
          const interlace = bytes[dataOffset + 12];
          if (width !== height) {
            errors.push(`${slug}: PNG favicon must be square 1:1 (got ${width}x${height})`);
          }
          if (width < 64 || width > 256) {
            errors.push(`${slug}: PNG favicon dimensions must be 64..256px (got ${width}x${height})`);
          }
          if (compression !== 0 || filter !== 0 || (interlace !== 0 && interlace !== 1)) {
            errors.push(`${slug}: invalid PNG IHDR encoding parameters`);
          }
        } else if (type === "IHDR") {
          errors.push(`${slug}: duplicate IHDR chunk in PNG`);
          chunkError = true;
          break;
        } else if (type === "IDAT") {
          if (length > 0) {
            hasNonEmptyIdat = true;
            idatChunks.push(bytes.subarray(dataOffset, dataOffset + length));
          }
        } else if (type === "IEND") {
          if (length !== 0) {
            errors.push(`${slug}: PNG IEND chunk must have length 0 (got ${length})`);
            chunkError = true;
            break;
          }
          seenIend = true;
          offset += 12 + length;
          if (offset !== bytes.length) {
            errors.push(`${slug}: unexpected trailing bytes after PNG IEND chunk`);
            chunkError = true;
          }
          break;
        }

        offset += 12 + length;
        chunkIndex += 1;
      }

      if (!chunkError) {
        if (!seenIhdr) {
          errors.push(`${slug}: PNG missing IHDR chunk`);
        }
        if (!hasNonEmptyIdat) {
          errors.push(`${slug}: PNG missing non-empty IDAT image data chunk`);
        } else {
          try {
            inflateSync(Buffer.concat(idatChunks), {
              maxOutputLength: MAX_PNG_DECOMPRESSED_BYTES,
            });
          } catch {
            errors.push(`${slug}: PNG IDAT image data failed zlib decompression`);
          }
        }
        if (!seenIend) {
          errors.push(`${slug}: PNG missing IEND chunk`);
        }
      }
    }
  } else if (mime === "image/x-icon") {
    if (bytes.length < 6 || !bytes.subarray(0, 4).equals(ICO_SIGNATURE)) {
      errors.push(`${slug}: invalid ICO header`);
    }
    if (bytes.length > MAX_RASTER_BYTES) {
      errors.push(`${slug}: ICO favicon exceeds ${MAX_RASTER_BYTES} bytes (${bytes.length} bytes)`);
    }
  }

  return { ok: errors.length === 0, errors };
}

function decodeDataUri(href: string): { mime: FaviconMime; bytes: Buffer } | null {
  const match = href.match(
    /^data:(image\/(?:svg\+xml|png|x-icon))((?:;[a-z0-9.+-]+(?:=[^;,]+)?)*),(.*)$/i,
  );
  if (!match) return null;
  const mime = match[1].toLowerCase() as FaviconMime;
  const params = match[2].toLowerCase();
  const payload = match[3];
  if (params.includes(";base64")) {
    return { mime, bytes: Buffer.from(payload, "base64") };
  }
  try {
    return { mime, bytes: Buffer.from(decodeURIComponent(payload), "utf8") };
  } catch {
    return null;
  }
}

export function validateHtmlFavicon(
  slug: string,
  html: string,
): { ok: boolean; errors: string[] } {
  const errors: string[] = [];
  const head = findHeadRange(html);
  if (!head) {
    return { ok: false, errors: [`${slug}: missing <head>...</head>`] };
  }
  const headInner = html.slice(head.openEnd, head.closeStart);
  const links = scanHeadIconLinks(headInner);

  if (links.length === 0) {
    return { ok: false, errors: [`${slug}: missing <link rel="icon"> in <head>`] };
  }

  let validCount = 0;
  for (const link of links) {
    if (!link.href.startsWith("data:image/")) {
      errors.push(`${slug}: non-inline icon href "${link.href}"`);
      continue;
    }
    const decoded = decodeDataUri(link.href);
    if (!decoded) {
      errors.push(`${slug}: unsupported or malformed icon data URI`);
      continue;
    }
    const res = validateFaviconBytes(slug, decoded.mime, decoded.bytes);
    if (!res.ok) {
      errors.push(...res.errors);
    } else {
      validCount += 1;
    }
  }

  if (validCount === 0 && errors.length === 0) {
    errors.push(`${slug}: no valid inline favicon found`);
  }

  return { ok: errors.length === 0, errors };
}
