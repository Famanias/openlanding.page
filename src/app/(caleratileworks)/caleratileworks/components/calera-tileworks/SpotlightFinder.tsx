'use client';

import React, { useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, Search, X } from 'lucide-react';
import { type SearchEntry } from '../../data/caleraData';
import { searchCatalog } from '../../lib/caleraCalc';
import { KILN_EASE } from './KilnMotion';
import { useOverlayA11y } from './useOverlayA11y';

interface SpotlightFinderProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectEntry: (entry: SearchEntry) => void;
}

const GROUP_ORDER: SearchEntry['group'][] = [
  'Glazes and shapes',
  'Kiln specs and pricing',
  'Showrooms and programs',
];

export function SpotlightFinder({
  isOpen,
  onClose,
  onSelectEntry,
}: SpotlightFinderProps) {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useOverlayA11y(isOpen, dialogRef, onClose, inputRef);

  const flatResults = useMemo(() => searchCatalog(query), [query]);

  const grouped = useMemo(() => {
    return GROUP_ORDER.map((group) => ({
      group,
      items: flatResults.filter((entry) => entry.group === group),
    })).filter((bucket) => bucket.items.length > 0);
  }, [flatResults]);

  const safeActiveIndex =
    flatResults.length > 0 ? Math.min(activeIndex, flatResults.length - 1) : -1;

  const handleKeyDown = (event: React.KeyboardEvent) => {
    if (flatResults.length === 0) return;

    if (event.key === 'ArrowDown') {
      event.preventDefault();
      setActiveIndex((prev) => (prev + 1) % flatResults.length);
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      setActiveIndex((prev) => (prev - 1 + flatResults.length) % flatResults.length);
    } else if (event.key === 'Enter' && safeActiveIndex >= 0) {
      event.preventDefault();
      const target = flatResults[safeActiveIndex];
      if (target) {
        onSelectEntry(target);
        setQuery('');
        setActiveIndex(0);
      }
    }
  };

  let runningIndex = -1;

  return (
    <AnimatePresence>
      {isOpen && (
        <React.Fragment key="spotlight-finder-overlay">
          <motion.div
            className="overlay-scrim"
            aria-hidden="true"
            onClick={onClose}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2, ease: KILN_EASE }}
          />
          <div className="modal-root">
            <motion.div
              ref={dialogRef}
              role="dialog"
              aria-modal="true"
              aria-label="Spotlight spec finder"
              className="spotlight-dialog"
              onKeyDown={handleKeyDown}
              initial={{ opacity: 0, y: -14, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.98 }}
              transition={{ duration: 0.26, ease: KILN_EASE }}
            >
          <div
            className="flex items-center gap-2 px-4 py-3"
            style={{ borderBottom: '1px solid var(--color-rule-light)' }}
          >
            <Search
              size={16}
              strokeWidth={1.5}
              aria-hidden="true"
              style={{ color: 'var(--color-ink-muted)', flexShrink: 0 }}
            />
            <label htmlFor="spotlight-search-input" className="sr-only">
              Search glazes, shapes, tolerances, and showrooms
            </label>
            <input
              ref={inputRef}
              id="spotlight-search-input"
              type="search"
              value={query}
              onChange={(event) => {
                setQuery(event.target.value);
                setActiveIndex(0);
              }}
              placeholder="Search glazes, shapes, tolerances, or showrooms"
              className="flex-1 min-w-0 bg-transparent border-0 text-base outline-none"
              style={{
                color: 'var(--color-ink)',
                minHeight: '2.75rem',
                fontFamily: 'var(--font-body)',
              }}
            />
            <button
              type="button"
              className="btn btn-outline-light btn-icon-sq"
              onClick={onClose}
              aria-label="Close spec finder"
            >
              <X size={16} strokeWidth={1.5} aria-hidden="true" />
            </button>
          </div>

          <div
            className="flex-1 overflow-y-auto px-2 py-3"
            role="listbox"
            aria-label="Search results"
          >
            {flatResults.length === 0 ? (
              <div className="px-4 py-8 text-center">
                <p style={{ color: 'var(--color-ink-secondary)' }}>
                  No matching glaze, shape, or specification for “{query}”.
                </p>
                <button
                  type="button"
                  className="btn btn-outline-light btn-sm mt-3"
                  onClick={() => {
                    setQuery('');
                    setActiveIndex(0);
                  }}
                >
                  Clear search
                </button>
              </div>
            ) : (
              grouped.map((bucket) => (
                <div key={bucket.group} className="mb-3 last:mb-0">
                  <div
                    className="px-3 py-1.5 text-xs font-medium"
                    style={{ color: 'var(--color-ink-muted)' }}
                  >
                    {bucket.group}
                  </div>
                  <div className="flex flex-col gap-1">
                    {bucket.items.map((entry) => {
                      runningIndex += 1;
                      const currentIdx = runningIndex;
                      const isActive = currentIdx === safeActiveIndex;
                      return (
                        <button
                          key={entry.id}
                          type="button"
                          role="option"
                          aria-selected={isActive}
                          onMouseEnter={() => setActiveIndex(currentIdx)}
                          onClick={() => {
                            onSelectEntry(entry);
                            setQuery('');
                            setActiveIndex(0);
                          }}
                          className="w-full flex items-center justify-between gap-3 px-3 py-2.5 text-left rounded cursor-pointer border-0"
                          style={{
                            minHeight: '2.75rem',
                            backgroundColor: isActive
                              ? 'var(--color-paper-2)'
                              : 'transparent',
                            color: 'var(--color-ink)',
                            outline: '2px solid transparent',
                            outlineOffset: '-2px',
                          }}
                        >
                          <div className="min-w-0 flex flex-col">
                            <span className="font-medium text-sm truncate">
                              {entry.title}
                            </span>
                            <span
                              className="text-xs truncate"
                              style={{ color: 'var(--color-ink-muted)' }}
                            >
                              {entry.detail}
                            </span>
                          </div>
                          <ArrowRight
                            size={16}
                            strokeWidth={1.5}
                            aria-hidden="true"
                            style={{
                              flexShrink: 0,
                              color: isActive
                                ? 'var(--color-accent)'
                                : 'var(--color-ink-muted)',
                            }}
                          />
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))
            )}
          </div>

          <div
            className="hidden sm:flex items-center justify-between gap-4 px-4 py-2.5 text-xs"
            style={{
              borderTop: '1px solid var(--color-rule-light)',
              backgroundColor: 'var(--color-paper-2)',
              color: 'var(--color-ink-muted)',
            }}
          >
            <div className="flex items-center gap-3">
              <span className="inline-flex items-center gap-1.5">
                <kbd className="kbd-chip">↑</kbd>
                <kbd className="kbd-chip">↓</kbd>
                <span>Move</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <kbd className="kbd-chip">↵</kbd>
                <span>Select</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <kbd className="kbd-chip">Esc</kbd>
                <span>Close</span>
              </span>
            </div>
            <span className="tabular">{flatResults.length} results</span>
          </div>
        </motion.div>
      </div>
    </React.Fragment>
      )}
    </AnimatePresence>
  );
}
