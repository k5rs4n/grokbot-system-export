# Yarınsite – "Siteniz yarın hazır." (hazır ürün)

Türk küçük işletmelerine **24 saatte web sitesi** (giriş ürünü) + **Dijital Çalışan** (aylık yapay zekâ asistanı, tekrarlayan gelir). Site Avcısı'nın şablon/dağıtım hattı ve Onay Paneli üzerine kurulu. Kuruldu: 8 Ara 2026.

**Canlı (noindex, `INDEXING=off` – Google'a açmak sahibin kararı):** https://yarinsite.site-demo-tr.workers.dev
- Örnekler: `/ornek/kuafor` (sohbet asistanlı) · `/ornek/dis-klinigi` · `/ornek/restoran` · işletme ekranı demosu `/ornek/kuafor/panel` · KVKK `/kvkk`

## Fiyatlar (KDV hariç) – tek kaynak `worker/src/pricing.js`
| Site (tek seferlik) | | Dijital Çalışan (aylık) | |
|---|---|---|---|
| Yarın Başlangıç | 4.990 TL | Asistan | 1.490 TL |
| Yarın Pro | 7.990 TL | Resepsiyonist | 2.990 TL |
| Barındırma+bakım (2. yıldan) | 1.490 TL/yıl | Satış Ekibi | 5.990 TL |
Kurulum: 3 ay taahhütte 0, taahhütsüz 1.990 TL. Gerekçe ve marjlar: `sales-kit/08-birim-ekonomi.md`.

## Klasörler
| Yol | İçerik |
|---|---|
| `brand/` | logo SVG'leri, `og.png`, `BRAND.md` (renkler, slogan, ad kontrolü) |
| `worker/` | Cloudflare Worker: `src/index.js` (yönlendirici, sipariş, kart, yönetim API), `sitegen.js` (Site Avcısı şablonundan türetilen sektör temalı site üretici), `sales.js` (satış sitesi), `chat.js` + `static/widget.js` (Dijital Çalışan), `preview.js` (AI metin + taslak), `demos.js` (3 örnek + bot bilgi tabanları), `migrations/`, `test/`, `deploy/` |
| `demos/before/` | "önce" görünümü maketleri (kurgusal) |
| `sales-kit/` | tek sayfa teklif PDF, teklif şablonu, sözleşme + KVKK taslakları (avukat kontrolü önerilir), mesaj şablonları (TASLAK), itiraz karşılama, onboarding, fiyat hesaplayıcı xlsx |
| `ops/` | `RUNBOOK.md`, `dijital-calisan-teslimat.md`, `yarinsite_admin.py` (yönetim CLI), `publish_client.py` (canlı müşteri sitesi hazırlama – yayınlamaz), `md2pdf.py` |
| `qa/` | ekran görüntüleri, canlı test betikleri ve sonuçları |
| `clients/` | (boş) müşteri canlı siteleri buraya üretilir |

## Akış
Form → D1 `orders` → Workers AI ile taslak site (`/onizleme/<token>`, saniyeler içinde) → Onay Paneli kartı "Yeni sipariş: …" (servis bağlaması + ingest API) → sahip onayı → CEO teslimat. Müşteriye hiçbir şey otomatik gitmez.

Ayrıntı: `ops/RUNBOOK.md`.
