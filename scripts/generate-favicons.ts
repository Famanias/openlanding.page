import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import sharp from "sharp";
import { loadLocalEnv } from "./standalone/env";
import { validateFaviconBytes } from "./standalone/favicon";

export interface FaviconGenerationSpec {
  slug: string;
  targetPath: string;
  deleteStaleSvgPath?: string;
  prompt: string;
}

export const SHARED_PREFIX =
  "Minimalist 1:1 square app icon mark, single bold centered emblem with generous padding, flat geometric editorial design, crisp clean edges, legible at 16x16 pixels, NO text, NO letters, NO words, NO numbers, NO watermarks, NO mockups, solid full-bleed background.";

export const FAVICON_MANIFEST: readonly FaviconGenerationSpec[] = [
  // Bucket C — 19 Component Templates
  {
    slug: "aldercrumb",
    targetPath: "src/app/(aldercrumb)/aldercrumb/icon.png",
    deleteStaleSvgPath: "src/app/(aldercrumb)/aldercrumb/icon.svg",
    prompt:
      "Palette: #2F4A3C deep pine green background, #FBF8F3 warm cream, #E0D5C5 crust. Minimalist scored sourdough boule silhouette combined with a single slender alder leaf stem in warm cream on deep pine green.",
  },
  {
    slug: "asagiri",
    targetPath: "src/app/(asagiri)/asagiri/icon.png",
    deleteStaleSvgPath: "src/app/(asagiri)/asagiri/icon.svg",
    prompt:
      "Palette: #0B0B0B obsidian background, #F4F0E8 pale mist, soft silver-slate. Minimalist layered Japanese mountain ridges emerging from horizontal morning mist bands with a small pale rising sun disc.",
  },
  {
    slug: "aurel",
    targetPath: "src/app/(aurel)/aurel/icon.png",
    deleteStaleSvgPath: "src/app/(aurel)/aurel/icon.svg",
    prompt:
      "Palette: #0A0B0D obsidian black background, #F0ECE5 ivory, #9DB8C9 blued steel. Minimalist luxury watch balance wheel / architectural tourbillon ring with fine blued-steel cardinal ticks on obsidian black.",
  },
  {
    slug: "bloom-decay",
    targetPath: "src/app/(bloom-decay)/bloom-decay/icon.png",
    deleteStaleSvgPath: "src/app/(bloom-decay)/bloom-decay/icon.svg",
    prompt:
      "Palette: #0B0B0B charcoal background, #F4F0E8 parchment, muted copper. Minimalist split botanical blossom: left half crisp line-engraved flower petals, right half dissolving ink droplets on charcoal.",
  },
  {
    slug: "celestial-horizon",
    targetPath: "src/app/(celestial-horizon)/celestial-horizon/icon.png",
    deleteStaleSvgPath: "src/app/(celestial-horizon)/celestial-horizon/icon.svg",
    prompt:
      "Palette: #0B0B0B deep space background, #F4F0E8 starlight, cool cyan-white glow. Minimalist curved planetary horizon arc glowing with a crisp luminous limb and a single bright four-point star above deep space.",
  },
  {
    slug: "clearwater",
    targetPath: "src/app/(clearwater)/clearwater/icon.png",
    deleteStaleSvgPath: "src/app/(clearwater)/clearwater/icon.svg",
    prompt:
      "Palette: #092C3A deep navy-teal background, #BCE7EE aqua, #FFB763 warm brass. Minimalist geometric water droplet enclosing a clean double-wave flow curve with a subtle warm brass pipe-collar highlight.",
  },
  {
    slug: "dither-city",
    targetPath: "src/app/(dither-city)/dither-city/icon.png",
    deleteStaleSvgPath: "src/app/(dither-city)/dither-city/icon.svg",
    prompt:
      "Palette: #0B0B0B black background, #F4F0E8 bone white. Minimalist brutalist stepped megacity monolith skyline silhouetted beneath a crisp ringed planet with subtle retro pixel/dither edge.",
  },
  {
    slug: "glyphwork",
    targetPath: "src/app/(glyphwork)/glyphwork/icon.png",
    deleteStaleSvgPath: "src/app/(glyphwork)/glyphwork/icon.svg",
    prompt:
      "Palette: #111111 matte black background, #F7F7F0 paper ivory, #F02F83 magenta, #E5F56B acid yellow. Minimalist Swiss typographic bezier anchor-point emblem: bold geometric spline curve with square control handles in ivory, magenta, and acid yellow.",
  },
  {
    slug: "herbanium",
    targetPath: "src/app/(herbanium)/herbanium/icon.png",
    deleteStaleSvgPath: "src/app/(herbanium)/herbanium/icon.svg",
    prompt:
      "Palette: #0D2744 deep Prussian blue background, #F4F0E8 cyanotype chalk white. Minimalist Victorian cyanotype botanical fern frond silhouette in crisp chalk white centered on deep Prussian blue.",
  },
  {
    slug: "holloway",
    targetPath: "src/app/(holloway)/holloway/icon.png",
    deleteStaleSvgPath: "src/app/(holloway)/holloway/icon.svg",
    prompt:
      "Palette: #262824 deep olive-charcoal background, #F5F2EA warm linen, #B88C60 oak. Minimalist cantilevered modernist armchair / interlocking geometric architectural chair profile in warm linen and oak.",
  },
  {
    slug: "kairok",
    targetPath: "src/app/(kairok)/kairok/icon.png",
    deleteStaleSvgPath: "src/app/(kairok)/kairok/icon.svg",
    prompt:
      "Palette: #121315 matte charcoal background, #F2EFE9 bone, #E68F63 warm amber. Minimalist sculptural optical lens aperture / beveled spectacle frame silhouette with a warm amber reflection arc on matte charcoal.",
  },
  {
    slug: "kirigami",
    targetPath: "src/app/(kirigami)/kirigami/icon.png",
    deleteStaleSvgPath: "src/app/(kirigami)/kirigami/icon.svg",
    prompt:
      "Palette: #0B0B0B black background, #F4F0E8 cardstock cream. Minimalist geometric folded origami/kirigami layered paper mountain peak showing crisp sunlit and shaded paper creases.",
  },
  {
    slug: "kurotakifoundry",
    targetPath: "src/app/(kurotakifoundry)/kurotakifoundry/icon.png",
    deleteStaleSvgPath: "src/app/(kurotakifoundry)/kurotakifoundry/icon.svg",
    prompt:
      "Palette: #0C0B0A obsidian background, #C46A2B cast bronze, #F2EDE4 warm stone. Minimalist architectural louvered shutter emblem: angled parallel sand-cast bronze slats casting a crisp light slit on obsidian.",
  },
  {
    slug: "megacityhero",
    targetPath: "src/app/(mega-city)/mega-city/icon.png",
    deleteStaleSvgPath: "src/app/(mega-city)/mega-city/icon.svg",
    prompt:
      "Palette: #141312 dark charcoal background, #F4F0E8 cream, #D45B2A burnt vermilion. Minimalist retro-futuristic elevated monorail viaduct slicing across twin stepped skyline towers with a warm vermilion sun disc.",
  },
  {
    slug: "penumbra",
    targetPath: "src/app/(penumbra)/penumbra/icon.png",
    deleteStaleSvgPath: "src/app/(penumbra)/penumbra/icon.svg",
    prompt:
      "Palette: #111318 deep slate background, #E9BB86 warm grazing amber, #F2EBE2 bone. Minimalist architectural light-and-shadow eclipse emblem: crisp vertical architectural monolith bisected by a warm amber grazing light beam.",
  },
  {
    slug: "solstice",
    targetPath: "src/app/(solstice)/solstice/icon.png",
    deleteStaleSvgPath: "src/app/(solstice)/solstice/icon.svg",
    prompt:
      "Palette: #1A1412 deep earth background, #F4F0E8 warm sand, #D97A4A terracotta sun. Minimalist radiant desert sun disc hovering above layered stepped canyon mesa strata in warm terracotta and pale sand.",
  },
  {
    slug: "tessera",
    targetPath: "src/app/(tessera)/tessera/icon.png",
    deleteStaleSvgPath: "src/app/(tessera)/tessera/icon.svg",
    prompt:
      "Palette: #0B0D10 obsidian background, #F1F5F9 light stone, #C89D66 warm brass. Minimalist 2x2 modular geometric acoustic tile grid with alternating chamfered diagonal relief facets in slate and warm brass.",
  },
  {
    slug: "thelastlight",
    targetPath: "src/app/(thelastlight)/thelastlight/icon.png",
    deleteStaleSvgPath: "src/app/(thelastlight)/thelastlight/icon.svg",
    prompt:
      "Palette: #0B0B0B dark ocean night background, #F4F0E8 ivory beacon. Minimalist stark coastal lighthouse tower projecting a crisp triangular luminous beam over a single calm ocean wave curve.",
  },
  {
    slug: "windward",
    targetPath: "src/app/(windward)/windward/icon.png",
    deleteStaleSvgPath: "src/app/(windward)/windward/icon.svg",
    prompt:
      "Palette: #241E20 deep charcoal-plum background, #FAF4E8 sandstone cream, #DF673C terracotta. Minimalist Ligne Claire architectural four-blade windmill sail emblem perched atop a stepped sandstone tower spire in cream and terracotta.",
  },

  // Bucket D-C — 5 Imported-HTML Templates
  {
    slug: "auven",
    targetPath: "assets/imported-favicons/auven.png",
    prompt:
      "Palette: #0A151E deep midnight navy background, #D7B698 champagne gold, #F0EEE9 ivory. Minimalist interlocking twin orbital meridian arcs forming an elevated geometric diamond bridge in champagne gold on deep midnight navy.",
  },
  {
    slug: "cirro",
    targetPath: "assets/imported-favicons/cirro.png",
    prompt:
      "Palette: #0A1B14 deep pine forest green background, #D3FF61 electric lime, #F4F5EF off-white. Minimalist ascending geometric cirrus-cloud / kinetic wind-curve wave swoosh in electric lime on deep pine green.",
  },
  {
    slug: "khora",
    targetPath: "assets/imported-favicons/khora.png",
    prompt:
      "Palette: #0F1012 volcanic obsidian basalt background, #E25822 geothermal ember, #E8EAE3 mineral stone. Minimalist stepped subterranean stone arch framing a glowing geothermal ember reflection over still water on volcanic obsidian.",
  },
  {
    slug: "stillwater",
    targetPath: "assets/imported-favicons/stillwater.png",
    prompt:
      "Palette: #253733 deep coastal pine background, #EEE9E0 warm sand, #AEBDAF sage. Minimalist calm architectural horizon reflection: serene crescent pool and single flat timber roof plane in warm sand on deep pine.",
  },
  {
    slug: "strata",
    targetPath: "assets/imported-favicons/strata.png",
    prompt:
      "Palette: #24221F dark earth background, #AF765D terracotta clay, #E9E1D6 warm linen. Minimalist sculptural ceramic vessel silhouette built from three stacked horizontal earth-strata bands in terracotta clay and warm linen.",
  },
];

