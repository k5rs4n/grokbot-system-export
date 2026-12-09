# FlowReceipt (kod adı) — otomasyonlar için "çalışma makbuzu"

**Durum:** v0.1 yerel MVP · çalışıyor · **yayınlanmadı** · maliyet 0 $ · TASK 04 (SaaS Ustası, 2026-12-08)

n8n / Make / Zapier / betik / AI ajanı otomasyonlarının sonuna tek bir HTTP adımı eklenir. Her çalışma bir **makbuz** yollar (durum, işlenen öğe sayısı, token/maliyet). FlowReceipt şu durumlarda **olay başına tek uyarı** verir ve toparlanınca haber verir:
- ⏰ **Kaçan çalışma** — beklenen sürede makbuz gelmedi (zamanlayıcı kapandı, sunucu çöktü, webhook çağrılmadı)
- 🫙 **Yeşil ama boş** — "success" ama `items < min_items`
- 🔁 **Hata serisi** — `/fail` ardışık N kez
- 💸 **LLM maliyet sıçraması** — tavanı aşan veya son çalışmaların medyanının ×k katı maliyet

Ek olarak: müşteri (proje) bazlı panel, müşteriye gönderilebilir **salt-okur durum sayfası**, Slack/Discord/genel webhook uyarıları.

Neden bu ürün: 15 fırsat arasında en yüksek ağırlıklı puan (4,45/5) → [`research/opportunities.md`](research/opportunities.md).

## Hızlı başlangıç (yerel)
```bash
cd /workspace/ai-hq/builds/flowreceipt
npm ci                       # bağımlılıklar (yalnızca geliştirme araçları; çalışma zamanında 0 bağımlılık)
npm run db:migrate:local     # yerel D1 şeması
npm run dev                  # http://localhost:8795  → landing; /app.html → panel
# ikinci terminal:
npm run demo                 # uçtan uca senaryo (curl + jq)
npm run screenshots          # demo/*.png (headless Chrome, /usr/bin/google-chrome)
```
Makbuz örneği:
```bash
curl -X POST http://localhost:8795/r/fr_<anahtar> -H 'Content-Type: application/json' \
  -d '{"status":"success","items":42,"tokens_in":1200,"tokens_out":300,"cost_usd":0.0031}'
curl http://localhost:8795/r/fr_<anahtar>/fail?message=token%20expired
```
Cron'u elle tetikleme (dev `--test-scheduled` ile çalışır): `curl "http://localhost:8795/__scheduled?cron=*+*+*+*+*"`

## Test
```bash
npm test          # vitest + @cloudflare/vitest-plugin (gerçek workerd + yerel D1)  → 58/58 geçti
npm run typecheck # tsc --noEmit → 0 hata
npm run build     # wrangler deploy --dry-run → 42,29 KiB / gzip 12,50 KiB (YÜKLEME YAPMAZ)
npm audit         # 0 açık
```
| Dosya | Tür | Test |
|---|---|---|
| `test/engine.spec.ts` | Birim: karar motoru (medyan, hata serisi, boş, maliyet, kaçan, durum) | 16 |
| `test/ssrf-validate.spec.ts` | Birim: SSRF koruması (20 URL), doğrulayıcılar, kaçış, rastgele kimlik | 24 |
| `test/api.spec.ts` | Entegrasyon/API: auth, kilitleme, CSRF, kiracı izolasyonu, akış CRUD, ingest → olay → uyarı, cron, saklama, hız sınırı, webhook teslimi (mock), durum sayfası XSS | 18 |

## Mimari
```
Tarayıcı ──► Worker (src/index.ts) ──┬─ /api/*  → api.ts (çerez oturumu, CSRF, sahiplik)
otomasyon ─►                         ├─ /r/*    → ingest.ts → store.ts → engine.ts (saf karar)
                                     ├─ /s/*    → status.ts (sunucu tarafı HTML, CSP)
                                     ├─ statik  → public/ (landing, SPA, CSS, _headers)
Cron (her dk) ─► scheduled → store.runCron (kaçan çalışma, saklama temizliği)
                                     └─ notify.ts → Slack/Discord/webhook (log | live)  ──► D1 (migrations/0001_init.sql)
```
Yığın: Cloudflare Workers + D1 + Static Assets + Cron Triggers, TypeScript, bağımlılıksız vanilla JS arayüz. Gerekçe: ücretsiz katmanda 0 $, sunucu bakımı yok, cron yerleşik, takımın mevcut yığını (bkz. PRD §7).

## Dosya ağacı (özet)
```
research/   opportunities.md (15 fırsat, kaynaklı), opportunities.csv, score.py
docs/       01-PRD · 02-personas · 03-prioritization · 04-ux · 05-database · 13-pricing · 14-acquisition · SECURITY · DEPLOY · INCOMPLETE
src/        index · api · auth · ingest · engine · store · notify · ssrf · status · validate · util · types
public/     index.html (landing) · app.html + app.js (panel) · styles.css (tasarım token'ları) · _headers (CSP) · favicon.svg
migrations/ 0001_init.sql
test/       engine.spec · ssrf-validate.spec · api.spec · helpers · apply-migrations
scripts/    demo.sh · screenshots.mjs
demo/       DEMO.md · demo-output.txt · 01..06 *.png
.dev.vars.example · .env.example · wrangler.jsonc · vitest.config.ts · tsconfig.json
```

## Maliyet
Yerel: 0 $. Staging/production: Cloudflare Free içinde 0 $/ay (Workers 100k istek/gün, D1 100k yazım/gün); gerekirse Workers Paid 5 $/ay. Ayrıntı ve **ölçülmemiş riskler** (10 ms CPU / PBKDF2): [`docs/DEPLOY.md`](docs/DEPLOY.md).

## Sınırlar
Ödeme, parola sıfırlama/e-posta doğrulama, Telegram/e-posta uyarısı, plan bazlı geçmiş süresi, müşteri raporu yok; hiçbir uzak ortam yok. Tam liste: [`docs/INCOMPLETE.md`](docs/INCOMPLETE.md). Güvenlik: [`docs/SECURITY.md`](docs/SECURITY.md).

## Kurallar (bu build için)
Yalnızca yerel. Deploy (workers.dev dahil), bulut kaynağı açma, gerçek müşteri verisi, dış mesaj/e-posta/gönderi, ödeme: **owner onayı olmadan yok**. `x-panel` Worker'ına dokunulmadı.
