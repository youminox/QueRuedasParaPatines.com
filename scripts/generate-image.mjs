#!/usr/bin/env node
/**
 * Automated Realistic Image Pipeline (< 100 KB WebP) for QueRuedasParaPatines.com
 * STRICT SAFETY RULES:
 * 1. ONLY runs for items with type === "transactional" AND requiresImage === true.
 * 2. HARD CEILING: MAX_TOTAL_IMAGES = 20 across the entire project. Refuses any API call once 20 images exist.
 * 3. Calls Supabase Edge Function `queruedasparapatines-images` (gpt-image-2.5-flare, quality="low", output_format="webp").
 * 4. Compresses via `sharp` to strictly < 100 KB (< 102,400 bytes) at 840x560 and logs distinct visual specs in data/used-image-prompts.json.
 *
 * Usage:
 *   node scripts/generate-image.mjs --slug <slug>
 *   node scripts/generate-image.mjs --all-required
 */
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const ROOT = process.cwd();
const ENDPOINT = "https://ehwjvuhbimqakvzqbvvg.supabase.co/functions/v1/queruedasparapatines-images";
const TOKEN = process.env.QRPP_IMG_TOKEN || "qrpp-img-2026";
const MAX_BYTES = 100 * 1024;
export const MAX_TOTAL_IMAGES = 20;

const OUT_DIR = path.join(ROOT, "public", "images", "articles");
const USED_PROMPTS_PATH = path.join(ROOT, "data", "used-image-prompts.json");
const SEO_PLAN_PATH = path.join(ROOT, "data", "seo-plan.json");

fs.mkdirSync(OUT_DIR, { recursive: true });
fs.mkdirSync(path.dirname(USED_PROMPTS_PATH), { recursive: true });

const CAMERA_ANGLES = [
  "35mm eye-level urban editorial framing",
  "50mm shallow depth-of-field close-up highlighting translucent polyurethane texture and precision hub spokes",
  "three-quarter elevated angle on smooth skate plaza concrete with balanced bokeh",
  "45-degree diagonal overhead flat-lay on textured architectural stone",
  "85mm tight macro detail shot focusing on machined steel bearings and spacers",
  "low-angle natural ground-level framing along a sunlit riverside cycle path",
  "horizontal editorial lifestyle view on a warm wooden park bench",
  "clean side-profile angle capturing full wheel alignment and aluminum frame silhouette",
  "overhead tidy grid arrangement showing skating gear neatly spaced on light concrete",
  "wide daylight skatepark ledge composition with soft layered urban background depth",
];

const LIGHTINGS = [
  "soft diffused afternoon sunlight with gentle crisp shadows",
  "crisp overcast European morning daylight rendering clean metallic reflections",
  "warm golden hour late-afternoon sunlight grazing asphalt and urethane",
  "balanced neutral daylight studio-grade outdoor shade illumination",
  "warm Mediterranean coastal sunlight with bright airy highlights",
  "soft directional side-lighting emphasizing polyurethane sheen and brushed aluminum",
  "clean twilight ambient light contrasting subtle glowing details",
];

const SETTINGS = [
  "sunlit smooth gray city skate plaza concrete",
  "warm weathered seaside wooden boardwalk planks",
  "clean modern architectural concrete steps beside green park trees",
  "tidy matte walnut skate workshop bench with minimalist tool tray",
  "bright asphalt riverside cycle path with subtle painted lane line",
  "textured light sandstone park terrace with clean geometric shadows",
  "contemporary concrete skatepark coping and smooth bowl rim",
  "airy sunlit indoor wooden roller rink floor edge",
  "clean minimalist stone patio outside a modern urban apartment",
  "crisp brushed concrete promenade beside a modern steel handrail",
];

const PALETTES = [
  "matte obsidian, warm sunset peach, ivory urethane, brushed aluminum",
  "translucent aqua, soft coral, warm driftwood wood, charcoal steel",
  "anodized graphite, vibrant terracotta, chalk cream, soft slate",
  "satin black, crimson accents, pearl white, warm sandstone",
  "warm amber honey, deep espresso, cool silver chrome, pale concrete",
  "muted sage, sunset coral, frosty white, anodized gunmetal",
  "natural suede tan, cream urethane, warm oak, deep charcoal",
  "cobalt slate, matte white, warm peach accent, brushed steel",
  "sandstone beige, glossy black, soft mint teal, subtle gold",
  "charcoal asphalt, polished chrome, warm plaster cream, terracotta",
];

function loadUsedPrompts() {
  if (!fs.existsSync(USED_PROMPTS_PATH)) return [];
  try {
    const raw = JSON.parse(fs.readFileSync(USED_PROMPTS_PATH, "utf8"));
    return Array.isArray(raw) ? raw : [];
  } catch {
    return [];
  }
}

function saveUsedPrompts(list) {
  fs.writeFileSync(USED_PROMPTS_PATH, JSON.stringify(list, null, 2) + "\n", "utf8");
}

function countExistingImagesOnDisk() {
  if (!fs.existsSync(OUT_DIR)) return 0;
  return fs.readdirSync(OUT_DIR).filter((f) => f.endsWith(".webp")).length;
}

