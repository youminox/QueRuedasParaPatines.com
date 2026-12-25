#!/usr/bin/env node
/**
 * Deep Anti-Cannibalization, Vault Calendar & Image Cap Auditor for data/seo-plan.json
 */
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const PLAN_PATH = path.join(ROOT, "data", "seo-plan.json");
const plan = JSON.parse(fs.readFileSync(PLAN_PATH, "utf8"));
const errors = [];

const VALID_SUBTYPES = new Set(["single-product", "brand", "product-type", "top-ranking", "vs-comparison"]);
const CLUSTERS = [
  "ruedas-patines-linea",
  "ruedas-patines-quad",
  "patines-en-linea",
  "patines-cuatro-ruedas",
  "rodamientos-frenos-herramientas",
  "cascos-rodilleras-protecciones",
  "compatibilidad-configuraciones",
  "tecnica-aprendizaje-patinaje",
];
const CLUSTER_SET = new Set(CLUSTERS);

if (plan.length !== 230) errors.push(`Expected 230 total entries, got ${plan.length}`);

const trans = plan.filter((x) => x.type === "transactional");
const info = plan.filter((x) => x.type === "informational");
if (trans.length !== 125) errors.push(`Expected 125 transactional, got ${trans.length}`);
if (info.length !== 105) errors.push(`Expected 105 informational, got ${info.length}`);

const indexed = plan.filter((x) => x.seoStatus === "indexed");
const vault = plan.filter((x) => x.seoStatus === "vault");
if (indexed.length !== 46) errors.push(`Expected 46 indexed (20%), got ${indexed.length}`);
if (vault.length !== 184) errors.push(`Expected 184 vault (80%), got ${vault.length}`);

const imgItems = plan.filter((x) => x.requiresImage);
if (imgItems.length !== 20) errors.push(`Expected exactly 20 requiresImage items, got ${imgItems.length}`);
for (const x of imgItems) {
  if (x.type !== "transactional") errors.push(`Non-transactional item requires image: ${x.slug}`);
  if (x.seoStatus !== "indexed") errors.push(`Image item not in Day-1 indexed wave: ${x.slug}`);
  if (!x.uniqueVisualBrief) errors.push(`Missing uniqueVisualBrief on ${x.slug}`);
}

const bySlug = new Map();
const seenKw = new Set();
const seenTitle = new Set();
const seenDesc = new Set();

for (const x of plan) {
  if (bySlug.has(x.slug)) errors.push(`Duplicate slug: ${x.slug}`);
  bySlug.set(x.slug, x);

  if (!/^[a-z0-9-]+$/.test(x.slug) || /202[0-9]/.test(x.slug)) {
    errors.push(`Invalid or year-locked slug: ${x.slug}`);
  }
  if (!CLUSTER_SET.has(x.cluster)) errors.push(`Unknown cluster ${x.cluster} on ${x.slug}`);

  const kw = String(x.primaryKeyword || "").toLowerCase().trim();
  if (!kw || seenKw.has(kw)) errors.push(`Missing or duplicate primaryKeyword "${kw}" on ${x.slug}`);
  seenKw.add(kw);

  const titleNorm = String(x.title || "").toLowerCase().trim();
  if (!titleNorm || seenTitle.has(titleNorm)) errors.push(`Duplicate title on ${x.slug}`);
  seenTitle.add(titleNorm);

  const descNorm = String(x.metaDescription || "").toLowerCase().trim();
  if (!descNorm || seenDesc.has(descNorm)) errors.push(`Duplicate metaDescription on ${x.slug}`);
  seenDesc.add(descNorm);

  if (x.type === "transactional") {
    if (!VALID_SUBTYPES.has(x.transactionalSubtype)) {
      errors.push(`Invalid transactionalSubtype on ${x.slug}: ${x.transactionalSubtype}`);
    }
    if (!Array.isArray(x.amazonBrandsModels) || x.amazonBrandsModels.length === 0) {
      errors.push(`Missing amazonBrandsModels on ${x.slug}`);
    }
    if (x.minWords !== 1100) errors.push(`Wrong minWords on ${x.slug}: ${x.minWords}`);
  } else {
    if (x.transactionalSubtype !== null) errors.push(`Info item must have null subtype: ${x.slug}`);
    if (x.requiresImage) errors.push(`Info item must NOT require image: ${x.slug}`);
    if (x.minWords !== 850) errors.push(`Wrong minWords on ${x.slug}: ${x.minWords}`);
  }
}

// Check Day-1 coverage across all 8 clusters (>= 5 per cluster)
for (const c of CLUSTERS) {
  const count = indexed.filter((x) => x.cluster === c).length;
  if (count < 5) errors.push(`Cluster ${c} has only ${count} Day-1 indexed articles (< 5)`);
}

// Check zero forward vault links in relatedClusterSlugs
for (const x of plan) {
  for (const relSlug of x.relatedClusterSlugs || []) {
    const target = bySlug.get(relSlug);
    if (!target) {
      errors.push(`Broken relatedClusterSlug "${relSlug}" in ${x.slug}`);
    } else if (target.releaseAt > x.releaseAt) {
      errors.push(`Forward vault link in ${x.slug} (${x.releaseAt}) -> ${relSlug} (${target.releaseAt})`);
    }
  }
}

// Check daily drip uniformity (no spikes > 2/day in vault)
const vaultPerDay = new Map();
for (const x of vault) {
  vaultPerDay.set(x.releaseAt, (vaultPerDay.get(x.releaseAt) || 0) + 1);
}
for (const [day, cnt] of vaultPerDay.entries()) {
  if (cnt > 2) errors.push(`Vault spike on ${day}: ${cnt} articles`);
}

const subtypeCounts = trans.reduce((acc, x) => {
  acc[x.transactionalSubtype] = (acc[x.transactionalSubtype] || 0) + 1;
  return acc;
}, {});

console.log("=== SEO PLAN AUDIT (QueRuedasParaPatines.com) ===");
console.log(`Total: ${plan.length} (${trans.length} transactional, ${info.length} informational)`);
console.log(`Subtypes:`, subtypeCounts);
console.log(`Day-1 indexed: ${indexed.length} (20%) | Vault: ${vault.length} (80%) | Images: ${imgItems.length}`);
console.log(`Vault release span: ${[...vaultPerDay.keys()].sort()[0]} -> ${[...vaultPerDay.keys()].sort().pop()} (${vaultPerDay.size} days)`);

if (errors.length > 0) {
  console.error(`\nFAILED (${errors.length} errors):`);
  for (const e of errors.slice(0, 40)) console.error("  -", e);
  process.exit(1);
}
console.log("SEO PLAN AUDIT PASSED — 0 errors, 0 cannibalization, 0 forward vault links.");
