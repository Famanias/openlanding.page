'use client';

import type { MediaId } from '../../data/latahMedia';

interface BootPlateSvgProps {
  id: MediaId;
  alt: string;
  surface?: 'dark' | 'light';
}

function BootElevationSvg({
  shaftHeight,
  heelStyle,
  hideToken,
  outsoleToken,
  isDark,
  alt,
  captionLine,
}: {
  shaftHeight: '10' | '8' | '6';
  heelStyle: 'logger' | 'block';
  hideToken: string;
  outsoleToken: string;
  isDark: boolean;
  alt: string;
  captionLine: string;
}) {
  const bg = isDark ? 'var(--color-dark-2)' : 'var(--color-paper-2)';
  const ink = isDark ? 'var(--color-dark-ink)' : 'var(--color-ink)';
  const muted = isDark ? 'var(--color-dark-ink-muted)' : 'var(--color-ink-muted)';
  const rule = isDark ? 'var(--color-rule-dark)' : 'var(--color-rule-light)';
  const accent = isDark ? 'var(--color-accent-on-dark)' : 'var(--color-accent)';

  const topY = shaftHeight === '10' ? 48 : shaftHeight === '8' ? 76 : 108;
  const hooksCount = shaftHeight === '10' ? 5 : shaftHeight === '8' ? 4 : 3;

  return (
    <svg
      viewBox="0 0 400 300"
      className="boot-plate"
      role="img"
      aria-label={alt}
    >
      <rect width="400" height="300" fill={bg} />

      {/* Drafting grid rules */}
      <line x1="28" y1="242" x2="372" y2="242" stroke={rule} strokeWidth="1" />
      <line x1="56" y1="36" x2="56" y2="254" stroke={rule} strokeWidth="1" strokeDasharray="3 4" />
      <line x1="344" y1="36" x2="344" y2="254" stroke={rule} strokeWidth="1" strokeDasharray="3 4" />

      {/* Elevation height ruler */}
      <line x1="42" y1={topY} x2="42" y2="242" stroke={muted} strokeWidth="1" />
      <line x1="37" y1={topY} x2="47" y2={topY} stroke={muted} strokeWidth="1" />
      <line x1="37" y1="242" x2="47" y2="242" stroke={muted} strokeWidth="1" />

      {/* Upper hide silhouette */}
      <path
        d={`M 96 ${topY} L 182 ${topY + 6} L 194 152 C 218 164 252 174 294 180 C 318 184 328 196 328 212 L 92 212 L 96 ${topY} Z`}
        fill={`var(${hideToken})`}
        stroke={ink}
        strokeWidth="1.5"
      />

      {/* Counter pocket & vamp seam */}
      <path
        d="M 94 164 C 122 164 148 176 160 212"
        fill="none"
        stroke={ink}
        strokeWidth="1.2"
        strokeOpacity="0.65"
      />
      <path
        d="M 192 156 C 180 176 176 194 176 212"
        fill="none"
        stroke={ink}
        strokeWidth="1.2"
        strokeOpacity="0.65"
      />

      {/* Solid-brass #9 speed hooks */}
      {Array.from({ length: hooksCount }).map((_, idx) => {
        const y = topY + 18 + idx * 18;
        return (
          <circle
            key={idx}
            cx={174 + idx * 1.4}
            cy={y}
            r="3"
            fill="var(--color-stack-brass)"
            stroke={ink}
            strokeWidth="0.9"
          />
        );
      })}

      {/* 5 mm oak-bark insole line */}
      <rect x="90" y="212" width="242" height="5" fill="var(--color-stack-insole)" stroke={ink} strokeWidth="0.8" />
      {/* 11-iron leather midsole */}
      <rect x="88" y="217" width="246" height="6" fill="var(--color-stack-midsole)" stroke={ink} strokeWidth="0.8" />
      {/* 270-degree double-row lock-stitch welt callout */}
      <line
        x1="88"
        y1="215"
        x2="334"
        y2="215"
        stroke={accent}
        strokeWidth="1.5"
        strokeDasharray="4 2"
      />

      {/* Heel stack and Vibram outsole */}
      {heelStyle === 'logger' ? (
        <g>
          {/* 12-degree tapered logger heel stack */}
          <path
            d="M 88 223 L 160 223 L 152 242 L 94 242 Z"
            fill="var(--color-stack-midsole)"
            stroke={ink}
            strokeWidth="1.2"
          />
          <line x1="90" y1="229" x2="157" y2="229" stroke={ink} strokeWidth="0.7" />
          <line x1="92" y1="235" x2="154" y2="235" stroke={ink} strokeWidth="0.7" />
          {/* Vibram forefoot lug sole */}
          <path
            d="M 160 223 L 334 223 L 334 234 L 324 234 L 320 242 L 308 242 L 304 234 L 292 234 L 288 242 L 274 242 L 270 234 L 256 234 L 252 242 L 238 242 L 234 234 L 220 234 L 216 242 L 202 242 L 198 234 L 160 234 Z"
            fill={`var(${outsoleToken})`}
            stroke={ink}
            strokeWidth="1.1"
          />
        </g>
      ) : (
        <g>
          {/* Moderate-arch block heel */}
          <rect
            x="88"
            y="223"
            width="70"
            height="19"
            fill="var(--color-stack-midsole)"
            stroke={ink}
            strokeWidth="1.2"
          />
          <line x1="88" y1="231" x2="158" y2="231" stroke={ink} strokeWidth="0.7" />
          <path
            d="M 158 223 L 334 223 L 334 233 L 318 239 L 298 239 L 292 233 L 274 239 L 254 239 L 248 233 L 230 239 L 210 239 L 204 233 L 158 233 Z"
            fill={`var(${outsoleToken})`}
            stroke={ink}
            strokeWidth="1.1"
          />
        </g>
      )}

      {/* Subtle architectural elevation label */}
      <text
        x="34"
        y="272"
        fill={muted}
        fontSize="10.5"
        fontFamily="var(--font-body)"
        className="tabular"
      >
        {captionLine}
      </text>
      <text
        x="366"
        y="272"
        textAnchor="end"
        fill={accent}
        fontSize="10.5"
        fontFamily="var(--font-body)"
        className="tabular"
      >
        {shaftHeight}″ elevation
      </text>
    </svg>
  );
}

