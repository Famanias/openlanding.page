# Standalone template exports

The exporter discovers component-backed templates from the authoritative gallery registry (`RAW_TEMPLATES`) and their `src/app/(slug)/slug/page.tsx`, `.ts`, `.jsx` or `.js` files. New registered templates need no additional exporter allowlist entry. React, ReactDOM, motion/rendering libraries, CSS, fonts and local artwork are embedded in a single HTML file. No CDN, Next runtime, or site-origin asset requests are required by the generated document.

Discovery makes a page eligible for export; missing assets, remote stylesheets and unsupported framework/server dependencies can still require an adapter or a source correction. Imported HTML-only route handlers retain their canonical bundles in private Cloudflare R2 (fetched into `.openlanding-page/imported-html/<slug>.html` by `prebuild`/`predev`, or read from `.local-downloads/<slug>.html` locally; see [`r2-downloads.md`](r2-downloads.md)) and are excluded from component regeneration. Exporting does not automatically enable gallery download flags or change copy-bundle metadata.

## Regeneration

Build the site, then export one template or the discovered set. In Windows PowerShell, use `npm.cmd` instead of `npm` when forwarding flags such as `--list` or `--output`; this avoids the `npm.ps1` shim consuming them.

```sh
npm run build
npm run export:templates -- kairok tourne
npm run export:templates -- kairok --upload
npm run downloads:sync -- --verify
npm run export:templates -- --list
npm run export:templates -- --all
npm run verify:exports -- --all
npm run export:templates -- --3d
npm run verify:exports -- --3d
npm run export:templates -- --remaining
npm run verify:exports -- --remaining
```

`--all` (also the default without arguments) selects all discovered component pages. `--3d` uses current gallery categories; `--remaining` selects component pages not yet marked `hasDownload: true`; `--missing` selects discovered component pages marked `hasDownload: true` whose `.local-downloads/<slug>.html` output does not yet exist on disk. `postbuild` auto-export was retired in favor of explicit `--upload` / `bun run downloads:sync` publishing to private Cloudflare R2 (see [`r2-downloads.md`](r2-downloads.md)). `--list` prints the selection without building or writing HTML and can be combined with those selectors. In Windows PowerShell use `npm.cmd` when forwarding flags if the `npm.ps1` shim consumes them, for example `npm.cmd run export:templates -- --list --remaining`.

The exporter rejects unregistered/invalid slugs, missing component pages, escaping source symlinks, stale production builds, missing media and assets outside `public/` or `.next/`. Default output goes to `.local-downloads/<slug>.html` (and the CLI refuses to write into `public/` without `--allow-public`).

To verify a new generation before replacing local or R2 downloads:

```sh
npm run export:templates -- --all --output .openlanding-page/standalone-exports/staging
```

Set `STANDALONE_DIRECTORY=.openlanding-page/standalone-exports/staging` in the shell, then run `npm run verify:exports -- --all`. In PowerShell use `$env:STANDALONE_DIRECTORY='.openlanding-page/standalone-exports/staging'`. Remove that variable to test the default `.local-downloads/` outputs.

## Verification

`verify:exports` adapts the existing template-specific Playwright suites to navigate real `file://` URLs, preserving their query strings and hashes, and runs them offline. It also checks each template for runtime/hydration errors, attempted HTTP requests, missing images, phone overflow, reduced motion, and readable content without JavaScript. Generated suites and reports stay under the ignored `.openlanding-page/standalone-exports/verification/` directory. `--smoke` runs just the shared checks.

For templates with dedicated renderer probes, `--graphics-only` proves real visible presentation draws from the original scene, exercises on-demand renderers with authored controls, checks LUMEN's GLB load, and checks KŌJI's decoded/seeked video. Screenshots and frame evidence are attached to the report. These renderer-specific checks are separate from export eligibility; newly discovered pages still get their authored interaction suites and shared offline checks. A `--graphics-only` selection without a dedicated probe reports that limitation instead of claiming a rendering check. These checks currently validate Chromium WebGL/Canvas and the source's WebGL fallback; hardware-specific native WebGPU behavior is preserved but not certified by this software-renderer run. Orrery is tagged 3D in the gallery but uses an SVG/CSS deck, so its deck behavior is checked instead. Outside that category, ASSEMBLAGE, NIGHTLINE and KINETIC also receive native WebGL checks, and WARP & WANDER receives a native Canvas2D check.

`STANDALONE_VERIFICATION_DIRECTORY` selects an isolated report/suite directory for parallel verification runs. Legacy HTTP asset preconditions become real filesystem checks, while media-rendering assertions remain. The server-only KEYTU `/cairn` redirect is explicitly skipped for file exports; the remaining navigation assertions run against downloaded files. ASSEMBLAGE runs with one worker to avoid software-GPU competition. Original image references are retained as `data-standalone-src`/`data-standalone-background` metadata alongside the embedded URLs.

Compare desktop and phone screenshots with the live page when changing layout, artwork or motion. Browser verification currently uses Chromium; verify additional browser engines and physical devices when relevant.

## How it works

