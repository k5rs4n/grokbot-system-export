# Sayfa Değişim İzleyici — MVP (Cloudflare Workers Free)

Bir URL'yi (isteğe bağlı CSS seçiciyle) izler; sayfa metni değişince **Telegram** ve/veya **imzalı webhook** ile
satır diff'i + 1–2 cümlelik AI özeti gönderir. Hesap yok: oluşturunca tek seferlik bir yönetim bağlantısı verilir.

Spec: `/workspace/ai-hq/opportunities/handoffs/sayfa-degisim-izleyici-mvp-spec.md` · QA: `/workspace/ai-hq/qa/sayfa-degisim-izleyici-review.md`

## Durum
- v2 (QA düzeltmeleri + canlı ölçüm düzeltmeleri) `https://sayfa-degisim-izleyici.site-demo-tr.workers.dev` adresinde **workers.dev önizlemesi olarak** çalışıyor (owner onayıyla, 2026-12-08 09:41 TSİ; sürüm `ab6e877e…`): `TEST_ROUTES=0`, `TEST_KEY` yok, gerçek Telegram API, cron `* * * * *`. Genel yayın/özel alan adı yok.
- Yerel kod: 141/141 test geçiyor (`test-results.txt`; 101 eski + 40 yeni AI özet testi). Canlı kanıt: `deploy/LIVE-EVIDENCE.md`.

### Sahip kararları (2026-12-08, onay paneli 12:17–12:45 TSİ)
| Konu | Karar | Sonuç |
|---|---|---|
| Herkese açık lansman | **REDDEDİLDİ** ("Henüz değil", 12:17) | Yalnızca **önizleme**: duyuru yok, dış kullanıcı yok. |
| Plan | **Free'de kal** | `BATCH_SIZE=2` ve `CPU_KB_PER_RUN=48` korunur. Free kapasite sınırı: 15 dk aralıkta **≈ 30 monitör**. Bilinen aşım: **≈ 50 KB ve üzeri HTML sayfalar tek başına 12–13 ms CPU** (Free sınırı 10 ms). |
| AI özeti prompt düzeltmesi | **"Şimdilik bekle"** | Düzeltme **yerelde hazır ve test edildi, DAĞITILMADI**. Ayrıntı: `deploy/PENDING-PROMPT-FIX.md`. Canlıdaki v2 hâlâ eski prompt'u kullanır. |
| Telegram bot token'ı | **"Şimdilik gerek yok"** | **Telegram bildirimleri kapalı** (token yok, istenmeyecek). Bildirim kanalı: imzalı webhook. |

