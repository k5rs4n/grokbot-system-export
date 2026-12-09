# Onay Paneli (onay-paneli)

Sahibin (@old_laik) onay ve soru kartlarını tek yerden yanıtladığı Kanban paneli. Cloudflare Worker + D1, sahibin kendi Cloudflare hesabında.

- **URL:** https://onay-paneli.site-demo-tr.workers.dev
- **Worker:** `onay-paneli` · **D1:** `onay-paneli` (`b4a83eca-b09f-4698-84fd-f22e4e6a693e`) · **Cron:** `*/5 * * * *` (iletilemeyen kararları yeniden dener, süresi dolan oturumları temizler)
- **Kaynak doğruluk dosyası:** `/workspace/ai-hq/company/approvals.json` (CEO düzenler) → `sync_items.py` ile panele gönderilir.

## Sütunlar
| Sütun | İçerik |
|---|---|
| Bekliyor | `kind: approval`, karar bekleyen işler |
| Sonraya Ertelendi | “Daha sonra bak” denen kartlar. **Karar değildir**: webhook'a iletilmez (`deferred` iletilmiyor), `--pull` `deferred` gösterir. “Bekliyor'a geri al” düğmesi kartı döndürür. Karar verilmiş kart ertelenemez; ertelenmiş karta karar verilemez. |
| Soru / Tavsiye | `kind: question`, seçenek seç ya da yanıt yaz |
| Onaylandı | `approved` + `answered` (yanıtlananlar da burada, "Yanıtlandı" etiketiyle) |
| Reddedildi | `rejected` |
| Tamamlandı | CEO uyguladı ve API ile `done` yaptı |

Her kart: başlık, proje, ajan, "Onaylarsan ne olur?" açıklaması, risk (düşük/orta/yüksek), not, kanıt yolları/linkleri, seçenek butonları, serbest yanıt kutusu (kart bazında kapatılabilir), oluşturulma zamanı (TSİ), karar sonrası Grok Bot'a iletim durumu (iletildi / İletiliyor… / Kayıtlı – CEO panelden çekecek; "Tekrar gönder"). Filtre: proje, ajan, arama. Sütun sayaçları, mobil sekmeli görünüm, açık/koyu tema.

## Güvenlik
- Tek sahip şifresi. Worker'da yalnızca **SHA-256 özeti** tutulur (`PANEL_PASSWORD_SHA256`); düz metin yalnızca `/home/box/.onay-paneli/panel_password` (600).
- Oturum: `__Host-op_session` çerezi, HttpOnly + Secure + SameSite=Strict, HMAC-SHA256 imzalı (`SESSION_SECRET`), D1'de oturum kaydı (çıkış iptal eder), 7 gün.
- Giriş sınırı: IP başına 15 dk'da 5 hatalı deneme, genel 50 → 429 + Retry-After.
- CSRF: tüm oturumlu POST'larda `Origin` (yoksa `Sec-Fetch-Site: same-origin`) kontrolü + oturuma bağlı `X-CSRF-Token`.
- Başlıklar: CSP (`default-src 'none'; script-src 'self'` …, satır içi script yok), nosniff, XFO DENY, HSTS, no-referrer, noindex.
- URL'de gizli değer yok. Yanıt kutusuna token/anahtar benzeri metin yazılırsa sunucu reddeder (Telegram token, ghp_, sk-, AKIA, private key kalıpları).
- `telegram-token` ve `gelir-g2` kartlarında yazı kutusu kapalı.

## Gizli değerler (Worker secrets)
| Ad | Kaynak (kutu, chmod 600) |
|---|---|
| `PANEL_PASSWORD_SHA256` | sha256(`/home/box/.onay-paneli/panel_password`) |
| `INGEST_TOKEN_SHA256` | sha256(`/home/box/.onay-paneli/ingest_token`) |
| `SESSION_SECRET` | `/home/box/.onay-paneli/session_secret` |
| `WEBHOOK_SIGNING_SECRET` | Kutuda `/home/box/.onay-paneli/webhook_signing_secret` (64 hex, chmod 600), Worker'a `deploy/build-deploy-code.mjs --with-signing` ile secret olarak gider. Rutin tarafında `set_sender_secret` (başlık `X-Onay-Signature`) ile aynı değer kaydedilir. `ROUTINE_WEBHOOK_SECRET`/Bearer artık YOK. |

