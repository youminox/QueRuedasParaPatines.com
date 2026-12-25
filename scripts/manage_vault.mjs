#!/usr/bin/env node
/**
 * ISR Vault Management CLI for QueRuedasParaPatines.com
 * Commands:
 *   node scripts/manage_vault.mjs status
 *   node scripts/manage_vault.mjs release --count 10
 */
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const PLAN_PATH = path.join(ROOT, "data", "seo-plan.json");
const ARTICLES_DIR = path.join(ROOT, "src", "content", "articles");

function todayIso() {
  return new Date().toISOString().slice(0, 10);
}

const args = process.argv.slice(2);
const cmd = args[0] || "status";
const plan = JSON.parse(fs.readFileSync(PLAN_PATH, "utf8"));
const today = todayIso();

if (cmd === "status") {
  const active = plan.filter((p) => p.seoStatus === "indexed" || p.releaseAt <= today);
  const inVault = plan.filter((p) => p.seoStatus === "vault" && p.releaseAt > today);
  const completed = plan.filter((p) => p.status === "completed");
  const byMonth = new Map();
  for (const p of inVault) {
    const ym = p.releaseAt.slice(0, 7);
    byMonth.set(ym, (byMonth.get(ym) || 0) + 1);
  }
  console.log("=== BÓVEDA ISR — QueRuedasParaPatines.com ===");
  console.log(`Fecha actual: ${today}`);
  console.log(`Total plan: ${plan.length} | Redactados (completed): ${completed.length}`);
  console.log(`Activos hoy (indexed / liberados): ${active.length} (${((active.length / plan.length) * 100).toFixed(1)}%)`);
  console.log(`En bóveda (vault futuro): ${inVault.length} (${((inVault.length / plan.length) * 100).toFixed(1)}%)`);
  console.log("Calendario mensual restante:");
  for (const [ym, cnt] of [...byMonth.entries()].sort()) {
    console.log(`  - ${ym}: ${cnt} artículos`);
  }
  process.exit(0);
}

if (cmd === "release") {
  const idx = args.indexOf("--count");
  const count = idx >= 0 ? Number(args[idx + 1]) : 5;
  if (!Number.isInteger(count) || count < 1) {
    console.error("Uso: node scripts/manage_vault.mjs release --count <N>");
    process.exit(1);
  }
  const candidates = plan
    .filter((p) => p.seoStatus === "vault" && p.releaseAt > today)
    .sort((a, b) => a.releaseAt.localeCompare(b.releaseAt))
    .slice(0, count);

  for (const item of candidates) {
    item.seoStatus = "indexed";
    item.releaseAt = today;
    const fp = path.join(ARTICLES_DIR, `${item.slug}.json`);
    if (fs.existsSync(fp)) {
      const art = JSON.parse(fs.readFileSync(fp, "utf8"));
      art.seoStatus = "indexed";
      art.releaseAt = today;
      art.publishedAt = today;
      art.updatedAt = today;
      fs.writeFileSync(fp, JSON.stringify(art, null, 2) + "\n", "utf8");
    }
  }

  fs.writeFileSync(
    PLAN_PATH,
    "[\n" + plan.map((x) => "  " + JSON.stringify(x)).join(",\n") + "\n]\n",
    "utf8"
  );
  console.log(`Liberados manualmente ${candidates.length} artículos con fecha ${today}. Ejecuta scripts/rebuild-article-index.mjs para actualizar el índice.`);
  process.exit(0);
}

console.error("Comando no reconocido. Usa: status | release --count N");
process.exit(1);
