#!/usr/bin/env node
/**
 * Validates every generated article JSON in src/content/articles/
 * Checks: TRUE word count minimums (1100 trans / 850 info), forbidden AI clichés,
 * required products, FAQs, dates, image compliance (< 100 KB), and 0 forward vault links.
 */
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const ARTICLES_DIR = path.join(ROOT, "src", "content", "articles");
const PUBLIC_DIR = path.join(ROOT, "public");
const PLAN_PATH = path.join(ROOT, "data", "seo-plan.json");

const FORBIDDEN_CLICHES = [
  "en el mundo actual",
  "en la era digital actual",
  "sumérgete en",
  "ya seas un experto o un principiante",
  "en conclusión",
  "es crucial destacar que",
];

function computeTrueWordCount(art) {
  const parts = [];
  if (art.title) parts.push(art.title);
  if (art.directAnswer) parts.push(art.directAnswer);
  if (art.comparisonTable) {
    if (art.comparisonTable.caption) parts.push(art.comparisonTable.caption);
    if (Array.isArray(art.comparisonTable.headers)) parts.push(...art.comparisonTable.headers);
    if (Array.isArray(art.comparisonTable.rows)) {
      for (const r of art.comparisonTable.rows) if (Array.isArray(r)) parts.push(...r);
    }
  }
  if (Array.isArray(art.products)) {
    for (const p of art.products) {
      parts.push(p.name || "", p.bestFor || "", p.analysis || "");
      if (Array.isArray(p.keySpecs)) parts.push(...p.keySpecs);
      if (Array.isArray(p.pros)) parts.push(...p.pros);
      if (Array.isArray(p.cons)) parts.push(...p.cons);
    }
  }
  if (Array.isArray(art.sections)) {
    for (const s of art.sections) {
      parts.push(s.heading || "");
      if (Array.isArray(s.paragraphs)) parts.push(...s.paragraphs);
      if (Array.isArray(s.bullets)) parts.push(...s.bullets);
      if (s.callout) parts.push(s.callout.label || "", s.callout.text || "");
      if (s.table) {
        if (Array.isArray(s.table.headers)) parts.push(...s.table.headers);
        if (Array.isArray(s.table.rows)) {
          for (const r of s.table.rows) if (Array.isArray(r)) parts.push(...r);
        }
      }
    }
  }
  if (art.buyersGuide) {
    parts.push(art.buyersGuide.heading || "");
    if (Array.isArray(art.buyersGuide.paragraphs)) parts.push(...art.buyersGuide.paragraphs);
  }
  if (Array.isArray(art.faqs)) {
    for (const f of art.faqs) parts.push(f.question || "", f.answer || "");
  }
  const text = parts.join(" ").trim();
  if (!text) return 0;
  return text.split(/\s+/).filter(Boolean).length;
}

const plan = JSON.parse(fs.readFileSync(PLAN_PATH, "utf8"));
const planMap = new Map(plan.map((p) => [p.slug, p]));

const files = fs.existsSync(ARTICLES_DIR)
  ? fs.readdirSync(ARTICLES_DIR).filter((f) => f.endsWith(".json")).sort()
  : [];

const errors = [];
let minTrans = Infinity;
let minInfo = Infinity;

for (const f of files) {
  const art = JSON.parse(fs.readFileSync(path.join(ARTICLES_DIR, f), "utf8"));
  const p = planMap.get(art.slug);
  if (!p) {
    errors.push(`Article not in seo-plan.json: ${art.slug}`);
    continue;
  }

  const trueWords = computeTrueWordCount(art);
  const minWords = art.type === "transactional" ? 1100 : 850;
  if (trueWords < minWords) {
    errors.push(`Under minWords (${trueWords} < ${minWords}): ${art.slug}`);
  }
  if (art.type === "transactional") minTrans = Math.min(minTrans, trueWords);
  else minInfo = Math.min(minInfo, trueWords);

  if (!Array.isArray(art.products) || art.products.length < 1) {
    errors.push(`Missing Amazon product card(s): ${art.slug}`);
  }
  if (!Array.isArray(art.faqs) || art.faqs.length < 3) {
    errors.push(`Fewer than 3 FAQs: ${art.slug}`);
  }
  if (!Array.isArray(art.sections) || art.sections.length < 3) {
    errors.push(`Fewer than 3 H2/H3 sections: ${art.slug}`);
  }
  if (art.releaseAt !== p.releaseAt || art.seoStatus !== p.seoStatus) {
    errors.push(`Vault metadata mismatch on ${art.slug}`);
  }
  if (p.requiresImage) {
    if (!art.requiresImage || !art.image) {
      errors.push(`Expected requiresImage=true + image path on ${art.slug}`);
    } else {
      const imgAbs = path.join(PUBLIC_DIR, art.image.replace(/^\/+/, ""));
      if (!fs.existsSync(imgAbs)) {
        errors.push(`Missing local image file ${art.image} on ${art.slug}`);
      } else if (fs.statSync(imgAbs).size >= 100 * 1024) {
        errors.push(`Image >= 100 KB on ${art.slug}`);
      }
    }
  } else if (art.requiresImage || art.image) {
    errors.push(`Unexpected image on non-image article: ${art.slug}`);
  }

  for (const rel of art.relatedSlugs || []) {
    const target = planMap.get(rel);
    if (!target) errors.push(`Broken relatedSlug "${rel}" in ${art.slug}`);
    else if (target.releaseAt > art.releaseAt) {
      errors.push(`Forward vault link in ${art.slug} -> ${rel}`);
    }
  }

  const fullText = JSON.stringify(art).toLowerCase();
  for (const cliche of FORBIDDEN_CLICHES) {
    if (fullText.includes(cliche)) {
      errors.push(`Forbidden AI cliché "${cliche}" found in ${art.slug}`);
    }
  }
}

console.log(`=== ARTICLE VALIDATION (${files.length}/${plan.length} files on disk) ===`);
console.log(`Min transactional true words: ${minTrans === Infinity ? "-" : minTrans} | Min informational true words: ${minInfo === Infinity ? "-" : minInfo}`);
if (errors.length > 0) {
  console.error(`VALIDATION FAILED (${errors.length} errors):`);
  for (const e of errors.slice(0, 60)) console.error("  -", e);
  process.exit(1);
}
console.log(`ALL ${files.length} ARTICLES VALID (0 errors).`);