const SQUIRCLE_MASK_SVG = Buffer.from(
  `<svg width="128" height="128" xmlns="http://www.w3.org/2000/svg"><rect width="128" height="128" rx="28" fill="#fff"/></svg>`,
  "utf8",
);

const GEMINI_ENDPOINT =
  "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-image:generateContent";
const MAX_RETRIES = 3;
const CONCURRENCY = 3;
const MAX_NEW_PNG_BYTES = 25_000;

interface GeminiPart {
  inlineData?: {
    mimeType?: string;
    data?: string;
  };
}

interface GeminiResponse {
  promptFeedback?: { blockReason?: string };
  candidates?: Array<{
    finishReason?: string;
    content?: { parts?: GeminiPart[] };
  }>;
}

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function fetchGeminiImage(spec: FaviconGenerationSpec, apiKey: string): Promise<Buffer> {
  const payload = {
    contents: [{ parts: [{ text: `${SHARED_PREFIX}\n${spec.prompt}` }] }],
    generationConfig: {
      responseModalities: ["IMAGE"],
      imageConfig: { aspectRatio: "1:1" },
    },
  };

  let lastError = "Unknown Gemini error";

  for (let attempt = 1; attempt <= MAX_RETRIES; attempt += 1) {
    try {
      const response = await fetch(GEMINI_ENDPOINT, {
        method: "POST",
        headers: {
          "x-goog-api-key": apiKey,
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
        signal: AbortSignal.timeout(60_000),
      });

      if (response.status === 429 || response.status >= 500) {
        lastError = `HTTP ${response.status} from Gemini API`;
        if (attempt < MAX_RETRIES) {
          await sleep(1000 * Math.pow(2, attempt));
          continue;
        }
        throw new Error(`${spec.slug}: ${lastError}`);
      }

      if (!response.ok) {
        const text = await response.text().catch(() => "");
        throw new Error(`${spec.slug}: HTTP ${response.status} (${text.slice(0, 200)})`);
      }

      const json = (await response.json()) as GeminiResponse;
      const finishReason = json.candidates?.[0]?.finishReason;
      const blockReason = json.promptFeedback?.blockReason;
      const b64 = json.candidates?.[0]?.content?.parts?.find(
        (p) => p?.inlineData?.data,
      )?.inlineData?.data;

      if (b64) {
        return Buffer.from(b64, "base64");
      }

      const transient =
        !b64 || finishReason === "NO_IMAGE" || finishReason === "IMAGE_OTHER";
      lastError = `No image returned (blockReason=${blockReason ?? "none"}, finishReason=${finishReason ?? "none"})`;
      if (transient && attempt < MAX_RETRIES) {
        await sleep(1000 * Math.pow(2, attempt));
        continue;
      }
      throw new Error(`${spec.slug}: ${lastError}`);
    } catch (err) {
      const message = err instanceof Error ? err.message : String(err);
      lastError = message;
      if (attempt < MAX_RETRIES) {
        await sleep(1000 * Math.pow(2, attempt));
        continue;
      }
      throw new Error(`${spec.slug}: failed after ${MAX_RETRIES} attempts (${lastError})`);
    }
  }

  throw new Error(`${spec.slug}: ${lastError}`);
}

export async function postProcessFaviconPng(slug: string, rawImage: Buffer): Promise<Buffer> {
  // Produce a clean masked lossless RGBA buffer once so fallback encoding never double-quantizes.
  const cleanMasked = await sharp(rawImage)
    .resize(128, 128, { fit: "cover", kernel: sharp.kernel.lanczos3 })
    .ensureAlpha()
    .composite([{ input: SQUIRCLE_MASK_SVG, blend: "dest-in" }])
    .png({ compressionLevel: 0 })
    .toBuffer();

  let encoded = await sharp(cleanMasked)
    .png({ palette: true, quality: 90, compressionLevel: 9, effort: 10 })
    .toBuffer();

  if (encoded.length > MAX_NEW_PNG_BYTES) {
    encoded = await sharp(cleanMasked)
      .png({ palette: true, colors: 128, quality: 80, compressionLevel: 9, effort: 10 })
      .toBuffer();
  }

  if (encoded.length > MAX_NEW_PNG_BYTES) {
    throw new Error(
      `${slug}: quantized PNG still exceeds ${MAX_NEW_PNG_BYTES} bytes (${encoded.length} bytes)`,
    );
  }

  const validation = validateFaviconBytes(slug, "image/png", encoded);
  if (!validation.ok) {
    throw new Error(`${slug}: generated PNG failed validation: ${validation.errors.join("; ")}`);
  }

  return encoded;
}

function writeAtomic(filePath: string, data: Buffer): void {
  fs.mkdirSync(path.dirname(filePath), { recursive: true });
  const tmpPath = `${filePath}.${process.pid}.${Date.now()}.tmp`;
  fs.writeFileSync(tmpPath, data);
  fs.renameSync(tmpPath, filePath);
}

function parseArgs(argv: string[]): {
  slug?: string;
  all: boolean;
  force: boolean;
  dryRun: boolean;
} {
  let slug: string | undefined;
  let all = false;
  let force = false;
  let dryRun = false;

  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === "--slug") {
      slug = argv[i + 1];
      if (!slug || slug.startsWith("--")) throw new Error("--slug requires a template slug");
      i += 1;
    } else if (arg === "--all") {
      all = true;
    } else if (arg === "--force") {
      force = true;
    } else if (arg === "--dry-run") {
      dryRun = true;
    } else {
      throw new Error(`Unknown option: ${arg}`);
    }
  }

  return { slug, all, force, dryRun };
}