function HideSwatchSvg({
  token,
  pattern,
  alt,
}: {
  token: string;
  pattern: 'oil' | 'tan' | 'roughout' | 'pullup' | 'wax';
  alt: string;
}) {
  return (
    <svg
      viewBox="0 0 120 120"
      className="boot-plate"
      aria-hidden={alt === '' ? 'true' : undefined}
      role={alt === '' ? undefined : 'img'}
      aria-label={alt || undefined}
    >
      <rect width="120" height="120" fill={`var(${token})`} />
      {pattern === 'roughout' ? (
        <g stroke="var(--color-dark-ink)" strokeOpacity="0.16" strokeWidth="1">
          <path d="M12 20L20 26M34 14L40 22M64 28L72 22M88 18L98 24M24 54L34 48M54 58L62 66M82 52L94 58M18 88L28 84M48 94L58 88M80 90L92 96M102 74L112 68" />
        </g>
      ) : (
        <g stroke="var(--color-dark-ink)" strokeOpacity="0.14" strokeWidth="1" fill="none">
          <path d="M0 24 C 35 18, 75 30, 120 22" />
          <path d="M0 52 C 40 46, 80 58, 120 50" />
          <path d="M0 82 C 30 78, 78 88, 120 79" />
          <path d="M0 106 C 42 102, 84 110, 120 104" />
        </g>
      )}
      <rect
        x="6"
        y="6"
        width="108"
        height="108"
        fill="none"
        stroke="var(--color-dark-ink)"
        strokeOpacity="0.18"
        strokeWidth="1"
      />
    </svg>
  );
}

