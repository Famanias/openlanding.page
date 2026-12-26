'use client';

import { useState, useSyncExternalStore } from 'react';
import {
  Bike,
  Bus,
  Check,
  Car,
  Copy,
  ExternalLink,
  Mail,
  MapPin,
  Phone,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import {
  EDITORIAL_EASE,
  EditorialReveal,
  TACTILE_SPRING,
} from './MotionPrimitives';
import { STORE_HOURS, STORE_INFO } from '../lib/bakery-data';
import { getStoreOpenStatus } from '../lib/bakery';

const emptySubscribe = () => () => {};

export default function HoursDirections() {
  const isClient = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
  const openStatus = isClient
    ? getStoreOpenStatus(new Date(), STORE_HOURS)
    : {
        isOpen: true,
        summary: 'Open daily · See schedule below',
        todayHours: '',
      };
  const [copied, setCopied] = useState(false);
  const [mapHovered, setMapHovered] = useState(false);

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(STORE_INFO.fullAddress);
    } catch {
      // Fallback for restricted clipboard permissions
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2600);
  };

  return (
    <section
      id="visit"
      className="scroll-mt-20 border-t border-rule bg-canvas py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid grid-cols-1 items-stretch gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Hours & Directions */}
          <EditorialReveal className="flex flex-col justify-between lg:col-span-6">
            <div>
              <p className="text-sm font-medium text-sage">Visit Ballard</p>
              <h2 className="mt-2 font-display text-[clamp(1.85rem,3vw,2.6rem)] font-medium leading-[1.12] tracking-tight text-ink [text-wrap:balance]">
                Hours &amp; directions.
              </h2>

              <p
                className="mt-3 text-sm font-medium text-ink-soft"
                data-testid="open-status"
              >
                <span className={openStatus.isOpen ? 'text-sage' : 'text-rust'}>
                  {openStatus.summary}
                </span>
              </p>

              {/* Hours Table */}
              <div className="mt-7 border-t border-rule">
                <dl className="divide-y divide-rule">
                  {STORE_HOURS.map((row) => (
                    <div
                      key={row.days}
                      className="flex items-baseline justify-between gap-4 py-3.5 text-sm transition-colors hover:bg-linen/40 sm:px-1"
                    >
                      <dt className="font-medium text-ink">{row.days}</dt>
                      <dd className="tabular-nums text-muted">{row.label}</dd>
                    </div>
                  ))}
                </dl>
              </div>

              {/* Address & Contact */}
              <div className="mt-7 space-y-2.5 text-sm text-ink-soft">
                <div className="flex items-start gap-3">
                  <MapPin
                    className="mt-0.5 h-4 w-4 shrink-0 text-sage"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-medium text-ink">{STORE_INFO.addressLine1}</p>
                    <p className="text-muted">{STORE_INFO.addressLine2}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Phone
                    className="h-4 w-4 shrink-0 text-sage"
                    aria-hidden="true"
                  />
                  <a
                    href={`tel:${STORE_INFO.phone.replace(/\D/g, '')}`}
                    className="tabular-nums transition-colors hover:text-sage hover:underline"
                  >
                    {STORE_INFO.phone}
                  </a>
                </div>
                <div className="flex items-center gap-3">
                  <Mail
                    className="h-4 w-4 shrink-0 text-sage"
                    aria-hidden="true"
                  />
                  <a
                    href={`mailto:${STORE_INFO.email}`}
                    className="transition-colors hover:text-sage hover:underline"
                  >
                    {STORE_INFO.email}
                  </a>
                </div>
              </div>

              {/* Crisp 1-line Getting Here cues */}
              <div className="mt-8 grid grid-cols-1 gap-4 border-t border-rule pt-6 sm:grid-cols-3">
                <div>
                  <p className="flex items-center gap-1.5 text-xs font-semibold text-ink">
                    <Bus className="h-3.5 w-3.5 text-sage" aria-hidden="true" />
                    Transit
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-muted">
                    D Line &amp; Route 40 at NW Market St.
                  </p>
                </div>
                <div>
                  <p className="flex items-center gap-1.5 text-xs font-semibold text-ink">
                    <Car className="h-3.5 w-3.5 text-sage" aria-hidden="true" />
                    Parking
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-muted">
                    2-hr street spots &amp; 22nd Ave lot.
                  </p>
                </div>
                <div>
                  <p className="flex items-center gap-1.5 text-xs font-semibold text-ink">
                    <Bike className="h-3.5 w-3.5 text-sage" aria-hidden="true" />
                    Bike
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-muted">
                    Covered racks outside our front door.
                  </p>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <motion.a
                href={STORE_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.97 }}
                transition={{ duration: 0.16, ease: EDITORIAL_EASE }}
                className="group inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md bg-sage px-5 py-2.5 text-sm font-medium text-canvas transition-colors hover:bg-sage-hover focus-visible:outline-2 focus-visible:outline-sage"
              >
                Open directions
                <ExternalLink
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </motion.a>

              <motion.button
                type="button"
                whileHover={{ y: -1 }}
                whileTap={{ scale: 0.96 }}
                transition={{ duration: 0.16, ease: EDITORIAL_EASE }}
                onClick={handleCopyAddress}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md border border-rule bg-canvas px-4 py-2.5 text-sm font-medium text-ink transition-colors hover:bg-linen focus-visible:outline-2 focus-visible:outline-sage"
              >
                <AnimatePresence mode="wait" initial={false}>
                  {copied ? (
                    <motion.span
                      key="copied"
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.8 }}
                      transition={TACTILE_SPRING}
                      className="inline-flex items-center gap-2 text-sage"
                    >
                      <Check className="h-4 w-4" aria-hidden="true" />
                      Address copied
                    </motion.span>
                  ) : (
                    <motion.span
                      key="copy"
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.8 }}
                      transition={{ duration: 0.14 }}
                      className="inline-flex items-center gap-2"
                    >
                      <Copy className="h-4 w-4 text-muted" aria-hidden="true" />
                      Copy address
                    </motion.span>
                  )}
                </AnimatePresence>
              </motion.button>
            </div>
          </EditorialReveal>

          {/* Right Column: Interactive Architectural Wayfinding Card */}
          <EditorialReveal
            delay={0.1}
            className="flex flex-col overflow-hidden rounded-lg border border-rule bg-linen lg:col-span-6"
          >
            <div
              className="relative flex flex-1 items-center justify-center bg-[#EDE5D8] p-3"
              onMouseEnter={() => setMapHovered(true)}
              onMouseLeave={() => setMapHovered(false)}
            >
              <svg
                viewBox="0 0 600 500"
                className="h-full w-full"
                role="img"
                aria-label="Neighborhood street map showing Alder and Crumb at 5418 Ballard Ave NW near NW Market Street and 22nd Ave NW"
                preserveAspectRatio="xMidYMid meet"
              >
                <defs>
                  <clipPath id="ballard-map-clip">
                    <rect x="0" y="0" width="600" height="500" rx="6" />
                  </clipPath>
                </defs>

                <g clipPath="url(#ballard-map-clip)">
                  <rect x="0" y="0" width="600" height="500" fill="#EDE5D8" />
                  <rect x="28" y="156" width="138" height="114" rx="4" fill="#DCE5DC" />
                  <rect x="444" y="28" width="128" height="82" rx="4" fill="#E3DACB" />
                  <rect x="206" y="156" width="194" height="114" rx="4" fill="#E5DDD0" />
                  <rect x="206" y="302" width="194" height="122" rx="4" fill="#E5DDD0" />
                  <rect x="28" y="302" width="138" height="122" rx="4" fill="#E5DDD0" />
                  <rect x="444" y="156" width="128" height="114" rx="4" fill="#E5DDD0" />
                  <rect x="444" y="302" width="128" height="122" rx="4" fill="#E5DDD0" />

                  <path
                    d="M 0 452 Q 190 442 390 462 L 600 446 L 600 500 L 0 500 Z"
                    fill="#CFDCE0"
                  />

                  <line
                    x1="168"
                    y1="132"
                    x2="478"
                    y2="462"
                    stroke="#FBF8F3"
                    strokeWidth="28"
                    strokeLinecap="square"
                  />
                  <line
                    x1="168"
                    y1="132"
                    x2="478"
                    y2="462"
                    stroke="#D9CEBC"
                    strokeWidth="1.5"
                    strokeDasharray="6 6"
                  />

                  <rect x="0" y="118" width="600" height="28" fill="#FBF8F3" />
                  <rect x="0" y="278" width="600" height="20" fill="#FBF8F3" />
                  <rect x="0" y="428" width="600" height="16" fill="#FBF8F3" />

                  <rect x="176" y="0" width="22" height="456" fill="#FBF8F3" />
                  <rect x="412" y="0" width="22" height="456" fill="#FBF8F3" />

                  <text
                    x="306"
                    y="136"
                    textAnchor="middle"
                    fill="#615349"
                    fontSize="12"
                    fontWeight="600"
                    letterSpacing="0.8"
                  >
                    NW MARKET ST
                  </text>
                  <text
                    x="98"
                    y="292"
                    textAnchor="middle"
                    fill="#615349"
                    fontSize="10"
                    fontWeight="600"
                    letterSpacing="0.5"
                  >
                    NW VERNON PL
                  </text>
                  <text
                    x="187"
                    y="62"
                    textAnchor="middle"
                    fill="#615349"
                    fontSize="11"
                    fontWeight="600"
                    transform="rotate(-90 187 62)"
                  >
                    22ND AVE NW
                  </text>
                  <text
                    x="423"
                    y="62"
                    textAnchor="middle"
                    fill="#615349"
                    fontSize="11"
                    fontWeight="600"
                    transform="rotate(-90 423 62)"
                  >
                    20TH AVE NW
                  </text>
                  <text
                    x="362"
                    y="356"
                    textAnchor="middle"
                    fill="#615349"
                    fontSize="11"
                    fontWeight="600"
                    letterSpacing="0.8"
                    transform="rotate(46.8 362 356)"
                  >
                    BALLARD AVE NW
                  </text>

                  <text
                    x="97"
                    y="208"
                    textAnchor="middle"
                    fill="#2F4A3C"
                    fontSize="12"
                    fontWeight="600"
                  >
                    Ballard
                  </text>
                  <text
                    x="97"
                    y="224"
                    textAnchor="middle"
                    fill="#2F4A3C"
                    fontSize="11"
                    fontWeight="500"
                  >
                    Commons Park
                  </text>

                  <circle cx="306" cy="100" r="6" fill="#2F4A3C" />
                  <rect
                    x="248"
                    y="66"
                    width="116"
                    height="24"
                    rx="4"
                    fill="#FBF8F3"
                    stroke="#D9CEBC"
                    strokeWidth="1"
                  />
                  <text
                    x="306"
                    y="82"
                    textAnchor="middle"
                    fill="#3A3029"
                    fontSize="11"
                    fontWeight="500"
                  >
                    Bus Stop (D / 40)
                  </text>

                  <rect x="86" y="336" width="24" height="24" rx="5" fill="#3A3029" />
                  <text
                    x="98"
                    y="353"
                    textAnchor="middle"
                    fill="#FBF8F3"
                    fontSize="12"
                    fontWeight="700"
                  >
                    P
                  </text>
                  <text
                    x="98"
                    y="378"
                    textAnchor="middle"
                    fill="#3A3029"
                    fontSize="11"
                    fontWeight="500"
                  >
                    22nd Ave Lot
                  </text>

                  {/* Interactive Hover Halo on Bakery Pin */}
                  <motion.circle
                    cx="272"
                    cy="242"
                    r={24}
                    fill="#2F4A3C"
                    initial={{ scale: 1, opacity: 0.14 }}
                    animate={{
                      scale: mapHovered ? 1.42 : 1,
                      opacity: mapHovered ? 0.22 : 0.14,
                    }}
                    style={{ transformOrigin: '272px 242px' }}
                    transition={TACTILE_SPRING}
                  />
                  <motion.circle
                    cx="272"
                    cy="242"
                    r="10"
                    fill="#2F4A3C"
                    stroke="#FBF8F3"
                    strokeWidth="3"
                    animate={{ scale: mapHovered ? 1.15 : 1 }}
                    style={{ transformOrigin: '272px 242px' }}
                    transition={TACTILE_SPRING}
                  />

                  <line
                    x1="281"
                    y1="234"
                    x2="314"
                    y2="210"
                    stroke="#1F1915"
                    strokeWidth="1.5"
                    strokeDasharray="3 3"
                  />
                  <motion.g
                    animate={{ y: mapHovered ? -3 : 0 }}
                    transition={TACTILE_SPRING}
                  >
                    <g transform="translate(314, 180)">
                      <rect width="148" height="48" rx="6" fill="#1F1915" />
                      <text x="14" y="21" fill="#FBF8F3" fontSize="12.5" fontWeight="600">
                        Alder &amp; Crumb
                      </text>
                      <text x="14" y="37" fill="#DDD3C5" fontSize="10.5">
                        5418 Ballard Ave NW
                      </text>
                    </g>
                  </motion.g>

                  <text
                    x="300"
                    y="482"
                    textAnchor="middle"
                    fill="#4A6068"
                    fontSize="10.5"
                    fontWeight="500"
                    letterSpacing="1"
                  >
                    SALMON BAY · 6 MIN WALK SOUTH
                  </text>
                </g>
              </svg>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-rule bg-canvas px-5 py-3.5 text-xs text-muted">
              <span className="font-medium text-ink">Historic Ballard Avenue</span>
              <span className="tabular-nums">47.6681° N, 122.3849° W</span>
            </div>
          </EditorialReveal>
        </div>
      </div>
    </section>
  );
}
