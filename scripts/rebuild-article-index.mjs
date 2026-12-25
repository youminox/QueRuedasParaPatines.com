#!/usr/bin/env node
/**
 * Rebuilds lightweight data/article-index.json from src/content/articles/*.json,
 * recalculates TRUE word counts from actual editorial text, and syncs status="completed" in data/seo-plan.json.
 */
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const ARTICLES_DIR = path.join(ROOT, "src", "content", "articles");
const INDEX_PATH = path.join(ROOT, "data", "article-index.json");
const PLAN_PATH = path.join(ROOT, "data", "seo-plan.json");

export function computeTrueWordCount(art) {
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

fs.mkdirSync(ARTICLES_DIR, { recursive: true });
const files = fs
  .readdirSync(ARTICLES_DIR)
  .filter((f) => f.endsWith(".json"))
  .sort();

const indexEntries = [];
const completedSlugs = new Set();

for (const f of files) {
  const fp = path.join(ARTICLES_DIR, f);
  const art = JSON.parse(fs.readFileSync(fp, "utf8"));
  const trueWords = computeTrueWordCount(art);
  if (art.wordCount !== trueWords) {
    art.wordCount = trueWords;
    art.readTime = `${Math.max(4, Math.ceil(trueWords / 210))} min de lectura`;
    fs.writeFileSync(fp, JSON.stringify(art, null, 2) + "\n", "utf8");
  }
  completedSlugs.add(art.slug);
  indexEntries.push({
    slug: art.slug,
    type: art.type,
    transactionalSubtype: art.transactionalSubtype ?? null,
    cluster: art.cluster,
    title: art.title,
    metaDescription: art.metaDescription,
    primaryKeyword: art.primaryKeyword,
    wordCount: trueWords,
    requiresImage: Boolean(art.requiresImage),
    image: art.requiresImage ? art.image : null,
    imageWidth: art.requiresImage && art.image ? art.imageWidth || 840 : null,
    imageHeight: art.requiresImage && art.image ? art.imageHeight || 560 : null,
    imageAlt: art.requiresImage && art.image ? art.imageAlt || art.title : null,
    readTime: art.readTime || `${Math.max(4, Math.ceil(trueWords / 210))} min de lectura`,
    seoStatus: art.seoStatus || "indexed",
    releaseAt: art.releaseAt || "2026-12-25",
    publishedAt: art.publishedAt || art.releaseAt || "2026-12-25",
    updatedAt: art.updatedAt || art.releaseAt || "2026-12-25",
  });
}

fs.writeFileSync(INDEX_PATH, JSON.stringify(indexEntries, null, 2) + "\n", "utf8");

if (fs.existsSync(PLAN_PATH)) {
  const plan = JSON.parse(fs.readFileSync(PLAN_PATH, "utf8"));
  for (const p of plan) {
    p.status = completedSlugs.has(p.slug) ? "completed" : "pending";
  }
  fs.writeFileSync(
    PLAN_PATH,
    "[\n" + plan.map((x) => "  " + JSON.stringify(x)).join(",\n") + "\n]\n",
    "utf8"
  );
}

console.log(`Rebuilt data/article-index.json (${indexEntries.length} articles) and synced data/seo-plan.json.`);
