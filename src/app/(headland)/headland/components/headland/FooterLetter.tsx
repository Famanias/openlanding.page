'use client';

import { ArrowUp } from 'lucide-react';
import { HeadlandMark } from './HeadlandMark';
import {
  EditorialReveal,
  HairlineDraw,
  MaskedHeadline,
  MaskedTextBlock,
} from './MotionPrimitives';

export function FooterLetter() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="band-dark hl-footer">
      <div className="container-hl">
        <div className="flex flex-col gap-6 max-w-2xl">
          <MaskedHeadline
            as="p"
            text="Built in small runs for wet crossings, backed by a 45-day rain trial and free lifetime bench repair in Portland and Aberdeen."
            className="hl-letter-prose"
            stagger={0.028}
          />

          <EditorialReveal delay={0.14} yOffset={16}>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-2">
              <div className="inline-flex items-center gap-2">
                <HeadlandMark />
                <span className="hl-wordmark">Headland</span>
              </div>
              <span className="text-sm hl-dark-secondary">Portland, Maine</span>
              <span className="text-sm hl-dark-secondary">
                Aberdeen, Scotland
              </span>
            </div>
          </EditorialReveal>

          <MaskedTextBlock delay={0.22}>
            <p className="text-sm hl-dark-secondary m-0">
              <span className="font-medium text-inherit">P.S.</span> Ready for
              your first pack?{' '}
              <a href="#offer" className="link-inline-dark">
                Claim 15% off and a free wax tin
              </a>
            </p>
          </MaskedTextBlock>
        </div>

        <HairlineDraw tone="dark" delay={0.16} className="mt-16" />

        <EditorialReveal delay={0.2} yOffset={14}>
          <div className="hl-footer-meta hl-footer-meta-clean">
            <nav
              aria-label="Footer"
              className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm"
            >
              <a
                href="#packs"
                className="hl-dark-secondary no-underline whitespace-nowrap hl-focus-dark hover:underline"
              >
                Packs
              </a>
              <a
                href="#craft"
                className="hl-dark-secondary no-underline whitespace-nowrap hl-focus-dark hover:underline"
              >
                Craft anatomy
              </a>
              <a
                href="#dispatches"
                className="hl-dark-secondary no-underline whitespace-nowrap hl-focus-dark hover:underline"
              >
                Field logs
              </a>
              <a
                href="#offer"
                className="hl-dark-secondary no-underline whitespace-nowrap hl-focus-dark hover:underline"
              >
                First crossing offer
              </a>
            </nav>

            <span className="text-sm hl-dark-muted">
              45-day rain trial and free lifetime seam repair
            </span>

            <button
              type="button"
              className="btn-outline-dark"
              onClick={scrollToTop}
            >
              <ArrowUp size={16} strokeWidth={1.5} aria-hidden="true" />
              <span>Back to top</span>
            </button>
          </div>
        </EditorialReveal>
      </div>
    </footer>
  );
}
