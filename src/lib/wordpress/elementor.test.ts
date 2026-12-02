import { describe, expect, it } from "vitest";
import { buildWebflowManifest } from "../webflow/manifest";
import { buildWordPressManifest } from "./manifest";
import {
  ELEMENTOR_SCHEMA_VERSION,
  buildElementorPromptMarkdown,
  buildElementorTemplateJson,
  deterministicElementorId,
  type ElementorElementNode,
} from "./elementor";

function collectNodes(nodes: ElementorElementNode[]): ElementorElementNode[] {
  return nodes.flatMap((n) => [n, ...collectNodes(n.elements)]);
}

const makeWpManifest = (overrides?: Partial<{ title: string; promptMarkdown: string; css: string }>) =>
  buildWordPressManifest(
    buildWebflowManifest({
      template: {
        slug: "calder",
        title: overrides?.title ?? "CALDER & ROWE",
        industry: "Law & Advisory",
        description: "Firm's editorial brief.",
        stack: "Next.js 16 · Tailwind v4 · Lenis",
        hasDownload: true,
        promptMarkdown:
          overrides?.promptMarkdown ??
          [
            "1. **Hero Brief** — Editorial headline for O'Brien & Co.",
            "2. **Pinned Memorandum** — Pinned scroll-scrub canvas track.",
          ].join("\n"),
      },
      palette: ["#070C17", "#F5F0E4", "#C9A55A"],
      dependencies: ["lenis"],
      cssSources: [
        overrides?.css ??
          `:root { --color-ink: #070C17; } .hero { background: url("data:image/png;base64,BBBB"); } /* </style><script>alert(1)</script> */`,
      ],
      layoutSource: `import { Instrument_Serif } from "next/font/google";`,
      assetPaths: ["/gallery/calder.webp"],
    }),
  );

describe("Elementor v0.4 template builder", () => {
  it("produces deterministic, valid Elementor 0.4 Flexbox Container JSON using only free widgets", () => {
    const wp = makeWpManifest();
    const first = buildElementorTemplateJson(wp);
    const second = buildElementorTemplateJson(wp);

    expect(first).toEqual(second);
    expect(first.version).toBe(ELEMENTOR_SCHEMA_VERSION);
    expect(first.type).toBe("page");
    expect(first.page_settings.hide_title).toBe("yes");
    expect(first.page_settings.template).toBe("elementor_canvas");
    expect(first.page_settings.custom_css).toBeUndefined();
    expect(first.content.length).toBeGreaterThanOrEqual(wp.sections.length);

    const allNodes = collectNodes(first.content);
    const ids = allNodes.map((n) => n.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const id of ids) expect(id).toMatch(/^[0-9a-f]{8}$/);

    const allowedWidgets = new Set(["heading", "text-editor", "button", "image", "html"]);
    for (const node of allNodes) {
      if (node.elType === "widget") {
        expect(allowedWidgets.has(node.widgetType ?? "")).toBe(true);
      }
    }
    expect(deterministicElementorId("calder:0")).toMatch(/^[0-9a-f]{8}$/);
  });

  it("strips data URLs, escapes style/script tags with CSS-safe \\3c without breaking comments, and escapes HTML in summaries", () => {
    const wp = makeWpManifest({
      promptMarkdown: "1. **Hero <script>x</script>** — Summary with </style> and O'Brien & Co.",
      css: `/* </style><script>alert(1)</script> */ .x::after { content: "</style><script>bad()</script>"; background: url("data:image/svg+xml;base64,AAAA"); }`,
    });
    const json = buildElementorTemplateJson(wp);
    const serialized = JSON.stringify(json);
    expect(serialized).not.toContain("data:image/svg+xml;base64");
    expect(json.page_settings.custom_css).toBeUndefined();

    const htmlWidgets = collectNodes(json.content).filter((n) => n.widgetType === "html");
    expect(htmlWidgets.length).toBeGreaterThanOrEqual(1);
    const setupHtml = String(htmlWidgets[0].settings.html ?? "");
    const styleCloseCount = (setupHtml.match(/<\/style>/gi) ?? []).length;
    expect(styleCloseCount).toBe(1);
    expect(setupHtml).not.toContain("<script>bad()");
    expect(setupHtml).not.toContain("/* <script */");
    expect((setupHtml.match(/\/\*/g) ?? []).length).toBe((setupHtml.match(/\*\//g) ?? []).length);
    expect(setupHtml).toContain("\\3c ");

    const textWidgets = collectNodes(json.content).filter((n) => n.widgetType === "text-editor");
    expect(String(textWidgets[0].settings.editor)).toContain("&amp;");
    expect(String(textWidgets[0].settings.editor)).not.toContain("</style>");
  });

  it("renders an Elementor import playbook mentioning Templates -> Import Templates and MCP tool", () => {
    const wp = makeWpManifest();
    const md = buildElementorPromptMarkdown(wp);
    expect(md).toContain("Import Templates");
    expect(md).toContain("elementor_canvas");
    expect(md).toContain("get_elementor_template");
    expect(md).toContain(wp.elementorJsonUrl);
  });
});
