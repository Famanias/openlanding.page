import React from "react";
import Link from "next/link";
import { ContributeForm } from "./ContributeForm";

export function Contribute({ defaultProjectType = "free" }: { defaultProjectType?: "free" | "private" } = {}) {
  return (
    <div className="contact-block">
      <div className="page-container contribute-inner">
        <div className="request-copy">
          <h2 id="contact-title">Your site, templated.</h2>
          <p>Get a landing page designed for your website. Choose a free MIT design for the gallery or a private commission ($50 USD–$100 USD, finished in 2 days max).</p>
          <p>No name needed. Share your email and tell us about your idea, or <Link prefetch={false} href="/hire-me">compare commission tiers</Link>.</p>
          <p className="request-direct-email">Email me directly at <a href="mailto:famianas.dev@gmail.com">famianas.dev@gmail.com</a>.</p>
        </div>
        <ContributeForm defaultProjectType={defaultProjectType} />
      </div>
    </div>
  );
}