- `scripts/standalone/export.ts` renders the original page with React SSR and bundles the same page for hydration with esbuild. The hydration wrapper uses `display: contents` to preserve body flex/grid layout, including WOWFLUTTER's desktop book.
- `document.ts` takes the compiled styles, font variables, document attributes, metadata, authored initialization scripts and no-JavaScript fallbacks from the production build. It preserves font preload hints from Next's prerender `.meta` HTTP headers as embedded font links, preventing first-paint font shifts. Next scripts and resource links are not copied.
- `assets.ts` embeds local CSS/font/media dependencies and rejects missing files, traversal and escaping symlinks.
- `source-assets.ts` adapts direct JavaScript loaders, Image/video assignments, fetch calls and in-world font inputs to the same embedded registry. Asset literals are parsed without treating source comments as dependencies. Computed template-string and concatenated filename families (such as numbered scrub frames) are matched against the owning template's local media files and embedded without per-template lists.
- `next-adapters.ts` replaces the specific Link/Image/client-dynamic boundaries used by these pages. Model and clip bytes stay embedded; authored renderers, shaders, audio and state remain bundled from the original source.
- The shared JSX adapter resolves image, SVG and inline-style URLs identically during SSR and hydration. Generated responsive images use one high-resolution WebP per asset; responsive source variants are omitted in the single-file export to avoid embedding duplicate encodings.
- The asset registry keeps data URLs identical for SSR and initial hydration, then caches local Blob URLs after mounting so repeated scene interactions do not repeatedly parse large embedded media. Byte-identical assets share one embedded value.
- `runtime.ts` makes same-template links and history updates operate on the current downloaded file, preserving query/hash state and existing controls.

All local demo forms retain their current behavior; an export does not add a submission backend. TRUECUT's current video placeholders are preserved.

Some supplied image files have misleading extensions; the exporter detects their actual MIME type. Large JPEG artwork in SAVEPOINT, Synapxe and Xibalba is encoded as high-quality WebP in the export without changing source files. Media-heavy exports can still be large (up to about 90 MB). The gallery checks file availability with HEAD and lets the browser stream the download directly, avoiding a full JavaScript text/Blob copy.

After publishing newly verified files, set their `hasDownload` flags. `bun run check` (`scripts/check-media.ts`) enforces zero HTML files in `public/downloads/` and validates markup of any local `.local-downloads/` HTML, while `bun run downloads:sync -- --verify` verifies every `hasDownload: true` template exists in private R2. Downloads are generated artifacts; update their source components and regenerate them rather than editing their HTML manually. Legacy `<slug>.md` bundles in `public/copy/` have been retired; `npm run prebuild` now generates only `public/copy/<slug>-prompt.md`.

> **Historical note:** The three dated `2026-11-08` verification sections below are historical snapshots that predate the migration from `public/downloads/` to private Cloudflare R2 (see [`r2-downloads.md`](r2-downloads.md)).

## 3D rollout verification (2026-11-08)

All 22 current 3D-category downloads are enabled, bringing the gallery to 61 downloads out of 78 templates. The original 39 download files retain their SHA-256 hashes. Each published 3D HTML file matches the staged artifact tested offline.

The final staged runs passed 22 real graphics/model/video checks and 44 offline, responsive, reduced-motion and no-JavaScript checks. All 42 exporter-supported gallery downloads passed streamed SHA-256 comparisons, and the six gallery index and five gallery motion checks passed. The full unit suite passed 1,453 tests across 266 files; the production build, TypeScript, targeted ESLint and isolation/palette/media guards also passed. Evidence, screenshots and per-template media inventories are retained locally under `.openlanding-page/3d-exports/`.

These results cover the export checks and selected template interaction regressions. The entire legacy interaction suite is not certified as passing: some software-GPU animation timing checks exceeded their original budgets. Hardware-native WebGPU and browser engines other than Chromium remain outside this verification run.

## Remaining-template rollout (2026-11-08)

The remaining 17 templates now have verified single-file exports. All 78 gallery entries have an enabled HTML download. The previous 61 public HTML files are unchanged; each new public file matches its verified staged SHA-256 hash.

The source NOISE CLUB waveform bars now shrink to fit phone widths, including without JavaScript. WARP & WANDER uses its existing Pixelify Sans face through `next/font`, removing its runtime Google Fonts dependency. Original procedural audio, optional microphone behavior, games, CSS/SVG effects and authored placeholder media remain intact; HIYAS clips and mountain artwork are embedded.

Final artifact verification covers offline requests/images, phone layouts, reduced motion, no JavaScript, real graphics, forms, keyboard controls, audio scheduling, video decode/play/seek and page turns. The 16-template interaction run passed 188 cases with one explicit server-redirect skip. ASSEMBLAGE's ten interaction cases passed across isolated runs, together with its dedicated native-rendering and two offline/fallback checks. Its initial simultaneous software-GPU and one workshop startup runs failed; those timing failures and subsequent passing checks remain recorded in the local ledger. Hardware-native WebGPU, other browser engines and physical devices are outside this run.

All 17 new gallery downloads passed streamed SHA-256 comparisons, and all 11 gallery index/motion regressions passed. The final unit run passed 1,475 tests across 268 files; production build, TypeScript, targeted ESLint and project guards passed. Large-artifact unit tests used a temporary directory on the workspace volume. The largest new export is HIYAS at 89.84 MB.

## Automatic discovery verification (2026-11-08)

KAIRO K (`kairok`) and TOURNE (`tourne`) were discovered and exported into local staging without export registrations. Discovery tests also use an invented future registration; real CLI fixtures generate TSX, TS, JSX and JavaScript pages without an asset directory. Regression checks cover slug validation, escaping route junctions, dynamic selectors, literal regex punctuation and KAIRO K's 120 computed sequence frame files. Existing public HTML and gallery publication flags remain unchanged by this update.

The update passed 14 real offline browser checks for KAIRO K and TOURNE, 1,548 unit tests across 278 files, and a final 38-test focused regression run covering future page formats and media discovery. TypeScript, targeted ESLint and project guards passed.