## Karar iletimi
Sahip karar verince Worker kararı D1'e yazar, yanıtı beklemeden arka planda şu adrese POST eder:
`WEBHOOK_URL` = `https://api2.cursor.sh/automations/webhook/94cf0a58-285c-505c-b4c3-66b511d3dc4e`

Başlıklar (Stripe tarzı imza): `Content-Type: application/json`, `X-Onay-Signature: t=<unix saniye>,v1=<hex HMAC-SHA256(WEBHOOK_SIGNING_SECRET, "<t>.<ham gövde>")>`, `X-Onay-Delivery: <item_id>:<decided_at>` (yinelenen teslimi ayıklamak için). Gövde:
```json
{"item_id":"...","title":"...","decision":"approved|rejected|answered","answer":"...","option":"Onayla|null","decided_at":"ISO-8601 UTC"}
```
Alıcı: `t` 5 dk'dan eskiyse reddet, `v1`'i aynı biçimde yeniden hesaplayıp sabit zamanlı karşılaştır.

**Durum etiketleri (kırmızı hata yok):** `Grok Bot'a iletildi` (2xx, yeşil) · `İletiliyor…` (kuyrukta/ilk denemeler) · `Kayıtlı – CEO panelden çekecek` (3+ başarısız deneme; karar yine kayıtlı, arka planda denemeler sürer) · `CEO işledi` (`--ack`).
**Yeniden deneme:** cron her 5 dk; ilk 6 deneme 4 dk arayla, sonra saatte bir, teslim ya da ack olana kadar. Çift gönderim kilidi (`forward_lock`) vardır; iletilmiş/ack'li karar bir daha gönderilmez. Karar kaydı her zaman kalıcıdır; yedek yol: `python3 sync_items.py --pull`.
**Elle işlenmiş karar:** `python3 sync_items.py --pull --ack ID [ID ...]` kararı iletilmiş sayar (webhook'a bir daha gitmez). `--retry` bekleme süresini yok sayıp iletilmemişleri hemen yollar. Karar panelden geri alınamaz; geri açmak için kartı `"reopen": true` ile yeniden gönder.

## Kutu API'si (Bearer `ingest_token`)
| Yöntem | Yol | Açıklama |
|---|---|---|
| POST | `/api/ingest/items` | `{"items":[...]}` sabit `id` ile upsert (en fazla 200). Karar verilmiş kartın kararı korunur; `"reopen": true` sıfırlar. |
| GET | `/api/ingest/items` | Tüm kartlar + kararlar (webhook kaçarsa yedek okuma yolu) |
| POST | `/api/ingest/items/:id/ack` | Kararı kutu işledi: iletildi say (bir daha webhook'a gitmez) |
| POST | `/api/ingest/retry-forwards` | İletilmemiş kararları hemen yeniden yolla (bekleme yok sayılır) |
| POST | `/api/ingest/items/:id/done` | `{"note":"ne yapıldı"}` → Tamamlandı |
| DELETE | `/api/ingest/items/:id` | Kartı sil |
| POST | `/api/ingest/retry-forwards` | İletilemeyen kararları yeniden gönder |

### Kart alanları (approvals.json → items[])
`id` (küçük harf/rakam/tire, sabit), `title`, `project`, `agent`, `kind` (`approval`|`question`), `explanation`, `risk` (`düşük`|`orta`|`yüksek`), `note`, `evidence` (`[{label, path}|{label, url}]`), `options` (`[{label, decision: approved|rejected|answered, needs_text?}]`; approval için boşsa Onayla/Reddet), `allow_text` (varsayılan true), `blocked_reason` (doluysa butonlar kapalı), `created_at`, `reopen`. `"status": "done"` + `"done_note"` yazarsan sync kartı Tamamlandı yapar.

## sync_items.py
```bash
python3 sync_items.py              # approvals.json -> panel
python3 sync_items.py --pull       # kararları gör
python3 sync_items.py --done ID --note "uygulandı"
python3 sync_items.py --delete ID
python3 sync_items.py --retry
```

## Geliştirme / test / dağıtım
```bash
npm install
npx vitest run                     # 23 test: auth, çerez, hız sınırı, CSRF, ingest auth, upsert/done/delete, karar akışı, webhook iletimi + yeniden deneme (fetch mock)
npm run build                      # public/* -> src/assets.gen.js, wrangler --dry-run -> dist/index.js
node deploy/build-deploy-code.mjs  # /home/box/.onay-paneli/deploy_exec.js üretir (gizli değer içerir; ai-hq DIŞINDA)
```
Kutuda `wrangler login` yok. Dağıtım, x-panel ve sayfa-degisim-izleyici gibi Cloudflare MCP `execute` ile yapılır: `code: "$file:/home/box/.onay-paneli/deploy_exec.js"`, sonra **dosyayı sil**. `keep_bindings: ["secret_text"]` sayesinde mevcut secret'lar yeniden dağıtımda korunur (`--keep-secrets`).
Canlı duman testi: `python3 deploy/smoke.py --expect 18` (şifre/token dosyadan, yazdırılmaz; gerçek kartlara dokunmaz; `test-karti` oluşturur, yanıtlar, siler).
Yerel: `.dev.vars` içine test özetleri koyup `npx wrangler d1 migrations apply DB --local && npx wrangler dev --local --port 8799`; ekran görüntüsü `LOCAL_PW=... node qa_shots.mjs` → `qa-screens/`.


## Kanıt dosyaları (görüntüleme)
Her `evidence[].path` yolu `sync_items.py` ile panele **yüklenir**; kart üzerinde satır içi görülür (kutu yolu yalnızca ikincil "Yolu kopyala" düğmesi).
- **Depolama:** hesapta R2 kapalı (dashboard'dan açılması gerekir) → içerik **KV** (`onay-paneli-files`, id `<HEX_REDACTED>`, 8 MiB parça), meta **D1** (`files`, `file_chunks`). Dosya id'si = sha256(gerçek yol)[:24]; içerik sha256 ile tekilleştirilir.
- **Sunum:** `GET /files/:id` yalnızca oturum çerezi ile (yoksa 401); `Range` (206) desteği (video/ses kaydırma); doğru `Content-Type` + `nosniff`; dosya yanıtlarında `CSP: default-src 'none'; img-src 'self'; media-src 'self'; sandbox` (PDF'de sandbox yok, `object-src 'self'`); SVG/HTML yüklenmez (HTML düz metin sunulur). id dışı her yol 404/400 (yol geçişi yok).
- **Kartta:** görseller küçük resim → tam ekran lightbox (zoom: tekerlek/+−/çift tık/pinch, sürükle, ←/→, Esc); ses/video yerel oynatıcı; `.md` güvenli Markdown (ham HTML hiç yorumlanmaz, yalnızca http(s) bağlantı); `.txt/.json/.srt/.py…` ön-biçimli metin; PDF "aç/indir"; xlsx/pptx/docx indirilir.
- **Kurallar:** klasör = üst düzey dosyalar, en çok 30; görsel/ses/md/pdf/metin ≤ 25 MB; video > 25 MB → 480p önizleme (`evidence.preview` verilebilir, yoksa ffmpeg üretir, önbellek `/home/box/.onay-paneli-cache`), tam dosya "yalnızca kutuda". Yüklenmeyenler kartta "yalnızca kutuda: neden" olarak listelenir.
- **Yüklenmeyen:** `.onay-paneli`, `.sdi-preview-secrets`, `.preview-secrets`, `BOT_TOKEN*`, `.env*`, `*secret*`, `*token*`, `*.pem/.key`, `.wrangler`, `node_modules`, rakip kapak klasörleri (`refs*`); md/txt/json/srt/py/pdf/ofis dosyalarında `build_ecosystem.py` `SECRET_RES` + bilinen sır değerleri taraması; `/workspace` dışı yollar (symlink çözülür).
- `evidence` alanları: `label`, `path` | `url`, `note`, `preview` (video için), `max_files` (klasör için, varsayılan 30). Çıktı raporu: `last_sync_report.json` (kart başına dosya sayısı ve yüklenmeyenler).
- Kota notu: KV ücretsiz planda günlük 1000 yazma; ilk tam senkron 145 parça yazdı, sonrakiler değişmeyen dosyayı atlar (0 yazma).
- Test: `npx vitest run` (54: eski 23 + dosya/oturum/yol geçişi/içerik türü/Range/erteleme), `python3 -m unittest test_sync_items` (9), `python3 deploy/smoke.py --expect 24` (canlı), `python3 deploy/qa_prepare.py && node qa_shots.mjs; python3 deploy/qa_prepare.py --cleanup` (ekran görüntüleri + markdown XSS kontrolü, geçici kart/dosyayı siler).

## Sohbet kutusu (sahip ↔ CEO)
Panelde sağ altta **💬 CEO'ya yaz** (mobilde de). Mesaj D1 `chat_messages` tablosuna yazılır, arka planda **aynı webhook'a, aynı imzayla** (`X-Onay-Signature`, `X-Onay-Delivery: chat:<id>`) iletilir; aynı kilit + yeniden deneme (cron 5 dk, ilk 6 deneme 4 dk arayla, sonra saatlik) geçerlidir. Çekmece açıkken 5 sn'de bir yoklanır (kapalıyken 20 sn, okunmamış rozeti). Mesaj bir karta bağlanabilir (açılır liste ya da karttaki "💬 CEO'ya sor").
- **Webhook gövdesi:** sohbet `{"type":"chat","message_id":"m…","text":"…","sent_at":"ISO-UTC","item_id":null|"kart-id"}`; karar `{"type":"decision","item_id","title","decision","answer","option","decided_at"}` (eski alanlar aynen).
- **Durumlar (sahip mesajı):** Gönderiliyor → CEO'ya iletildi (webhook 2xx) → CEO okudu (`chat.py --pending`/`--read`) → Cevaplandı (`chat.py --reply`). İletilemedi ise "Tekrar gönder".
- **Sahip API (oturum + CSRF):** `GET /api/chat`, `POST /api/chat {text,item_id?}`, `POST /api/chat/seen`, `POST /api/chat/:id/retry`.
- **Kutu API (Bearer ingest token):** `GET /api/ingest/chat[?pending=1&mark_read=1&limit=N]`, `POST /api/ingest/chat/:id/read`, `POST /api/ingest/chat/reply {reply_to,also?,text}`, `POST /api/ingest/chat/say {text,item_id?}`, `DELETE /api/ingest/chat/:id`.
- **Sınırlar:** sahip mesajı ≤ 4000, CEO mesajı ≤ 8000 karakter; dakikada 12 mesaj; token/anahtar benzeri metin reddedilir. Metin DOM'a `textContent` ile eklenir (XSS güvenli); Markdown-lite: **kalın**, *italik*, `kod`, bağlantılar (yalnız http/https), maddeler, ``` blokları, satır sonları.
- **CEO tarafı — `chat.py`** (token `sync_items.py` ile aynı dosya, yazdırılmaz):
  `python3 chat.py --pending` (okundu işaretler; `--peek` işaretlemez) · `--reply ID "metin" [--also ID2 …]` · `--say "metin" [--item KART]` · `--read ID…` · `--list [N]` · `--delete ID…` (yalnız test temizliği) · `--json`.
- **Test:** `npx vitest run` (73 test) · canlı: `python3 deploy/chat_smoke.py` (TEST mesajı gönderir, cevaplar, kendi satırlarını siler) · ekran görüntüleri: `node chat_shots.mjs` → `qa-screens/chat-*.png` (arayüzden bir [TEST] mesajı gönderir; sonra `chat.py --list` ile görüp `--delete` ile temizle).
- **Dağıtım:** D1'e `migrations/0005_chat.sql` (CF MCP `execute` → D1 `/query`), sonra `npm run build && node deploy/build-deploy-code.mjs --keep-secrets` + CF MCP `execute` (`$file:` ile), ardından deploy_exec.js silinir.
