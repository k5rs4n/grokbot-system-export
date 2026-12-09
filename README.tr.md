# grokbot-system-export — Türkçe özet

Bu repo, Grok Bot'ta kurduğun çok-ajanlı sistemin tamamının taşınabilir belgesidir (tarih: **9 Aralık 2026**, İstanbul saati). Yeni bir Grok Bot hesabına geçtiğinde her şeyi buradan kurarsan, yıllardır kullandığın hesap gibi çalışır.

> İçinde şifre, token, API anahtarı ya da e-posta adresi yok. Gerektiği yerde `re-enter manually: <AD>` yazıyor, yani o değeri elle gireceksin. E-postan `<OWNER_GMAIL>` olarak geçiyor.

## Sistem
- **CEO (ana Grok Bot)** merkezde. Herkes ona bağlı, onaylar sadece sende.
- **YouTube bölümü:** Kanal Ağı Direktörü, Rakip İstihbaratı, Senarist, SEO Uzmanı, Kapak Direktörü, AI Influencer Yöneticisi, Klip Ustası.
- **Ürün bölümü:** Fırsat Analisti, SaaS Ustası.
- **Platform:** Araç Kaşifi, QA ve Gelir Analisti.
- **Yan işler:** Ürün Atölyesi (dijital ürün), Site Avcısı (web sitesi satışı), X Editörü (@old_laik taslakları).
- Diyagramlar: `docs/architecture.md`.

## Temel kurallar
- Seninle her zaman Türkçe; X, YouTube ve AI persona içerikleri İngilizce.
- Paylaşma, gönderme, satın alma, hesap açma, silme, yayına alma: hepsi senin açık onayınla. Hiçbir bot senin yerine onay vermez.
- Uydurma rakam yok; her bilginin kaynağı ve kontrol tarihi var. "Test edildi" sadece gerçekten çalıştırıldıysa yazılır.
- Tamamı `rules/global-rules.md` dosyasında.

## Yeni hesaba kurulum (kısa)
1. Saat dilimini Europe/Istanbul yap. `memory/memory-import-ready.md` içindeki bloğu **Ayarlar → Import Memory**'ye yapıştır.
2. Bağlantıları yeniden kur: Gmail, Drive, Takvim, X, Canva, Higgsfield, Cloudflare, Firecrawl, Apify, AWS Knowledge, ideabrowser, GitHub, Origin, Playwright, Chrome DevTools.
3. 15 botu `bots/README.md` sırasıyla oluştur. Her birine `profile.md` içindeki açıklamayı ve `rules/global-rules.md` içindeki ortak kuralları yapıştır.
4. Canvas sayfalarını `projects/canvases/` kaynaklarından yeniden oluştur, yeni linkleri botlara ver.
5. Büyük dosyaları AI-BUSINESS-ECOSYSTEM yedeğinden geri yükle; gizli değerleri elle gir.
6. Cloudflare panelleri (X Paneli, Onay Paneli, YZ maliyet paneli) senin hesabında çalışmaya devam ediyor; botlara yeni token ver.
7. Rutinleri `routines/ROUTINES.md`'den kur (CEO 18:00, X Editörü 19:00 + pazar 20:00, Site Avcısı 10:00, Ürün Atölyesi 11:00 + pazartesi 10:00).
8. Her bota "kimsin, kime bağlısın, kuralların ne" diye sorup kontrol et.

Ayrıntılı kontrol listesi: `restore/RESTORE.md`.

## Sayılar
15 bot · 0 kullanıcı becerisi · 6 aktif rutin (+3 önerilen/doğrulanmamış) · 3 hafıza bilgisi (+ hazırlanmış içe aktarma bloğu) · 7 canvas kaynağı.

## Burada olmayanlar
Gizli değerler, sohbet geçmişleri, CEO dışındaki rutinlerin birebir metni (yeniden yazıldı ve işaretlendi), Site Avcısı CRM'i (işletmelerin iletişim bilgileri var) ve büyük proje dosyaları (AI-BUSINESS-ECOSYSTEM yedeğinde, Drive'da da kopyası var).
