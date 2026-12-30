import { describe, it, expect } from "vitest";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import path from "node:path";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import * as THREE from "three";
import { Header } from "./Header";
import { Hero } from "./Hero";
import { Contribute } from "./Contribute";
import { resolveRequestAttribution } from "./ContributeForm";
import { Footer } from "./Footer";
import { pointInFooterScene, stepFooterPointer, createFooterPointerState } from "./FooterScene";
import { createFooterSculpture } from "./footer/sculpture";
import { createHeroPaintSimulation } from "./hero/paintSpread";

describe("landing page sections", () => {
  it("Header renders lowercase openlandingpage wordmark and nav links", () => {
    const html = renderToStaticMarkup(<Header />);
    expect(html).toContain("openlandingpage");
    expect(html).toContain('href="#gallery"');
    expect(html).toContain('href="/landing-page-templates"');
    expect(html).toContain("All templates");
    expect(html).toContain('href="/mcp"');
    expect(html).toContain('href="#faq"');
    expect(html).toContain('href="/about"');
    expect(html).toContain("Add your website");
    expect(html).toContain('href="#contact"');
    expect(html).toContain("GitHub");
    expect(html).toContain('href="https://github.com/Famanias/openlanding.page"');
    expect(html).toContain('placeholder="Search industry, style, stack…"');

    const subpageHtml = renderToStaticMarkup(<Header isHome={false} currentNav="index" />);
    expect(subpageHtml).toContain('href="/#gallery"');
    expect(subpageHtml).toContain('href="/#faq"');
    expect(subpageHtml).toContain('href="#contact"');
    expect(subpageHtml).toContain('aria-current="page"');
  });

  it("Header and Footer links never prefetch", () => {
    for (const [file, links] of [["Header.tsx", 4], ["Footer.tsx", 18]] as const) {
      const tags = readFileSync(path.join(__dirname, file), "utf8").match(/<Link\b[^>]*>/g) ?? [];
      expect(tags, file).toHaveLength(links);
      for (const tag of tags) expect(tag, file).toContain("prefetch={false}");
    }
  });

  it("Hero renders centered title, subtitle with MIT License, and GitHub star CTA", () => {
    const html = renderToStaticMarkup(<Hero />);
    expect(html).toContain("Landing Pages, from Header to Footer.");
    expect(html).toContain("Not Just A Hero Section. 100% Free, No Paywalls — Sign In to Download.");
    expect(html).toContain("MIT License");
    expect(html).toContain("Give a star on GitHub");
    expect(html).toContain('href="#contact"');
    expect(html).toContain("Request a template");
    expect(html).toContain('href="https://github.com/Famanias/openlanding.page"');
    expect(html).not.toContain("Issue #01");
    expect(html).not.toContain("3 Bespoke Drops");
    expect(html).toContain("items-center");
    expect(html).toContain("text-center");
  });

  it("renders the template request offer and email form", () => {
    const html = renderToStaticMarkup(<Contribute />);
    expect(html).toContain("Your site, templated.");
    expect(html).toContain("official OpenLandingPage gallery template, open source under the MIT license");
    expect(html).toContain("Paid private commission ($50 USD–$100 USD)");
    expect(html).toContain("Finished in 2 days max");
    expect(html).toContain("You own the code, and your design stays out of the gallery.");
    expect(html).toContain('href="/hire-me"');
    expect(html).toContain('name="project_type"');
    expect(html).toContain('action="/api/requests"');
    expect(html).not.toContain("formsubmit.co");
    expect(html).toContain('name="email"');
    expect(html).toContain('name="heard_from"');
    expect(html).toContain("ChatGPT");
    expect(html).toContain("Claude");
    expect(html).toContain("Perplexity");
    expect(html).toContain("Gemini");
    expect(html).toContain("Cursor / Codex / Coding agent");
    expect(html).toContain('name="heard_from_detail"');
    expect(html).not.toMatch(/<select[^>]*name="heard_from"[^>]*required/);
    expect(html).not.toMatch(/<input[^>]*name="heard_from_detail"[^>]*required/);
    expect(html).toContain('href="mailto:famianas.dev@gmail.com"');
    expect(html).toContain("Send request");

    expect(resolveRequestAttribution("", "Free gallery template", "chatgpt")).toEqual({
      project_type: "free",
      ai_source: "chatgpt",
    });
    expect(resolveRequestAttribution("perplexity", "Paid private commission", "chatgpt")).toEqual({
      project_type: "private",
      ai_source: "perplexity",
    });
    expect(resolveRequestAttribution("github", "Free gallery template", "chatgpt")).toEqual({
      project_type: "free",
      ai_source: undefined,
    });
    expect(resolveRequestAttribution("search", "Paid private commission", "claude")).toEqual({
      project_type: "private",
      ai_source: undefined,
    });
  });

  it("Footer renders minimal copyright notice with MIT license and craft attribution", () => {
    const html = renderToStaticMarkup(<Footer />);
    expect(html).toContain('id="contact"');
    expect(html).toContain("Your site, templated.");
    expect(html).toContain("OpenLandingPage. MIT Licensed.");
    expect(html).not.toContain("Award-grade web designs");
    expect(html).not.toContain('href="#gallery"');
    expect(html).not.toContain('href="#how-it-works"');
    expect(html).not.toContain("<span>openlandingpage</span>");
    expect(html).toContain("/landing-page-templates");
    expect(html).toContain("/mcp");
    expect(html).toContain("/skill");
    expect(html).toContain("/figma-plugin");
    expect(html).toContain('href="/pricing"');
    expect(html).toContain('href="/guides/claude-code-landing-page-prompts"');
    expect(html).toContain('href="/guides/threejs-gsap-nextjs-landing-pages"');
    expect(html).toContain('href="/guides/free-html-to-figma"');
    expect(html).toContain('href="/vs/cruip"');
    expect(html).toContain('href="/vs/magic-ui"');
    expect(html).toContain('href="/vs/shadcnblocks"');
    expect(html).toContain('href="/vs/tailark"');
    expect(html).toContain('href="/terms"');
    expect(html).toContain('href="/privacy"');
    expect(html).toContain('href="/community-terms"');
    expect(html).toContain('href="/community-privacy"');
    expect(html).toContain("External community websites keep their own terms.");

    const licenseBytes = readFileSync(path.resolve(process.cwd(), "LICENSE"));
    const licenseSha256 = createHash("sha256").update(licenseBytes).digest("hex");
    expect(licenseSha256).toBe("a9fb8dc126580c276ee676b93d63d7009b174f11be054afc778d4b6957e26853");
  });

  it("maps pointer coordinates inside the footer scene into sculpture local space", () => {
    const rect = { left: 100, right: 1000, top: 200, bottom: 500, width: 900, height: 300 };
    const camera = { left: -9, right: 9, top: 3, bottom: -3 };
    const scale = { x: 1, y: 1 };

    const center = pointInFooterScene(550, 350, rect, camera, scale);
    expect(center).toEqual({ x: 0, y: 0 });

    const topLeft = pointInFooterScene(100, 200, rect, camera, scale);
    expect(topLeft).toEqual({ x: -9, y: 3 });

    const scaled = pointInFooterScene(1000, 500, rect, { left: -13.5, right: 13.5, top: 3, bottom: -3 }, { x: 1.5, y: 1.5 });
    expect(scaled?.x).toBeCloseTo(9, 5);
    expect(scaled?.y).toBeCloseTo(-2, 5);

    expect(pointInFooterScene(90, 350, rect, camera, scale)).toBeNull();
    expect(pointInFooterScene(550, 510, rect, camera, scale)).toBeNull();
    expect(pointInFooterScene(550, 350, { ...rect, width: 0 }, camera, scale)).toBeNull();
  });

  it("tracks cursor velocity, wave phase, and hover strength across the footer", () => {
    const state = createFooterPointerState();
    stepFooterPointer(state, { x: 2.5, y: -0.8, active: true }, 0.05);
    expect(state.strength).toBeGreaterThan(0);
    expect(state.phase).toBeGreaterThan(0);
    expect(state.vx).toBeGreaterThan(0);
    expect(state.vy).toBeLessThan(0);

    const activeStrength = state.strength;
    stepFooterPointer(state, { x: 2.5, y: -0.8, active: false }, 0.05);
    expect(state.strength).toBeLessThan(activeStrength);
  });

  it("deforms the Three.js footer sheets and rim edges with a travelling wave as the cursor moves", () => {
    const sculpture = createFooterSculpture();
    try {
      const frontMesh = sculpture.root.getObjectByName("front") as THREE.Mesh;
      const frontRim = sculpture.root.getObjectByName("front-edge") as THREE.LineSegments;
      const posAttr = frontMesh.geometry.attributes.position as THREE.BufferAttribute;
      const rimAttr = frontRim.geometry.attributes.position as THREE.BufferAttribute;

      sculpture.update(1.0);
      const ambientPositions = new Float32Array(posAttr.array as Float32Array);
      const ambientRims = new Float32Array(rimAttr.array as Float32Array);

      sculpture.update(1.0, {
        x: 0.5,
        y: -0.6,
        vx: 4.0,
        vy: -1.5,
        strength: 1,
        phase: 1.8,
      });

      const hoveredPositions = new Float32Array(posAttr.array as Float32Array);
      const hoveredRims = new Float32Array(rimAttr.array as Float32Array);

      let maxSheetDeltaY = 0;
      let maxSheetDeltaZ = 0;
      for (let i = 0; i < hoveredPositions.length; i += 3) {
        maxSheetDeltaY = Math.max(maxSheetDeltaY, Math.abs(hoveredPositions[i + 1] - ambientPositions[i + 1]));
        maxSheetDeltaZ = Math.max(maxSheetDeltaZ, Math.abs(hoveredPositions[i + 2] - ambientPositions[i + 2]));
      }
      expect(maxSheetDeltaY).toBeGreaterThan(0.15);
      expect(maxSheetDeltaZ).toBeGreaterThan(0.2);

      let maxRimDeltaY = 0;
      for (let i = 0; i < hoveredRims.length; i += 3) {
        maxRimDeltaY = Math.max(maxRimDeltaY, Math.abs(hoveredRims[i + 1] - ambientRims[i + 1]));
      }
      expect(maxRimDeltaY).toBeGreaterThan(0.12);

      sculpture.update(1.0, {
        x: 2.2,
        y: -0.4,
        vx: 5.0,
        vy: 1.0,
        strength: 1,
        phase: 3.4,
      });
      const movedPositions = posAttr.array as Float32Array;
      let movedDelta = 0;
      for (let i = 0; i < movedPositions.length; i += 3) {
        movedDelta = Math.max(movedDelta, Math.abs(movedPositions[i + 1] - hoveredPositions[i + 1]));
      }
      expect(movedDelta).toBeGreaterThan(0.1);
    } finally {
      sculpture.dispose();
    }
  });

  it("spreads paint smudges and emits pigment particles as the cursor sweeps across the hero", () => {
    const html = renderToStaticMarkup(<Hero />);
    expect(html).toContain("hero-paint-canvas");

    const sim = createHeroPaintSimulation({ width: 1200, height: 520 });

    // Hover and sweep across the hero canvas
    sim.movePointer(480, 230);
    sim.movePointer(560, 275);
    sim.movePointer(620, 310);

    expect(sim.smudges.length).toBeGreaterThan(0);
    expect(sim.particles.length).toBeGreaterThan(0);

    const firstSmudge = sim.smudges[0];
    const initialRadiusX = firstSmudge.radiusX;
    const initialRadiusY = firstSmudge.radiusY;

    sim.step(0.08);
    expect(firstSmudge.radiusX).toBeGreaterThan(initialRadiusX);
    expect(firstSmudge.radiusY).toBeGreaterThan(initialRadiusY);

    // Let all motion settle; persistent smudges remain while particles decay and the loop stops
    for (let i = 0; i < 60; i++) {
      sim.step(0.1);
    }

    expect(sim.smudges.some((s) => s.persistent)).toBe(true);
    expect(sim.particles).toHaveLength(0);
    expect(sim.isActive()).toBe(false);

    // Verify the multi-fold silk field buffer reflects permanent spread deformation
    const freshSim = createHeroPaintSimulation({ width: 1200, height: 520 });
    const beforeBuf = new Uint8ClampedArray(60 * 30 * 4);
    const afterBuf = new Uint8ClampedArray(60 * 30 * 4);
    freshSim.renderFieldToBuffer(beforeBuf, 60, 30);

    freshSim.movePointer(600, 260);
    freshSim.movePointer(740, 210);
    for (let i = 0; i < 30; i++) {
      freshSim.step(0.1);
    }
    freshSim.renderFieldToBuffer(afterBuf, 60, 30);

    let diffPixels = 0;
    for (let i = 0; i < beforeBuf.length; i += 4) {
      if (
        Math.abs(beforeBuf[i] - afterBuf[i]) > 2 ||
        Math.abs(beforeBuf[i + 1] - afterBuf[i + 1]) > 2 ||
        Math.abs(beforeBuf[i + 2] - afterBuf[i + 2]) > 2
      ) {
        diffPixels++;
      }
    }
    expect(diffPixels).toBeGreaterThan(40);
  });
});
