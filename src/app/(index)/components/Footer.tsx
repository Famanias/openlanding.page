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
          <Link href={catalogIndexPath()} className="community-credit-link">
            All templates
          </Link>{" "}
          ·{" "}
          <Link href="/mcp" className="community-credit-link">
            MCP
          </Link>{" "}
          ·{" "}
          <Link href="/skill" className="community-credit-link">
            Skill
          </Link>{" "}
          ·{" "}
          <Link href="/figma-plugin" className="community-credit-link">
            Figma plugin
          </Link>{" "}
          ·{" "}
          <Link href="/about" className="community-credit-link">
            About
          </Link>{" "}
          ·{" "}
          <Link href="/pricing" className="community-credit-link">
            Pricing
          </Link>{" "}
          ·{" "}
          <Link href="/hire-me" className="community-credit-link">
            Hire me
          </Link>{" "}
          ·{" "}
          <Link href="/vs/cruip" className="community-credit-link">
            Compare
          </Link>{" "}
          ·{" "}
          <Link href="/guides/claude-code-landing-page-prompts" className="community-credit-link">
            Guides
          </Link>{" "}
          ·{" "}
          <Link href="/terms" className="community-credit-link">
            Terms
          </Link>{" "}
          ·{" "}
          <Link href="/privacy" className="community-credit-link">
            Privacy
          </Link>{" "}
          ·{" "}
          <Link href="/community-terms" className="community-credit-link">
            Community terms
          </Link>{" "}
          ·{" "}
          <Link href="/community-privacy" className="community-credit-link">
            Community privacy
          </Link>
        </p>
      </div>
    </footer>
  );
}