function buildUniquePromptParts(item, index, usedPrompts) {
  const usedSignatures = new Set(usedPrompts.map((u) => u.signature));
  let chosen = null;

  for (let offset = 0; offset < 120; offset++) {
    const aIdx = (index + offset) % CAMERA_ANGLES.length;
    const lIdx = (index * 3 + offset + 1) % LIGHTINGS.length;
    const sIdx = (index * 5 + offset + 2) % SETTINGS.length;
    const pIdx = (index * 7 + offset + 3) % PALETTES.length;
    const signature = `${aIdx}-${lIdx}-${sIdx}-${pIdx}`;
    if (!usedSignatures.has(signature) || offset === 119) {
      chosen = {
        angle: CAMERA_ANGLES[aIdx],
        lighting: LIGHTINGS[lIdx],
        setting: SETTINGS[sIdx],
        palette: PALETTES[pIdx],
        signature,
      };
      break;
    }
  }

  const subject = item.uniqueVisualBrief || item.title;
  const action = "authentically staged for realistic inline and quad skating editorial photography";
  const prompt = `${subject}, ${action}, shot with ${chosen.angle}, ${chosen.lighting}, set on ${chosen.setting}, color palette featuring ${chosen.palette}`;
  return { ...chosen, subject, action, prompt };
}

async function compressUnder100KB(rawBuffer, outPath) {
  let width = 840;
  let height = 560;
  let quality = 78;

  for (let attempt = 0; attempt < 12; attempt++) {
    const outBuf = await sharp(rawBuffer)
      .resize(width, height, { fit: "cover", position: "centre" })
      .webp({ quality, effort: 6 })
      .toBuffer();

    if (outBuf.length < MAX_BYTES) {
      fs.writeFileSync(outPath, outBuf);
      return { bytes: outBuf.length, width, height, quality };
    }

    if (quality > 42) {
      quality -= 8;
    } else {
      width = Math.round(width * 0.9);
      height = Math.round(height * 0.9);
      quality = Math.max(36, quality - 4);
    }
  }

  throw new Error(`Could not compress image under 100 KB for ${outPath}`);
}

async function generateOne(item, index) {
  if (item.type !== "transactional" || !item.requiresImage) {
    throw new Error(`Refused: ${item.slug} is not a requiresImage transactional article.`);
  }

  const outPath = path.join(OUT_DIR, `${item.slug}.webp`);
  if (fs.existsSync(outPath)) {
    const sz = fs.statSync(outPath).size;
    if (sz > 0 && sz < MAX_BYTES) {
      console.log(`[SKIP] ${item.slug}.webp already exists (${(sz / 1024).toFixed(1)} KB)`);
      return;
    }
  }

  const existingCount = countExistingImagesOnDisk();
  if (existingCount >= MAX_TOTAL_IMAGES) {
    throw new Error(`HARD CEILING REACHED: ${existingCount}/${MAX_TOTAL_IMAGES} images exist. Blocking API call.`);
  }

  const usedPrompts = loadUsedPrompts();
  const parts = buildUniquePromptParts(item, index, usedPrompts);

  console.log(`[GEN ${existingCount + 1}/${MAX_TOTAL_IMAGES}] Calling queruedasparapatines-images for ${item.slug}...`);
  const res = await fetch(ENDPOINT, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-qrpp-token": TOKEN,
    },
    body: JSON.stringify({
      slug: item.slug,
      prompt: parts.prompt,
      size: "landscape",
    }),
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok || !data?.ok || !data?.b64_json) {
    throw new Error(`API error for ${item.slug}: HTTP ${res.status} — ${JSON.stringify(data)}`);
  }

  const rawBuf = Buffer.from(data.b64_json, "base64");
  const info = await compressUnder100KB(rawBuf, outPath);

  const updated = loadUsedPrompts().filter((u) => u.slug !== item.slug);
  updated.push({
    slug: item.slug,
    model: "gpt-image-2.5-flare",
    quality: "low",
    outputFormat: "webp",
    subject: parts.subject,
    action: parts.action,
    angle: parts.angle,
    lighting: parts.lighting,
    setting: parts.setting,
    palette: parts.palette,
    signature: parts.signature,
    bytes: info.bytes,
    width: info.width,
    height: info.height,
    createdAt: new Date().toISOString(),
  });
  saveUsedPrompts(updated);

  console.log(`[OK] ${item.slug}.webp saved (${(info.bytes / 1024).toFixed(1)} KB, ${info.width}x${info.height})`);
}

async function main() {
  const args = process.argv.slice(2);
  const plan = JSON.parse(fs.readFileSync(SEO_PLAN_PATH, "utf8"));
  const requiredItems = plan.filter((p) => p.type === "transactional" && p.requiresImage);

  if (args.includes("--all-required")) {
    for (let i = 0; i < requiredItems.length; i++) {
      await generateOne(requiredItems[i], i);
    }
    console.log(`Finished all required images. Total on disk: ${countExistingImagesOnDisk()}/${MAX_TOTAL_IMAGES}`);
    return;
  }

  const slugIdx = args.indexOf("--slug");
  if (slugIdx >= 0 && args[slugIdx + 1]) {
    const slug = args[slugIdx + 1];
    const idx = requiredItems.findIndex((p) => p.slug === slug);
    if (idx < 0) throw new Error(`Slug ${slug} not found among requiresImage transactional items.`);
    await generateOne(requiredItems[idx], idx);
    return;
  }

  console.log("Usage:\n  node scripts/generate-image.mjs --slug <slug>\n  node scripts/generate-image.mjs --all-required");
}

main().catch((err) => {
  console.error(err.message || err);
  process.exit(1);
});
