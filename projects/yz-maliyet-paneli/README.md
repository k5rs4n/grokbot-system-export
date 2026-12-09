# yz-maliyet-paneli — YZ maliyet tasarrufu panelinin web sürümü

- Canlı: https://yz-maliyet-paneli.site-demo-tr.workers.dev (listelenmemiş: anahtar gerekir, robots.txt Disallow, X-Robots-Tag noindex)
- Kaynak veri: Cursor canvas "YZ maliyet tasarrufu paneli" (canvas_id 9ba09fdc-5402-4880-b07e-584b03e240f4). Diziler: LAST_UPDATED, OFFERS, REPOS, CONTENT, SOURCES, LEGACY_EXPIRES, LEGACY_SAVING, TAB_INFO.
- Depolama: KV `yz-maliyet-paneli` (id 3572ad76…), binding `PANEL`. Anahtarlar: `panel` (güncel veri), `prev` (bir önceki sürüm), `history` (son 60 yükleme: zaman, LAST_UPDATED, sayılar).
- Worker secret'ları: PANEL_ACCESS_KEY (görüntüleme anahtarı), UPDATE_TOKEN (yazma), SESSION_SECRET (çerez imzası), VAULT_KEY (kasa şifreleme anahtarı, 32 bayt hex).
  Yerel kopya: /home/box/.secrets/maliyet_panel.env (chmod 600). Asla yazdırma.

## Erişim
- Kişisel link: `https://yz-maliyet-paneli.site-demo-tr.workers.dev/?k=<PANEL_ACCESS_KEY>` → 30 günlük HttpOnly/Secure çerez kurar ve anahtarı URL'den temizler (/ adresine 303).
- Anahtarsız: giriş formu (POST /login). Yanlış anahtar → "Anahtar hatalı." Çıkış: /logout.

## Güncelleme (günlük rutin)
1. Canvas'ı güncelledikten sonra ReadCanvas ile oku (çıktı bir dosyaya yazılır).
2. `python3 /workspace/ai-hq/builds/yz-maliyet-paneli/push.py --canvas-dump <ReadCanvas çıktı dosyası>`
   - TSX içindeki dizileri çıkarır, doğrular (boş dizi / yinelenen id → durur), `POST /api/update` (Bearer UPDATE_TOKEN) ile yükler,
     sonra erişim anahtarıyla /api/data'yı okuyup içeriğin birebir eşleştiğini kontrol eder. Başarıda "TAMAM" ve çıkış kodu 0.
   - `--dry-run`: sadece çıkarır ve özetler. `--data x.json`: hazır JSON yükler.

## Kod / dağıtım
- `src/index.js` Worker (auth, /api/update, sayfa), `src/app.client.js` istemci (canvas mantığının JS karşılığı: bitiş/doğrulama rozetleri, sekmeler, arama, sıralama), `src/style.css`.
- Paketleme: `node deploy/bundle.mjs` → `dist/index.js` (tek modül; css ve client js metin olarak gömülü).
- Dağıtım (kutuda wrangler login yok): `python3 deploy/build_deploy.py --keep-secrets` → /home/box/.secrets/yz_maliyet_deploy_exec.js → Cloudflare MCP `execute` `code: "$file:/home/box/.secrets/yz_maliyet_deploy_exec.js"` → dosyayı sil.
- QA: `node qa/qa_shots.mjs` (ekran görüntüleri qa/).

## API Anahtarlarım (şifreli kasa)
- Sayfa: `/vault` (oturum çerezi gerekir; ana sayfada "🔑 API Anahtarlarım →" bağlantısı). Anahtarlar KV'de `vault:k:<id>` altında AES-GCM (VAULT_KEY, AAD = satır kimliği) ile şifreli; satır üst verisi `vault:rows` (yalnızca maske: ilk4+son4).
- Satırlar: 7 tohum sağlayıcı + panel verisindeki (süresi dolmamış, fiyat değişikliği olmayan) TÜM fırsatlar sağlayıcı bazında tekilleştirilmiş (`src/vault.js` → providerOf kuralları). Bitiş: `expires` / LEGACY_EXPIRES / başlıktaki "N Ay'a kadar". Kart/telefon yalnızca metinde açıkça yazıyorsa dolar, yoksa "bilinmiyor". Süresi ≤7 gün olan bekleyenler "ACİL", en üstte.
- Her `POST /api/update` (push.py) sonunda yeni fırsatlar otomatik "bekliyor" satırı olarak eklenir; saklanan anahtarlara/etiket/durum alanlarına dokunulmaz. Yanıtta `vault: {rows, added}`.
- API: oturumlu `GET /api/vault`, `POST /api/vault/{add,reveal,delete,status}`; token'lı (Bearer UPDATE_TOKEN) `POST /api/vault/cli` {action: add|list|status|sync} — CLI anahtarı geri okuyamaz/silemez. Tüm yanıtlar no-store.
- CLI: `python3 vault.py --add PROVIDER --label L --key-file PATH` (veya stdin), `--list [--pending]`, `--status PROVIDER bekliyor|alindi`, `--sync`.
- Test: `npx vitest run` (şifreleme, kimlik doğrulama, senkron). Canlı duman testi: `python3 qa/vault_smoke.py`; ekran görüntüleri: `node qa/vault_shots.mjs` → qa/vault-desktop.png, qa/vault-mobile.png. Tam liste: qa/vault-opportunities.md.
- Dağıtım: `node deploy/bundle.mjs && python3 deploy/build_deploy.py` → Cloudflare MCP execute → exec dosyasını sil.
