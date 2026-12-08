import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { describe, it, expect } from "vitest";
import {
  buildGitCloneUrl,
  enableTemplateDownload,
  exportHtmlDocument,
  extractMetadata,
  hasAnyFile,
  resolveTemplateEntrypoint,
  updateGalleryRegistrations,
  type ParsedMeta,
} from "../import-aistudio-template";

describe("import-template gallery registration", () => {
  const sampleMeta: ParsedMeta = {
    title: "Test Brand — Next Gen Studio",
    description: "A state of the art showcase experience.",
    brandName: "Test Brand",
    htmlClasses: "",
    bodyClasses: "bg-black text-white",
    fonts: [],
    palette: ["#000000", "#FFFFFF", "#FF0000"],
  };

  it("registers new template when RAW_TEMPLATES ends with RAW_TEMPLATES.push(...)", () => {
    const tempDir = fs.mkdtempSync(path.join(os.tmpdir(), "import-test-push-"));

    try {
      // Mock templates.config.ts
      const scriptsDir = path.join(tempDir, "scripts");
      fs.mkdirSync(scriptsDir, { recursive: true });
      fs.writeFileSync(
        path.join(scriptsDir, "templates.config.ts"),
        `export type TemplateSlug = "alpha" | "beta";\nconst PALETTES: Record<TemplateSlug, any> = {\n  alpha: { palette: ["#000"] },\n};\n`
      );

      // Mock generate-copy-bundles.ts
      fs.writeFileSync(
        path.join(scriptsDir, "generate-copy-bundles.ts"),
        `const COPY_METADATA: Record<string, any> = {\n  alpha: { name: "Alpha", dependencies: [] },\n};\n`
      );

      // Mock src/app/(index)/data/templates.ts with RAW_TEMPLATES.push(...)
      const dataDir = path.join(tempDir, "src", "app", "(index)", "data");
      fs.mkdirSync(dataDir, { recursive: true });
      fs.writeFileSync(
        path.join(dataDir, "templates.ts"),
        `export type TemplateSlug = "alpha" | "beta";\n\nexport const RAW_TEMPLATES: any[] = [\n  { slug: "alpha" }\n];\n\nRAW_TEMPLATES.push(\n  { slug: "beta" }\n);\n\nconst registeredTemplates: any[] = RAW_TEMPLATES;\n`
      );

      // Mock tests/e2e/templates.ts
      const e2eDir = path.join(tempDir, "tests", "e2e");
      fs.mkdirSync(e2eDir, { recursive: true });
      fs.writeFileSync(
        path.join(e2eDir, "templates.ts"),
        `export const TEMPLATE_PATHS: string[] = ["/alpha", "/beta"];\n`
      );

      updateGalleryRegistrations(sampleMeta, "gamma", "studio", tempDir);

      const updatedTemplatesTs = fs.readFileSync(path.join(dataDir, "templates.ts"), "utf-8");
      expect(updatedTemplatesTs).toContain('export type TemplateSlug = "alpha" | "beta" | "gamma";');
      expect(updatedTemplatesTs).toContain('export const GAMMA_PROMPT =');
      expect(updatedTemplatesTs).toContain('slug: "gamma",');

      const updatedConfig = fs.readFileSync(path.join(scriptsDir, "templates.config.ts"), "utf-8");
      expect(updatedConfig).toContain('export type TemplateSlug = "alpha" | "beta" | "gamma";');
      expect(updatedConfig).toContain('gamma: {');

      const updatedE2e = fs.readFileSync(path.join(e2eDir, "templates.ts"), "utf-8");
      expect(updatedE2e).toContain('"/templates/gamma"');
      expect(fs.readFileSync(path.join(e2eDir, "gamma.spec.ts"), "utf8"))
        .toContain('page.goto("/templates/gamma")');
    } finally {
      fs.rmSync(tempDir, { recursive: true, force: true });
    }
  });

  it("registers new template when RAW_TEMPLATES ends with array literal", () => {
    const tempDir = fs.mkdtempSync(path.join(os.tmpdir(), "import-test-array-"));

    try {
      // Mock templates.config.ts
      const scriptsDir = path.join(tempDir, "scripts");
      fs.mkdirSync(scriptsDir, { recursive: true });
      fs.writeFileSync(
        path.join(scriptsDir, "templates.config.ts"),
        `export type TemplateSlug = "alpha";\nconst PALETTES: Record<TemplateSlug, any> = {\n  alpha: { palette: ["#000"] },\n};\n`
      );

      // Mock generate-copy-bundles.ts
      fs.writeFileSync(
        path.join(scriptsDir, "generate-copy-bundles.ts"),
        `const COPY_METADATA: Record<string, any> = {\n  alpha: { name: "Alpha", dependencies: [] },\n};\n`
      );

      // Mock src/app/(index)/data/templates.ts with standard array literal
      const dataDir = path.join(tempDir, "src", "app", "(index)", "data");
      fs.mkdirSync(dataDir, { recursive: true });
      fs.writeFileSync(
        path.join(dataDir, "templates.ts"),
        `export type TemplateSlug = "alpha";\n\nexport const RAW_TEMPLATES: any[] = [\n  { slug: "alpha" }\n];\n\nconst registeredTemplates: any[] = RAW_TEMPLATES;\n`
      );

      // Mock tests/e2e/templates.ts
      const e2eDir = path.join(tempDir, "tests", "e2e");
      fs.mkdirSync(e2eDir, { recursive: true });
      fs.writeFileSync(
        path.join(e2eDir, "templates.ts"),
        `export const TEMPLATE_PATHS: string[] = ["/alpha"];\n`
      );

      updateGalleryRegistrations(sampleMeta, "beta", "studio", tempDir);

      const updatedTemplatesTs = fs.readFileSync(path.join(dataDir, "templates.ts"), "utf-8");
      expect(updatedTemplatesTs).toContain('export type TemplateSlug = "alpha" | "beta";');
      expect(updatedTemplatesTs).toContain('export const BETA_PROMPT =');
      expect(updatedTemplatesTs).toContain('slug: "beta",');
    } finally {
      fs.rmSync(tempDir, { recursive: true, force: true });
    }
  });

  it("flips hasDownload to true for the matching template slug", () => {
    const tempDir = fs.mkdtempSync(path.join(os.tmpdir(), "import-test-dl-"));
    try {
      const dataDir = path.join(tempDir, "src", "app", "(index)", "data");
      fs.mkdirSync(dataDir, { recursive: true });
      const file = path.join(dataDir, "templates.ts");
      fs.writeFileSync(
        file,
        `export const RAW_TEMPLATES = [\n  {\n    slug: "alpha",\n    hasDownload: false,\n  },\n  {\n    slug: "beta",\n    hasDownload: false,\n  },\n];\n`
      );
      expect(enableTemplateDownload("beta", tempDir)).toBe(true);
      const updated = fs.readFileSync(file, "utf8");
      expect(updated).toContain('slug: "alpha",\n    hasDownload: false,');
      expect(updated).toContain('slug: "beta",\n    hasDownload: true,');
    } finally {
      fs.rmSync(tempDir, { recursive: true, force: true });
    }
  });

  it("does not cross into a following template when target already has hasDownload: true", () => {
    const tempDir = fs.mkdtempSync(path.join(os.tmpdir(), "import-test-dl-guard-"));
    try {
      const dataDir = path.join(tempDir, "src", "app", "(index)", "data");
      fs.mkdirSync(dataDir, { recursive: true });
      const file = path.join(dataDir, "templates.ts");
      fs.writeFileSync(
        file,
        `export const RAW_TEMPLATES = [\n  {\n    slug: "alpha",\n    hasDownload: true,\n  },\n  {\n    slug: "beta",\n    hasDownload: false,\n  },\n];\n`
      );
      expect(enableTemplateDownload("alpha", tempDir)).toBe(false);
      const unchanged = fs.readFileSync(file, "utf8");
      expect(unchanged).toContain('slug: "beta",\n    hasDownload: false,');
    } finally {
      fs.rmSync(tempDir, { recursive: true, force: true });
    }
  });

  it("extracts fonts, classes, and palette from Next.js App Router templates", () => {
    const tempDir = fs.mkdtempSync(path.join(os.tmpdir(), "import-test-next-"));
    try {
      fs.mkdirSync(path.join(tempDir, "app"), { recursive: true });
      fs.writeFileSync(
        path.join(tempDir, "metadata.json"),
        JSON.stringify({ name: "talus — Foundry", description: "Local inference." })
      );
      fs.writeFileSync(
        path.join(tempDir, "app", "layout.tsx"),
        `import { Manrope, Instrument_Serif, IBM_Plex_Mono } from 'next/font/google';
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={\`\${manrope.variable} dark scroll-smooth\`}>
      <body suppressHydrationWarning className="bg-[#05070A] text-[#F8FAFC] font-sans">
        {children}
      </body>
    </html>
  );
}`
      );
      fs.writeFileSync(
        path.join(tempDir, "app", "globals.css"),
        `@import "tailwindcss";\nhtml { background-color: #05070a; color: #f8fafc; }\n.card { background: #090d14; }\n`
      );

      const meta = extractMetadata(tempDir, "fallback");
      expect(meta.brandName).toBe("talus");
      expect(meta.fonts.map((f) => f.name)).toEqual(["Manrope", "Instrument Serif", "IBM Plex Mono"]);
      expect(meta.htmlClasses).toBe("dark scroll-smooth");
      expect(meta.bodyClasses).toBe("bg-[#05070A] text-[#F8FAFC] font-sans");
      expect(meta.palette).toEqual(["#05070A", "#F8FAFC", "#090D14"]);
    } finally {
      fs.rmSync(tempDir, { recursive: true, force: true });
    }
  });

  it("builds valid git clone URLs for both owner/repo shorthands and full URLs", () => {
    expect(buildGitCloneUrl("Famanias/demo")).toBe("https://github.com/Famanias/demo.git");
    expect(buildGitCloneUrl("Famanias/demo.git")).toBe("https://github.com/Famanias/demo.git");
    expect(buildGitCloneUrl("https://github.com/Famanias/demo")).toBe("https://github.com/Famanias/demo");
    expect(buildGitCloneUrl("https://github.com/Famanias/demo.git")).toBe("https://github.com/Famanias/demo.git");
    expect(buildGitCloneUrl("git@github.com:Famanias/demo.git")).toBe("git@github.com:Famanias/demo.git");
  });

  it("treats empty nested directories as unoccupied and resolves HTML-backed Next.js routes", async () => {
    const tempDir = fs.mkdtempSync(path.join(os.tmpdir(), "import-test-html-"));
    try {
      const emptyDest = path.join(tempDir, "dest", "(meridian)", "meridian");
      fs.mkdirSync(emptyDest, { recursive: true });
      expect(hasAnyFile(path.join(tempDir, "dest", "(meridian)"))).toBe(false);
      fs.writeFileSync(path.join(emptyDest, "route.ts"), "// occupied");
      expect(hasAnyFile(path.join(tempDir, "dest", "(meridian)"))).toBe(true);

      const srcDir = path.join(tempDir, "src-repo");
      fs.mkdirSync(path.join(srcDir, "app"), { recursive: true });
      fs.mkdirSync(path.join(srcDir, "public", "assets", "aistudio"), { recursive: true });
      fs.writeFileSync(
        path.join(srcDir, "app", "route.ts"),
        `import path from 'node:path';\nexport async function GET() { return new Response(path.join(process.cwd(), 'public', 'meridian.html')); }\n`
      );
      fs.writeFileSync(
        path.join(srcDir, "public", "meridian.html"),
        `<!DOCTYPE html><html><head><title>Meridian — Agents</title><meta name="description" content="Parallel agents." /><link href="https://fonts.googleapis.com/css2?family=Inter:wght@400&family=JetBrains+Mono:wght@400&display=swap" rel="stylesheet" /><style>:root{--bg:#06090f;--ink:#f1f5f9}</style></head><body><h1>Meridian</h1><img src="/assets/aistudio/mark.svg" alt="mark" /></body></html>`
      );

      const entrypoint = resolveTemplateEntrypoint(srcDir);
      expect(entrypoint.kind).toBe("html");
      if (entrypoint.kind !== "html") throw new Error("expected html entrypoint");

      const meta = extractMetadata(srcDir, "meridian-landing", entrypoint.htmlPath);
      expect(meta.brandName).toBe("Meridian");
      expect(meta.description).toBe("Parallel agents.");
      expect(meta.fonts.map((f) => f.name)).toEqual(["Inter", "JetBrains Mono"]);
      expect(meta.palette).toEqual(["#06090F", "#F1F5F9"]);

      const repoRoot = path.join(tempDir, "repo-root");
      fs.mkdirSync(path.join(repoRoot, "public", "templates", "meridian", "aistudio"), { recursive: true });
      fs.writeFileSync(
        path.join(repoRoot, "public", "templates", "meridian", "aistudio", "mark.svg"),
        '<svg xmlns="http://www.w3.org/2000/svg"/>'
      );
      const outHtml = await exportHtmlDocument(entrypoint.htmlPath, "meridian", meta.brandName, repoRoot);
      const written = fs.readFileSync(outHtml, "utf8");
      expect(written).toContain("data:image/svg+xml;base64,");
      expect(written).toContain('meta name="generator" content="openlanding.page"');
      expect(written).not.toContain("/assets/aistudio/");
    } finally {
      fs.rmSync(tempDir, { recursive: true, force: true });
    }
  });
});