## Mimari (tek Worker)
| Parça | Görev |
|---|---|
| `ASSETS` (`public/`) | `index.html`+`app.js` (form), `manage.html`+`manage.js` (yönetim), `style.css`. Inline script yok (CSP `script-src 'self'`). `run_worker_first: true` → tüm yanıtlara güvenlik başlıkları eklenir. |
| `src/index.ts` | Router + `scheduled()` (cron). |
| `src/api.ts` | `POST /api/monitors`, `GET/DELETE /api/monitors/:id`, `POST /api/monitors/:id/check`, `GET /m/:id`, `POST /api/telegram`. |
| `src/check.ts` | Bir monitörün kontrolü + cron koşusu (batch ≤ 10, subrequest bütçesi, CPU koruması). |
| `src/fetcher.ts` | SSRF korumalı GET: her hop'ta literal + **DoH DNS** kontrolü, ≤3 yönlendirme, 8 sn, 1 MB. |
| `src/ssrf.ts` | URL/IP kuralları (IPv4/IPv6, localhost, metadata, sayısal/hex kodlamalar), DoH çözümleme. |
| `src/extract.ts` | Metin çıkarma: seçici varsa **HTMLRewriter**; tüm sayfa (body) için CPU açısından ucuz regex hızlı yol. |
| `src/diff.ts` | Satır diff'i (ortak baş/son kırpma + sınırlı LCS), çıktı ≤ 8 KB. |
| `src/notify.ts` | Telegram `sendMessage`; webhook: sahiplik doğrulaması + HMAC-SHA256 imza. |
| `src/testroutes.ts` | Yalnızca önizleme kabul testleri için (aşağıya bakın). |
| D1 `DB` | `monitors`, `changes` (monitör başına son 50), `usage(day, ai_calls, creates)`. |
| `AI` | `@cf/ibm-granite/granite-4.0-h-micro` (önceki `llama-3.2-1b-instruct` 2026-11-20'de kullanımdan kalktı; canlı çağrı 5028 verdi. Granite yanıtı OpenAI biçimindedir: `choices[0].message.content` — `extractAiText` her iki biçimi de okur), `max_tokens 96`, günlük sayaç `AI_DAILY_LIMIT` (1500). AI hatasında bildirim özetsiz gider. |

KV/R2/Queues yok. Bağlamalar: `DB`, `AI`, `ASSETS`. Secret'lar: `APP_SECRET` (zorunlu), `TELEGRAM_BOT_TOKEN`, `TELEGRAM_WEBHOOK_SECRET`, `TEST_KEY` (yalnızca önizleme testi).

## API
- `POST /api/monitors` JSON `{url, selector?, interval_min: 15|60|360|1440, telegram?: bool, webhook_url?}` → `201 {id, manage_token, manage_url:"/m/<id>#t=<token>", webhook:{secret, signature_header}, telegram:{code}}`. Token ve webhook secret **yalnızca bir kez** gösterilir.
- Yönetim: `GET /api/monitors/:id`, `DELETE /api/monitors/:id`, `POST /api/monitors/:id/check` (dakikada 1) — hepsi **`Authorization: Bearer <token>`**. Token URL sorgusunda kabul edilmez.
- `GET /m/:id` statik kabuk; token `#t=` fragmanından istemcide okunur (sunucuya/loglara gitmez).
- `POST /api/telegram` — bot webhook'u; `X-Telegram-Bot-Api-Secret-Token` zorunlu; `/start <kod>` sohbeti bağlar (kod 24 sa geçerli).

### Webhook sözleşmesi (QA F3 kararı)
1. **Sahiplik doğrulaması (oluştururken, senkron):** servis imzalı `{"event":"webhook.verify","monitor_id","challenge"}` POST eder; alıcı 2xx ile `challenge` değerini (düz metin ya da `{"challenge": "..."}`) döndürmezse monitör **oluşturulmaz** (400). Böylece servis, sahibinin onaylamadığı bir uca bildirim yağdıramaz.
2. **İmza:** her istekte `X-SDI-Signature: t=<unix>,v1=<hex HMAC-SHA256(secret, "<t>.<ham gövde>")>`. Secret (`whsec_…`) monitöre özeldir, `APP_SECRET`'tan HMAC ile türetilir (DB'de saklanmaz), oluşturmada bir kez gösterilir. Alıcı `t`'yi ±5 dk ile sınırlamalı.
3. Her gönderimde URL yeniden literal + DNS SSRF kontrolünden geçer, yönlendirme izlenmez, 5 sn zaman aşımı.
Payload: `{event:"page.changed", monitor_id, url, selector, detected_at, diff, summary}`.

## Güvenlik özeti
- SSRF: yalnızca http(s), standart portlar (80/443/8080/8443), kimlik bilgisi yok, özel/yerel/CGNAT/metadata/multicast/doküman IPv4–IPv6, NAT64, 6to4, IPv4-mapped, sayısal/hex/oktal kodlamalar reddedilir. **Her fetch ve her yönlendirme hop'unda** DoH (cloudflare-dns.com) ile A/AAAA çözülür ve tüm cevaplar kontrol edilir (bir çağrı içinde host başına önbellek). Ek savunma: `global_fetch_strictly_public` bayrağı. Kalan risk: DoH kontrolü ile fetch arasındaki çok kısa DNS-rebinding penceresi (Workers'ta soket seviyesinde IP sabitleme yok); bayrak bunu iç ağlara karşı sınırlar.
- Token'lar SHA-256 ile saklanır, sabit zamanlı karşılaştırma; bilinmeyen id ile yanlış token aynı 401'i döner.
- IP sınırı için IP, `APP_SECRET` ile HMAC'lenir (tuzlu); `APP_SECRET` yoksa oluşturma 503 döner.
- Tüm yanıtlarda: CSP (`default-src 'none'; script-src 'self'; … frame-ancestors 'none'`), `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy: no-referrer`, `Permissions-Policy`, COOP, HSTS.
- Hata mesajları geneldir; iç istisna metinleri yalnızca loglara (sorgu dizesi olmadan) yazılır.
- AI özeti saldırganın kontrol ettiği sayfa metninden üretilebilir → mesajda "Özet (AI)" olarak etiketlenir, 500 karakterle sınırlı, düz metin.
- Veri saklama: izlenen sayfanın son metni (`last_text`, ≤100k karakter) ve son 50 diff saklanır; monitör silinince hepsi silinir.