async function main(): Promise<void> {
  loadLocalEnv();
  const args = parseArgs(process.argv.slice(2));
  const root = process.cwd();

  let selected: readonly FaviconGenerationSpec[];
  if (args.slug) {
    const found = FAVICON_MANIFEST.find((item) => item.slug === args.slug);
    if (!found) {
      throw new Error(`Slug "${args.slug}" is not in the 24-icon generation manifest.`);
    }
    selected = [found];
  } else if (args.all) {
    selected = FAVICON_MANIFEST;
  } else {
    throw new Error("Specify --slug <slug> or --all (optional: --force, --dry-run).");
  }

  if (args.dryRun) {
    console.log(`[dry-run] ${selected.length} icon(s) selected:`);
    for (const item of selected) {
      console.log(`  - ${item.slug} -> ${item.targetPath}`);
    }
    return;
  }

  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey) {
    throw new Error("Missing GEMINI_API_KEY in environment or .env.local.");
  }

  let nextIdx = 0;
  let generated = 0;
  let skipped = 0;
  const failures: string[] = [];

  const workers = Array.from({ length: Math.min(CONCURRENCY, selected.length) }, async () => {
    while (nextIdx < selected.length) {
      const spec = selected[nextIdx];
      nextIdx += 1;
      const targetAbs = path.join(root, spec.targetPath);

      if (!args.force && fs.existsSync(targetAbs)) {
        const existing = fs.readFileSync(targetAbs);
        if (
          existing.length <= MAX_NEW_PNG_BYTES &&
          validateFaviconBytes(spec.slug, "image/png", existing).ok
        ) {
          if (spec.deleteStaleSvgPath) {
            const staleAbs = path.join(root, spec.deleteStaleSvgPath);
            if (fs.existsSync(staleAbs)) fs.unlinkSync(staleAbs);
          }
          skipped += 1;
          console.log(`[skip] ${spec.slug} (${existing.length} bytes, valid)`);
          continue;
        }
      }

      try {
        const raw = await fetchGeminiImage(spec, apiKey);
        const png = await postProcessFaviconPng(spec.slug, raw);
        writeAtomic(targetAbs, png);
        if (spec.deleteStaleSvgPath) {
          const staleAbs = path.join(root, spec.deleteStaleSvgPath);
          if (fs.existsSync(staleAbs)) fs.unlinkSync(staleAbs);
        }
        generated += 1;
        console.log(`[ok] ${spec.slug} -> ${spec.targetPath} (${png.length} bytes)`);
      } catch (err) {
        const msg = err instanceof Error ? err.message : String(err);
        failures.push(msg);
        console.error(`[fail] ${msg}`);
      }
    }
  });

  await Promise.all(workers);

  console.log(`generate-favicons: ${generated} generated, ${skipped} skipped, ${failures.length} failed`);
  if (failures.length > 0) {
    process.exitCode = 1;
  }
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? "").href) {
  main().catch((err) => {
    console.error(err instanceof Error ? err.message : String(err));
    process.exitCode = 1;
  });
}
