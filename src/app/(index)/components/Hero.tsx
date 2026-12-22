import React from "react";
import { GithubLogo, ArrowDown } from "@phosphor-icons/react/dist/ssr";
import { ActionLabel } from "./ActionLabel";
import { HeroScene } from "./HeroScene";

export function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <HeroScene />
      <div className="page-container hero-content items-center text-center">
        <h1
          id="hero-title"
          className="hero-title"
        >
          Landing Pages, from Header to Footer.
        </h1>

        <p className="hero-description">
          Not Just A Hero Section. 100% Free, No Paywalls — Sign In to Download.
        </p>

        <div className="hero-actions">
          <a href="#contact" className="primary-action"><ActionLabel>Request a template</ActionLabel><ArrowDown size={18} aria-hidden="true" /></a>
          <a
            href="https://github.com/Famanias/openlanding.page"
            target="_blank"
            rel="noopener noreferrer"
            className="secondary-action"
          >
            <GithubLogo className="size-4" weight="bold" aria-hidden="true" />
            <ActionLabel>Give a star on GitHub</ActionLabel>
          </a>
        </div>
        <p className="hero-license">
          Open source templates &amp; contributed HTML. Yours to make your own.{" "}
          <span>MIT License</span> <span>Linked community sites keep their own terms</span>
        </p>
      </div>
    </section>
  );
}