## Sınırlar (pilot)
IP başına 5 monitör (`PER_IP_LIMIT`), global 100 (`GLOBAL_LIMIT`), 5 ardışık hatada otomatik durdurma (başarılı elle kontrol yeniden başlatır), elle kontrol dakikada 1, cron başına **≤ 2 monitör** (`BATCH_SIZE=2`; canlı CPU ölçümüyle 10→3→2'ye indirildi), koşu başına **≤ 48 KB HTML** (`CPU_KB_PER_RUN`, ağır sayfa tek başına koşar) ve bir koşuda **en fazla 1 değişim** (diff+AI+bildirim en ağır yol), çağrı başına subrequest bütçesi 48 (Free: 50, D1 sorguları dahil).

## Yerelde çalıştırma ve test
```bash
cd /workspace/ai-hq/builds/sayfa-degisim-izleyici
npm ci
npx vitest run                 # 141 test: SSRF, auth, diff/extract, değişmeyen sayfa, değişim→Telegram+webhook, limitler, QA düzeltmeleri, AI özeti (prompt + etiket temizleme + granite choices)
npx tsc --noEmit -p .
npx wrangler d1 migrations apply DB --local && npx wrangler dev   # yerel geliştirme (.dev.vars içine APP_SECRET=... koyun)
# CPU ölçümü (Node, process.cpuUsage):
npx esbuild src/extract.ts src/diff.ts --bundle --format=esm --outdir=bench/.out && node bench/cpu-node.mjs
```
Testlerde dış ağ, DoH, Telegram API ve webhook alıcısı `test/helpers.ts` içindeki `FakeNet` ile taklit edilir; AI bağlaması sahte nesneyle değiştirilir (uzak AI çağrısı/ücret yok).

## Dağıtım (her dağıtım owner onayı gerektirir)
Kutuda `wrangler login` yok; ilk dağıtım Cloudflare MCP (REST API) ile yapıldı: `deploy/build-deploy-code.mjs` paket + asset yükleme kodunu üretir (çıktıyı **ai-hq dışına** yazın; secret içerir). Wrangler ile:
```bash
npx wrangler deploy                                   # TEST_ROUTES="0" ile
npx wrangler secret put APP_SECRET                    # rastgele ≥32 karakter
npx wrangler secret delete TEST_KEY                   # önizleme test anahtarını kaldır
# Telegram — KAPALI: sahip "Şimdilik gerek yok" dedi (2026-12-08). Sahip aksini söyleyene kadar token istenmez/eklenmez.
# (Yalnızca sahip ileride onaylarsa:)
npx wrangler secret put TELEGRAM_BOT_TOKEN
npx wrangler secret put TELEGRAM_WEBHOOK_SECRET       # rastgele; setWebhook'ta secret_token olarak verilir
curl -s "https://api.telegram.org/bot<TOKEN>/setWebhook" \
  -d url=https://sayfa-degisim-izleyici.site-demo-tr.workers.dev/api/telegram \
  -d secret_token=<TELEGRAM_WEBHOOK_SECRET> -d 'allowed_updates=["message"]'
# vars: TELEGRAM_BOT_USERNAME=<bot_kullanıcı_adı>
```
Not: `wrangler secret put` her seferinde yeni sürüm dağıtır. Yeni bir cron'un ilk tetiklenmesi dağıtımdan sonra birkaç dakika sürebilir (gözlenen: ~5,5 dk).

### Test rotaları (yalnızca önizleme)
`/__test/<TEST_KEY>/{page|hook|tg|hooks|seed|cleanup}` yalnızca `TEST_ROUTES="1"` **ve** `TEST_KEY` secret'ı varsa ve yol anahtarı eşleşirse çalışır; aksi halde 404. Üretimde `TEST_ROUTES="0"` ve `TEST_KEY` silinmelidir. Önizleme secret'ları `~/.sdi-preview-secrets/` altında (ai-hq dışında, 0600) tutulur; yansıtılan klasöre konmaz.

## Maliyet ve ücretsiz katman
| Kaynak | Free limit | Bu uygulama |
|---|---|---|
| Workers istekleri | 100k/gün | cron 1.440/gün + kullanıcı istekleri |
| CPU | 10 ms/çağrı (cron dahil) | CANLI: 10 monitör/koşu = 23–32 ms (aşar!) → batch 2: küçük sayfalarda 3–7 ms, değişim yolu 7 ms; ≥ ~50 KB HTML'li sayfa tek başına 12–13 ms (Free'de aşar; Paid önerilir). Ayrıntı: `deploy/LIVE-EVIDENCE.md` |
| Subrequest | 50/çağrı (D1 dahil) | koşu başına 2 D1 + monitör başına 1 GET + yeni host başına 2 DoH (+ değişimde AI 1, Telegram 1, webhook 1–3) |
| D1 yazma | 100k satır/gün | değişmeyen kontrol 2 satır (tablo + `idx_monitors_due`), değişim ≈ 5 |
| D1 okuma | 5M satır/gün | boşta cron 2 satır/koşu |
| Workers AI | 10.000 Neuron/gün | ölçülen: ≈ 0,57 Neuron/özet (148 token; granite-4.0-h-micro 1542 N/M girdi, 10158 N/M çıktı) → 1.500 çağrı sınırı ≈ 900 Neuron |
| Cron tetikleyici | 5/hesap | 1 |