export function BootPlateSvg({ id, alt, surface = 'light' }: BootPlateSvgProps) {
  const isDark = surface === 'dark';
  const bg = isDark ? 'var(--color-dark-2)' : 'var(--color-paper-2)';
  const ink = isDark ? 'var(--color-dark-ink)' : 'var(--color-ink)';
  const muted = isDark ? 'var(--color-dark-ink-muted)' : 'var(--color-ink-muted)';
  const rule = isDark ? 'var(--color-rule-dark)' : 'var(--color-rule-light)';
  const accent = isDark ? 'var(--color-accent-on-dark)' : 'var(--color-accent)';

  switch (id) {
    case 'hero-walk-in-start':
    case 'hero-walk-in-end':
      return (
        <BootElevationSvg
          shaftHeight="10"
          heelStyle="logger"
          hideToken="--color-hide-1964-brown"
          outsoleToken="--color-dark"
          isDark={true}
          alt={alt}
          captionLine="Spokane Valley workshop: 6510 E Sprague Ave"
        />
      );
    case 'boot-builderpro':
      return (
        <BootElevationSvg
          shaftHeight="10"
          heelStyle="logger"
          hideToken="--color-hide-1964-brown"
          outsoleToken="--color-ink"
          isDark={isDark}
          alt={alt}
          captionLine="BuilderPro 10″ Work: 55 High-Arch"
        />
      );
    case 'boot-hotshot':
      return (
        <BootElevationSvg
          shaftHeight="10"
          heelStyle="logger"
          hideToken="--color-hide-max-black"
          outsoleToken="--color-error"
          isDark={isDark}
          alt={alt}
          captionLine="Hotshot NFPA-1977: Vibram V100 Red-X"
        />
      );
    case 'boot-falcon':
      return (
        <BootElevationSvg
          shaftHeight="6"
          heelStyle="block"
          hideToken="--color-hide-cxl-8"
          outsoleToken="--color-ink"
          isDark={isDark}
          alt={alt}
          captionLine="Falcon 6″ Heritage: HNW Moderate-Arch"
        />
      );
    case 'boot-overlander':
      return (
        <BootElevationSvg
          shaftHeight="8"
          heelStyle="block"
          hideToken="--color-hide-1964-tan"
          outsoleToken="--color-ink"
          isDark={isDark}
          alt={alt}
          captionLine="Overlander 8″ Tradesman: HNW Last"
        />
      );
    case 'boot-lineman':
      return (
        <BootElevationSvg
          shaftHeight="10"
          heelStyle="logger"
          hideToken="--color-hide-1964-brown"
          outsoleToken="--color-ink"
          isDark={isDark}
          alt={alt}
          captionLine="Lineman 10″ LTT: 55 High-Arch"
        />
      );
    case 'boot-station':
      return (
        <BootElevationSvg
          shaftHeight="10"
          heelStyle="logger"
          hideToken="--color-hide-max-black"
          outsoleToken="--color-ink"
          isDark={isDark}
          alt={alt}
          captionLine="Station 12″ Engineer: 55 High-Arch"
        />
      );
    case 'boot-ranger':
      return (
        <BootElevationSvg
          shaftHeight="8"
          heelStyle="logger"
          hideToken="--color-hide-1964-brown"
          outsoleToken="--color-ink"
          isDark={isDark}
          alt={alt}
          captionLine="Ranger 8″ Cap-Toe: 55 High-Arch"
        />
      );
    case 'boot-packer':
      return (
        <BootElevationSvg
          shaftHeight="8"
          heelStyle="logger"
          hideToken="--color-hide-wc-buck"
          outsoleToken="--color-ink"
          isDark={isDark}
          alt={alt}
          captionLine="Packer 8″ Western: 55 High-Arch"
        />
      );
    case 'boot-mocwork':
      return (
        <BootElevationSvg
          shaftHeight="8"
          heelStyle="block"
          hideToken="--color-hide-1964-tan"
          outsoleToken="--color-stack-insole"
          isDark={isDark}
          alt={alt}
          captionLine="MocWork 8″ Wedge: HNW Last"
        />
      );
    case 'boot-urbanlogger':
      return (
        <BootElevationSvg
          shaftHeight="6"
          heelStyle="logger"
          hideToken="--color-hide-1964-brown"
          outsoleToken="--color-stack-honey"
          isDark={isDark}
          alt={alt}
          captionLine="Urban Logger 6″: Vibram V100 Honey"
        />
      );
    case 'hide-seidel-brown':
      return <HideSwatchSvg token="--color-hide-1964-brown" pattern="oil" alt={alt} />;
    case 'hide-seidel-tan':
      return <HideSwatchSvg token="--color-hide-1964-tan" pattern="tan" alt={alt} />;
    case 'hide-max-black-roughout':
      return <HideSwatchSvg token="--color-hide-max-black" pattern="roughout" alt={alt} />;
    case 'hide-cxl-8':
      return <HideSwatchSvg token="--color-hide-cxl-8" pattern="pullup" alt={alt} />;
    case 'hide-wc-buck':
      return <HideSwatchSvg token="--color-hide-wc-buck" pattern="wax" alt={alt} />;
    case 'step-clicking':
      return (
        <svg viewBox="0 0 400 300" className="boot-plate" role="img" aria-label={alt}>
          <rect width="400" height="300" fill={bg} />
          <rect x="34" y="42" width="332" height="196" fill="var(--color-hide-1964-tan)" fillOpacity="0.35" stroke={ink} strokeWidth="1.2" />
          {/* Steel vamp and quarter clicking dies */}
          <path d="M 68 82 L 154 74 L 166 196 L 68 196 Z" fill="none" stroke={ink} strokeWidth="2" />
          <path d="M 192 98 C 234 90 292 104 334 136 L 334 196 L 192 196 Z" fill="none" stroke={accent} strokeWidth="2" />
          <line x1="68" y1="214" x2="334" y2="214" stroke={rule} strokeWidth="1" />
          <text x="34" y="268" fill={muted} fontSize="11" fontFamily="var(--font-body)">
            01 Clicking dies on 7 to 8 oz full-grain hide
          </text>
        </svg>
      );
    case 'step-lasting':
      return (
        <svg viewBox="0 0 400 300" className="boot-plate" role="img" aria-label={alt}>
          <rect width="400" height="300" fill={bg} />
          {/* Wooden 55 High-Arch last silhouette */}
          <path
            d="M 88 64 L 166 64 L 184 148 C 220 162 276 172 326 184 C 334 192 330 210 314 212 L 88 212 Z"
            fill="var(--color-stack-insole)"
            stroke={ink}
            strokeWidth="1.5"
          />
          {/* Tension vectors for hand-lasting pincers */}
          <path d="M 164 212 L 164 238 M 224 212 L 224 238 M 284 212 L 284 238" stroke={accent} strokeWidth="1.6" />
          <path d="M 159 232 L 164 239 L 169 232 M 219 232 L 224 239 L 229 232 M 279 232 L 284 239 L 289 232" fill="none" stroke={accent} strokeWidth="1.4" />
          <text x="34" y="268" fill={muted} fontSize="11" fontFamily="var(--font-body)">
            02 Hand-lasting tension over 55 High-Arch last
          </text>
        </svg>
      );
    case 'step-welt':
      return (
        <svg viewBox="0 0 400 300" className="boot-plate" role="img" aria-label={alt}>
          <rect width="400" height="300" fill={bg} />
          {/* 5-layer stitchdown cross-section diagram */}
          <rect x="52" y="72" width="296" height="24" fill="var(--color-hide-1964-brown)" stroke={ink} strokeWidth="1.2" />
          <rect x="52" y="96" width="296" height="26" fill="var(--color-stack-insole)" stroke={ink} strokeWidth="1.2" />
          <rect x="52" y="122" width="296" height="28" fill="var(--color-stack-midsole)" stroke={ink} strokeWidth="1.2" />
          <rect x="52" y="150" width="296" height="14" fill="var(--color-stack-shank)" stroke={ink} strokeWidth="1" />
          <rect x="52" y="164" width="296" height="34" fill="var(--color-ink)" stroke={ink} strokeWidth="1.2" />
          {/* Double-row 6 SPI lock-stitch lines */}
          <line x1="92" y1="64" x2="92" y2="206" stroke={accent} strokeWidth="2" strokeDasharray="5 3" />
          <line x1="112" y1="64" x2="112" y2="206" stroke={accent} strokeWidth="2" strokeDasharray="5 3" />
          <line x1="288" y1="64" x2="288" y2="206" stroke={accent} strokeWidth="2" strokeDasharray="5 3" />
          <line x1="308" y1="64" x2="308" y2="206" stroke={accent} strokeWidth="2" strokeDasharray="5 3" />
          <text x="34" y="268" fill={muted} fontSize="11" fontFamily="var(--font-body)">
            03 270° double-row lock-stitch welt at 6 SPI
          </text>
        </svg>
      );
    case 'step-heel':
      return (
        <svg viewBox="0 0 400 300" className="boot-plate" role="img" aria-label={alt}>
          <rect width="400" height="300" fill={bg} />
          {/* Stacked leather lifts */}
          {[0, 1, 2, 3, 4].map((lift) => (
            <rect
              key={lift}
              x={110 + lift * 4}
              y={76 + lift * 22}
              width={174 - lift * 10}
              height="20"
              fill={lift % 2 === 0 ? 'var(--color-stack-midsole)' : 'var(--color-stack-insole)'}
              stroke={ink}
              strokeWidth="1.2"
            />
          ))}
          <rect x="130" y="186" width="124" height="22" fill="var(--color-ink)" stroke={ink} strokeWidth="1.2" />
          {/* Pitch angle reference */}
          <line x1="284" y1="76" x2="254" y2="208" stroke={accent} strokeWidth="1.8" strokeDasharray="4 3" />
          <text x="34" y="268" fill={muted} fontSize="11" fontFamily="var(--font-body)">
            04 Stacked leather logger heel and pine-pitch burnish
          </text>
        </svg>
      );
    case 'atelier-spokane':
      return (
        <svg viewBox="0 0 400 300" className="boot-plate" role="img" aria-label={alt}>
          <rect width="400" height="300" fill={bg} />
          {/* Showroom last racks and fitting bench */}
          <rect x="36" y="42" width="328" height="190" fill="none" stroke={rule} strokeWidth="1.2" />
          {[0, 1, 2].map((shelf) => (
            <g key={shelf}>
              <line x1="48" y1={86 + shelf * 46} x2="352" y2={86 + shelf * 46} stroke={ink} strokeWidth="1.2" />
              {[0, 1, 2, 3, 4, 5].map((slot) => (
                <path
                  key={slot}
                  d={`M ${64 + slot * 46} ${86 + shelf * 46} L ${64 + slot * 46} ${60 + shelf * 46} L ${84 + slot * 46} ${60 + shelf * 46} L ${92 + slot * 46} ${86 + shelf * 46} Z`}
                  fill={slot % 2 === 0 ? 'var(--color-stack-insole)' : 'var(--color-hide-1964-brown)'}
                  fillOpacity="0.65"
                  stroke={ink}
                  strokeWidth="0.9"
                />
              ))}
            </g>
          ))}
          <text x="36" y="268" fill={muted} fontSize="11" fontFamily="var(--font-body)">
            6510 E Sprague Ave, Spokane Valley, WA 99212
          </text>
        </svg>
      );
    case 'fittrace-sheet':
      return (
        <svg viewBox="0 0 450 300" className="boot-plate" role="img" aria-label={alt}>
          <rect width="450" height="300" fill={bg} />
          <rect x="36" y="26" width="378" height="230" fill="var(--color-paper)" stroke={ink} strokeWidth="1.2" />
          {/* Left and right seated foot tracing outlines */}
          <path
            d="M 134 62 C 156 62 174 88 172 132 C 170 164 162 182 162 210 C 162 228 148 238 130 238 C 112 238 102 226 104 206 C 106 178 96 154 96 122 C 96 86 112 62 134 62 Z"
            fill="none"
            stroke={ink}
            strokeWidth="1.6"
          />
          <path
            d="M 316 62 C 294 62 276 88 278 132 C 280 164 288 182 288 210 C 288 228 302 238 320 238 C 338 238 348 226 346 206 C 344 178 354 154 354 122 C 354 86 338 62 316 62 Z"
            fill="none"
            stroke={ink}
            strokeWidth="1.6"
          />
          {/* Ball and instep girth lines */}
          <line x1="90" y1="124" x2="180" y2="112" stroke={accent} strokeWidth="1.5" strokeDasharray="4 3" />
          <line x1="96" y1="168" x2="174" y2="168" stroke={accent} strokeWidth="1.5" strokeDasharray="4 3" />
          <line x1="270" y1="112" x2="360" y2="124" stroke={accent} strokeWidth="1.5" strokeDasharray="4 3" />
          <line x1="276" y1="168" x2="354" y2="168" stroke={accent} strokeWidth="1.5" strokeDasharray="4 3" />
          <text x="36" y="280" fill={muted} fontSize="11" fontFamily="var(--font-body)">
            Seated Fit-Sheet tracing plate: length, ball girth, and instep
          </text>
        </svg>
      );
    case 'wear-wildland':
      return (
        <svg viewBox="0 0 480 300" className="boot-plate" role="img" aria-label={alt}>
          <rect width="480" height="300" fill={bg} />
          {/* Steep fireline slope contour */}
          <path d="M 0 236 L 480 184 L 480 300 L 0 300 Z" fill="var(--color-paper-3)" />
          <line x1="0" y1="236" x2="480" y2="184" stroke={ink} strokeWidth="1.2" />
          <g transform="translate(80, -14)">
            <path
              d="M 88 58 L 166 64 L 178 148 C 204 160 240 168 282 174 C 304 178 312 190 312 204 L 84 204 Z"
              fill="var(--color-hide-max-black)"
              stroke={ink}
              strokeWidth="1.5"
            />
            <rect x="82" y="204" width="232" height="7" fill="var(--color-stack-midsole)" stroke={ink} strokeWidth="0.9" />
            <path d="M 82 211 L 148 211 L 142 228 L 88 228 Z" fill="var(--color-stack-midsole)" stroke={ink} strokeWidth="1.1" />
            <rect x="148" y="211" width="166" height="12" fill="var(--color-error)" stroke={ink} strokeWidth="1" />
          </g>
          <text x="28" y="276" fill={muted} fontSize="11" fontFamily="var(--font-body)">
            Representative fireline grade study: Hotshot NFPA, V100 Red-X
          </text>
        </svg>
      );
    case 'wear-ironwork':
      return (
        <BootElevationSvg
          shaftHeight="10"
          heelStyle="logger"
          hideToken="--color-hide-1964-brown"
          outsoleToken="--color-stack-shank"
          isDark={isDark}
          alt={alt}
          captionLine="Structural steel: BuilderPro 10″"
        />
      );
    case 'wear-timber':
      return (
        <BootElevationSvg
          shaftHeight="8"
          heelStyle="block"
          hideToken="--color-hide-1964-brown"
          outsoleToken="--color-ink"
          isDark={isDark}
          alt={alt}
          captionLine="Timber slash: Overlander 8″"
        />
      );
    case 'wear-heritage':
      return (
        <BootElevationSvg
          shaftHeight="6"
          heelStyle="block"
          hideToken="--color-hide-cxl-8"
          outsoleToken="--color-ink"
          isDark={isDark}
          alt={alt}
          captionLine="Heritage resole: Falcon 6″"
        />
      );
    case 'repair-teardown-rebuilt':
    default:
      return (
        <svg viewBox="0 0 400 300" className="boot-plate" role="img" aria-label={alt}>
          <rect width="400" height="300" fill={bg} />
          {/* Left: torn-down intact upper */}
          <line x1="200" y1="30" x2="200" y2="246" stroke={rule} strokeWidth="1" strokeDasharray="4 4" />
          <path
            d="M 48 68 L 106 72 L 114 134 C 134 142 154 148 176 154 L 176 172 L 46 172 Z"
            fill="var(--color-hide-1964-brown)"
            stroke={ink}
            strokeWidth="1.4"
          />
          <rect x="46" y="186" width="130" height="8" fill="none" stroke={muted} strokeWidth="1.2" strokeDasharray="3 3" />
          <rect x="46" y="200" width="130" height="10" fill="none" stroke={muted} strokeWidth="1.2" strokeDasharray="3 3" />
          <text x="46" y="236" fill={muted} fontSize="11" fontFamily="var(--font-body)">
            Teardown: intact 8 oz upper
          </text>

          {/* Right: rebuilt on fresh insole, midsole, and Vibram lugs */}
          <path
            d="M 228 68 L 286 72 L 294 134 C 314 142 334 148 356 154 L 356 172 L 226 172 Z"
            fill="var(--color-hide-1964-brown)"
            stroke={ink}
            strokeWidth="1.4"
          />
          <rect x="226" y="172" width="130" height="6" fill="var(--color-stack-insole)" stroke={ink} strokeWidth="0.9" />
          <rect x="226" y="178" width="130" height="7" fill="var(--color-stack-midsole)" stroke={ink} strokeWidth="0.9" />
          <line x1="226" y1="175" x2="356" y2="175" stroke={accent} strokeWidth="1.5" strokeDasharray="4 2" />
          <path d="M 226 185 L 272 185 L 266 206 L 230 206 Z" fill="var(--color-stack-midsole)" stroke={ink} strokeWidth="1.1" />
          <rect x="272" y="185" width="84" height="14" fill="var(--color-ink)" stroke={ink} strokeWidth="1" />
          <text x="226" y="236" fill={accent} fontSize="11" fontFamily="var(--font-body)">
            Rebuilt: new stack and V100
          </text>
          <text x="200" y="274" textAnchor="middle" fill={muted} fontSize="11" fontFamily="var(--font-body)">
            Spokane Valley Standard Rebuild ($339)
          </text>
        </svg>
      );
  }
}
