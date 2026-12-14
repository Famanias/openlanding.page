import JSZip from "jszip";
import { scopeShopifyCss } from "./css-scoper";
import { readShopifyRuntimeAssets } from "./runtime-loader";
import {
  SHOPIFY_MAX_SCHEMA_NAME_CHARS,
  SHOPIFY_MAX_TEMPLATE_SECTIONS,
  type ShopifySectionSpec,
  type ShopifyTemplateManifest,
} from "./manifest";

export type ShopifyBundleFileMap = Record<string, string | Uint8Array>;

export interface ShopifyPageTemplateSectionEntry {
  type: string;
  settings: Record<string, string | number | boolean>;
}

export interface ShopifyPageTemplateJson {
  sections: Record<string, ShopifyPageTemplateSectionEntry>;
  order: string[];
}

export function escapeLiquidHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;")
    .replace(/\{\{/g, "&#123;&#123;")
    .replace(/\}\}/g, "&#125;&#125;")
    .replace(/\{%/g, "&#123;%")
    .replace(/%\}/g, "%&#125;");
}

export function sanitizeSchemaString(value: string): string {
  return value
    .replace(/\{%\s*endschema\s*%\}/gi, "")
    .replace(/\{\{|\}\}|\{%|%\}/g, "")
    .replace(/<[^>]*>/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

export function formatShopifyRichtextDefault(value: string): string {
  const cleaned = sanitizeSchemaString(value);
  const escaped = escapeLiquidHtml(cleaned || "Customize this section in the Shopify Theme Editor.");
  return `<p>${escaped}</p>`;
}

export function buildShopifySectionLiquid(
  manifest: ShopifyTemplateManifest,
  section: ShopifySectionSpec,
  options?: { isFirstPageSection?: boolean }
): string {
  const isFirst = Boolean(options?.isFirstPageSection);
  const headingTag = isFirst ? "h1" : "h2";
  const prefix = manifest.assetPrefix;

  const safeSchemaName = (
    sanitizeSchemaString(section.schemaName).slice(0, SHOPIFY_MAX_SCHEMA_NAME_CHARS).trimEnd() ||
    `Section ${section.index}`
  );
  const safeHeadingDefault = sanitizeSchemaString(section.title) || safeSchemaName;
  const safeBodyDefault = formatShopifyRichtextDefault(section.summary);

  const settings: Array<Record<string, unknown>> = [
    {
      type: "text",
      id: "eyebrow",
      label: "Eyebrow",
      default: sanitizeSchemaString(manifest.industry) || "Featured",
    },
    {
      type: "text",
      id: "heading",
      label: "Heading",
      default: safeHeadingDefault,
    },
    {
      type: "richtext",
      id: "body",
      label: "Body copy",
      default: safeBodyDefault,
    },
    {
      type: "text",
      id: "cta_label",
      label: "Button label",
      ...(isFirst ? { default: "Explore" } : {}),
    },
    {
      type: "url",
      id: "cta_url",
      label: "Button link",
    },
    {
      type: "image_picker",
      id: "image",
      label: "Section image",
    },
    {
      type: "text",
      id: "image_alt",
      label: "Image alt text",
    },
    {
      type: "product",
      id: "featured_product",
      label: "Featured product",
    },
    {
      type: "collection",
      id: "featured_collection",
      label: "Featured collection",
    },
    {
      type: "range",
      id: "collection_limit",
      label: "Collection products to show",
      min: 2,
      max: 8,
      step: 1,
      default: 4,
    },
    {
      type: "color",
      id: "background_color",
      label: "Background color",
      default: manifest.palette.background,
    },
    {
      type: "color",
      id: "text_color",
      label: "Text color",
      default: manifest.palette.text,
    },
    {
      type: "color",
      id: "accent_color",
      label: "Accent color",
      default: manifest.palette.accent,
    },
    {
      type: "range",
      id: "padding_top",
      label: "Padding top",
      min: 0,
      max: 160,
      step: 8,
      unit: "px",
      default: section.htmlMarkup ? 0 : 72,
    },
    {
      type: "range",
      id: "padding_bottom",
      label: "Padding bottom",
      min: 0,
      max: 160,
      step: 8,
      unit: "px",
      default: section.htmlMarkup ? 0 : 72,
    },
  ];

  if (manifest.googleFontsUrl) {
    settings.push({
      type: "checkbox",
      id: "load_google_fonts",
      label: "Load Google Fonts",
      default: true,
    });
  }

  if (isFirst) {
    settings.push(
      {
        type: "checkbox",
        id: "enable_live_runtime",
        label: "Enable interactive 3D & motion runtime",
        default: true,
      },
      {
        type: "checkbox",
        id: "show_template_chrome",
        label: "Show template header and footer",
        default: false,
      }
    );
  }

  if (section.deliveryMode === "hybrid-liquid-island") {
    settings.push({
      type: "liquid",
      id: "custom_html",
      label: "Interactive island markup",
    });
  }

  // Shopify's theme compiler rejects blank string defaults in {% schema %} settings.
  const sanitizedSettings = settings.map((setting) => {
    if (typeof setting.default === "string" && setting.default.trim() === "") {
      const rest = { ...setting };
      delete rest.default;
      return rest;
    }
    return setting;
  });

  const schemaJson = JSON.stringify(
    {
      name: safeSchemaName,
      tag: "section",
      class: `${prefix}-shopify-section`,
      settings: sanitizedSettings,
      presets: [{ name: safeSchemaName }],
    },
    null,
    2
  );

  const googleFontsSnippet = manifest.googleFontsUrl
    ? `{%- if section.settings.load_google_fonts -%}
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link rel="stylesheet" href="${escapeLiquidHtml(manifest.googleFontsUrl)}">
{%- endif -%}
`
    : "";

  const shouldLoadScript =
    Boolean(manifest.scriptAsset) &&
    (isFirst || section.deliveryMode === "hybrid-liquid-island");

  const vendorPreloads =
    isFirst && manifest.runtime?.vendorAssets?.length
      ? manifest.runtime.vendorAssets
          .map((v) => `  <link rel="modulepreload" href="{{ '${v}' | asset_url }}">`)
          .join("\n") + "\n"
      : "";

  const scriptTag = shouldLoadScript
    ? isFirst
      ? `  {%- if section.settings.enable_live_runtime -%}\n${vendorPreloads}  <script type="module" src="{{ '${manifest.scriptAsset}' | asset_url }}" defer></script>\n  {%- endif -%}\n`
      : `  <script type="module" src="{{ '${manifest.scriptAsset}' | asset_url }}" defer></script>\n`
    : "";

  const hybridSnippet =
    section.deliveryMode === "hybrid-liquid-island"
      ? `    <div class="ol-embed-stage" data-ol-embed="${manifest.slug}-${section.id}">
      {{ section.settings.custom_html }}
    </div>\n`
      : "";

  const rootClasses = manifest.wrapperClasses ? ` ${manifest.wrapperClasses}` : "";
  const canvasClasses = manifest.canvasClasses ? ` ${manifest.canvasClasses}` : "";

  const commerceMarkup = `    {%- assign ol_product = section.settings.featured_product -%}
    {%- if ol_product != blank -%}
      <div class="${prefix}-product-card">
        {%- if ol_product.featured_image != blank -%}
          <a href="{{ ol_product.url }}" class="${prefix}-product-media">
            {{ ol_product.featured_image | image_url: width: 960 | image_tag: loading: 'lazy', class: '${prefix}-media', alt: ol_product.title }}
          </a>
        {%- endif -%}
        <div class="${prefix}-product-info">
          <h3 class="${prefix}-product-title">
            <a href="{{ ol_product.url }}">{{ ol_product.title | escape }}</a>
          </h3>
          <p class="${prefix}-product-price">{{ ol_product.price | money }}</p>
          {%- form 'product', ol_product, action: '/cart/add' -%}
            <input type="hidden" name="id" value="{{ ol_product.selected_or_first_available_variant.id }}">
            <button
              type="submit"
              class="${prefix}-cta"
              {% unless ol_product.available %}disabled{% endunless %}
            >
              {%- if ol_product.available -%}Add to cart{%- else -%}Sold out{%- endif -%}
            </button>
          {%- endform -%}
        </div>
      </div>
    {%- endif -%}
    {%- assign ol_collection = section.settings.featured_collection -%}
    {%- if ol_collection != blank -%}
      <div class="${prefix}-collection-grid">
        {%- for product in ol_collection.products limit: section.settings.collection_limit -%}
          <article class="${prefix}-collection-card">
            {%- if product.featured_image != blank -%}
              <a href="{{ product.url }}" class="${prefix}-product-media">
                {{ product.featured_image | image_url: width: 720 | image_tag: loading: 'lazy', class: '${prefix}-media', alt: product.title }}
              </a>
            {%- endif -%}
            <h3 class="${prefix}-product-title">
              <a href="{{ product.url }}">{{ product.title | escape }}</a>
            </h3>
            <p class="${prefix}-product-price">{{ product.price | money }}</p>
          </article>
        {%- endfor -%}
      </div>
    {%- endif -%}`;

  const bodyMarkup = section.htmlMarkup
    ? `  <div class="${prefix}-canvas${canvasClasses}">
    ${section.htmlMarkup}
  </div>
  {%- if section.settings.featured_product != blank or section.settings.featured_collection != blank -%}
  <div class="${prefix}-inner">
${commerceMarkup}
  </div>
  {%- endif -%}
${hybridSnippet}${scriptTag}`
    : `  <div class="${prefix}-inner">
    {%- if section.settings.eyebrow != blank -%}
      <p class="${prefix}-eyebrow">{{ section.settings.eyebrow | escape }}</p>
    {%- endif -%}
    {%- if section.settings.heading != blank -%}
      <${headingTag} class="${prefix}-heading">{{ section.settings.heading | escape }}</${headingTag}>
    {%- endif -%}
    {%- if section.settings.body != blank -%}
      <div class="${prefix}-body rte">{{ section.settings.body }}</div>
    {%- endif -%}
    {%- if section.settings.cta_label != blank and section.settings.cta_url != blank -%}
      <div class="${prefix}-actions">
        <a class="${prefix}-cta" href="{{ section.settings.cta_url }}">
          {{ section.settings.cta_label | escape }}
        </a>
      </div>
    {%- endif -%}
    {%- if section.settings.image != blank -%}
      <div class="${prefix}-media-wrap">
        {{ section.settings.image | image_url: width: 1600 | image_tag: loading: 'lazy', class: '${prefix}-media', alt: section.settings.image_alt | default: section.settings.image.alt | default: section.settings.heading }}
      </div>
    {%- endif -%}
${commerceMarkup}
${hybridSnippet}  </div>
${scriptTag}`;

  return `{{ '${manifest.stylesheetAsset}' | asset_url | stylesheet_tag }}
${googleFontsSnippet}<div
  class="${prefix} ${prefix}-section${rootClasses}"
  id="ol-{{ section.id }}"
  data-ol-template="${manifest.slug}"
  data-ol-section="${section.id}"${
    isFirst
      ? `\n  data-ol-live-runtime="{{ section.settings.enable_live_runtime }}"\n  data-ol-hide-chrome="{% if section.settings.show_template_chrome %}false{% else %}true{% endif %}"\n  data-ol-page-template="true"`
      : ""
  }
  style="--ol-bg: {{ section.settings.background_color }}; --ol-fg: {{ section.settings.text_color }}; --ol-accent: {{ section.settings.accent_color }}; --ol-pad-top: {{ section.settings.padding_top }}px; --ol-pad-bottom: {{ section.settings.padding_bottom }}px;"
>
${bodyMarkup}</div>

{% schema %}
${schemaJson}
{% endschema %}
`;
}

export function buildShopifyPageTemplateJson(
  manifest: ShopifyTemplateManifest
): ShopifyPageTemplateJson {
  const includedSet = new Set(manifest.pageTemplateSectionIds);
  const includedSections = manifest.sections
    .filter((s) => includedSet.has(s.id))
    .slice(0, SHOPIFY_MAX_TEMPLATE_SECTIONS);

  const sections: Record<string, ShopifyPageTemplateSectionEntry> = {};
  const order: string[] = [];

  includedSections.forEach((section, idx) => {
    const key = section.handle;
    const settings: Record<string, string | number | boolean> = {
      heading: sanitizeSchemaString(section.title) || section.schemaName,
      body: formatShopifyRichtextDefault(section.summary),
      background_color: manifest.palette.background,
      text_color: manifest.palette.text,
      accent_color: manifest.palette.accent,
    };
    if (manifest.googleFontsUrl) {
      settings.load_google_fonts = idx === 0;
    }
    sections[key] = {
      type: section.sectionType,
      settings,
    };
    order.push(key);
  });

  return { sections, order };
}

export function buildShopifyOverlayCss(manifest: ShopifyTemplateManifest): string {
  const prefix = manifest.assetPrefix;
  const baseCss = `/* OpenLanding Shopify OS 2.0 Scoped Overlay: ${manifest.title} (${manifest.slug}) */
.${prefix}-section {
  position: relative;
  isolation: isolate;
  overflow-x: clip;
  font-size: 16px;
  line-height: 1.5;
  background-color: var(--ol-bg, ${manifest.palette.background});
  color: var(--ol-fg, ${manifest.palette.text});
  padding-top: var(--ol-pad-top, 0px);
  padding-bottom: var(--ol-pad-bottom, 0px);
}
.${prefix}-inner {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 24px;
}
.${prefix}-eyebrow {
  font-size: 0.75rem;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  opacity: 0.75;
  margin: 0 0 12px;
}
.${prefix}-heading {
  margin: 0 0 16px;
  line-height: 1.1;
}
.${prefix}-body {
  max-width: 68ch;
  margin: 0 0 24px;
}
.${prefix}-actions {
  margin: 0 0 24px;
}
.${prefix}-cta {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 44px;
  padding: 0 24px;
  border: 1px solid currentColor;
  background: var(--ol-accent, ${manifest.palette.accent});
  color: var(--ol-bg, ${manifest.palette.background});
  text-decoration: none;
  cursor: pointer;
  transition: opacity 180ms cubic-bezier(0.23, 1, 0.32, 1);
}
.${prefix}-media {
  display: block;
  width: 100%;
  height: auto;
}
.${prefix}-product-card {
  display: grid;
  gap: 24px;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  align-items: center;
  margin-top: 24px;
}
.${prefix}-collection-grid {
  display: grid;
  gap: 24px;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  margin-top: 24px;
}
.${prefix}-section [data-reveal],
.${prefix}-section [data-hf-reveal] {
  opacity: 1 !important;
  transform: none !important;
}
@media (prefers-reduced-motion: reduce) {
  .${prefix}-section *,
  .${prefix}-section *::before,
  .${prefix}-section *::after {
    animation: none !important;
    transition: none !important;
  }
}
`;

  const parts = [baseCss];
  if (manifest.compiledCss?.trim()) {
    parts.push(manifest.compiledCss.trim());
  } else {
    const headBlocks = manifest.customCodeBlocks
      .filter((b) => b.location === "head" && b.code.trim().length > 0)
      .map((b) => b.code.trim())
      .join("\n\n");
    if (headBlocks) {
      parts.push(scopeShopifyCss(headBlocks, { slug: manifest.slug }));
    }
  }
  return `${parts.join("\n\n")}\n`;
}

export function buildShopifyOverlayJs(manifest: ShopifyTemplateManifest): string | null {
  // Exclude HTML <script> tags or top-level ES import snippets that cannot run inside an IIFE.
  const footerBlocks = manifest.customCodeBlocks
    .filter(
      (b) =>
        b.location === "footer" &&
        b.code.trim().length > 0 &&
        !/<script\b|\bimport\s+[\w*{]/i.test(b.code)
    )
    .map((b) => b.code.trim());

  if (footerBlocks.length === 0 && !manifest.needsScrollRuntime) return null;

  const slugLiteral = JSON.stringify(manifest.slug);
  const prefixLiteral = JSON.stringify(manifest.assetPrefix);
  return `/* OpenLanding Shopify OS 2.0 Runtime: ${manifest.title} (${manifest.slug}) */
(() => {
  if (typeof window === "undefined") return;
  const slug = ${slugLiteral};
  const prefix = ${prefixLiteral};
  window.__olRuntime = window.__olRuntime || {};
  if (window.__olRuntime[slug]) return;

  const prefersReducedMotion =
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  let rafId = 0;
  const updateScrollProgress = () => {
    rafId = 0;
    const vh = window.innerHeight || 900;
    const sections = document.querySelectorAll("." + prefix + " section");
    for (const sec of sections) {
      const rect = sec.getBoundingClientRect();
      if (rect.height <= vh * 1.15) continue;
      const isHero = sec.classList.contains("hero") || sec.id === "top";
      const span = Math.max(1, rect.height - vh);
      let p = Math.min(1, Math.max(0, -rect.top / span));
      if (!isHero && rect.top < vh * 0.65) {
        p = Math.max(0.75, p);
      }
      sec.style.setProperty("--p", p.toFixed(4));
    }
  };

  const scheduleUpdate = () => {
    if (!rafId) rafId = window.requestAnimationFrame(updateScrollProgress);
  };

  const init = () => {
    const revealEls = document.querySelectorAll(
      "." + prefix + " .reveal, ." + prefix + " [data-reveal], ." + prefix + " [data-hf-reveal], ." + prefix + " [data-sx-reveal]"
    );
    if ("IntersectionObserver" in window && !prefersReducedMotion) {
      const io = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              entry.target.classList.add("in-view", "is-visible");
              io.unobserve(entry.target);
            }
          }
        },
        { rootMargin: "0px 0px -5% 0px" }
      );
      for (const el of revealEls) {
        el.classList.add("in-view", "is-visible");
        io.observe(el);
      }
    } else {
      for (const el of revealEls) {
        el.classList.add("in-view", "is-visible");
      }
    }

    if (!prefersReducedMotion) {
      updateScrollProgress();
      window.addEventListener("scroll", scheduleUpdate, { passive: true });
      window.addEventListener("resize", scheduleUpdate, { passive: true });
      const pageWrapper = document.querySelector(".page-wrapper");
      if (pageWrapper) {
        pageWrapper.addEventListener("scroll", scheduleUpdate, { passive: true });
      }
${footerBlocks.map((code) => `      (() => {\n${code}\n      })();`).join("\n")}
    }
  };

  window.__olRuntime[slug] = { init };
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init, { once: true });
  } else {
    init();
  }
  document.addEventListener("shopify:section:load", init);
})();
`;
}

export function buildShopifyBundleFiles(
  manifest: ShopifyTemplateManifest
): ShopifyBundleFileMap {
  const root = manifest.bundleFolder;
  const files: ShopifyBundleFileMap = {};

  files[`${root}/README.md`] = `# ${manifest.title} — Shopify Online Store 2.0 Overlay

- **Live Reference:** ${manifest.liveUrl}
- **Template Suffix:** \`page.${manifest.templateSuffix}\` (\`${manifest.pageTemplatePath}\`)
- **Scoped Stylesheet:** \`assets/${manifest.stylesheetAsset}\`${
    manifest.scriptAsset ? `\n- **Scoped Runtime Script:** \`assets/${manifest.scriptAsset}\`` : ""
  }

## Quick Install (Shopify CLI)
1. Copy \`assets/\`, \`sections/\`, and \`templates/\` into your Shopify theme repository.
2. Validate with \`shopify theme check\`.
3. Push to a draft theme with \`shopify theme push --unpublished\`.
4. Assign template \`page.${manifest.templateSuffix}\` to a page in **Online Store > Pages**.
`;

  files[`${root}/assets/${manifest.stylesheetAsset}`] = buildShopifyOverlayCss(manifest);

  const compiledRuntimeAssets = readShopifyRuntimeAssets(manifest.slug);
  if (compiledRuntimeAssets) {
    for (const [assetName, code] of Object.entries(compiledRuntimeAssets)) {
      files[`${root}/assets/${assetName}`] = code;
    }
  } else {
    const overlayJs = buildShopifyOverlayJs(manifest);
    if (manifest.scriptAsset && overlayJs) {
      files[`${root}/assets/${manifest.scriptAsset}`] = overlayJs;
    }
  }

  const firstPageSectionId = manifest.pageTemplateSectionIds[0];
  for (const section of manifest.sections) {
    files[`${root}/${section.filePath}`] = buildShopifySectionLiquid(manifest, section, {
      isFirstPageSection: section.id === firstPageSectionId,
    });
  }

  const pageJson = buildShopifyPageTemplateJson(manifest);
  files[`${root}/${manifest.pageTemplatePath}`] = `${JSON.stringify(pageJson, null, 2)}\n`;

  return files;
}

export async function buildShopifyBundleZip(
  manifest: ShopifyTemplateManifest
): Promise<Uint8Array> {
  const zip = new JSZip();
  const files = buildShopifyBundleFiles(manifest);
  for (const [filePath, content] of Object.entries(files)) {
    zip.file(filePath, content);
  }
  return zip.generateAsync({
    type: "uint8array",
    compression: "DEFLATE",
    compressionOptions: { level: 6 },
  });
}
