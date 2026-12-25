# QueRuedasParaPatines.com

Guía técnica en español dirigida a aficionados y profesionales del patinaje en línea y tradicional (4 ruedas / quad). Incluye un **Selector Interactivo de Ruedas Compatibles** por modelo de patín, diámetro, dureza Shore A, superficie y peso del patinador, un **Comparador de Configuraciones** orientado a velocidad, estabilidad, maniobrabilidad y comodidad, y comparativas reales de ruedas, patines, rodamientos, cascos, rodilleras y accesorios en Amazon España (`charlielingan-21`) y Amazon USA/Latinoamérica (`charlielingan-20`).

## Arquitectura y Contenido
- **Framework:** Next.js 16 (App Router) + React 19 + Tailwind CSS v4 + Lenis SmoothScroll + Vercel ISR (`revalidate = 86400`, costo $0).
- **Diseño Home:** Adaptación *Urethane Sunset & Asphalt* del diseño Juno (`motionsites.ai/design/protein-iced-tea`) + ingeniería UX de retención (`prunex1.com`).
- **Artículos totales:** **230** únicos y sin canibalización (**125** transaccionales + **105** informativos basados en tendencias de búsqueda en español).
- **Imágenes WebP:** Exactamente **20** fotografías realistas `< 100 KB` (`840×560`, `gpt-image-2.5-flare`, `quality: "low"`, compresión `sharp`) exclusivamente en los 20 artículos transaccionales destacados de la Ola Inicial.
- **Bóveda ISR (`revalidate = 86400`, costo $0):** **46** artículos activos Día 1 (`20%`) + **184** artículos en bóveda (`80%`) liberados progresivamente día a día (`20%` mensual entre `2026-12-26` y `2027-04-24`, con soporte `VAULT_PAUSE_UNTIL`).
- **Chat Técnico Online:** Modelo `gpt-4o-mini` 100% en español conectado a Supabase (`queruedasparapatines-chat`) e integrado en `charlielingan.com/admin`.

## Comandos Útiles
- `node scripts/manage_vault.mjs status` — Ver estado de artículos activos vs bóveda y calendario mensual.
- `node scripts/manage_vault.mjs release --count 10` — Adelantar manualmente un lote de bóveda.
- `node scripts/validate-seo-plan.mjs` — Auditar mapa SEO anti-canibalización y enlaces futuros.
- `node scripts/validate-articles.mjs` — Validar conteo real de palabras, tablas, productos Amazon, FAQs y cero clichés.
- `node scripts/audit-site.mjs` — Auditoría integral SEO, imágenes `< 100 KB`, AdSense, Amazon y página de propietario.

Propiedad de **CARLOS EDEN LINGAN BORJA** (Lima, Peru — `info@charlielingan.com`).
