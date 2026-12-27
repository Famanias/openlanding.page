import React from "react";
import Link from "next/link";
import { catalogIndexPath } from "../../../lib/catalog-routes";
import { FooterScene } from "./FooterScene";
import { Contribute } from "./Contribute";
import "./footer/footer-scene.css";

// Static year keeps Footer compatible with Next 16 cacheComponents prerendering outside "use cache".
const COPYRIGHT_YEAR = 2026;

export function Footer({ defaultProjectType = "free" }: { defaultProjectType?: "free" | "private" } = {}) {
  return (
    <footer id="contact" className="site-footer" aria-labelledby="contact-title">
      <FooterScene />
      <div className="contact-shell">
        <Contribute defaultProjectType={defaultProjectType} />
      </div>
      <div className="page-container footer-inner">
        <p>
          © {COPYRIGHT_YEAR} OpenLandingPage. MIT Licensed. Templates and contributed
          HTML downloads use the MIT License. External community websites keep their own terms.
        </p>
        <p className="footer-meta-links">
          <span>Curated with craft for modern AI pair programming.</span>{" "}
          <Link prefetch={false} href={catalogIndexPath()} className="community-credit-link">
            All templates
          </Link>{" "}
          ·{" "}
          <Link prefetch={false} href="/mcp" className="community-credit-link">
            MCP
          </Link>{" "}
          ·{" "}
          <Link prefetch={false} href="/skill" className="community-credit-link">
            Skill
          </Link>{" "}
          ·{" "}
          <Link prefetch={false} href="/figma-plugin" className="community-credit-link">
            Figma plugin
          </Link>{" "}
          ·{" "}
          <Link prefetch={false} href="/about" className="community-credit-link">
            About
          </Link>{" "}
          ·{" "}
          <Link prefetch={false} href="/pricing" className="community-credit-link">
            Pricing
          </Link>{" "}
          ·{" "}
          <Link prefetch={false} href="/hire-me" className="community-credit-link">
            Hire me
          </Link>{" "}
          ·{" "}
          <Link prefetch={false} href="/vs/cruip" className="community-credit-link">
            vs Cruip
          </Link>{" "}
          ·{" "}
          <Link prefetch={false} href="/vs/magic-ui" className="community-credit-link">
            vs Magic UI
          </Link>{" "}
          ·{" "}
          <Link prefetch={false} href="/vs/shadcnblocks" className="community-credit-link">
            vs Shadcnblocks
          </Link>{" "}
          ·{" "}
          <Link prefetch={false} href="/vs/tailark" className="community-credit-link">
            vs Tailark
          </Link>{" "}
          ·{" "}
          <Link prefetch={false} href="/guides/claude-code-landing-page-prompts" className="community-credit-link">
            Claude Code prompts
          </Link>{" "}
          ·{" "}
          <Link prefetch={false} href="/guides/threejs-gsap-nextjs-landing-pages" className="community-credit-link">
            Three.js &amp; GSAP guide
          </Link>{" "}
          ·{" "}
          <Link prefetch={false} href="/guides/free-html-to-figma" className="community-credit-link">
            HTML to Figma guide
          </Link>{" "}
          ·{" "}
          <Link prefetch={false} href="/terms" className="community-credit-link">
            Terms
          </Link>{" "}
          ·{" "}
          <Link prefetch={false} href="/privacy" className="community-credit-link">
            Privacy
          </Link>{" "}
          ·{" "}
          <Link prefetch={false} href="/community-terms" className="community-credit-link">
            Community terms
          </Link>{" "}
          ·{" "}
          <Link prefetch={false} href="/community-privacy" className="community-credit-link">
            Community privacy
          </Link>
        </p>
      </div>
    </footer>
  );
}
