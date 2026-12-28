import { it, expect } from "vitest";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { spawnSync } from "node:child_process";
import { chromium } from "@playwright/test";
import { exportTemplate } from "./export";

it("validates direct exporter input before reading a build or writing output", async () => {
  await expect(exportTemplate("../outside", "unused-output")).rejects.toThrow(/invalid.*slug/i);
  await expect(exportTemplate("unregistered-export-fixture", "unused-output")).rejects.toThrow(/unknown template/i);
});

it.each(["page.tsx", "page.ts", "page.jsx", "page.js"])("the real CLI exports future %s without an asset directory or exporter edits", pageFile => {
  const repo = process.cwd();
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "future-template-export-"));
  try {
    fs.symlinkSync(path.join(repo, "scripts"), path.join(root, "scripts"), "junction");
    fs.symlinkSync(path.join(repo, "node_modules"), path.join(root, "node_modules"), "junction");
    fs.mkdirSync(path.join(root, "src/app/(future-widget)/future-widget"), { recursive: true });
    const source = pageFile === "page.ts" ? 'import {createElement as h} from "react";export default function Page(){return h("main",null,h("h1",null,"Future widget"),h("button",null,"Explore"))}' : 'export default function Page(){return <main><h1>Future widget</h1><button>Explore</button></main>}';
    fs.writeFileSync(path.join(root, "src/app/(future-widget)/future-widget", pageFile), source);
    fs.writeFileSync(path.join(root, "src/app/(future-widget)/future-widget/icon.svg"), '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="14" fill="#111"/><circle cx="32" cy="32" r="14" fill="#fff"/></svg>');
    // Layout/OG references belong to the built document, not the hydrated page's media.
    fs.writeFileSync(path.join(root, "src/app/(future-widget)/layout.js"), 'export const metadata={openGraph:{images:["/templates/future-widget/metadata-only.png"]}};');
    fs.mkdirSync(path.join(root, ".next/server/app"), { recursive: true });
    fs.mkdirSync(path.join(root, ".next/static/css"), { recursive: true });
    fs.writeFileSync(path.join(root, ".next/static/css/page.css"), "body{margin:0}");
    fs.writeFileSync(path.join(root, ".next/server/app/future-widget.html"), '<html lang="en"><head><title>Future</title><link rel="stylesheet" href="/_next/static/css/page.css"/></head><body></body></html>');
    const cli = path.join(repo, "scripts/export-templates.ts");
    const code = `const {RAW_TEMPLATES}=await import(${JSON.stringify(pathToFileURL(path.join(repo, "src/app/(index)/data/templates.ts")).href)});RAW_TEMPLATES.push({slug:"future-widget",categories:[]});process.argv=[process.execPath,${JSON.stringify(cli)},"future-widget","--output","output"];await import(${JSON.stringify(pathToFileURL(cli).href)});`;
    const result = spawnSync(process.execPath, ["--import", "tsx", "--input-type=module", "-e", code], { cwd: root, encoding: "utf8", timeout: 30000 });
    expect(result.error).toBeUndefined();
    expect(result.status, result.stderr).toBe(0);
    const html = fs.readFileSync(path.join(root, "output/future-widget.html"), "utf8");
    expect(html).toContain("<h1>Future widget</h1>");
    expect(html).toContain('id="standalone-root"');
    expect(html).toContain('<link rel="icon" type="image/svg+xml" href="data:image/svg+xml;base64,');
    expect(html).not.toContain("/_next/");
  } finally { fs.rmSync(root, { recursive: true, force: true }); }
}, 30000);

it("carries a worker inside the download and runs it offline", async () => {
  const repo = process.cwd();
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "worker-template-export-"));
  const browser = await chromium.launch();
  try {
    fs.symlinkSync(path.join(repo, "scripts"), path.join(root, "scripts"), "junction");
    fs.symlinkSync(path.join(repo, "node_modules"), path.join(root, "node_modules"), "junction");
    const page = path.join(root, "src/app/(future-widget)/future-widget");
    fs.mkdirSync(page, { recursive: true });
    fs.writeFileSync(path.join(page, "word.ts"), 'export const word="from the worker </script>";');
    fs.writeFileSync(path.join(page, "say.worker.ts"), 'import {word} from "./word";self.postMessage(word);');
    fs.writeFileSync(path.join(page, "icon.svg"), '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="14" fill="#111"/><circle cx="32" cy="32" r="14" fill="#fff"/></svg>');
    fs.writeFileSync(path.join(page, "page.tsx"), 'import {useEffect,useState} from "react";export default function Page(){const [said,say]=useState("");useEffect(()=>{const w=new Worker(new URL("./say.worker.ts", import.meta.url), {type:"module"});w.onmessage=e=>say(e.data);return ()=>w.terminate()},[]);return <main><h1>Future widget</h1><p>{said}</p></main>}');
    fs.mkdirSync(path.join(root, ".next/server/app"), { recursive: true });
    fs.mkdirSync(path.join(root, ".next/static/css"), { recursive: true });
    fs.writeFileSync(path.join(root, ".next/static/css/page.css"), "body{margin:0}");
    fs.writeFileSync(path.join(root, ".next/server/app/future-widget.html"), '<html lang="en"><head><title>Future</title><link rel="stylesheet" href="/_next/static/css/page.css"/></head><body></body></html>');
    const cli = path.join(repo, "scripts/export-templates.ts");
    const code = `const {RAW_TEMPLATES}=await import(${JSON.stringify(pathToFileURL(path.join(repo, "src/app/(index)/data/templates.ts")).href)});RAW_TEMPLATES.push({slug:"future-widget",categories:[]});process.argv=[process.execPath,${JSON.stringify(cli)},"future-widget","--output","output"];await import(${JSON.stringify(pathToFileURL(cli).href)});`;
    const result = spawnSync(process.execPath, ["--import", "tsx", "--input-type=module", "-e", code], { cwd: root, encoding: "utf8", timeout: 30000 });
    expect(result.status, result.stderr).toBe(0);
    const tab = await (await browser.newContext({ offline: true })).newPage();
    const errors: string[] = [];
    tab.on("pageerror", error => errors.push(error.message));
    await tab.goto(pathToFileURL(path.join(root, "output/future-widget.html")).href);
    await tab.locator("p", { hasText: "from the worker </script>" }).waitFor({ timeout: 5000 }).catch(() => {});
    expect(errors).toEqual([]);
    expect(await tab.locator("p").first().textContent()).toBe("from the worker </script>");
  } finally {
    await browser.close();
    fs.rmSync(root, { recursive: true, force: true });
  }
}, 60000);