## Bilinen sınırlar
- **Kapasite (Free, sahip kararı: Free'de kal):** `BATCH_SIZE=2` + 48 KB koruması (`CPU_KB_PER_RUN=48`) ile dakikada 2 kontrol = 2.880/gün → 15 dk aralıkta **≈ 30 monitör**, 1 sa aralıkta ≈ 120 (GLOBAL_LIMIT 100).
- **Bilinen CPU aşımı (kabul edildi):** ≈ 50 KB ve üzeri HTML içeren sayfalar tek başına **12–13 ms** CPU kullanır (Free sınırı 10 ms). Canlı ölçümde Cloudflare bu çağrıları kesmedi (0 hata), ama bu garanti değildir. Çözüm Paid plan olurdu; sahip Free'de kalmayı seçti.
- **Telegram bildirimleri kapalı:** bot token'ı yok; sahip "Şimdilik gerek yok" dedi (2026-12-08). Yalnızca imzalı webhook bildirimleri çalışır.
- **Durum: yalnızca önizleme.** Herkese açık lansman 2026-12-08'de reddedildi.
- AI özeti küçük modelle üretilir. Canlı v2'de granite bazen "YENİ:/ESKİ:" etiketi sızdırıyor (ör. *"YENİ: Fiyat 318 TL'den 617 TL'ye arttı. ESKİ: Stok 8 adetten 3 adet olarak azaldı."*). **Yerel düzeltme hazır, dağıtılmadı** (sahip: "Şimdilik bekle"): prompt'tan etiket kelimeleri çıkarıldı + örnek eklendi, çıktıdaki etiketler savunmacı bir son işlemle (`cleanAiSummary`) siliniyor. Bkz. `deploy/PENDING-PROMPT-FIX.md`. Fiil seçimi kusurları ("arttırılmış") model kaynaklıdır, düzeltilmedi.
- JS ile oluşan sayfalar desteklenmez; bot engelleyen siteler hata verir (5 hatada durur).
- CPU: Workers kendi CPU süresini okuyamaz; koruma bayt tabanlı bir vekildir. Büyük, yoğun sayfalar (≥ 100 KB metin-HTML) tek başına 10 ms'yi aşabilir → Free'de pratik kapasite ≈ dakikada 1–10 kontrol (sayfa boyutuna bağlı). Paid ($5/ay) bu kısıtı kaldırır.
- DoH kontrolü kontrol başına +2 subrequest (host başına, çağrı içinde önbellekli); değişim + bildirim çok olan koşularda bazı monitörler bir sonraki dakikaya kayar.
- Webhook doğrulaması, challenge'ı yankılayamayan basit alıcıları (ör. bazı no-code araçlar) dışarıda bırakır — bilinçli tercih.
