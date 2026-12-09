import {
  Page,
  Section,
  Text,
  Callout,
  Table,
  Segmented,
  Select,
  Status,
  Metrics,
  Grid,
  Input,
  Properties,
  Toggle,
  Button,
  BackToTop,
  Fragment,
  useState,
} from "grok/canvas";
import type { ReactNode } from "grok/canvas";

/**
 * Günlük güncelleme. canvas_id: 9ba09fdc-5402-4880-b07e-584b03e240f4
 * - Diziler: OFFERS (section "kampanya" | "ucretsiz"), REPOS (GitHub repoları), CONTENT (kind "launch" | "tip" | "cli" | "warn"), SOURCES. Eski "lansman" ve "ipucu" değerleri de okunur.
 * - OFFERS, REPOS ve CONTENT kayıtlarına kısa `saving` (ne kazandırır) yazın. CONTENT kind "warn": fiyat artışı, ücretsiz katman kaldırma ve doğrulanamayan iddialar (saving = etkisi). Eski kayıtların saving metni LEGACY_SAVING içinde durur.
 * - OFFERS bitişi biliniyorsa `expires: "YYYY-MM-DD"` yazın (tahminse `expiresApprox: true`); yoksa `limits` metnindeki "31 Aralık 2026'ya kadar" gibi ifadeler okunur. Biten kayıt silinmez: `status: "Süresi doldu"`.
 * - `status`: "Resmi" | "Doğrulandı" | "Kısmen doğrulandı" | "Doğrulanmadı" | "Süresi doldu". REPOS için repo, lisans ve yıldız GitHub'da kontrol edildiyse "Doğrulandı"; yıldız bilinmiyorsa `stars: null`.
 * - Yeni kayıtları dizinin başına ekleyin. Sayfa tarihleri LAST_UPDATED'dan hesaplar: "G Ay YYYY, SS:dd (Europe/Istanbul)" biçimini koruyun.
 * - Yeni teklifleri OFFERS, lansman/ıpucunu CONTENT, hesapları SOURCES dizisine ekleyin.
 * - Yinelenenleri `id` (X gönderi id) veya `handle` ile eleyin.
 * - `seenSort` Europe/Istanbul, `YYYY-MM-DD HH:mm` formatında kalsın.
 * - Limit, bitis tarihi veya link uydurmayın; yoksa "Kaynak belirtmedi" yazın.
 * - LAST_UPDATED alanını her koşumda Istanbul saatine göre yenileyin.
 * - Kaynaklar SOURCES listesindeki resmi kurum ve önde gelen kişi hesaplarıdır (son 3–7 gün, from:handle).
 * - Kullanıcının X hesabında takip, liste veya profil değişikliği yapılmaz.
 */

const LAST_UPDATED = "9 Aralık 2026, 17:55 (Europe/Istanbul)";

type OfferSection = "kampanya" | "ucretsiz";
type Tab = "ucretsiz" | "kampanya" | "repo" | "cli" | "uyari" | "yenilik" | "kaynak";
type SortKey = "new" | "old" | "name" | "expiry" | "stars";
type KindKey = "launch" | "tip" | "cli" | "warn";
type Verify = "ok" | "part" | "none";
type Expiry = { day: number; approx: boolean };

type Offer = {
  id: string;
  name: string;
  section: OfferSection;
  category: string;
  offer: string;
  limits: string;
  saving?: string;
  expires?: string;
  expiresApprox?: boolean;
  seenAt: string;
  seenSort: string;
  sourcePost: string;
  officialUrl: string | null;
  status: string;
};

type Repo = {
  id: string;
  name: string;
  repoUrl: string;
  summary: string;
  saving: string;
  license: string;
  stars: number | null;
  checkedAt?: string;
  handle?: string;
  status?: string;
  sourcePost: string;
  seenAt: string;
  seenSort: string;
};

type ContentItem = {
  id: string;
  kind: string;
  title: string;
  summary: string;
  saving?: string;
  handle: string;
  status?: string;
  officialUrl?: string | null;
  seenAt: string;
  seenSort: string;
  sourcePost: string;
};

type Source = {
  handle: string;
  name: string;
  kind: string;
  category: string;
  followers: number;
};

const OFFERS: Offer[] = [
  {
    id: "2130354508513657010",
    name: "Meta Muse Ember 1.1 — OpenRouter, OpenCode ve Vercel AI Gateway'de 15 Aralık'a kadar ücretsiz",
    section: "kampanya",
    category: "Kod ajanı / LLM",
    offer: "Meta'nın hafif ajan/kodlama modeli Muse Ember 1.1 ücretsiz: OpenRouter'da meta/muse-ember-1.1:free (giriş/çıkış Free, 1M bağlam), OpenCode'da ve Vercel AI Gateway'de. Metin, görsel, ses ve video girdi alır.",
    limits: "Vercel changelog'una göre 15 Aralık (Salı) sonuna kadar ücretsiz; OpenCode 'gece yarısı 15 Aralık' diyor. OpenRouter :free modellerinin günlük istek limitleri geçerli. Ücretsiz dönem sonrası fiyatı resmi sayfada görmedim.",
    saving: "Ajanların tekrar eden alt görevlerini (dosya okuma, test, özetleme) bir hafta boyunca 0 $'a çalıştırır; pahalı modeli yalnızca planlamaya ayırırsın.",
    expires: "2026-12-15",
    seenAt: "08.12.2026 20:31",
    seenSort: "2026-12-08 20:31",
    sourcePost: "https://x.com/i/status/2130354508513657010",
    officialUrl: "https://openrouter.ai/meta/muse-ember-1.1:free",
    status: "Resmi"
  },
  {
    id: "2130564579763577117",
    name: "Fireworks — Inkling 2 Small ve GLM-5.3-Flash eğitimi 7 Ocak'a kadar ücretsiz",
    section: "kampanya",
    category: "İnce ayar / eğitim",
    offer: "Fireworks, Inkling 2 Small ve GLM-5.3-Flash modellerinin eğitimini (SFT/serverless training) 7 Ocak'a kadar ücretsiz yapıyor; kodlama ajanı için cookbook ve eğitim skill'leri var.",
    limits: "Yalnızca bu iki model; 7 Ocak'a kadar. Diğer kota ve koşullar için resmi docs (Free Serverless Training) sayfasına bak.",
    saving: "Sık kullandığın skill/prompt davranışını modele gömüp her istekte tekrar gönderilen token'dan kurtulursun; Fireworks kendi testinde sunum maliyetinin %51'e kadar düştüğünü tahmin ediyor.",
    expires: "2027-01-07",
    seenAt: "09.12.2026 10:25",
    seenSort: "2026-12-09 10:25",
    sourcePost: "https://x.com/i/status/2130564579763577117",
    officialUrl: "https://fireworks.ai/blog/train-inkling-2-small-and-glm-5.3-flash-for-free",
    status: "Resmi"
  },
  {
    id: "2130646125644533777",
    name: "Google Cloud express mode — kartsız 90 gün ücretsiz Gemini API anahtarı",
    section: "ucretsiz",
    category: "LLM API",
    offer: "Google Cloud'a yeni gelen @gmail.com hesapları express mode ile faturalama bilgisi vermeden Gemini platformunu (API anahtarı dahil) ücretsiz katmanda deneyebiliyor.",
    limits: "Resmi dokümana göre yalnızca Google Cloud'a yeni kullanıcılar, 90 güne kadar ve belirtilen kotalar içinde. Google Cloud Free Program'dan ayrı.",
    saving: "Kart bağlamadan 90 gün Gemini API ile prototip ve otomasyon testleri; yanlışlıkla fatura riski yok.",
    seenAt: "09.12.2026 15:49",
    seenSort: "2026-12-09 15:49",
    sourcePost: "https://x.com/i/status/2130646125644533777",
    officialUrl: "https://cloud.google.com/vertex-ai/generative-ai/docs/start/express-mode/overview",
    status: "Doğrulandı"
  },
  {
    id: "2130354931924148633",
    name: "Nano Banana 3 — Gemini uygulamasında tüm kullanıcılara ücretsiz",
    section: "ucretsiz",
    category: "Görsel üretimi",
    offer: "Google'ın yeni görsel modeli Nano Banana 3, hassas düzenleme ve yeni stillerle Gemini uygulamasında dünya genelinde ücretsiz kullanıma açılıyor. Antigravity'de de görsel üretim alt ajanı olarak geldi.",
    limits: "Kademeli dağıtım ('rolling out'). Ücretsiz kullanım kotası: Kaynak belirtmedi.",
    saving: "Ücretli görsel aboneliği olmadan Gemini'de üst düzey görsel üretip düzenleyebilirsin.",
    seenAt: "08.12.2026 20:32",
    seenSort: "2026-12-08 20:32",
    sourcePost: "https://x.com/i/status/2130354931924148633",
    officialUrl: "https://gemini.google.com",
    status: "Resmi"
  },
  {
    id: "2130467672802644406",
    name: "Higgsfield RUN:TIME Hackathon — 500.000 $ ödül, son teslim 13 Aralık'a uzatıldı",
    section: "kampanya",
    category: "Video üretimi / yarışma",
    offer: "Higgsfield, 500.000 $ ödüllü RUN:TIME film hackathon'unun teslim süresini 4 gün uzattı.",
    limits: "Teslim 13 Aralık 12:00 UTC (15:00 TSİ), sonuçlar 16 Aralık 12:00 UTC. Katılım koşulları için resmi sayfaya bak.",
    saving: "Ödül havuzu; doğrudan maliyet düşürmez ama video üretim bütçesini ödülle karşılama şansı.",
    expires: "2026-12-13",
    seenAt: "09.12.2026 04:00",
    seenSort: "2026-12-09 04:00",
    sourcePost: "https://x.com/i/status/2130467672802644406",
    officialUrl: null,
    status: "Resmi"
  },
  {
    id: "2129969714910884194",
    name: "OpenCode Go — iki hafta boyunca 10 $'a 60 $'lık Step 5 kullanımı",
    section: "kampanya",
    category: "Kod ajanı / LLM",
    offer: "OpenCode Go aboneliği (aylık 10 $) iki hafta süreyle Step 5 modeli için 60 $ değerinde kullanım veriyor. Go konsol sayfasında Step 5 'Limited time' olarak Go: 60 $ / Go Plus: 180 $ aylık limitle listeleniyor.",
    limits: "Süre 'önümüzdeki iki hafta' (7 Aralık'ta duyuruldu; üçüncü taraf kaynaklara göre ~22 Aralık). Kullanım Go modelleri arasında ortak ve 5 saatlik/haftalık limitlere tabi.",
    saving: "10 $'lık sabit ücretle 60 $'lık açık ağırlıklı model kullanımı: kod ajanı işlerinde token başına ödemeye göre ~6 kat daha fazla iş.",
    expires: "2026-12-21",
    expiresApprox: true,
    seenAt: "07.12.2026 19:02",
    seenSort: "2026-12-07 19:02",
    sourcePost: "https://x.com/i/status/2129969714910884194",
    officialUrl: "https://opencode.ai/console/go",
    status: "Resmi"
  },
  {
    id: "2130149782136229923",
    name: "Kling Image 4.0 — Comfy Router'da 13 Aralık'a kadar 0 $",
    section: "kampanya",
    category: "Görsel üretimi",
    offer: "Kling AI, Kling Image 4.0'ı Comfy Router üzerinde 'sıfır üretim maliyeti (şimdilik)' ile duyurdu. Model kimliği kling/kling-image-4.0 (Comfy Router API).",
    limits: "Üçüncü taraf habere göre 7–13 Aralık arası 0 $, promosyon havuzu bitene kadar (ilk gelen alır); 14–31 Aralık %50 indirim. Yalnızca Router için geçerli. Tarihleri resmi Comfy sayfasında görmedim.",
    saving: "8K görsel ve uzun metin render'ı gerektiren işleri bu hafta ücretsiz üretip görsel bütçesini sıfırlayabilirsin.",
    expires: "2026-12-13",
    expiresApprox: true,
    seenAt: "08.12.2026 06:57",
    seenSort: "2026-12-08 06:57",
    sourcePost: "https://x.com/i/status/2130149782136229923",
    officialUrl: "https://docs.comfy.org/catalog/models/kling/kling-image-4-0",
    status: "Kısmen doğrulandı"
  },
  {
    id: "2130064486493036971",
    name: "Pika — HappyWan ile günde 10'a kadar ücretsiz video (ücretli planlarda)",
    section: "kampanya",
    category: "Video üretimi",
    offer: "Pika, HappyWan modelini ekledi (tek seferde 45 sn, 1080p, yerel ses, 70 referans). Lansman teklifi: Fancy planda günde 10, Creator'da 5, Starter'da 1 ücretsiz video.",
    limits: "Ücretsiz üretimler ücretli plan aboneleri için. Pika sayfası 'Limited time' diyor; üçüncü taraf kaynaklara göre 20 Aralık'a kadar.",
    saving: "Pika aboneliğin varsa 45 sn'lik videoları kredi harcamadan üretebilirsin.",
    expires: "2026-12-20",
    expiresApprox: true,
    seenAt: "08.12.2026 01:18",
    seenSort: "2026-12-08 01:18",
    sourcePost: "https://x.com/i/status/2130064486493036971",
    officialUrl: "https://pika.art/model/happywan",
    status: "Kısmen doğrulandı"
  },
  {
    id: "2129650503659483168",
    name: "OpenCode — SubQ Savant 1.4 birkaç gün ücretsiz (4M bağlam)",
    section: "kampanya",
    category: "Kod ajanı / LLM",
    offer: "OpenCode, SubQ Savant 1.4'ü (4M token bağlam, çok modlu, veriyle eğitim yok) 'önümüzdeki birkaç gün' ücretsiz sundu. Model kimliği opencode/subq-savant-1.4-free; /connect → OpenCode, sonra /models ile seçiliyor.",
    limits: "Süre 'birkaç gün' (kesin bitiş belirtilmedi). Üçüncü taraf model listelerine göre 0 $ giriş/çıkış, ayrı günlük istek limiti var ve OpenCode Go aboneliği gerektiriyor; bu koşulları resmi OpenCode sayfasında doğrulamadım.",
    saving: "Büyük kod tabanı, uzun doküman ve log okuma işlerini RAG kurmadan, ücretli API tokenı harcamadan yaptırabilirsin.",
    expires: "2026-12-10",
    expiresApprox: true,
    seenAt: "06.12.2026 21:53",
    seenSort: "2026-12-06 21:53",
    sourcePost: "https://x.com/i/status/2129650503659483168",
    officialUrl: null,
    status: "Resmi (OpenCode, X)",
  },
  {
    id: "2129336314948681895",
    name: "Google Antigravity — 5M haftalık kullanıcı kutlaması: herkese yeniden Gemini kota sıfırlama",
    section: "kampanya",
    category: "Kod ajanı",
    offer: "Varun Mohan (Antigravity) 5 milyon haftalık aktif kullanıcı sonrası tüm kullanıcıların Gemini kotasının yeniden sıfırlandığını duyurdu. Kotası dolanlar tekrar kontrol etmeli.",
    limits: "Tek seferlik sıfırlama; 6 Aralık 01:05 (Europe/Istanbul) civarı duyuruldu. Ayrı bir resmi Google sayfası görmedim, kaynak ekip liderinin X gönderisi.",
    saving: "Haftalık kotayı beklemeden Antigravity'de Gemini 4 modelleriyle ağır işleri ek ödeme olmadan bitirebilirsin.",
    seenAt: "06.12.2026 01:05",
    seenSort: "2026-12-06 01:05",
    sourcePost: "https://x.com/i/status/2129336314948681895",
    officialUrl: null,
    status: "Resmi (ekip duyurusu, X)",
  },
  {
    id: "2129549702882525191",
    name: "Recursive Flint 1.1 — OpenRouter'da ücretsiz açık ağırlıklı kodlama modeli (262K bağlam)",
    section: "ucretsiz",
    category: "LLM API",
    offer: "OpenRouter'da recursive/flint-v1.1:free: 39,8B toplam / ~2,5B aktif parametreli MoE, kodlama ajanları için; araç çağrısı ve yapılandırılmış çıktı destekli. Fiyat 0 $ giriş / 0 $ çıkış. Ağırlıklar Hugging Face'te (RecursiveSI/flint-v1.1).",
    limits: "OpenRouter :free modellerinin genel istek limitleri geçerli; modele özel ek limit listelenmemiş. Lisansı (gönderiye göre Apache 2.0) resmi sayfada kontrol etmedim.",
    saving: "Alt-ajan / yürütücü işleri için ücretsiz model: ana abonelik veya ücretli API tokenı harcamadan rutin kodlama adımları.",
    seenAt: "06.12.2026 15:13",
    seenSort: "2026-12-06 15:13",
    sourcePost: "https://x.com/i/status/2129549702882525191",
    officialUrl: "https://openrouter.ai/recursive/flint-v1.1:free",
    status: "Doğrulandı (OpenRouter API)",
  },
  {
    id: "2129577091096076692",
    name: "TÜBİTAK BİLGE — Türkçe açık modeller 11 Aralık'ta ücretsiz indirilebilir",
    section: "ucretsiz",
    category: "Yerel model",
    offer: "TÜBİTAK'ın sıfırdan geliştirdiği Türkçe dil modeli ailesi BİLGE, bilge.gov.tr 'Açık Modeller' bölümünden ücretsiz indirilecek; sohbet sitesi değil, kendi bilgisayarına/sunucuna kuruyorsun. Haberlere göre küçük (1B) ve kurum içi/RAG için 9B gibi seçenekler var.",
    limits: "11 Aralık 2026 12:00'den itibaren (haberlere göre). Lisans ve kullanım şartlarını kabul etmek gerekiyor. Model sayısı ve boyutları haberlerden; indirme sayfasını açılış öncesi doğrulayamadım.",
    saving: "Türkçe işler için yerel, ücretsiz model: API ücreti olmadan ve veri dışarı çıkmadan RAG/sınıflandırma.",
    seenAt: "06.12.2026 17:01",
    seenSort: "2026-12-06 17:01",
    sourcePost: "https://x.com/i/status/2129577091096076692",
    officialUrl: "https://bilge.gov.tr/en/open-models/",
    status: "Kısmen doğrulandı",
  },
  {
    id: "2129588177790796197",
    name: "Gladia — yeni kayıtta 50 € ücretsiz konuşmadan metne kredisi",
    section: "ucretsiz",
    category: "Ses/STT API",
    offer: "Gladia'nın resmi fiyat sayfası: kullandıkça öde, 'Start with 50€ free'. Self-serve 0,16 €/saatten başlıyor; 100+ dil, konuşmacı ayrımı.",
    limits: "Gönderideki 'kart gerekmez, krediler 1 yıl geçerli, ~312 saat' kısmını resmi sayfada doğrulamadım. Varsayılan olarak verilerle model eğitimi açık (opt-out var).",
    saving: "Toplantı/video transkripsiyonu için ilk büyük işleri ücretsiz yapabilirsin.",
    seenAt: "06.12.2026 17:46",
    seenSort: "2026-12-06 17:46",
    sourcePost: "https://x.com/i/status/2129588177790796197",
    officialUrl: "https://www.gladia.io/pricing",
    status: "Kısmen doğrulandı",
  },
  {
    id: "2129526846605639845",
    name: "Krea — yıllık planlarda indirimli fiyatlar (Basic 5 $/ay, Pro 21 $/ay)",
    section: "kampanya",
    category: "Abonelik",
    offer: "Krea fiyat sayfasında yıllık faturalamada Basic 9 $ yerine 5 $/ay (5.000 birim), Pro 35 $ yerine 21 $/ay (20.000 birim) görünüyor. @monsterl0ck son 3 günde yıllık aboneliklerin ~%25 düştüğünü yazdı.",
    limits: "Yıllık ödeme gerekiyor. Gönderideki rakamlar (7→5,25 $) resmi sayfadakilerle birebir tutmuyor; güncel rakam resmi sayfadaki. Bitiş tarihi belirtilmemiş.",
    saving: "Görsel/video üretimi için yıllık planda aylık maliyet belirgin düşüyor.",
    seenAt: "06.12.2026 13:42",
    seenSort: "2026-12-06 13:42",
    sourcePost: "https://x.com/i/status/2129526846605639845",
    officialUrl: "https://www.krea.ai/pricing",
    status: "Kısmen doğrulandı",
  },
  {
    id: "2128838589165531483",
    name: "ZCode (Z.ai) — hafta sonu kampanyası: hesap başına 100M GLM-5.4 token",
    section: "kampanya",
    category: "Kod ajanı",
    offer: "Z.ai'nin ZCode ajan uygulamasında hesap başına bir kez 100 milyon GLM-5.4 token. ZCode'u güncelle, uygulama içi pencereden talep et, sonra Start Plan sağlayıcısına geç.",
    limits: "Talep: 4 Aralık 14:00'ten itibaren, stoklar tükenene kadar. Kullanım: 4 Aralık 18:00 – 7 Aralık 04:00 (Europe/Istanbul). Hesap başına bir talep. Tokenlar yalnızca ZCode içinde.",
    saving: "Hafta sonu boyunca GLM-5.4 ile kodlama için ücretsiz 100M token; ücretli API veya abonelik harcamadan büyük iş çalıştırabilirsin.",
    expires: "2026-12-07",
    seenAt: "04.12.2026 16:07",
    seenSort: "2026-12-04 16:07",
    sourcePost: "https://x.com/i/status/2128838589165531483",
    officialUrl: "https://zcode.z.ai",
    status: "Süresi doldu",
  },
  {
    id: "2129023077044670466",
    name: "Tinsel Alpha (gizli model) — OpenRouter ve OpenCode'da ücretsiz, 1M bağlam",
    section: "ucretsiz",
    category: "LLM API",
    offer: "OpenRouter'da stealth/tinsel-alpha: yüksek hacimli kodlama ve araç çağrısı için küçük model; metin, görsel, dosya, ses ve video girdisi alıyor. OpenCode da birkaç gün ücretsiz sunuyor.",
    limits: "OpenRouter model listesinde girdi ve çıktı fiyatı 0, bağlam 1.048.576 token (5 Aralık'ta kontrol edildi). OpenCode: 'önümüzdeki birkaç gün' ücretsiz, bazı bölgelerde. Bitiş tarihi kaynak belirtmedi. Gizli modellerde veri politikasını model sayfasından kontrol et.",
    saving: "Kod düzenleme, araç çağrısı ve belge özetleme işlerini token ücreti ödemeden 1M bağlamla çalıştırırsın.",
    seenAt: "05.12.2026 04:20",
    seenSort: "2026-12-05 04:20",
    sourcePost: "https://x.com/i/status/2129023077044670466",
    officialUrl: "https://openrouter.ai/stealth/tinsel-alpha",
    status: "Doğrulandı",
  },
  {
    id: "2128973830400233791",
    name: "FLUX 3.1 Image — OpenRouter'da 17 Aralık'a kadar %50 indirim",
    section: "kampanya",
    category: "Görsel API",
    offer: "Black Forest Labs FLUX 3.1 Image OpenRouter'da: metinden görsel, en fazla 10 referans görselle düzenleme, 1K–4K. 'quality' parametresiyle hızlı (low) veya kaliteli (high) mod.",
    limits: "İndirim OpenRouter gönderisine göre 17 Aralık'a kadar. Model OpenRouter listesinde (black-forest-labs/flux-3-1-image); indirimli fiyatı sayfada ayrıca doğrulamadım.",
    saving: "Görsel üretim ve düzenleme API maliyeti yarıya iner.",
    expires: "2026-12-17",
    seenAt: "05.12.2026 01:04",
    seenSort: "2026-12-05 01:04",
    sourcePost: "https://x.com/i/status/2128973830400233791",
    officialUrl: "https://openrouter.ai/black-forest-labs/flux-3-1-image",
    status: "Kısmen doğrulandı",
  },
  {
    id: "2128999630969213057",
    name: "Higgsfield — Seedance 2.5'te %50–100 kredi iadesi",
    section: "kampanya",
    category: "Video üretimi",
    offer: "Higgsfield'da Seedance 2.5 ile video üretince harcanan kredinin %50–100'ü video bitince geri dönüyor; iade bir sonraki üretimi karşılayabiliyor.",
    limits: "İade edilen kredi yıl sonuna kadar Higgsfield'da harcanmalı (Higgsfield gönderisi). Oran aralığı dışında koşul kaynak belirtmedi; resmi sayfada doğrulamadım.",
    saving: "Seedance 2.5 videolarında kredi harcamasını yarıya ya da sıfıra yakın düşürebilir.",
    expires: "2026-12-31",
    seenAt: "05.12.2026 02:47",
    seenSort: "2026-12-05 02:47",
    sourcePost: "https://x.com/i/status/2128999630969213057",
    officialUrl: null,
    status: "Resmi",
  },
  {
    id: "2126551439241867694",
    name: "CCode — ücretsiz plan: ayda 10 $ kredi, 7 açık model (GitHub ile kayıt)",
    section: "ucretsiz",
    category: "Kod ajanı",
    offer: "CCode terminal kodlama ajanının Free planı: GitHub ile kayıt olunca her ay 10 $ kredi (yaklaşık 650 istek), kart istenmiyor. Modeller: GLM 5.4, GLM 5.3, GLM 5.3 Flash, Kimi K3.1 Pro, Qwen 4 Max, Qwen 3.8 Max, DeepSeek V4.1 Flash.",
    limits: "Kredi her 5 saatte 2 $, haftada 5 $, ayda 10 $ yenilenir; aynı anda en fazla 4 istek. Her GitHub hesabı bir CCode hesabını açar. Fiyat sayfasında Qwen 4 Max şu an 'geçici olarak kullanılamıyor' görünüyor; gönderiler '6 model' diyor, doküman 7 model listeliyor. Ücretsiz kredi yalnızca CCode içinde geçerli.",
    saving: "Kartsız ayda 10 $ kredi: dokümana göre Kimi K3.1 Pro ile yaklaşık 704, DeepSeek V4.1 Flash ile yaklaşık 23.100 ajan adımı.",
    seenAt: "28.11.2026 08:39",
    seenSort: "2026-11-28 08:39",
    sourcePost: "https://x.com/i/status/2126551439241867694",
    officialUrl: "https://ccode.si/docs/plans/free-plan",
    status: "Doğrulandı",
  },
  {
    id: "2127073905668137211",
    name: "Regolo — 30 gün ücretsiz deneme: günde 1M token, tüm Core modeller",
    section: "ucretsiz",
    category: "LLM API",
    offer: "Regolo (AB, sıfır veri saklama) yeni hesaplara 30 günlük ücretsiz deneme veriyor: tüm Core modellere erişim, günde 1 milyon token, kart gerekmiyor. OpenAI uyumlu API.",
    limits: "Hesap başına bir kez; daha sıkı hız sınırları (adil kullanım). 30 gün sonra hesap kendiliğinden kullandıkça öde planına geçer, otomatik ücret yok (resmi fiyat ve SSS sayfası).",
    saving: "30 gün boyunca günde 1M token'a kadar ücretsiz API; kart yok.",
    seenAt: "29.11.2026 19:15",
    seenSort: "2026-11-29 19:15",
    sourcePost: "https://x.com/i/status/2127073905668137211",
    officialUrl: "https://regolo.ai/pricing/",
    status: "Doğrulandı",
  },
  {
    id: "2128578326700995000",
    name: "Perplexity Orchestrator API — DeepSeek V4.1 Flash ve GLM 5.3 Flash 15 Aralık'a kadar ücretsiz",
    section: "ucretsiz",
    category: "LLM API",
    offer: "Perplexity'nin Orchestrator API'sinde perplexity/deepseek-v4.1-flash ve perplexity/glm-5.3-flash modelleri girdi, çıktı ve önbellek okumada 0 $. Chat Completions, Responses ve Messages uçlarında aynı model kimlikleriyle çalışıyor.",
    limits: "15 Aralık 2026'ya kadar (resmi doküman). Kurum ve model başına dakikada 1M, saatte 5M token sınırı. Sonrasında normal fiyat.",
    seenAt: "03.12.2026 22:53",
    seenSort: "2026-12-03 22:53",
    sourcePost: "https://x.com/i/status/2128578326700995000",
    officialUrl: "https://docs.perplexity.ai/docs/orchestrator/models",
    status: "Doğrulandı",
  },
  {
    id: "2128814393064673746",
    name: "Vercel AI Gateway — Fish Audio S3 Pro (TTS) ve Transcribe 2 Pro (STT) 31 Aralık'a kadar ücretsiz",
    section: "ucretsiz",
    category: "LLM API",
    offer: "Vercel, Fish Audio'nun S3 Pro metinden sese ve Transcribe 2 Pro sesten metne modellerini AI Gateway'e ekledi; ikisi de 31 Aralık'a kadar ücretsiz. Model kimlikleri: fish-audio/s3-pro, ücretsiz toplu iş ucu fish-audio/s3-pro-free.",
    limits: "31 Aralık 2026'ya kadar (Vercel changelog, 2 Aralık). s3-pro-free ucu daha yavaş, gecikme ve çalışma süresi garantisi yok. Kota belirtilmedi.",
    seenAt: "04.12.2026 14:31",
    seenSort: "2026-12-04 14:31",
    sourcePost: "https://x.com/i/status/2128814393064673746",
    officialUrl: "https://vercel.com/changelog/fish-audio-s3-pro-and-transcribe-2-pro-now-available-on-ai-gateway-for-free",
    status: "Doğrulandı",
  },
  {
    id: "2128623432690803076",
    name: "Exa — ücretsiz Starter: her ay 10 $ arama API kredisi, kart yok",
    section: "ucretsiz",
    category: "LLM API",
    offer: "Ajanlar için web arama API'si Exa'nın ücretsiz Starter planı: her ay 10 $ kredi, ilk kayıtta bir kerelik 10 $ bonus, ödeme yöntemi gerekmiyor, tüm uçlara erişim.",
    limits: "Aylık 10 $ (~2.500 Lite arama) her ayın 1'inde sıfırlanır, devretmez; yalnızca kullanıcının ilk ekibine. 10 arama QPS (exa.ai/pricing ve billing dokümanı).",
    seenAt: "04.12.2026 01:52",
    seenSort: "2026-12-04 01:52",
    sourcePost: "https://x.com/i/status/2128623432690803076",
    officialUrl: "https://exa.ai/pricing",
    status: "Doğrulandı",
  },
  {
    id: "2128519629891121608",
    name: "Claude for Open Source — açık kaynak geliştiricilere 6 ay ücretsiz Claude Ultra",
    section: "kampanya",
    category: "Abonelik",
    offer: "Anthropic, onaylanan açık kaynak maintainer ve katkıcılarına 6 ay Claude Ultra'yı ücretsiz veriyor; başvuru GitHub ile program sayfasından.",
    limits: "Uygunluk örnekleri: 500+ bağımlı repo, 100+ bağımlı paket veya ayda 200.000+ indirme; büyük projelerin çekirdek maintainer'ları; başkalarının repolarına 100+ birleşmiş PR vb. 6 ay kod kullanıldığında başlar. Bitiş tarihi belirtilmedi.",
    seenAt: "03.12.2026 19:00",
    seenSort: "2026-12-03 19:00",
    sourcePost: "https://x.com/i/status/2128519629891121608",
    officialUrl: "https://claude.com/contact-sales/claude-for-oss",
    status: "Doğrulandı",
  },
  {
    id: "2128734796897538140",
    name: "Google AI Plus — Türkiye'de üniversite öğrencilerine 12 ay ücretsiz",
    section: "kampanya",
    category: "Abonelik",
    offer: "Google, Türkiye'deki üniversite öğrencilerine Google AI Plus planını ilk 12 ay ücretsiz veriyor. Gönderiye göre Google AI Pro da öğrencilere 4 yıla kadar aylık 179,99 TL.",
    limits: "18+ üniversite öğrencisi, 31 Aralık 2026'ya kadar katılım; iptal edilmezse aylık 199,99 TL ile devam eder (Google TR blogu). AI Pro öğrenci fiyatı yalnızca gönderi ve üçüncü taraf sitelerde görüldü.",
    seenAt: "04.12.2026 09:15",
    seenSort: "2026-12-04 09:15",
    sourcePost: "https://x.com/i/status/2128734796897538140",
    officialUrl: "https://blog.google/intl/tr-tr/urun-duyurulari/yeni-okul-yilina-gemini-ile-baslayin-universite-ogrencilerine-ilk-1-yil-ucretsiz-google-ai-plus-plani/",
    status: "Kısmen doğrulandı",
  },
  {
    id: "2128613836022526291",
    name: "OpenAI Built for ChatGPT Hackathon — 100.000 $ OpenAI API kredisi ödüllü (SF, 10 Aralık)",
    section: "kampanya",
    category: "LLM API",
    offer: "OpenAI Devs, ChatGPT eklentisi veya eklenti uzantısı geliştirilecek hackathon'u duyurdu; ödül 100.000 $ OpenAI API kredisi.",
    limits: "Yalnızca San Francisco'da yüz yüze, 10 Aralık 2026, 09:00–19:00 PST. En fazla 3 kişilik takımlar başvurup onay almalı (Cerebral Valley sayfası). Bazı haberler ödülün artırıldığını yazıyor; resmi olarak doğrulanmadı.",
    seenAt: "04.12.2026 01:14",
    seenSort: "2026-12-04 01:14",
    sourcePost: "https://x.com/i/status/2128613836022526291",
    officialUrl: "https://cerebralvalley.ai/e/openai-built-for-chatgpt-sf-hackathon",
    status: "Doğrulandı",
  },
  {
    id: "2128275078312014036",
    name: "Pika — Fish Audio S3 Pro TTS 31 Aralık'a kadar ücretsiz",
    section: "ucretsiz",
    category: "LLM API",
    offer: "Pika, Fish Audio'nun yeni S3 Pro metinden sese modelini 31 Aralık 2026'ya kadar Pika'da ücretsiz sunuyor: hızlı, doğal ve ifadeli konuşma, söyleyiş üzerinde ince kontrol, 90+ dil.",
    limits: "Pika'nın model sayfası 'Free on Pika through December 31, 2026' diyor; ancak API dokümanı ücretsiz üretim katmanı olmadığını ve ön ödemeli bakiye istediğini, API fiyatını 1.000 bayt başına 0,015 $ olarak gösteriyor. Ücretsizlik muhtemelen yalnızca Pika'nın tüketici uygulaması için; kota belirtilmedi.",
    seenAt: "03.12.2026 02:48",
    seenSort: "2026-12-03 02:48",
    sourcePost: "https://x.com/i/status/2128275078312014036",
    officialUrl: "https://dev.pika.art/models/fish-audio/s3-pro/text-to-speech",
    status: "Kısmen doğrulandı",
  },
  {
    id: "2128202754875441383",
    name: "Gemini Tasks — 190 ülkede ücretsiz",
    section: "ucretsiz",
    category: "Abonelik",
    offer: "Google, arka planda iş yürüten Gemini Tasks özelliğini 190 ülke ve bölgede uygun kullanıcılara ücretsiz açıyor. Gemini uygulamasında 'Chat' yanında 'Task' seçeneği olarak çıkıyor; bağlı uygulamalarla iş akışlarını otomatikleştiriyor.",
    limits: "18 yaş üstü uygun kullanıcılar. Haberlere göre AEA, İsviçre, Birleşik Krallık ve Nijerya kapsam dışı. Kademeli açılıyor.",
    seenAt: "02.12.2026 22:00",
    seenSort: "2026-12-02 22:00",
    sourcePost: "https://x.com/i/status/2128202754875441383",
    officialUrl: "https://9to5google.com/2026/12/02/gemini-tasks-free-world/",
    status: "Doğrulandı",
  },
  {
    id: "2128177250336166383",
    name: "Gemini 4 Live Translate — Gemini API'de ücretsiz katman",
    section: "ucretsiz",
    category: "LLM API",
    offer: "Google'ın yeni gerçek zamanlı konuşmadan konuşmaya çeviri modeli gemini-4-live-translate (70+ dil) Gemini API'de ücretsiz katmanda kullanılabiliyor. Gemini 4 Live ile birlikte duyuruldu (2.000 hazır ses, 3 kat daha hızlı ilk ses, özel ses klonlama).",
    limits: "Ücretsiz katman limitleri AI Studio'da. Ücretli katman: ses girdisi 1M token başına 3,50 $, ses çıktısı 1M token başına 21 $ (dakikada yaklaşık 0,0053 $ / 0,0315 $). Gemini 4 Live'ın ücretsiz katman durumu ayrıca doğrulanmadı.",
    seenAt: "02.12.2026 20:19",
    seenSort: "2026-12-02 20:19",
    sourcePost: "https://x.com/i/status/2128177250336166383",
    officialUrl: "https://aistudio.google.com/docs/models/gemini-4-live-translate",
    status: "Doğrulandı",
  },
  {
    id: "2127923202923860274",
    name: "OpenAI × AWS — GPT-6.2 Cyber için siber güvenlik kredisi",
    section: "kampanya",
    category: "LLM API",
    offer: "OpenAI, yeni GPT-6.2 Cyber modeliyle birlikte temel hizmet sektörlerindeki siber güvenlik kullanımları için toplam 25 milyon $'a kadar AWS kredisi finanse ediyor. Uygun müşteriler GPT-6.2 Cyber'a OpenAI API, Codex ve Amazon Bedrock üzerinden erken erişim alıyor.",
    limits: "Yalnızca temel hizmet sektörleri (sağlık, finans, ulaşım, gıda, su, iletişim, enerji). Haberlere göre uygun müşteri başına 50.000 $ kredi; seçilenler ortak AWS–OpenAI atölyesini tamamlayıp savunma test planı hazırlamalı; krediler 31 Mart 2027'de sona eriyor. Başvuru OpenAI formu üzerinden.",
    seenAt: "02.12.2026 03:30",
    seenSort: "2026-12-02 03:30",
    sourcePost: "https://x.com/i/status/2127923202923860274",
    officialUrl: "https://openai.com/index/openai-aws-reinvent-2026/",
    status: "Doğrulandı",
  },
  {
    id: "2128122981260148794",
    name: "Google Colab CLI — AI Ultra'daki Colab GPU'larını terminalden kullanın",
    section: "ucretsiz",
    category: "GPU",
    offer: "Google'ın resmi google-colab-cli aracı, Colab'ı terminalden yönetilen bir bulut GPU havuzuna çeviriyor (ör. colab new --gpu A100; T4, L4, H100 seçenekleri; colab usage ile kalan birim). Google AI Ultra aboneliğine dahil Colab Premium GPU erişimi ek ücret olmadan bu yolla kullanılabiliyor.",
    limits: "Google AI Ultra aboneliği gerekir (ücretli); plana göre 1.000 veya 2.000 Colab işlem birimi (CCU). 18 yaş üstü; Google One deneme üyeliklerinde yok. İş bitince colab stop ile oturumu kapatın.",
    seenAt: "02.12.2026 16:43",
    seenSort: "2026-12-02 16:43",
    sourcePost: "https://x.com/i/status/2128122981260148794",
    officialUrl: "https://github.com/googlecolab/google-colab-cli",
    status: "Doğrulandı",
  },
  {
    id: "2127772793404379586",
    name: "ScaleDown — tüm modeller Aralık boyunca ücretsiz (OpenRouter)",
    section: "ucretsiz",
    category: "LLM API",
    offer: "ScaleDown'ın görev başına küçük modelleri (sınıflandırma, çıkarma, özetleme ve yeni ScaleDown Toolcall) Aralık boyunca ücretsiz. Toolcall, verdiğiniz araçlardan tek bir JSON Schema'ya uygun araç çağrısı döndüren, ajanlar için kısıtlı çözümlemeli model: 1M bağlam, istek başına 64'e kadar araç. OpenRouter, Vercel ve LangChain üzerinden çalışıyor.",
    limits: "Gönderilere göre Aralık 2026 boyunca ücretsiz, kart gerekmiyor, 'standart limit yok'. Aralık sonrası düz 0,05 $ / 1M token (ekip gönderisi). OpenRouter sayfasında ücretsiz fiyat bu koşumda doğrulanamadı.",
    seenAt: "01.12.2026 17:32",
    seenSort: "2026-12-01 17:32",
    sourcePost: "https://x.com/i/status/2127772793404379586",
    officialUrl: "https://openrouter.ai/provider/scaledown",
    status: "Kısmen doğrulandı",
  },
  {
    id: "2127648858826223888",
    name: "Google Antigravity — tüm kullanıcılarda Gemini kota sıfırlama",
    section: "kampanya",
    category: "Kod ajanı",
    offer: "Antigravity (AGY) ekibinden Varun Mohan, tüm kullanıcılar için Gemini kotasını sıfırladı. Aynı duyuruda Gemini 3.8 Flash ve Argon gibi bazı modellerin AGY'den çıkarıldığı, kapasitenin Neon gibi modellerde toplandığı belirtildi.",
    limits: "Tek seferlik sıfırlama; ek koşul belirtilmedi. Gemini 3.8 Flash ve Argon artık AGY model seçicisinde yer almayacak.",
    seenAt: "01.12.2026 09:19",
    seenSort: "2026-12-01 09:19",
    sourcePost: "https://x.com/i/status/2127648858826223888",
    officialUrl: null,
    status: "Resmi",
  },
  {
    id: "2127538534982815833",
    name: "BFL FLUX: In Production — 25.000 $ ödüllü AI film yarışması",
    section: "kampanya",
    category: "GPU",
    offer: "Black Forest Labs ve Encode Club'ın çevrim içi AI film yarışması: RTL, Studio Babelsberg veya Nura Studios brief'lerinden birini seçip FLUX ile video üretiyorsunuz. Toplam 25.000 $ ödül (resmi sayfaya göre en büyük ödül 10.000 $). 3 Aralık'ta San Francisco'da yüz yüze build night var.",
    limits: "Teslim son günü 11 Aralık 2026. BFL gönderisi 30 Kasım'da 'katılmak için son şans' diyor; bazı kaynaklar başvuruların 30 Kasım'da kapandığını yazıyor, katılmadan önce Encode sayfasını kontrol edin.",
    seenAt: "01.12.2026 02:01",
    seenSort: "2026-12-01 02:01",
    sourcePost: "https://x.com/i/status/2127538534982815833",
    officialUrl: "https://www.encodeclub.com/programmes/bfl-flux-in-production",
    status: "Doğrulandı",
  },
  {
    id: "2127585454010888632",
    name: "Aleph Alpha Kolibri 1.1 — Opper'da 1 hafta ücretsiz",
    section: "ucretsiz",
    category: "LLM API",
    offer: "Avrupa merkezli Kolibri 1.1 (75B-A3.4B MoE, 262K bağlam) Opper AI Gateway üzerinden lansman haftası boyunca 0 $ girdi/çıktı. Almanya'da barındırılıyor, sıfır veri saklama; OpenAI / Anthropic / Gemini SDK'larıyla uyumlu (model id alephalpha/kolibri-1.1).",
    limits: "7 Aralık 2026 00:00 UTC'ye kadar (İstanbul 03:00). Ücretsiz modeller için kart gerekmiyor (gönderi). Sonrası normal fiyat: 0,41 $ / 0,78 $ per 1M token (promo sitesi). Kaynak küçük bir fırsat hesabı; Opper model sayfası var.",
    seenAt: "01.12.2026 05:07",
    seenSort: "2026-12-01 05:07",
    sourcePost: "https://x.com/i/status/2127585454010888632",
    officialUrl: "https://opper.ai/aleph-alpha/kolibri-1-1",
    status: "Kısmen doğrulandı",
  },
  {
    id: "2127413811905020140",
    name: "GitHub Copilot Fusion — kullanımda %30 indirim",
    section: "kampanya",
    category: "Kod ajanı",
    offer: "GitHub, Copilot Fusion (görev başına modeli ve çalışma düzenini otomatik seçen yönlendirici/orkestratör) kullanımında model maliyetlerine %30 indirim uyguluyor. Fusion için ayrı ücret yok; kullanılan her model standart fiyatından indirimli faturalanıyor.",
    limits: "Yalnızca ücretli Copilot planları. 31 Aralık 2026'ya kadar geçerli (resmi doküman notu).",
    seenAt: "30.11.2026 17:45",
    seenSort: "2026-11-30 17:45",
    sourcePost: "https://x.com/i/status/2127413811905020140",
    officialUrl: "https://docs.github.com/en/copilot/concepts/models/copilot-fusion",
    status: "Doğrulandı",
  },
  {
    id: "2127126952566043118",
    name: "Anthropic AI for Science — 20.000 $'a kadar Claude API kredisi",
    section: "kampanya",
    category: "LLM API",
    offer: "Anthropic'in AI for Science programı, seçilen akademik ve kâr amacı gütmeyen araştırma ekiplerine 6 ay boyunca 20.000 $'a kadar Claude API kredisi veriyor. Başvuru için Claude Console organizasyon hesabı ve proje/ekip bilgileriyle resmi form gerekir.",
    limits: "Akademik/kâr amacı gütmeyen araştırmacılar için; başvurular her ayın ilk pazartesi değerlendiriliyor (gönderiye göre sıradaki 7 Aralık). Kredi tutarı 'en fazla' 20.000 $; seçim garantisi yok.",
    seenAt: "29.11.2026 22:46",
    seenSort: "2026-11-29 22:46",
    sourcePost: "https://x.com/i/status/2127126952566043118",
    officialUrl: "https://www.anthropic.com/news/ai-for-science-program",
    status: "Doğrulandı",
  },
  {
    id: "2127403304993132952",
    name: "Tavily — öğrencilere 4 ay ücretsiz Project planı (arama API'si)",
    section: "ucretsiz",
    category: "LLM API",
    offer: "Tavily, doğrulanmış öğrencilere 4 ay ücretsiz Project Plan veriyor: ayda 4.000 API kredisi (search, extract, research), ücretsiz katmandan yüksek hız limitleri. Ajanlara web araması eklemek için kullanışlı.",
    limits: "Öğrenci doğrulaması gerekir: okul e-postasından <EMAIL_REDACTED>'a yazmak veya öğrenci belgesi paylaşmak; verilen kupon Billing > Upgrade > Add Promotion Code ile kullanılır. Bitiş tarihi belirtilmedi. '~120 $ değer' gönderinin hesabı.",
    seenAt: "30.11.2026 17:04",
    seenSort: "2026-11-30 17:04",
    sourcePost: "https://x.com/i/status/2127403304993132952",
    officialUrl: "https://help.tavily.com/articles/6606514713-student-account",
    status: "Doğrulandı",
  },
  {
    id: "2127034440866283902",
    name: "Google AI Pro — aylık 10 $ Gemini API / Cloud kredisi (+ gemini-api-cli)",
    section: "ucretsiz",
    category: "LLM API",
    offer: "Google AI Pro ve Ultra planları, Google Developer Program üzerinden her ay Google Cloud / GenAI geliştirici kredisi veriyor (AI Pro'da 10 $/ay). Kredi Gemini API, Google AI Studio ve Firebase gibi hizmetlerde kullanılabiliyor. Gönderi bu krediyi Google'ın açık kaynak gemini-api-cli aracıyla (Claude Code, Cursor, Codex'e Gemini skill'i ekliyor) kullanmayı öneriyor.",
    limits: "Google AI Pro/Ultra aboneliği gerekir; kredi Developer Program Benefits sayfasından ya da AI Studio'dan talep edilir. Her hibe 12 ay geçerli ve birikebilir. gemini-api-cli'nin 'install-skill' komutu son sürümde (v0.5.0) henüz yok olabilir; alternatif: npx skills add google-gemini/gemini-skills --skill gemini-api-cli. GEMINI_API_KEY gerekir.",
    seenAt: "29.11.2026 16:38",
    seenSort: "2026-11-29 16:38",
    sourcePost: "https://x.com/i/status/2127034440866283902",
    officialUrl: "https://aistudio.google.com/learn/use-google-ai-plan-credits-in-ai-studio",
    status: "Doğrulandı",
  },
  {
    id: "2127039891582472565",
    name: "Cursor Ambassadors — ücretsiz kredi + etkinlik fonu",
    section: "kampanya",
    category: "Kod ajanı",
    offer: "Cursor Ambassador başvuruları açık. Kabul edilenlere kişisel kullanım için ücretsiz Cursor kredisi, yeni özelliklere erken erişim ve düzenledikleri meetup/hackathon masraflarına fon veriliyor.",
    limits: "Başvuru ve davranış kuralları incelemesi gerekir; meetup, hackathon veya forum moderasyonu gibi topluluk çalışması bekleniyor. Kredi tutarı ve kontenjan resmi sayfada belirtilmedi.",
    seenAt: "29.11.2026 17:00",
    seenSort: "2026-11-29 17:00",
    sourcePost: "https://x.com/i/status/2127039891582472565",
    officialUrl: "https://cursor.com/ambassadors",
    status: "Kısmen doğrulandı",
  },
  {
    id: "2127047895593410900",
    name: "Coursera Google AI sertifikası — 3 ay ücretsiz Google AI Pro",
    section: "kampanya",
    category: "Abonelik",
    offer: "Coursera'daki Google AI Professional Certificate'e kaydolanlara 3 aylık ücretsiz Google AI Pro denemesi veriliyor; öğrenci kimliği gerekmiyor. Teklif linki kursun içinde.",
    limits: "Geçerli ödeme yöntemi gerekir; deneme bitmeden iptal edilmezse 19,99 $/ay ile yenilenir. Bölge uygunluğu ve bitiş tarihi belirtilmedi.",
    seenAt: "29.11.2026 17:31",
    seenSort: "2026-11-29 17:31",
    sourcePost: "https://x.com/i/status/2127047895593410900",
    officialUrl: "https://www.coursera.org/professional-certificates/google-ai",
    status: "Doğrulandı",
  },
  {
    id: "2126634709560308181",
    name: "TokenRouter — DeepSeek V4.1 Flash ücretsiz API",
    section: "ucretsiz",
    category: "LLM API",
    offer: "TokenRouter, DeepSeek V4.1 Flash'ın ücretsiz rotasını açtı: model kimliği deepseek/deepseek-v4.1-flash-1017-free, girdi ve çıktı 0 $ (resmi model sayfasında 'Free Self-hosted Inference'). OpenAI uyumlu uç noktada yalnızca model adını değiştirmek yeterli. Ücretli V4.1 Flash da şu an %50 indirimli listeleniyor.",
    limits: "Kota, hız sınırı ve bitiş tarihi resmi sayfada belirtilmedi. Gönderi 'tatil dönemi' kampanyası diyor; ücretsiz rota haber verilmeden kaldırılabilir.",
    seenAt: "28.11.2026 14:10",
    seenSort: "2026-11-28 14:10",
    sourcePost: "https://x.com/i/status/2126634709560308181",
    officialUrl: "https://www.tokenrouter.com/models/deepseek/deepseek-v4.1-flash/",
    status: "Doğrulandı",
  },
  {
    id: "2126674827079803026",
    name: "Dreamina — CapCut Pro ile ücretsiz Seedance 2.0 + Black Friday Unlimited",
    section: "kampanya",
    category: "Abonelik",
    offer: "Dreamina partner gönderileri: CapCut Pro üyeleri Dreamina'ya giriş yapınca 10'a kadar ücretsiz Seedance 2.0 video üretimi alabiliyor; ayrıca '5 $ ile 7 gün sınırsız Seedance 2.0' ve ek Black Friday fırsatları. Resmi Dreamina Unlimited sayfası: Standard üç aylık/yıllık planda Seedance 2.5/2.0 için 7 gün, Advanced'de 14 gün, Ultra yıllıkta en uzun sınırsız video penceresi.",
    limits: "'5 $ / 7 gün' fiyatı resmi sayfada doğrulanmadı (yalnızca #DreaminaPartner sponsorlu gönderilerde). Sınırsız erişim plana ve bölgeye göre değişiyor; Basic planda yok. Bitiş tarihi belirtilmedi.",
    seenAt: "28.11.2026 16:49",
    seenSort: "2026-11-28 16:49",
    sourcePost: "https://x.com/i/status/2126674827079803026",
    officialUrl: "https://dreamina.capcut.com/resource/dreamina-unlimited",
    status: "Kısmen doğrulandı",
  },
  {
    id: "2126305657473409529",
    name: "Higgsfield — Black Friday %75'e varan indirim + Secret Plan",
    section: "kampanya",
    category: "Abonelik",
    offer: "Higgsfield resmi hesabı gün boyu 'Higgsfield planlarında %75'e varan indirim ve özel Secret Plan' duyurdu (Black Friday). Önceki %70'lik duyurunun güncel hâli.",
    limits: "Resmi fiyat sayfasına göre Black Friday indirimi 29 Kasım 2026 00:00 UTC'de bitiyor (İstanbul 29 Kasım 03:00). Örnek (ABD): Plus yıllık faturalı 30 $/ay, Ultra yıllık faturalı 40 $/ay. Bölgeye göre fiyat değişebilir.",
    seenAt: "27.11.2026 16:22",
    seenSort: "2026-11-27 16:22",
    sourcePost: "https://x.com/i/status/2126305657473409529",
    officialUrl: "https://higgsfield.ai/pricing",
    status: "Süresi doldu",
  },
  {
    id: "2126087798956372300",
    name: "ElevenLabs — Black Friday %55 yıllık plan",
    section: "kampanya",
    category: "Abonelik",
    offer: "Resmi kampanya sayfası: Creator ve Pro yıllık planlarda ilk yıl %55'e varan indirim. Creator 220 $ yerine 99 $, Pro 990 $ yerine 445,50 $. Aylık Pro'dan yıllığa geçen mevcut aboneler için %50 (495 $).",
    limits: "1 Aralık 2026 23:59 ET'ye kadar (İstanbul 2 Aralık 07:59). İndirim yalnızca ilk yıl; sonra normal yıllık fiyattan yenilenir. Yeni veya plan yükselten aboneler için.",
    seenAt: "27.11.2026 01:56",
    seenSort: "2026-11-27 01:56",
    sourcePost: "https://x.com/i/status/2126087798956372300",
    officialUrl: "https://elevenlabs.io/black-friday-promo",
    status: "Süresi doldu",
  },
  {
    id: "2126215753154404551",
    name: "Fish Audio S2.1 Pro — ücretsiz TTS API (s2.1-pro-free)",
    section: "ucretsiz",
    category: "LLM API",
    offer: "Fish Audio, amiral gemisi TTS modeli S2.1 Pro'nun ücretsiz API uç noktasını (model: s2.1-pro-free, 0 $) uzattı. Seslendirme ve ses araçları için standart TTS uç noktasıyla kullanılıyor.",
    limits: "30 Kasım 2026'ya kadar. Adil kullanım sınırları geçerli; gecikme garantisi yok. Kesin kota resmi sayfada belirtilmedi.",
    seenAt: "27.11.2026 10:25",
    seenSort: "2026-11-27 10:25",
    sourcePost: "https://x.com/i/status/2126215753154404551",
    officialUrl: "https://docs.fish.audio/developer-guide/models-pricing/pricing-and-rate-limits",
    status: "Süresi doldu",
  },
  {
    id: "2126315605494239702",
    name: "HeyGen Voice Turbo Free — ücretsiz TTS API",
    section: "ucretsiz",
    category: "LLM API",
    offer: "HeyGen'in kendi ses modeli için 'heygen-voice-1-turbo-free' modeli ücretsiz: kredi bakiyesi gerekmiyor, hazır sesler ve anlık ses klonlarıyla çalışıyor.",
    limits: "30 Kasım 2026'ya kadar. Paylaşımlı kapasite; yoğunlukta HTTP 429 dönebilir (Retry-After ile tekrar denenmeli).",
    seenAt: "27.11.2026 17:02",
    seenSort: "2026-11-27 17:02",
    sourcePost: "https://x.com/i/status/2126315605494239702",
    officialUrl: "https://developers.heygen.com/docs/models/heygen-voice",
    status: "Süresi doldu",
  },
  {
    id: "2125851902009311306",
    name: "Google Antigravity — Thanksgiving kota sıfırlama",
    section: "kampanya",
    category: "Kod ajanı",
    offer: "Varun Mohan, Şükran Günü için tüm Antigravity kullanıcılarının Gemini kotasını sıfırladığını duyurdu. Bir gün önce de Neon önbellek isabet oranının %4,5 daha arttığını, kota içinde %28 daha fazla görev tamamlanabileceğini yazdı.",
    limits: "Tek seferlik sıfırlama. Gönderide ek koşul veya süre belirtilmedi.",
    seenAt: "26.11.2026 10:19",
    seenSort: "2026-11-26 10:19",
    sourcePost: "https://x.com/i/status/2125851902009311306",
    officialUrl: "https://antigravity.google/pricing/",
    status: "Resmi",
  },
  {
    id: "2125784147889393806",
    name: "Codex — banked reset (özür jesti)",
    section: "kampanya",
    category: "Kod ajanı",
    offer: "Codex ekibinden @thsottiaux: GPT-6.2 lansmanındaki faturalama hatası düzeltildi; Astra'da limitlere geçen haftaya göre %40, Sol'da %25 daha hızlı ulaşılacak. Geçmiş kullanım için ek ücret alınmıyor ve Go, Plus, Pro ve Business'taki herkese bir 'banked reset' ekleniyor. 26 Kasım 10:26'da 'Banked reset is online' dedi.",
    limits: "Bir adet banked reset. Go, Plus, Pro ve Business planları. Ne zamana kadar kullanılabileceği belirtilmedi.",
    seenAt: "26.11.2026 05:50",
    seenSort: "2026-11-26 05:50",
    sourcePost: "https://x.com/i/status/2125784147889393806",
    officialUrl: null,
    status: "Resmi",
  },
  {
    id: "2125634685300867283",
    name: "OpenRouter — Stripe Atlas ile 500 $ kredi",
    section: "kampanya",
    category: "LLM API",
    offer: "Stripe Atlas ile kurulan şirketler, Atlas Perks üzerinden 500 $ OpenRouter evrensel çıkarım kredisi (%0 platform ücreti) alabiliyor. Stripe Atlas perks sayfasında doğrulandı.",
    limits: "Stripe Atlas ile şirket kurmak gerekir (Atlas ücretli bir hizmet). Resmi sayfada bitiş tarihi yok.",
    seenAt: "25.11.2026 19:56",
    seenSort: "2026-11-25 19:56",
    sourcePost: "https://x.com/i/status/2125634685300867283",
    officialUrl: "https://stripe.com/atlas/perks",
    status: "Doğrulandı",
  },
  {
    id: "2125636143198941260",
    name: "Halo post-training yarışması — compute + OpenRouter kredisi",
    section: "kampanya",
    category: "GPU",
    offer: "White Circle'ın Halo post-training yarışması (OpenAI, Google DeepMind, Mistral, Modal, Nebius, AWS, OpenRouter vb. ile): katılımcılara toplam 1,5 milyon $ compute ve 200 bin $+ para ödülü. OpenRouter, kabul edilen her takıma kredi veriyor.",
    limits: "Başvuru son günü 30 Kasım 2026 (OpenRouter gönderisi). Yarışma çevrim içi, dünya genelinde, 1–10 Aralık. Takım başına kredi tutarı belirtilmedi.",
    seenAt: "25.11.2026 20:02",
    seenSort: "2026-11-25 20:02",
    sourcePost: "https://x.com/i/status/2125636143198941260",
    officialUrl: "http://whitecircle.com/halo/competition",
    status: "Süresi doldu",
  },
  {
    id: "2125679477459910964",
    name: "Higgsfield MAGI-2 — ücretsiz deneme + Black Friday",
    section: "kampanya",
    category: "Abonelik",
    offer: "Higgsfield, MAGI-2'yi 'ücretsiz deneyebilirsiniz' diyerek duyurdu: saniye başı 0,08 $, 1080p'de 30 sn'ye kadar, 20'ye kadar referans. Aynı gönderide Black Friday için %70'e varan indirim. Ayrı gönderide 30 sn 1080p videonun 2,40 $ tuttuğu yazıyor.",
    limits: "Ücretsiz denemenin kapsamı ve indirimin bitiş tarihi gönderide belirtilmedi.",
    seenAt: "25.11.2026 22:54",
    seenSort: "2026-11-25 22:54",
    sourcePost: "https://x.com/i/status/2125679477459910964",
    officialUrl: null,
    status: "Süresi doldu",
  },
  {
    id: "2125658421534056585",
    name: "Gemini 4 Carbon/Argon API — fiyat 1 Aralık'ta 2 katına çıkıyor",
    section: "kampanya",
    category: "Fiyatlandırma",
    offer: "Resmi fiyat sayfasına göre Gemini 4 Carbon ve Argon 30 Kasım'a kadar 2 $/M girdi, 10 $/M çıktı; 1 Aralık 2026'dan itibaren 4 $ / 20 $ (önbellek 0,10 $ → 0,20 $). Toplu iş yapacaksanız eski fiyattan yararlanmak için son günler.",
    limits: "İki model de ücretsiz katmanda yok; düşünme token'ları da faturalanıyor. Eski fiyat 30 Kasım 2026'ya kadar.",
    seenAt: "25.11.2026 21:30",
    seenSort: "2026-11-25 21:30",
    sourcePost: "https://x.com/i/status/2125658421534056585",
    officialUrl: "https://aistudio.google.com/docs/pricing",
    status: "Süresi doldu",
  },
  {
    id: "2125413495629926551",
    name: "OpenCode Go — Gimme Kimi Phase 1",
    section: "kampanya",
    category: "Kod ajanı",
    offer:
      "OpenCode, tüm Go abonelerine 10 $ karşılığında 60 $ değerinde Kimi K3.1 Pro kullanımı sunduğunu duyurdu (yaklaşık 6 kat değer). Ekip, Kimi trafiğini kendi GPU'larına taşıdığını da belirtti.",
    limits:
      "OpenCode Go aboneliği gerekir. Duyuruda bitiş tarihi veya ek sınır belirtilmedi; 'Phase 1' olarak geçiyor.",
    seenAt: "25.11.2026 05:17",
    seenSort: "2026-11-25 05:17",
    sourcePost: "https://x.com/i/status/2125413495629926551",
    officialUrl: "https://opencode.ai/console/go",
    status: "Resmi",
  },
  {
    id: "2125284417786773720",
    name: "Pika — Black Friday",
    section: "kampanya",
    category: "Abonelik",
    offer:
      "Pika, bir hafta boyunca Black Friday fiyatları sunuyor: yeni aboneliklerde %60'a varan, mevcut abonelere %67 indirim.",
    limits:
      "30 Kasım 2026'ya kadar (gönderiye göre).",
    seenAt: "24.11.2026 20:44",
    seenSort: "2026-11-24 20:44",
    sourcePost: "https://x.com/i/status/2125284417786773720",
    officialUrl: "https://pika.art/pricing",
    status: "Süresi doldu",
  },
  {
    id: "2125159992106049933",
    name: "Google Antigravity — Pro modelleri",
    section: "kampanya",
    category: "Kod ajanı",
    offer:
      "YZ sekmesinde @JamesMalsawm, Pro kullanıcılarının Gemini 4 Neon, Carbon ve Hydrogen'i ücretsiz kullanabildiğini aktardı. Resmi fiyatlama: ücretli Google AI Pro (veya uygun cihaz denemesi) Neon ve Carbon'u plan kotası içinde sunuyor; bu modeller ücretsiz ve Plus planda yok. 23 Kasım'da Varun Mohan kota sıfırladığını ve Pro'daki ayrı Argon kotasının genel Gemini kotasına alındığını duyurdu.",
    limits:
      "Neon ve Carbon ücretsiz planda yok. Standart Pro denemelerinde kota ve model seti daha sınırlı olabilir. Kullanım paylaşılan kotadan düşer.",
    seenAt: "24.11.2026 12:30",
    seenSort: "2026-11-24 12:30",
    sourcePost: "https://x.com/i/status/2125159992106049933",
    officialUrl: "https://antigravity.google/pricing/",
    status: "Doğrulandı",
  },
  {
    id: "2125062647846694979",
    name: "OpenCode HungerG",
    section: "kampanya",
    category: "Kod ajanı",
    offer:
      "Stealth model HungerG, bu hafta OpenCode Go abonelerine ücretsiz. 1M bağlam, çok kipli girdi, veriyle eğitim yok. Resmi Go kataloğunda sınırsız hak ve 'limited time' olarak görünüyor.",
    limits:
      "Go aboneliği gerekir (resmi sayfada Go 10 $/ay). Duyuru 'this week' diyor; katalogda kesin bitiş tarihi yok.",
    seenAt: "24.11.2026 06:03",
    seenSort: "2026-11-24 06:03",
    sourcePost: "https://x.com/i/status/2125062647846694979",
    officialUrl: "https://opencode.ai/console/go",
    status: "Süresi doldu",
  },
  {
    id: "2124899980632822148",
    name: "Qoder HungerG",
    section: "kampanya",
    category: "Kod ajanı",
    offer:
      "HungerG, Qoder ve Qoder IDE'de 23–30 Kasım 2026 arasında bireysel kullanıcılara ücretsiz. Model seçiciden seçilir; resmi etkinlik sayfasına göre kredi harcamaz.",
    limits:
      "23–30 Kasım 2026 (resmi sayfada Singapore Time): 30 Kasım 23:59 SGT = 18:59 Türkiye saatinde bitiyor. Teams ve Enterprise kapsanmıyor.",
    seenAt: "23.11.2026 19:16",
    seenSort: "2026-11-23 19:16",
    sourcePost: "https://x.com/i/status/2124899980632822148",
    officialUrl: "https://docs.qoder.com/events/hungerg-free",
    status: "Süresi doldu",
  },
  {
    id: "2124905610386780451",
    name: "Mistral Vibe Pro — Avrupa",
    section: "kampanya",
    category: "Abonelik",
    offer:
      "Mistral, Avrupa'daki kullanıcılara bir ay Vibe Pro'yu ücretsiz verdiğini ve kapasite kotasını kaldırdığını duyurdu. Kullanıcı kaydı ve basın, kodun MISTRALVIBE olduğunu ve yaklaşık 280 € kullanım (€255 Vibe/Studio + €25,50 API) içerdiğini aktarıyor; bu kırılım resmi gönderi metninde yok.",
    limits:
      "Yalnızca Avrupa. Resmi duyuruda Türkiye açıkça belirtilmedi. Basın kart istediğini ve ay sonunda ücretli yenileme olabileceğini yazıyor. Önceki LECHONK (3 ay, sınırlı kontenjan) tükendi; güncel duyuru 1 ay ve kotasız drop.",
    seenAt: "23.11.2026 19:39",
    seenSort: "2026-11-23 19:39",
    sourcePost: "https://x.com/i/status/2124905610386780451",
    officialUrl: "https://mistral.ai/products/vibe",
    status: "Resmi",
  },
  {
    id: "2123831379825967126",
    name: "Higgsfield GPU Harness — Black Friday",
    section: "kampanya",
    category: "GPU",
    offer:
      "Higgsfield, Claude içinde MCP ile talep üzerine GPU kiralama (render, açık ağırlık modeller, LoRA eğitimi) duyurdu. Resmi hesap, Black Friday'de yüzde 63'e varan indirimin canlı olduğunu yazdı.",
    limits: "Gönderide kesin bitiş tarihi yok; 'Black Friday, live now' deniyor.",
    seenAt: "20.11.2026 20:30",
    seenSort: "2026-11-20 20:30",
    sourcePost: "https://x.com/i/status/2123831379825967126",
    officialUrl: null,
    status: "Süresi doldu",
  },
  {
    id: "2124922133545714160",
    name: "OpenAI OpenWorks",
    section: "kampanya",
    category: "Abonelik",
    offer:
      "OpenAI, OpenWorks programıyla yerel YZ uzmanlarını finanse ederek küçük işletmelere araç ve beceri kazandırmayı hedefliyor. Gönderiye göre bu, işletmeler için ücretsiz. Öğretmek isteyen YZ uzmanları ve öğrenmek isteyen küçük işletme sahipleri davet ediliyor.",
    limits: "Bölge, kontenjan ve başvuru koşulları gönderi metninde ayrıntılandırılmamış.",
    seenAt: "23.11.2026 20:44",
    seenSort: "2026-11-23 20:44",
    sourcePost: "https://x.com/i/status/2124922133545714160",
    officialUrl: null,
    status: "Resmi",
  },
  {
    id: "2123506774921695331",
    name: "Together AI — Qwen4 Max indirimi",
    section: "kampanya",
    category: "Fiyatlandırma",
    offer:
      "Together AI, Qwen4 Max'i yüzde 30 indirimle açtığını duyurdu. Gönderiye göre model 2,4T MoE (71B aktif), 1M bağlam, uzun soluklu ajan, kod ve görü işleri için.",
    limits: "İndirim bitiş tarihi gönderide yok.",
    seenAt: "19.11.2026 23:00",
    seenSort: "2026-11-19 23:00",
    sourcePost: "https://x.com/i/status/2123506774921695331",
    officialUrl: null,
    status: "Resmi",
  },
  {
    id: "2123494158707146874",
    name: "OpenRouter — Perplexity Decider ücretsiz",
    section: "kampanya",
    category: "LLM API",
    offer:
      "OpenRouter, Perplexity Decider-v1.3 için '3 hafta daha ücretsiz' duyurdu.",
    limits:
      "Duyuru 19 Kasım 2026. Kesin bitiş tarihi yazılmadı; '3 hafta daha' ifadesi o günden itibaren okunmalı.",
    seenAt: "19.11.2026 22:10",
    seenSort: "2026-11-19 22:10",
    sourcePost: "https://x.com/i/status/2123494158707146874",
    officialUrl: null,
    status: "Resmi",
  },
  {
    id: "2123541292076421249",
    name: "Together Storage Accelerator",
    section: "ucretsiz",
    category: "GPU",
    offer:
      "Together AI, Storage Accelerator'ın her Together GPU kümesiyle ücretsiz canlı olduğunu duyurdu. S3 uyumlu depolama ve Hugging Face verisini küme NVMe'sinde önbelleğe alıyor; küme başına bir origin çekimi, ardından 3,4 GB/s'ye kadar okuma (~20x daha hızlı). Kod değişikliği gerekmediği belirtiliyor.",
    limits: "Together GPU kümesi gerekir. Ayrı bir süre sınırı gönderide yok.",
    seenAt: "20.11.2026 01:17",
    seenSort: "2026-11-20 01:17",
    sourcePost: "https://x.com/i/status/2123541292076421249",
    officialUrl: null,
    status: "Resmi",
  },
  {
    id: "2124860117409767931",
    name: "Packet.ai Token Factory",
    section: "ucretsiz",
    category: "LLM API",
    offer:
      "OpenAI uyumlu API'de DeepSeek V4.1 Flash, MiniMax M3.1 Flash ve Qwen2.5 1.5B Instruct token başına 0 $ (16 Aralık 2026'ya kadar). Yeni ve mevcut hesaplar. Kart istenmiyor; telefon doğrulaması var. Cursor, Cline ve uyumlu araçlarda kullanılabilir.",
    limits:
      "Ücretsiz dönem 16 Aralık 2026'da bitiyor; sonrasında token başına ücret. Resmi sayfada bu süre için herkese açık bir istek limiti yayımlanmadı.",
    seenAt: "23.11.2026 16:38",
    seenSort: "2026-11-23 16:38",
    sourcePost: "https://x.com/i/status/2124860117409767931",
    officialUrl: "https://packet.ai/token-factory-free",
    status: "Doğrulandı",
  },
  {
    id: "2124915567614398949",
    name: "Nebius AI Cloud — Builder kredisi",
    section: "kampanya",
    category: "GPU",
    offer:
      "Nebius Builder Program, yapay zeka denemeleri için 25 $ AI Cloud kredisi duyuruyor. Resmi hesap da ücretsiz GPU kredisini doğruladı. Kart istenmediği resmi program sayfasında belirtiliyor.",
    limits:
      "Krediler verildikten 90 gün sonra doluyor (resmi program şartları). Prototip ve deneme amaçlı; üretim yükü için olduğu belirtilmiyor.",
    seenAt: "23.11.2026 20:18",
    seenSort: "2026-11-23 20:18",
    sourcePost: "https://x.com/i/status/2124915567614398949",
    officialUrl: "https://dev.nebius.com/builders",
    status: "Doğrulandı",
  },
  {
    id: "2123106127030210786",
    name: "OpenCode Hy4 Flash",
    section: "kampanya",
    category: "Kod ajanı",
    offer:
      "OpenCode, Hy4 Flash'in platformda bir süre yalnızca ücretsiz kalacağını duyurdu.",
    limits: "18 Kasım 2026 tarihli resmi gönderi 'önümüzdeki 10 gün' diyordu; 26 Kasım'da OpenCode 'hafta sonuna kadar' ücretsiz ve yalnızca OpenCode'da olduğunu yineledi (günde 10T token). Yaklaşık bitiş 28–29 Kasım 2026; katalogda ayrı bir son tarih görülmedi. Güncelleme 30 Kasım: OpenCode, Hy4 Flash'ı OpenCode'da ücretsiz kullanmaya devam edebileceğinizi ya da OpenCode Go ile 10 $'a 100 $ kullanım alabileceğinizi yazdı (x.com/i/status/2127442432409399313).",
    seenAt: "18.11.2026 20:28",
    seenSort: "2026-11-18 20:28",
    sourcePost: "https://x.com/i/status/2123106127030210786",
    officialUrl: "https://opencode.ai/console/go",
    status: "Süresi doldu",
  },
  {
    id: "2123188195202617408",
    name: "OpenAI Background Mode indirimi",
    section: "kampanya",
    category: "Fiyatlandırma",
    offer:
      "Responses API background kipinde 2 saatlik pencerede standart token fiyatına göre %30, 8 saatlikte %40 indirim. @OpenAIDevs duyurusu ve resmi dokümana göre genel beta; GPT-6.2 Astra ve GPT-6.2 Sol (doküman ayrıca GPT-6.1 Terra ve GPT-6 Luna'yı da sayıyor).",
    limits:
      "2s ve 8s pencereleri background: true ve Standard işleme ister. public beta. Süre sınırlı bir kampanya değil, fiyatlandırma özelliği.",
    seenAt: "19.11.2026 01:54",
    seenSort: "2026-11-19 01:54",
    sourcePost: "https://x.com/i/status/2123188195202617408",
    officialUrl: "https://developers.openai.com/api/docs/guides/background",
    status: "Resmi",
  },
  {
    id: "antigravity-free-hydrogen",
    name: "Google Antigravity ücretsiz plan",
    section: "ucretsiz",
    category: "Kod ajanı",
    offer:
      "Antigravity'nin 0 $/ay bireysel planı 30 Kasım 2026'dan itibaren yalnızca Gemini 4 Hydrogen'i haftalık yenilenen temel ajan kotası ile sunuyor.",
    limits:
      "Neon ve Carbon bu planda yok. Kota haftalık yenilenir ve işin karmaşıklığına göre değişir. Gemini 3.8 Flash, Claude Opus/Sonnet 4.6 ve GPT-OSS-120b 30 Kasım 2026'da kaldırıldı (Argon tüm planlardan); Free/Plus'ta tek model Hydrogen.",
    seenAt: "24.11.2026 15:45",
    seenSort: "2026-11-24 15:45",
    sourcePost: "https://x.com/i/status/2124971131312734707",
    officialUrl: "https://antigravity.google/pricing/",
    status: "Resmi",
  },
  {
    id: "2124505475517685845",
    name: "Groq ücretsiz API katmanı",
    section: "ucretsiz",
    category: "LLM API",
    offer:
      "Groq ücretsiz plan, gpt-oss modellerine API erişimi veriyor. Herkese açık aramada görülen paylaşım kart gerekmediğini de söylüyor; bu nokta resmi limit sayfasında doğrulanmadı.",
    limits:
      "Resmi doküman (gpt-oss-120b ve gpt-oss-20b): 30 istek/dk, 1.000 istek/gün, 8.000 token/dk, 200.000 token/gün. Organizasyon başına; ilk dolan limit geçerli.",
    seenAt: "22.11.2026 17:09",
    seenSort: "2026-11-22 17:09",
    sourcePost: "https://x.com/i/status/2124505475517685845",
    officialUrl: "https://console.groq.com/docs/rate-limits",
    status: "Doğrulandı",
  },
  {
    id: "2124943386729656773",
    name: "Suno — Black Friday %30",
    section: "kampanya",
    category: "Abonelik",
    offer:
      "Suno 'yılın en büyük indirimi' duyurdu. Resmi SSS: yıllık Pro, Premier ve Platinum (yalnızca web) planlarında ilk yıl %30 indirim.",
    limits: "30 Kasım 2026'ya kadar. Aylık planlar ile şarkı, indirme ve Visuals kredileri kapsam dışı. İndirim yalnızca ilk yıl; sonra normal yıllık fiyatla yenilenir. Güncelleme 1 Aralık: Suno indirimi uzattı ve 'son şans' diyor (x.com/i/status/2127557050091675825); yeni bitiş tarihi belirtilmedi.",
    seenAt: "23.11.2026 22:09",
    seenSort: "2026-11-23 22:09",
    sourcePost: "https://x.com/i/status/2124943386729656773",
    officialUrl: "https://help.suno.com/en/articles/14878337",
    status: "Süresi doldu",
  },
];

const REPOS: Repo[] = [
  {
    id: "mksglu/context-mode",
    name: "mksglu/context-mode",
    repoUrl: "https://github.com/mksglu/context-mode",
    summary: "Kodlama ajanlarının araç çıktısını (büyük komutlar, dosya okumaları, web fetch) yerel sandbox ve SQLite FTS5 indeksinde tutan eklenti; ajan logu bağlama yapıştırmak yerine indekste arar. Claude Code, Codex, OpenCode, Gemini CLI, Copilot CLI ve diğerleri.",
    saving: "Üreticinin kendi testinde ~70K token'lık debug çıktısı 817 token'a indi; uzun oturumlarda bağlam ve token faturasını ciddi düşürür.",
    license: "Elastic-2.0 (resmi siteye göre)",
    stars: null,
    checkedAt: "09.12.2026",
    handle: "webtkdev",
    status: "Kısmen doğrulandı",
    sourcePost: "https://x.com/i/status/2130343396753518819",
    seenAt: "08.12.2026 19:47",
    seenSort: "2026-12-08 19:47"
  },
  {
    id: "tadshino/free-model-rotation-skill-for-ai-agents",
    name: "tadshino/free-model-rotation-skill-for-ai-agents",
    repoUrl: "https://github.com/tadshino/free-model-rotation-skill-for-ai-agents",
    summary: "Ücretsiz LLM katmanlarını yönetmek için SKILL.md: aylık yeni ücretsiz model taraması, gateway 'auto' yerine sabit kullanım sırası, haftalık düşük token'lı mikro test ve düşürme/yükseltme kuralları. OpenRouter, LiteLLM, Groq, Ollama; Claude Code, OpenCode, Hermes.",
    saving: "Ücretsiz modelleri kalite kaybı olmadan sırayla kullanıp ücretli API'ye düşmeyi geciktirir.",
    license: "MIT (gönderiye göre, doğrulanmadı)",
    stars: null,
    checkedAt: "09.12.2026",
    handle: "KOF97AI",
    status: "Kısmen doğrulandı",
    sourcePost: "https://x.com/i/status/2130634021168382355",
    seenAt: "09.12.2026 15:01",
    seenSort: "2026-12-09 15:01"
  },
  {
    id: "opensetlabs/openset-llm",
    name: "opensetlabs/openset-llm",
    repoUrl: "https://github.com/opensetlabs/openset-llm",
    summary: "GPU'suz, 8 GB RAM'li sıradan CPU'da hızlı yerel LLM çıkarımı; OpenAI uyumlu sunucu. Paylaşıma göre 27B model 8 çekirdekte 17–20 token/sn (yazarın rakamları, doğrulanmadı).",
    saving: "Ekran kartı veya API ücreti olmadan yerelde OpenAI uyumlu model sunucusu.",
    license: "Kontrol edilemedi",
    stars: null,
    checkedAt: "09.12.2026",
    handle: "growthpatel",
    status: "Kısmen doğrulandı",
    sourcePost: "https://x.com/i/status/2130388318118346894",
    seenAt: "08.12.2026 22:45",
    seenSort: "2026-12-08 22:45"
  },
  {
    id: "PurpleDoubleD/locally-uncensored",
    name: "PurpleDoubleD/locally-uncensored",
    repoUrl: "https://github.com/PurpleDoubleD/locally-uncensored",
    summary: "Masaüstü için hepsi bir arada yerel YZ stüdyosu: sohbet, görsel ve video üretimi ile kod ajanı tek uygulamada. Windows ve Linux; Docker, terminal veya bulut gerektirmiyor.",
    saving: "Sohbet, görsel/video ve kod ajanı aboneliklerinin yerine kendi donanımında ücretsiz çalışır.",
    license: "AGPL-3.0",
    stars: null,
    checkedAt: "08.12.2026",
    handle: "HeIsRav3n",
    status: "Kısmen doğrulandı",
    sourcePost: "https://x.com/i/status/2130302165235490969",
    seenAt: "08.12.2026 17:02",
    seenSort: "2026-12-08 17:02"
  },
  {
    id: "Niko1221/Strata",
    name: "Niko1221/Strata",
    repoUrl: "https://github.com/Niko1221/Strata",
    summary: "Büyük modelleri sıradan donanımda çalıştıran tek tıkla kurulan yerel çıkarım motoru (Windows/Linux/Mac; Intel, AMD, NVIDIA, Apple). Hesap veya bulut gerekmiyor; GitHub trendlerinde ilk sıralarda.",
    saving: "Yerel modelle API ve abonelik ücretini sıfırlar; gönderilere göre Claude Code yerel modele bağlanabiliyor (12 GB VRAM'de 35B–125B iddiası doğrulanmadı).",
    license: "MIT",
    stars: 55659,
    checkedAt: "07.12.2026",
    handle: "JJ18g0",
    status: "Doğrulandı",
    sourcePost: "https://x.com/i/status/2129882323651047589",
    seenAt: "07.12.2026 13:14",
    seenSort: "2026-12-07 13:14",
  },
  {
    id: "Alishahryar1/free-claude-code",
    name: "Alishahryar1/free-claude-code",
    repoUrl: "https://github.com/Alishahryar1/free-claude-code",
    summary: "Yerel proxy/router: Claude Code, Codex, Antigravity CLI, OpenCode, Cline, VS Code ve diğer araçların isteklerini birçok sağlayıcının ücretsiz katmanlarına (NVIDIA NIM, OpenRouter, Groq vb.) yönlendirir. Masaüstü tepsi + web paneli; 6 Aralık'ta yeni sürüm.",
    saving: "Ücretli abonelik yerine sağlayıcıların ücretsiz kotalarını birleştirir (repo '1.3B+ ücretsiz token' diyor; gerçek miktar sağlayıcı limitlerine bağlı). Sağlayıcı kullanım şartlarını kontrol et.",
    license: "Belirtilmemiş (GitHub NOASSERTION; gönderiye göre AGPL-3.0)",
    stars: 77680,
    checkedAt: "06.12.2026",
    handle: "tassels__",
    status: "Kısmen doğrulandı",
    sourcePost: "https://x.com/i/status/2129542871896473603",
    seenAt: "06.12.2026 14:46",
    seenSort: "2026-12-06 14:46",
  },
  {
    id: "mozilla-ai/otari",
    name: "mozilla-ai/otari",
    repoUrl: "https://github.com/mozilla-ai/otari",
    summary: "Mozilla AI'ın kendin barındırdığın açık kaynak YZ gateway'i: 40+ sağlayıcı için tek endpoint, sanal anahtarlar, bütçeler ve kullanım takibi. Pi ajanı için harcama takibi eklentisi de var (mozilla-ai/pi-otari).",
    saving: "Bütçe limitleri ve sağlayıcılar arası yönlendirme ile token harcamasını sınırlar; ücretli gateway/SaaS yerine self-host.",
    license: "Apache-2.0",
    stars: 1045,
    checkedAt: "06.12.2026",
    handle: "WasimShips",
    status: "Doğrulandı",
    sourcePost: "https://x.com/i/status/2129506889130184822",
    seenAt: "06.12.2026 12:23",
    seenSort: "2026-12-06 12:23",
  },
  {
    id: "ArtificialAnalysis/Tokedex",
    name: "ArtificialAnalysis/Tokedex",
    repoUrl: "https://github.com/ArtificialAnalysis/Tokedex",
    summary: "Artificial Analysis'in açık kaynak router ve token yönetim gateway'i; gönderiye göre istekleri zekâ, hız ve maliyet benchmark'larına göre yönlendirebiliyor.",
    saving: "Her isteği pahalı modele göndermek yerine maliyet/kalite dengesine göre ucuz modele yönlendirerek API faturasını düşürür.",
    license: "MIT",
    stars: 147,
    checkedAt: "06.12.2026",
    handle: "ondol_log",
    status: "Kısmen doğrulandı",
    sourcePost: "https://x.com/i/status/2129582912471507403",
    seenAt: "06.12.2026 17:25",
    seenSort: "2026-12-06 17:25",
  },
  {
    id: "tarpetos/mimvox",
    name: "tarpetos/mimvox",
    repoUrl: "https://github.com/tarpetos/mimvox",
    summary: "Kendi sesini bilgisayarında klonla: 60+ dilde metin okuma ve videoları kendi sesinle başka dile dublaj. Tamamen yerel, erken sürüm. Gönderiye göre OmniVoice + RVC ile çalışıyor ve Claude/yerel ajanlar için MCP sunucusu var.",
    saving: "ElevenLabs gibi ücretli ses klonlama/TTS aboneliği yerine yerel çalışır; abonelik ve hız sınırı yok.",
    license: "Belirtilmemiş (GitHub NOASSERTION)",
    stars: 585,
    checkedAt: "05.12.2026",
    handle: "uzair__afridi",
    status: "Kısmen doğrulandı",
    sourcePost: "https://x.com/i/status/2129190723534626991",
    seenAt: "05.12.2026 15:26",
    seenSort: "2026-12-05 15:26",
  },
  {
    id: "rtk-ai/rtk",
    name: "rtk-ai/rtk",
    repoUrl: "https://github.com/rtk-ai/rtk",
    summary: "Kodlama ajanının önüne oturan, bağımlılıksız tek dosyalık Rust CLI vekili: uzun terminal çıktısını süzüp ajana kısaltılmış halini verir.",
    saving: "Repo açıklamasına göre yaygın geliştirici komutlarında token tüketimi %60–90 düşer (yazarın iddiası, bağımsız ölçüm görmedim).",
    license: "Apache-2.0",
    stars: 88806,
    checkedAt: "05.12.2026",
    handle: "luanbuilds",
    status: "Doğrulandı",
    sourcePost: "https://x.com/i/status/2127553729360728073",
    seenAt: "01.12.2026 03:01",
    seenSort: "2026-12-01 03:01",
  },
  {
    id: "JuliusBrussee/caveman",
    name: "JuliusBrussee/caveman",
    repoUrl: "https://github.com/JuliusBrussee/caveman",
    summary: "Ajanı kısa cevap vermeye iten skill ve yerel vekil: cevapları kısaltır, araç çıktısını küçültür; orijinaller kurtarılabilir. Claude Code, Codex, Gemini CLI ve diğerleriyle çalışır.",
    saving: "Gönderideki listeye göre çıktı token'ları ortalama %65 azalır (%22–87 aralığı, yalnızca çıktı token'ları; yazarın kıyası).",
    license: "Apache-2.0",
    stars: 124901,
    checkedAt: "05.12.2026",
    handle: "WojakTheDev",
    status: "Doğrulandı",
    sourcePost: "https://x.com/i/status/2127669698305409341",
    seenAt: "01.12.2026 10:42",
    seenSort: "2026-12-01 10:42",
  },
  {
    id: "microsoft/FreeHand",
    name: "microsoft/FreeHand",
    repoUrl: "https://github.com/microsoft/FreeHand",
    summary: "Microsoft Research'ün açık kaynak ajan iskeleti (alfa): ~200 kelimelik istem, tek bash aracı, modelin kendi bağlamını düzenlemesi ve harcamayı gösteren bir sayaç. Makale: arXiv 2612.02442.",
    saving: "Makalenin testlerinde 11 senaryoda Codex, Claude Code ve Gemini CLI'ı geçti, yaklaşık %49 daha ucuz; zayıf modellerde üretici araçları önde (yazarların ölçümü).",
    license: "MIT",
    stars: 1699,
    checkedAt: "05.12.2026",
    handle: "67bruh67",
    status: "Doğrulandı",
    sourcePost: "https://x.com/i/status/2128103828620996729",
    seenAt: "02.12.2026 15:27",
    seenSort: "2026-12-02 15:27",
  },
  {
    id: "tashfeenahmed/freellmapi",
    name: "tashfeenahmed/freellmapi",
    repoUrl: "https://github.com/tashfeenahmed/freellmapi",
    summary: "87 sağlayıcının ücretsiz API limitlerini tek OpenAI uyumlu /v1 ucunda birleştiren ağ geçidi; bir sağlayıcının limiti dolunca otomatik diğerine geçer (1.313 ücretsiz model ucu).",
    saving: "Repo ayda yaklaşık 10 milyar ücretsiz token iddia ediyor; gerçek kota her sağlayıcının kendi ücretsiz limitidir ve değişebilir (toplam doğrulanmadı).",
    license: "MIT",
    stars: 62239,
    checkedAt: "05.12.2026",
    handle: "rakibalislamm",
    status: "Doğrulandı",
    sourcePost: "https://x.com/i/status/2126655489387929750",
    seenAt: "28.11.2026 15:32",
    seenSort: "2026-11-28 15:32",
  },
  {
    id: "SaladDay/cc-switch-cli",
    name: "SaladDay/cc-switch-cli",
    repoUrl: "https://github.com/SaladDay/cc-switch-cli",
    summary: "Claude Code, Codex ve Gemini CLI için çok platformlu Rust CLI; gönderi OpenCode'u da sayıyor. Sağlayıcı ve modeli tek TUI veya komutla değiştirirsiniz.",
    saving: "Bir plan dolunca yapılandırma dosyası düzenlemeden başka sağlayıcıya veya ucuz modele geçersin.",
    license: "MIT",
    stars: 5667,
    checkedAt: "05.12.2026",
    handle: "luanbuilds",
    status: "Doğrulandı",
    sourcePost: "https://x.com/i/status/2127745909349872057",
    seenAt: "01.12.2026 15:45",
    seenSort: "2026-12-01 15:45",
  },
  {
    id: "junhoyeo/tokscale",
    name: "junhoyeo/tokscale",
    repoUrl: "https://github.com/junhoyeo/tokscale",
    summary: "Claude Code, Codex, Cursor, Gemini CLI ve onlarca ajanın yerel oturum dosyalarından token kullanımını okuyup model ve oturum başına harcamayı gösteren Rust CLI. API anahtarı gerekmez.",
    saving: "Hangi model ve oturumun kotayı yediğini görür, pahalı alışkanlıkları bulursun.",
    license: "MIT",
    stars: 5952,
    checkedAt: "05.12.2026",
    handle: "hsianghui",
    status: "Doğrulandı",
    sourcePost: "https://x.com/i/status/2126964663992864846",
    seenAt: "29.11.2026 12:01",
    seenSort: "2026-11-29 12:01",
  },
  {
    id: "mvalentsev/awesome-free-ai-coding",
    name: "mvalentsev/awesome-free-ai-coding",
    repoUrl: "https://github.com/mvalentsev/awesome-free-ai-coding",
    summary: "Yasal ücretsiz LLM API'leri, kartsız denemeleri ve ücretsiz kodlama ajanlarını haftada iki kez prob ile doğrulayan, kendini güncelleyen liste.",
    saving: "Hangi ücretsiz katmanın hâlâ açık olduğunu ve limitini tek yerde görürsün (örneğin Regolo sayfası 30 Kasım'da doğrulanmış).",
    license: "MIT",
    stars: 307,
    checkedAt: "05.12.2026",
    status: "Doğrulandı",
    sourcePost: "https://mvalentsev.github.io/awesome-free-ai-coding/",
    seenAt: "05.12.2026 01:40",
    seenSort: "2026-12-05 01:40",
  },
  {
    id: "vimtor/opencode-plugins",
    name: "vimtor/opencode-plugins (opencode-fallback-model)",
    repoUrl: "https://github.com/vimtor/opencode-plugins/tree/main/packages/opencode-fallback-model",
    summary: "OpenCode için kişisel eklentiler; opencode-fallback-model paketi, model limite takılınca yedek modele geçen bir zincir kurmak için başlangıç noktası.",
    saving: "Ana model limite çarpınca ucuz modele düşersin; zamanlanmış işler limitte ölmez (kullanıcı gönderisi).",
    license: "MIT",
    stars: 44,
    checkedAt: "05.12.2026",
    handle: "apoorvdarshan",
    status: "Doğrulandı",
    sourcePost: "https://x.com/i/status/2128977669039796224",
    seenAt: "05.12.2026 01:20",
    seenSort: "2026-12-05 01:20",
  },
  {
    id: "muaaz9329/cheap-ag",
    name: "muaaz9329/cheap-ag",
    repoUrl: "https://github.com/muaaz9329/cheap-ag",
    summary: "Claude Code ve Codex için tek MCP sunucusu: ucuz bir model kodun tamamını yazar, pahalı model yalnızca plan ve inceleme yapar, testler neyin kabul edileceğine karar verir.",
    saving: "Gönderiye göre Opus kullanımı %63 azalır ve bir özellik ~0,005 $ token ile çıkar (yazarın tek örneği, doğrulanmadı).",
    license: "MIT",
    stars: 344,
    checkedAt: "05.12.2026",
    handle: "luanbuilds",
    status: "Doğrulandı",
    sourcePost: "https://x.com/i/status/2127745909349872057",
    seenAt: "01.12.2026 15:45",
    seenSort: "2026-12-01 15:45",
  },
  {
    id: "aicodeking/leanrea",
    name: "aicodeking/leanrea",
    repoUrl: "https://github.com/aicodeking/leanrea",
    summary: "REA (Reverse Engineer Anything) MCP yığınının yerine geçen 8 KB'lık tek skill: MCP yerine düz CLI araçlarını kullanır, 207 araç şemasını bağlama yüklemez.",
    saving: "Repo kendi kıyasında %38 daha hızlı ve %35 daha ucuz diyor; şema yüklememek bağlamı küçültür (yazarın ölçümü).",
    license: "MIT",
    stars: 5364,
    checkedAt: "05.12.2026",
    handle: "sketch942001",
    status: "Doğrulandı",
    sourcePost: "https://x.com/i/status/2128867843840397518",
    seenAt: "04.12.2026 18:03",
    seenSort: "2026-12-04 18:03",
  },
  {
    id: "FalkorDB/Auryn",
    name: "FalkorDB/Auryn",
    repoUrl: "https://github.com/FalkorDB/Auryn",
    summary: "Kod tabanını FalkorDB'de bir kod grafiğine çeviren ve ajanın MCP üzerinden sorguladığı araç (16 dil ve SQL). Her cevap dosya ve satır numarası verir; kod makineden çıkmaz.",
    saving: "FalkorDB'nin kendi testinde Django'da Claude Code %47 daha ucuz ve %66 daha hızlı; dosyaları tek tek gezmek yerine haritadan sorar (üreticinin testi).",
    license: "MIT",
    stars: 446,
    checkedAt: "05.12.2026",
    handle: "Ldataengineer",
    status: "Doğrulandı",
    sourcePost: "https://x.com/i/status/2128875665948573957",
    seenAt: "04.12.2026 18:34",
    seenSort: "2026-12-04 18:34",
  },
  {
    id: "backnotprop/plannotator",
    name: "backnotprop/plannotator",
    repoUrl: "https://github.com/backnotprop/plannotator",
    summary: "Ajanın planını terminal yerine görsel bir çalışma alanında inceleyip not düşmenizi ve geri bildirimi ajana göndermenizi sağlar.",
    saving: "Hatalı planı kod yazılmadan düzeltirsin; gönderideki gerekçeye göre sonradan düzeltmek daha pahalı.",
    license: "Apache-2.0",
    stars: 16497,
    checkedAt: "05.12.2026",
    handle: "leovancex",
    status: "Doğrulandı",
    sourcePost: "https://x.com/i/status/2127985899224825911",
    seenAt: "02.12.2026 07:39",
    seenSort: "2026-12-02 07:39",
  },
  {
    id: "Fission-AI/OpenSpec",
    name: "Fission-AI/OpenSpec",
    repoUrl: "https://github.com/Fission-AI/OpenSpec",
    summary: "Kodlama asistanları için spesifikasyon odaklı geliştirme: ajan dosyaya dokunmadan önce spec yazar.",
    saving: "Gönderiye göre ilk taslakta bozuk kod üretimini ve kota yakan yeniden işleri önler (doğrulanmadı).",
    license: "MIT",
    stars: 76423,
    checkedAt: "05.12.2026",
    handle: "luanbuilds",
    status: "Doğrulandı",
    sourcePost: "https://x.com/i/status/2127553729360728073",
    seenAt: "01.12.2026 03:01",
    seenSort: "2026-12-01 03:01",
  },
  {
    id: "salmanzafar949/claude-code-handoff",
    name: "salmanzafar949/claude-code-handoff",
    repoUrl: "https://github.com/salmanzafar949/claude-code-handoff",
    summary: "Claude Code için eklenti: otomatik sıkıştırmadan önce ajan kendi devir notunu yazıp ondan devam eder.",
    saving: "Yazar, temizlemeden sonra bağlamın %86 küçüldüğünü ve sonraki istekte %40 daha az token gittiğini söylüyor (yazarın ölçümü; çok yeni, 3 yıldız).",
    license: "MIT",
    stars: 3,
    checkedAt: "05.12.2026",
    handle: "salmanzafar949",
    status: "Kısmen doğrulandı",
    sourcePost: "https://x.com/i/status/2127769009370386627",
    seenAt: "01.12.2026 17:17",
    seenSort: "2026-12-01 17:17",
  },
];

const CONTENT: ContentItem[] = [
  {
    id: "2130332584731398486",
    kind: "cli",
    title: "Claude Code'u Ollama ile 0 $'a çalıştır: `ollama launch claude`",
    summary: "Ollama, Anthropic uyumlu API'siyle Claude Code'u yerel veya bulut modellere bağlıyor. Resmi dokümana göre `ollama launch claude` yeterli; yerel modellerde bağlamı 64k+ yap. Betik/CI için `ollama launch claude --model <model> --yes -- -p \"...\"`.",
    saving: "Anthropic aboneliği veya API anahtarı olmadan Claude Code iş akışını yerel ücretsiz modellerle sürdürürsün.",
    handle: "EXM7777",
    status: "Doğrulandı (resmi doküman)",
    officialUrl: "https://docs.ollama.com/integrations/claude-code",
    seenAt: "08.12.2026 19:04",
    seenSort: "2026-12-08 19:04",
    sourcePost: "https://x.com/i/status/2130332584731398486"
  },
  {
    id: "2130383646628417612",
    kind: "launch",
    title: "Antigravity'ye Nano Banana 3 görsel üretim alt ajanı geldi",
    summary: "Google Antigravity'de yerleşik görsel üretim alt ajanı artık Nano Banana 3 kullanıyor; tam hex kodları, yazı tipleri ve şeffaf arka planla proje varlıkları üretebiliyor.",
    saving: "Proje görsellerini ayrı görsel aracı aboneliği olmadan IDE içinde üretirsin.",
    handle: "antigravity",
    status: "Resmi",
    officialUrl: null,
    seenAt: "08.12.2026 22:26",
    seenSort: "2026-12-08 22:26",
    sourcePost: "https://x.com/i/status/2130383646628417612"
  },
  {
    id: "2130671310820769917",
    kind: "cli",
    title: "Antigravity'de deneysel 'deepagent' ve 'review-agent' iddiası",
    summary: "Paylaşıma göre Antigravity'de iki deneysel ajan görüldü: karmaşık kodlama işlerini planlayıp doğrulayan deepagent ve kodu denetleyen review-agent. Resmi duyuru görmedim.",
    saving: "Doğrulanırsa ayrı kod inceleme aracına ödeme ihtiyacını azaltabilir.",
    handle: "JamesMalsawm",
    status: "Doğrulanmadı",
    officialUrl: null,
    seenAt: "09.12.2026 17:30",
    seenSort: "2026-12-09 17:30",
    sourcePost: "https://x.com/i/status/2130671310820769917"
  },
  {
    id: "2129962135665189017",
    kind: "tip",
    title: "OpenCode Console Batch API: 50k isteğe kadar toplu gönderim, %50 indirim",
    summary: "OpenCode Console'a Batch API geldi: tek çağrıda 50 bine kadar istek, sonuçlar 24 saat içinde. Resmi dokümana göre Claude, GPT ve Gemini modellerinde normal fiyatın %50'si; Grok 4.5–4.7'de %80'i.",
    saving: "Değerlendirme, veri etiketleme ve acil olmayan toplu işlerde token maliyetini yarıya indirir.",
    handle: "vimtor",
    status: "Doğrulandı (resmi doküman)",
    officialUrl: "https://opencode.ai/docs/console/api/batches",
    seenAt: "07.12.2026 18:32",
    seenSort: "2026-12-07 18:32",
    sourcePost: "https://x.com/i/status/2129962135665189017"
  },
  {
    id: "2129753628911308925",
    kind: "tip",
    title: "Gemini API: Logan Kilpatrick tüm hız limitlerinin üç katına çıkarılacağını söyledi",
    summary: "Tier 1 kısıtlamasıyla ilgili bir yanıtta Logan Kilpatrick, ekipten tüm rate limitleri üç katına çıkarmasını istediğini ve değişikliğin ertesi sabah (PST) devreye gireceğini yazdı. Ücretsiz katmanı kapsayıp kapsamadığı belirtilmedi; resmi limit sayfasında doğrulamadım.",
    saving: "Aynı ücret katmanında daha fazla istek: kota için üst tier'a geçme (harcama) ihtiyacını azaltabilir.",
    handle: "OfficialLoganK",
    status: "Resmi (X yanıtı, rakamlar doğrulanmadı)",
    officialUrl: null,
    seenAt: "07.12.2026 04:43",
    seenSort: "2026-12-07 04:43",
    sourcePost: "https://x.com/i/status/2129753628911308925"
  },
  {
    id: "2130114071387369931",
    kind: "cli",
    title: "Simon Willison LLM CLI: herhangi bir OpenAI uyumlu uç nokta desteği",
    summary: "Simon Willison, LLM CLI'nin bu yılki yeniliklerini anlatan video yayınladı: reasoning token gösterimi, herhangi bir OpenAI uyumlu uç nokta desteği ve Datasette entegrasyonu.",
    saving: "OpenRouter :free, yerel model veya ucuz sağlayıcı uç noktalarını tek CLI'dan kullanıp ücretli API'lere bağımlılığı azaltırsın.",
    handle: "simonw",
    status: "Kaynak: geliştiricinin kendi gönderisi",
    officialUrl: "https://www.youtube.com/watch?v=Sseapp4W3yk",
    seenAt: "08.12.2026 04:35",
    seenSort: "2026-12-08 04:35",
    sourcePost: "https://x.com/i/status/2130114071387369931"
  },
  {
    id: "2129906548365287800",
    kind: "tip",
    title: "Gemini API: Gemini 4'te SSD'li kalıcı örtük önbellek (12 saate kadar, ek ücret yok)",
    summary: "Google, önbellek isabet oranını birçok durumda %10+ artırdığını ve 29 Kasım'dan beri önbellek kaçırmalarını yaklaşık yarıya indirdiğini açıkladı. Resmi dokümana göre Gemini 4 modelleri RAM'den düşen önekleri şifreli SSD'de 12 saate kadar tutabiliyor; depolama ücreti yok, SSD isabetleri de %95 önbellekli girdi indirimi alıyor (garanti değil, best-effort).",
    saving: "Sistem talimatı, araç şemaları ve dokümanları sabit önek olarak başa koyarsan tekrar eden çağrılarda girdi maliyeti %95'e kadar düşer.",
    handle: "patloeber",
    status: "Doğrulandı (resmi doküman)",
    officialUrl: "https://aistudio.google.com/docs/caching",
    seenAt: "07.12.2026 14:51",
    seenSort: "2026-12-07 14:51",
    sourcePost: "https://x.com/i/status/2129906548365287800",
  },
  {
    id: "2129919614444331258",
    kind: "cli",
    title: "Claude Code: 'Claude-drafted feedback'i kapat — feedbackDrafts: \"off\"",
    summary: "Claude Code, araç tekrar tekrar hata verdiğinde veya hatasını düzelttiğinde Anthropic için hata raporu taslağı yazabiliyor (SendFeedback); varsayılan açık. Resmi dokümanda ayar /config → Claude-drafted feedback; 'quiet' yalnızca kartları gizler, taslak yine yazılır. Kapatmak için off (feedbackDrafts), tek oturum için CLAUDE_CODE_SEND_FEEDBACK=0.",
    saving: "Taslaklar oturumunda, planının kotasıyla üretiliyor; kapatınca bu ek token harcaması durur (gönderilere göre miktar küçük).",
    handle: "texhnogatsby",
    status: "Doğrulandı (resmi doküman)",
    officialUrl: "https://code.claude.com/docs/en/tools-reference",
    seenAt: "07.12.2026 15:43",
    seenSort: "2026-12-07 15:43",
    sourcePost: "https://x.com/i/status/2129919614444331258",
  },
  {
    id: "2129671417801441444",
    kind: "cli",
    title: "Antigravity: ayarlardan bağlam penceresi ve kota kullanımını göster",
    summary: "Antigravity ekip lideri Varun Mohan: ayarlardan bağlam penceresi kullanımı ve kota görselleştirmesi açılabiliyor. Daha büyük bağlamın kaliteyi artırmadığını, yalnızca kota tüketimini artırabileceğini vurguladı.",
    saving: "Bağlamın şiştiğini görüp erken yeni oturum açarak veya sıkıştırarak Gemini kotasını daha uzun kullanırsın.",
    handle: "_mohansolo",
    status: "Resmi (ekip duyurusu, X)",
    officialUrl: null,
    seenAt: "06.12.2026 23:16",
    seenSort: "2026-12-06 23:16",
    sourcePost: "https://x.com/i/status/2129671417801441444",
  },
  {
    id: "2129591261149729161",
    kind: "tip",
    title: "Qwen4-35B-A3B 8 GB VRAM'de 250K bağlam, ~28 tok/sn (llama.cpp MoE önbellek ayarları)",
    summary: "@analogalok, IQ3_XXS kuantizasyonuyla 8 GB RTX 4060 dizüstü + 16 GB RAM'de 250K bağlam çalıştırdı: ~378 tok/sn prefill, 28 tok/sn üretim. Sıcak uzmanları GPU'da tutan --moe-cache-mib / -ncmoe ayarları ve Windows'ta ~7,5 GB VRAM sınırının altında kalma ipucu paylaştı. Yazarın ölçümü.",
    saving: "Orta seviye dizüstünde uzun bağlamlı yerel model: API token ücreti sıfır.",
    handle: "analogalok",
    status: "Doğrulanmadı",
    seenAt: "06.12.2026 17:58",
    seenSort: "2026-12-06 17:58",
    sourcePost: "https://x.com/i/status/2129591261149729161",
  },
  {
    id: "2129582905618051341",
    kind: "cli",
    title: "Claude Code: boşta otomatik sıkıştırmayı kapat — \"idleCompaction\": false",
    summary: "Uzun açık kalan oturumlar ~1 saatlik prompt önbelleği bitmeden boşta özetleniyor (gönderide günde 3 kez, bağlamın %20–33'ünde). Resmi ayar dokümanına göre ~/.claude/settings.json içine \"idleCompaction\": false (v2.1.290+; v2.1.302+ /config ile). Eşiği CLAUDE_CODE_IDLE_COMPACT_MIN_TOKENS ile yükseltmek de mümkün.",
    saving: "Gereksiz özetleme turlarını ve önbellek kaybı sonrası yeniden okuma tokenlarını önler; kotayı uzatır.",
    handle: "ethanflow_lab",
    status: "Doğrulandı (resmi doküman)",
    officialUrl: "https://code.claude.com/docs/en/settings-reference",
    seenAt: "06.12.2026 17:25",
    seenSort: "2026-12-06 17:25",
    sourcePost: "https://x.com/i/status/2129582905618051341",
  },
  {
    id: "2129589055507890204",
    kind: "warn",
    title: "Antigravity: Gemini 4 Hydrogen kotayı çok hızlı tüketiyor (iddia)",
    summary: "Bir kullanıcı Antigravity'de Gemini Hydrogen'in aşırı kota yediğini, kaçınılması gerektiğini yazdı. Tek kaynak, az etkileşim; resmi açıklama görmedim.",
    saving: "Kota sıfırlamasından sonra ağır işlerde kullanımı izleyip gerekirse başka modele geçmek kotanın erken bitmesini önleyebilir.",
    handle: "quantumaidev",
    status: "Doğrulanmadı",
    seenAt: "06.12.2026 17:49",
    seenSort: "2026-12-06 17:49",
    sourcePost: "https://x.com/i/status/2129589055507890204",
  },
  {
    id: "2129221757513134415",
    kind: "warn",
    title: "Claude: Fable 5.2 haftalık kotayı Opus 5.5'ten 3,6 kat hızlı tüketiyor (iddia)",
    summary: "@JamesMalsawm, 200 $ ve üstü planlarda haftalık kotanın dayanması için Opus 5.5'te kalmayı öneriyor; Fable 5.2'nin kotayı 3,6 kat hızlı yediğini söylüyor. Oranı resmi kaynakta doğrulamadım.",
    saving: "Varsayılan modeli Opus 5.5'te tutmak haftalık kotayı uzatabilir.",
    handle: "JamesMalsawm",
    status: "Doğrulanmadı",
    seenAt: "05.12.2026 17:30",
    seenSort: "2026-12-05 17:30",
    sourcePost: "https://x.com/i/status/2129221757513134415",
  },
  {
    id: "2129085508395671853",
    kind: "cli",
    title: "T3 Code + Antigravity aboneliği: yasaklar başka yerde auth kullanımından",
    summary: "Theo'ya göre görülen Antigravity yasak örneklerinin hepsi Antigravity girişinin başka araçlarda kullanılmasından; T3 Code'un Antigravity aboneliğiyle kullanımı güvenli. Google tarafında resmi açıklama görmedim.",
    saving: "Aboneliği desteklenen istemcide kullanıp hesabın kapanma riskini (ve yeni abonelik masrafını) önlersin.",
    handle: "theo",
    status: "Doğrulanmadı",
    seenAt: "05.12.2026 08:28",
    seenSort: "2026-12-05 08:28",
    sourcePost: "https://x.com/i/status/2129085508395671853",
  },
  {
    id: "2128985771411673205",
    kind: "launch",
    title: "Gemini API: anında kota katmanı yükseltme ve daha iyi önbellekleme",
    summary: "Logan Kilpatrick: Gemini API'de kota katmanı yükseltmesi artık anında; önbellekleme iyileştirmeleri birçok durumda önbellek isabet oranını %10'dan fazla artırıyor.",
    saving: "Daha yüksek önbellek isabeti, tekrar eden bağlamda girdi token maliyetini düşürür.",
    handle: "OfficialLoganK",
    status: "Resmi",
    seenAt: "05.12.2026 01:52",
    seenSort: "2026-12-05 01:52",
    sourcePost: "https://x.com/i/status/2128985771411673205",
  },
  {
    id: "2129179838657573094",
    kind: "tip",
    title: "Qwen4-35B-A3B 8 GB'lık RTX 4060 dizüstünde 18 tok/sn (llama.cpp)",
    summary: "@analogalok, Unsloth UD-Q4_K_XL kuantizasyonunu 8 GB VRAM + 16 GB RAM'li oyun dizüstünde ana dal llama.cpp ile saniyede 18 token çalıştırdığını paylaştı; önceki gün 24 GB 4090'da 1M bağlam. Yazarın ölçümü.",
    saving: "Orta seviye GPU'da yerel açık model, API token ücretini sıfırlar.",
    handle: "analogalok",
    status: "Doğrulanmadı",
    seenAt: "05.12.2026 14:43",
    seenSort: "2026-12-05 14:43",
    sourcePost: "https://x.com/i/status/2129179838657573094",
  },
  {
    id: "2128764669267791958",
    kind: "cli",
    title: "Claude Code /usage, /context, /compact: limite ne kadar yakınsın?",
    summary: "Resmi komut dokümanına göre /usage oturum maliyetini, plan limitlerini ve etkinliği gösterir (/cost ve /stats takma ad); /context bağlam penceresini neyin doldurduğunu gösterir; /compact konuşmayı özetleyip yer açar. Gönderi Codex'te /status'un canlı kullanım ve limit gösterdiğini, Gemini CLI'da /stats model ve /compress komutlarını söylüyor; Gemini CLI komutlarını resmi dokümandan doğrulamadım.",
    saving: "Kotayı neyin yediğini görüp uzun oturumda bağlamı küçültür, token israfını azaltırsın.",
    handle: "carelessdept",
    status: "Doğrulandı",
    officialUrl: "https://code.claude.com/docs/en/commands",
    seenAt: "04.12.2026 11:13",
    seenSort: "2026-12-04 11:13",
    sourcePost: "https://x.com/i/status/2128764669267791958",
  },
  {
    id: "2128764669267791958-doctor",
    kind: "cli",
    title: "Claude Code /doctor: haftada bir kullanım denetimi (iddia)",
    summary: "Gönderi, ücretli planlarda /doctor'ın son 7 günü inceleyip plan kullanımını düşürecek değişiklikler önerdiğini söylüyor. Resmi doküman /doctor'ı kurulum, ayar ve CLAUDE.md sorunlarını tarayıp düzeltme öneren bir kurulum denetimi olarak tanımlıyor; kullanım azaltma iddiası dokümanda doğrulanmadı.",
    saving: "Ayar kaynaklı gereksiz kullanımı yakalayabilirsin (iddia, doğrulanmadı).",
    handle: "carelessdept",
    status: "Kısmen doğrulandı",
    officialUrl: "https://code.claude.com/docs/en/commands",
    seenAt: "04.12.2026 11:13",
    seenSort: "2026-12-04 11:12",
    sourcePost: "https://x.com/i/status/2128764669267791958",
  },
  {
    id: "2127221079932285366",
    kind: "cli",
    title: "Claude Code /import: Codex veya Gemini ayarlarını yeniden kurmadan taşı",
    summary: "Resmi dokümana göre /import [codex|gemini|cursor] [--dry-run] diğer ajanın talimat dosyalarını, MCP sunucularını, komutlarını, alt ajanlarını ve skill'lerini Claude Code'a aktarır; --dry-run yazmadan önizleme verir. Gönderi 'claude import codex' yazıyor; doküman bunu oturum içi slash komutu olarak veriyor.",
    saving: "Bir ajanın limiti dolunca diğerine geçerken ayarları elle yeniden kurmak zorunda kalmazsın.",
    handle: "LaEshaAI",
    status: "Doğrulandı",
    officialUrl: "https://code.claude.com/docs/en/commands",
    seenAt: "30.11.2026 05:00",
    seenSort: "2026-11-30 05:00",
    sourcePost: "https://x.com/i/status/2127221079932285366",
  },
  {
    id: "2128977669039796224",
    kind: "cli",
    title: "OpenCode'da limit dolunca otomatik model yedeği",
    summary: "OpenCode'da yerleşik model yedekleme yok; kullanıcı vimtor/opencode-plugins içindeki opencode-fallback-model eklentisinden yola çıkıp kendi zincirini kurdu: ana model limite takılınca Opus'a, sonra OpenCode Go'daki DeepSeek V4.1 Flash'a geçip aynı cevabı bitiriyor. Eklenti yolu GitHub'da doğrulandı; zincir yazarın kendi kurulumu.",
    saving: "Limit dolunca iş durmaz, ucuz modele düşerek devam eder.",
    handle: "apoorvdarshan",
    status: "Kısmen doğrulandı",
    officialUrl: "https://github.com/vimtor/opencode-plugins/tree/main/packages/opencode-fallback-model",
    seenAt: "05.12.2026 01:20",
    seenSort: "2026-12-05 01:20",
    sourcePost: "https://x.com/i/status/2128977669039796224",
  },
  {
    id: "2127509617630740964",
    kind: "cli",
    title: "Claude Code'un dosya okumasını Gemini CLI'a yaptırma (iddia)",
    summary: "Gönderi, Claude Code'un dosyaları kendisi okumak yerine Gemini CLI'dan (1M bağlam) nereye bakacağını sormasını öneriyor; yaklaşık 200 satır Python ile kurulduğu söyleniyor. Yazı dosya okuma token'larında %99,95 azalma ve 20K satırlık repo taraması için yaklaşık 0,60 $ diyor. Rakamlar yazarın; bağımsız ölçüm ve repo bağlantısı doğrulanmadı.",
    saving: "Büyük repolarda dosya okuma token'ı yerine ucuz uzun bağlamlı model taraması (doğrulanmadı).",
    handle: "danikkk_wqs",
    status: "Doğrulanmadı",
    seenAt: "01.12.2026 00:06",
    seenSort: "2026-12-01 00:06",
    sourcePost: "https://x.com/i/status/2127509617630740964",
  },
  {
    id: "2128717394419777709",
    kind: "warn",
    title: "'Claude Code tamamen ücretsiz, ayda 10 milyar token' videosu doğrulanamadı",
    summary: "Gönderi, 'gizli ayar ve 1 araç' ile Claude Code'u kartsız ve aboneliksiz ayda 10 milyar token ücretsiz kullanmayı vaat ediyor; metinde yalnızca video var, araç adı veya bağlantı yok. 10 milyar token rakamı FreeLLMAPI deposunun (Repolar sekmesi) iddiasıyla aynı, ama gönderiyle bağlantısı kurulmadı.",
    saving: "Ücretsiz sağlayıcı kotalarını birleştiren ağ geçidiyle benzer sonuç mümkün olabilir; gönderideki yöntem doğrulanmadı.",
    handle: "MavikFi",
    status: "Doğrulanmadı",
    seenAt: "04.12.2026 08:05",
    seenSort: "2026-12-04 08:05",
    sourcePost: "https://x.com/i/status/2128717394419777709",
  },
  {
    id: "2128733441877581981",
    kind: "warn",
    title: "Google AI Pro 1 yıl 'bedava': öğrenci uygunluğunu Cloud Shell ile aşma yöntemi (resmi değil)",
    summary: "Gönderi, öğrenci sayfasında 'uygun değil' çıkarsa Cloud Console IAM ve Cloud Shell yetkilendirmesiyle teklifi açmayı anlatıyor. Resmi Türkiye öğrenci teklifi ayrı ve Google TR blogunda (Ücretsiz sekmesindeki Google AI Plus kaydı); bu yöntem Google'ın tarif ettiği bir yol değil, hesap kısıtlama riski olabilir.",
    saving: "Resmi öğrenci teklifini kullan; bu yöntem doğrulanmadı.",
    handle: "Nafis_4v",
    status: "Doğrulanmadı",
    seenAt: "04.12.2026 09:09",
    seenSort: "2026-12-04 09:09",
    sourcePost: "https://x.com/i/status/2128733441877581981",
  },
  {
    id: "2128529641149444602",
    kind: "warn",
    title: "'Gemini Ultra 2,89 $/ay' emülatör ve betik yöntemi (resmi değil)",
    summary: "Gönderi, Android emülatöründe root ve adb açıp Drive'dan indirilen .bat betikleriyle Google One / Play faturalandırma adımlarını sırayla değiştirerek Ultra'ya 2,89 $/ay ile geçmeyi anlatıyor. Resmi bir kampanya değil; tanınmayan betik çalıştırmayı ve ödeme akışını değiştirmeyi içeriyor, doğrulanmadı.",
    saving: "Önerilmez: resmi fiyat dışı, bilinmeyen betik ve hesap riski.",
    handle: "zhuxufng154415",
    status: "Doğrulanmadı",
    seenAt: "03.12.2026 19:39",
    seenSort: "2026-12-03 19:39",
    sourcePost: "https://x.com/i/status/2128529641149444602",
  },
  {
    id: "uyari-2125658421534056585",
    kind: "warn",
    title: "Gemini 4 Carbon ve Argon API fiyatı 1 Aralık'ta 2 katına çıktı",
    summary: "Resmi fiyat sayfasına göre iki model 30 Kasım'a kadar 2 $ girdi / 10 $ çıktı (1M token) idi; 1 Aralık 2026'dan itibaren 4 $ / 20 $, önbellek 0,10 $'dan 0,20 $'a. İki model de ücretsiz katmanda yok; düşünme token'ları da faturalanıyor.",
    saving: "Toplu iş yükünde maliyet 2 katına çıktı; ucuz Flash modellerini veya ücretsiz katmanları değerlendir.",
    handle: "",
    status: "Doğrulandı",
    seenAt: "25.11.2026 21:30",
    seenSort: "2026-11-25 21:30",
    sourcePost: "https://x.com/i/status/2125658421534056585",
  },
  {
    id: "2128672205282435077",
    kind: "launch",
    title: "Qwen4-35B-A3B açık ağırlıklı (Apache 2.0) çıktı",
    summary: "Yerel çok modlu MoE (35B toplam, 3B aktif), 1M token bağlam. Qwen'e göre yoğun Qwen3.8-27B'yi geçiyor; kuantize edilince tek GPU'da çalışıyor. Hugging Face ve ModelScope'ta; ilk günden transformers, llama.cpp, Unsloth, vLLM, SGLang ve Ollama desteği var.",
    handle: "Alibaba_Qwen",
    seenAt: "04.12.2026 05:06",
    seenSort: "2026-12-04 05:06",
    sourcePost: "https://x.com/i/status/2128672205282435077",
  },
  {
    id: "2128553546211799266",
    kind: "launch",
    title: "MiniMax M4 OpenRouter'da ve OpenCode Go'da",
    summary: "2,74T parametre (66B aktif), 1M bağlam, çok modlu. Karmaşık yazılım mühendisliği, uzun soluklu otonom görevler ve bilgisayar kullanımı için. OpenCode da modeli Go planına ekledi (x.com/i/status/2128522211523019208).",
    handle: "OpenRouter",
    seenAt: "03.12.2026 21:14",
    seenSort: "2026-12-03 21:14",
    sourcePost: "https://x.com/i/status/2128553546211799266",
  },
  {
    id: "2128552176729694556",
    kind: "launch",
    title: "FLUX 3.1 Image: 3 saniyede görsel üretme ve düzenleme",
    summary: "Black Forest Labs'in yeni modeli neredeyse gerçek zamanlı üretim/düzenleme sunuyor, çoklu referansta güçlü. BFL kalitenin Nano Banana 2.1'den iyi, görsel başı maliyetin çoğu modelden düşük olduğunu söylüyor.",
    handle: "bfl_ai",
    seenAt: "03.12.2026 21:09",
    seenSort: "2026-12-03 21:09",
    sourcePost: "https://x.com/i/status/2128552176729694556",
  },
  {
    id: "2128536731867869624",
    kind: "launch",
    title: "MAI-Transcribe 2.5 OpenRouter'da: saatlik ses 6 saniyede yazıya",
    summary: "Microsoft AI'ın yeni sesten metne modeli; ürün adı ve terimler için 10.000 terime kadar anahtar kelime yönlendirmesi. Fiyat: ses saati başına 0,10 $.",
    handle: "OpenRouter",
    seenAt: "03.12.2026 20:07",
    seenSort: "2026-12-03 20:07",
    sourcePost: "https://x.com/i/status/2128536731867869624",
  },
  {
    id: "2128651542769115552",
    kind: "launch",
    title: "Antigravity'ye Scientific Literature eklentisi",
    summary: "Google DeepMind'ın eklentisi dağınık PDF, şekil ve Excel eklerini doğrulanabilir tablolara çeviriyor; her hücre kaynağına bağlanıyor, atıflar tam metinle kontrol ediliyor. Eklenti pazarında.",
    handle: "antigravity",
    seenAt: "04.12.2026 03:44",
    seenSort: "2026-12-04 03:44",
    sourcePost: "https://x.com/i/status/2128651542769115552",
  },
  {
    id: "2128756395243610173",
    kind: "launch",
    title: "Google Labs Pillowfort: yazı veya çizimden oynanabilir oyun",
    summary: "Gemini 4 bir oyun fikrini ya da kâğıt taslağı 2D/3D oyuna çeviriyor; ekranda daire çizip değiştirme ve başkasının oyununu remixleme var. Şimdilik ABD, Japonya, Hindistan gibi belli ülkelerde.",
    handle: "ozansihay",
    seenAt: "04.12.2026 10:40",
    seenSort: "2026-12-04 10:40",
    sourcePost: "https://x.com/i/status/2128756395243610173",
  },
  {
    id: "2128661017773195453",
    kind: "launch",
    title: "Kimi K3.1 Pro Together AI'da post-training için açık",
    summary: "Kendi verin, ödül ve ortamlarınla SFT veya RL; eğitim döngüsü kendi Python kodunda kalıyor. Kodlama ve uzun soluklu ajan işleri için özelleştirme.",
    handle: "togethercompute",
    seenAt: "04.12.2026 04:21",
    seenSort: "2026-12-04 04:21",
    sourcePost: "https://x.com/i/status/2128661017773195453",
  },
  {
    id: "2128542282777596284",
    kind: "cli",
    title: "Claude Code ve Codex'e Blender öğreten 28 açık kaynak skill",
    summary: "3D modelleme, karakter animasyonu, materyal, ışık/render ve oyun için optimizasyon skill'leri. Blender 5.2 LTS+; Claude Code, Codex, Cursor, OpenCode, Gemini CLI destekli, MIT lisanslı (gönderiye göre).",
    handle: "kadiruludag",
    seenAt: "03.12.2026 20:30",
    seenSort: "2026-12-03 20:30",
    sourcePost: "https://x.com/i/status/2128542282777596284",
  },
  {
    id: "2128815511832080851",
    kind: "warn",
    title: "Mistral Free planında API kullanımı kalkıyor",
    summary: "Mistral dokümanına göre Free modda artık API kullanımı yok (istekler HTTP 402 döner); yalnızca Vibe ve Studio denemesi kalıyor. Kullanıcıya gelen e-postaya göre pay-as-you-go açık kurumlarda ücretsiz aylık bütçe 1 Ocak 2027'de bitiyor. Mistral API'yi ücretsiz kullananlar alternatif plan yapmalı.",
    handle: "Thomasbnt",
    seenAt: "04.12.2026 14:35",
    seenSort: "2026-12-04 14:35",
    sourcePost: "https://x.com/i/status/2128815511832080851",
  },
  {
    id: "2128735903342547211",
    kind: "tip",
    title: "Google Arama'da model olarak Gemini Neon seçilebiliyor",
    summary: "Ozan Sihay, Google Arama'nın model seçicisinde artık Neon'un çıktığını ve arama/araştırma için Gemini Neon'u kullandığını yazdı.",
    handle: "ozansihay",
    seenAt: "04.12.2026 09:19",
    seenSort: "2026-12-04 09:19",
    sourcePost: "https://x.com/i/status/2128735903342547211",
  },
  {
    id: "2128310795385840058",
    kind: "warn",
    title: "Cursor (Grok Build): OpenAI, Claude ve Gemini modelleri artık abonelik havuzuna dahil değil",
    summary: "The X Subscription planlarında haftalık kullanım havuzu yalnızca Grok/Composer modellerini kapsıyor. Üçüncü taraf modeller Premium ve üstünde ön ödemeli krediden API liste fiyatıyla ücretleniyor; Free ve Plus'ta kullanılamıyor (cursor.com/help'te doğrulandı). Theo bu yüzden aracı önermekte zorlandığını yazdı.",
    handle: "theo",
    seenAt: "03.12.2026 05:10",
    seenSort: "2026-12-03 05:10",
    sourcePost: "https://x.com/i/status/2128310795385840058",
  },
  {
    id: "2128275305320399293",
    kind: "launch",
    title: "OpenAI modelleri (Astra dahil) Build'de (eski Cursor) kalıyor",
    summary: "OpenAI ve SpaceX, OpenAI modellerinin Astra dahil Build'de kullanılmaya devam etmesi için yeni bir anlaşmaya vardı.",
    handle: "OpenAI",
    seenAt: "03.12.2026 02:49",
    seenSort: "2026-12-03 02:49",
    sourcePost: "https://x.com/i/status/2128275305320399293",
  },
  {
    id: "2128176360392663172",
    kind: "launch",
    title: "Gemini 4 Live ve Gemini 4 Live Translate çıktı",
    summary: "Google'ın yeni yerel ses modelleri: daha hızlı ve doğal çok dilli konuşma, canlı görüntülü deneyimler, 2.000 hazır ses ve özel ses klonlama. Gemini API'de hemen kullanılabiliyor.",
    handle: "GoogleAI",
    seenAt: "02.12.2026 20:15",
    seenSort: "2026-12-02 20:15",
    sourcePost: "https://x.com/i/status/2128176360392663172",
  },
  {
    id: "2128457066042073206",
    kind: "launch",
    title: "GLM 5.4 OpenCode Go'da (Mistral Cloud'da da ilk gün)",
    summary: "Z.ai'nin Loop Transformer mimarisiyle gelen, görsel girdi de alan GLM 5.4 modeli OpenCode Go'ya eklendi; Mistral Cloud da ilk gün desteği duyurdu.",
    handle: "opencode",
    seenAt: "03.12.2026 14:51",
    seenSort: "2026-12-03 14:51",
    sourcePost: "https://x.com/i/status/2128457066042073206",
  },
  {
    id: "2128287507166933280",
    kind: "launch",
    title: "StepFun Step 5 Together AI'da",
    summary: "600B MoE (27B aktif), ajan işleri ve kodlama için, görsel destekli ve 1M bağlamlı Step 5 modeli Together AI'da kullanıma açıldı.",
    handle: "togethercompute",
    seenAt: "03.12.2026 03:37",
    seenSort: "2026-12-03 03:37",
    sourcePost: "https://x.com/i/status/2128287507166933280",
  },
  {
    id: "2128203645791641664",
    kind: "tip",
    title: "OpenAI Developers eklentisiyle uygulamanızı Responses API'ye taşıyın",
    summary: "ChatGPT ve Codex için OpenAI Developers eklentisine mevcut LLM uygulamalarını OpenAI Responses API'ye taşıyan yerleşik bir skill eklendi.",
    handle: "OpenAIDevs",
    seenAt: "02.12.2026 22:04",
    seenSort: "2026-12-02 22:04",
    sourcePost: "https://x.com/i/status/2128203645791641664",
  },
  {
    id: "2128306630001594812",
    kind: "launch",
    title: "Scarlet: ücretsiz, açık kaynak AI video editörü büyük güncelleme aldı",
    summary: "Matthew Berman'ın ekibinin editörü artık videoyu (30 dk'ya kadar) izleyip dinliyor, farklı düzenleme işleri için farklı AI modelleri seçilebiliyor ve tekrar kullanılabilir marka stilleri var.",
    handle: "MatthewBerman",
    seenAt: "03.12.2026 04:53",
    seenSort: "2026-12-03 04:53",
    sourcePost: "https://x.com/i/status/2128306630001594812",
  },
  {
    id: "2128244609851543844",
    kind: "tip",
    title: "Midjourney V9 1–2 hafta içinde hedefleniyor",
    summary: "Ofis saatleri notlarına göre V9: küçük ölçekte ince detaylar artık bozulmuyor, 2x upscaler ve daha iyi tutarlılık. Midjourney'nin iki tüketici donanımı da geliştirmede.",
    handle: "nickfloats",
    seenAt: "03.12.2026 00:47",
    seenSort: "2026-12-03 00:47",
    sourcePost: "https://x.com/i/status/2128244609851543844",
  },
  {
    id: "2128179022370836775",
    kind: "tip",
    title: "Türkçe seslendirme karşılaştırması: Seed Audio 1.5, ElevenLabs v4, Gemini 3.8 Flash",
    summary: "Ozan Şihay aynı Türkçe repliği aynı duygu notlarıyla üç ses modeline okuttu; Türkçe TTS seçerken dinleyip karşılaştırmak için faydalı.",
    handle: "ozansihay",
    seenAt: "02.12.2026 20:26",
    seenSort: "2026-12-02 20:26",
    sourcePost: "https://x.com/i/status/2128179022370836775",
  },
  {
    id: "2128136924430991456",
    kind: "launch",
    title: "ChatGPT Dots artık Plus, Pro, Business ve Enterprise'da (AB dahil)",
    summary: "OpenAI, Dots özelliğinin Plus, Pro, Business ve Enterprise planlarına dünya genelinde dahil edildiğini duyurdu; AB, Birleşik Krallık, İzlanda, Norveç, İsviçre ve Lihtenştayn da kapsamda. ChatGPT'de kademeli olarak açılıyor.",
    handle: "OpenAI",
    seenAt: "02.12.2026 17:39",
    seenSort: "2026-12-02 17:39",
    sourcePost: "https://x.com/i/status/2128136924430991456",
  },
  {
    id: "2127890500761837877",
    kind: "launch",
    title: "Amazon Ergo: 1,1T parametreli açık ağırlıklı kodlama modeli",
    summary: "Amazon, kodlama ajanları için açık ağırlıklı Ergo'yu yayınladı (1,1T parametre, token başına 55B aktif, 1M bağlam). Hugging Face model kartına göre Bedrock'ta 1M girdi token'ı 1 $, çıktı 3 $; SGLang ve vLLM ile kendi donanımınızda da çalışıyor. Bazı hesaplar '48 saat ücretsiz' erişimden bahsediyor ama bu resmi kaynakta doğrulanmadı.",
    handle: "minchoi",
    seenAt: "02.12.2026 01:20",
    seenSort: "2026-12-02 01:20",
    sourcePost: "https://x.com/i/status/2127890500761837877",
  },
  {
    id: "2127998618103959602",
    kind: "launch",
    title: "GLM 5.4 OpenRouter'da",
    summary: "Z.ai'nin Loop Transformer tabanlı ilk amiral gemisi GLM 5.4 OpenRouter'da yayında: 750B taban modelin 28 katmanı iki kez çalışıyor; ilk geçiş genel bağlamı kuruyor, ikincisi rafine ediyor. Parametre eklemeden daha derin akıl yürütme hedefleniyor.",
    handle: "OpenRouter",
    seenAt: "02.12.2026 08:29",
    seenSort: "2026-12-02 08:29",
    sourcePost: "https://x.com/i/status/2127998618103959602",
  },
  {
    id: "2127927494141473048",
    kind: "launch",
    title: "Seed Audio 1.5 Pika ve Runway'de",
    summary: "ByteDance'in Seed Audio 1.5 modeli Pika ve Runway'e geldi: herhangi bir video için diyalog, müzik ve efekt; tek seferde 6 dakikaya kadar, 6 ses referansı, ayrı stem'ler ve 30+ dil. Runway'de diyalog çevirisi ve vokal/müzik ayrıştırma da var.",
    handle: "pika_labs",
    seenAt: "02.12.2026 03:47",
    seenSort: "2026-12-02 03:47",
    sourcePost: "https://x.com/i/status/2127927494141473048",
  },
  {
    id: "2127908766104621540",
    kind: "tip",
    title: "Codex'te SVG & 3D Design eklentisiyle illüstrasyon ve 3D model",
    summary: "OpenAI Devs, Codex'in SVG & 3D Design eklentisiyle SVG ya da Blender bilmeden düzenlenebilir illüstrasyon, etkileşimli grafik ve 3D model üretmeyi gösteren bir video paylaştı.",
    handle: "OpenAIDevs",
    seenAt: "02.12.2026 02:32",
    seenSort: "2026-12-02 02:32",
    sourcePost: "https://x.com/i/status/2127908766104621540",
  },
  {
    id: "2127843332676325685",
    kind: "cli",
    title: "Claude + Dreamina CLI ile Seed Audio 1.5 + Seedance 2.5 masal videosu",
    summary: "Ozan Sihay, Claude üzerinden Dreamina CLI kullanarak önce Seed Audio 1.5 ile masal anlatım sesi, sonra bu sesin üzerine Seedance 2.5 ile video üretti (tanıtım içeriği). Not: 2 Aralık'ta aynı hesap, indirimle ödeme yapan bazı Dreamina kullanıcılarının 'unusual activity' hatasıyla üretiminin engellendiğini ve kredilerinin kilitlendiğini bildirdi (x.com/i/status/2128004281533894987).",
    handle: "ozansihay",
    seenAt: "01.12.2026 22:12",
    seenSort: "2026-12-01 22:12",
    sourcePost: "https://x.com/i/status/2127843332676325685",
  },
  {
    id: "2127798506748334341",
    kind: "launch",
    title: "Kling AI'da Dolby Vision",
    summary: "Kling AI, Dolby ile ortaklık kurarak Dolby Vision'ı AI video üretim iş akışına getirdi: daha parlak vurgular, daha derin siyahlar ve daha zengin renkler.",
    handle: "Kling_ai",
    seenAt: "01.12.2026 19:14",
    seenSort: "2026-12-01 19:14",
    sourcePost: "https://x.com/i/status/2127798506748334341",
  },
  {
    id: "2127535412822659537",
    kind: "launch",
    title: "Codex Cloud artık tarayıcı ve masaüstü kullanıyor",
    summary: "Codex, Codex Cloud'da kendi tarayıcısı ve masaüstüyle özellik geliştirip test edebiliyor, hataları yeniden üretebiliyor. Uygulamayı özel önizleme linkiyle deneyebilir veya SSH ile bağlanabilirsiniz; repo olmadan Default ortamla ya da GitHub/GitLab reposuyla başlanabiliyor. Desktop panelinden izleyip 'Take over' ile kontrolü alabiliyorsunuz.",
    handle: "OpenAIDevs",
    seenAt: "01.12.2026 01:49",
    seenSort: "2026-12-01 01:49",
    sourcePost: "https://x.com/i/status/2127535412822659537",
  },
  {
    id: "2127483593572139374",
    kind: "launch",
    title: "OpenCode iPhone ve Android uygulaması",
    summary: "OpenCode mobil uygulaması duyuruldu: kodlama ajanınızı telefondan yönetmek için. Ekipten Dax (thdxr), uygulamayla bilgisayarınızın tüm gücünü her yerden kullanabildiğinizi yazıyor.",
    handle: "opencode",
    seenAt: "30.11.2026 22:23",
    seenSort: "2026-11-30 22:23",
    sourcePost: "https://x.com/i/status/2127483593572139374",
  },
  {
    id: "2127598572006744189",
    kind: "cli",
    title: "Antigravity kullanım şartları güncellendi: diğer harness'lardan çağırmak serbest",
    summary: "Google Antigravity şartları netleşti: AGY harness'ını başka harness'lardan (ör. T3 Code) çağırmak artık açıkça serbest. İhlaller yalnızca AGY erişimini etkiliyor, itiraz yolu var; genel Google hesabınıza etkisi olmuyor. Antigravity kimlik bilgilerini üçüncü taraf yazılımda kullanmak veya runtime'ı değiştirmek hâlâ yasak (basın).",
    handle: "_mohansolo",
    seenAt: "01.12.2026 06:00",
    seenSort: "2026-12-01 06:00",
    sourcePost: "https://x.com/i/status/2127598572006744189",
  },
  {
    id: "2127434026243805392",
    kind: "cli",
    title: "fofr'un GEMINI.md talimatları: ajanın doğru işe odaklanması için",
    summary: "fofr, farklı görevlerde işe yarayan üst düzey ajan talimatlarını paylaştı: önce işin kimin için ve neye ihtiyaç olduğunu, hangi alanlara dokunduğunu belirle; her alan için 'iyi' neye benzer, hangi kararlar gerekir, hangi kısıtlar alt ajanların kötü karar vermesini önler diye sor. Doğal öz-inceleme adımları da içeriyor; AGENTS.md / CLAUDE.md'ye uyarlanabilir.",
    handle: "fofrAI",
    seenAt: "30.11.2026 19:06",
    seenSort: "2026-11-30 19:06",
    sourcePost: "https://x.com/i/status/2127434026243805392",
  },
  {
    id: "2127435851017916564",
    kind: "launch",
    title: "HungerG = StepFun Step 5, artık OpenCode Go'da",
    summary: "Gizli model HungerG'nin StepFun Step 5 olduğu açıklandı; ilk haftasında 9T token ve 31,4K kullanıcı. Model artık OpenCode Go aboneliğinde.",
    handle: "opencode",
    seenAt: "30.11.2026 19:13",
    seenSort: "2026-11-30 19:13",
    sourcePost: "https://x.com/i/status/2127435851017916564",
  },
  {
    id: "2127598560204202125",
    kind: "launch",
    title: "MATLAB Agentic Toolkit + MATLAB MCP Server",
    summary: "MathWorks, AI ajanlarının (Claude Code, Copilot, Codex) MATLAB'a doğrudan bağlanıp kod yazıp çalıştırmasını ve hataları kendisi düzeltmesini sağlayan Agentic Toolkit ve MCP sunucusunu GitHub'da yayımladı; Simulink modeli kurma desteği de var. Araçlar ücretsiz indirilebiliyor ama lisanslı yerel MATLAB (R2021a+) gerekiyor.",
    handle: "TugserOkur",
    seenAt: "01.12.2026 06:00",
    seenSort: "2026-12-01 06:00",
    sourcePost: "https://x.com/i/status/2127598560204202125",
  },
  {
    id: "2127446067298152802",
    kind: "tip",
    title: "Runway Dev canlı webinar (17 Aralık): katalog için kampanya görseli üretme",
    summary: "Runway, Model Router ve Recipes ile tüm ürün kataloğu için kampanya görselleri üreten bir aracı canlı olarak kuracak. Kayıt resmi sayfadan.",
    handle: "runwayml",
    seenAt: "30.11.2026 19:54",
    seenSort: "2026-11-30 19:54",
    sourcePost: "https://x.com/i/status/2127446067298152802",
  },
  {
    id: "2127462395039678596",
    kind: "tip",
    title: "Suno'da özel Visuals oluşturma",
    summary: "Suno, şarkılarınız için özel görseller (Visuals) oluşturmayı gösteren kısa bir rehber paylaştı.",
    handle: "suno",
    seenAt: "30.11.2026 20:58",
    seenSort: "2026-11-30 20:58",
    sourcePost: "https://x.com/i/status/2127462395039678596",
  },
  {
    id: "2127405079850271079",
    kind: "launch",
    title: "Mistral Clipstral: açık ağırlıklı çok kipli embedding",
    summary: "Mistral Multimodal Embed (Clipstral): görsel, video ve çok dilli metni tek vektör uzayına gömen 1,2B parametreli açık ağırlıklı model (Apache 2.0, Hugging Face). Tek H100/H200'de yerelde çalışır; görsel/video arama, sınıflandırma ve tekilleştirme için.",
    handle: "MistralAI",
    seenAt: "30.11.2026 17:11",
    seenSort: "2026-11-30 17:11",
    sourcePost: "https://x.com/i/status/2127405079850271079",
  },
  {
    id: "2127335657353969688",
    kind: "launch",
    title: "Qwen-Audio-3.1-Live: tam çift yönlü canlı konuşma modeli",
    summary: "Qwen'in gerçek zamanlı ses modeli: söz kesmeleri düzeltiyor, konuşurken arka planda akıl yürütme ve araç çağrısı sürdürüyor; özel backend model ve kendi ajan sistemlerinize bağlanabiliyor. Sesli asistan/ajan kuranlar için.",
    handle: "Alibaba_Qwen",
    seenAt: "30.11.2026 12:35",
    seenSort: "2026-11-30 12:35",
    sourcePost: "https://x.com/i/status/2127335657353969688",
  },
  {
    id: "2127404355896897999",
    kind: "launch",
    title: "Higgsfield Editing Room: videoda yalnızca seçili anı değiştir (ilk 60 sn ücretsiz)",
    summary: "Zaman çizelgeli video-to-video editör: bir anı seçip kişiyi, mekânı, kamera hareketini veya ışığı prompt ile değiştirme. 10 dakikaya kadar yükleme, şu an yalnızca masaüstü. Gönderiye göre ilk 60 saniye ücretsiz.",
    handle: "higgsfield_ai",
    seenAt: "30.11.2026 17:08",
    seenSort: "2026-11-30 17:08",
    sourcePost: "https://x.com/i/status/2127404355896897999",
  },
  {
    id: "2127085180875685897",
    kind: "launch",
    title: "Antigravity /gmail eklentisi",
    summary: "Google Antigravity'de /gmail ile okunmamış e-postaları ayıklama, gönderim onaylı yanıt taslağı, etiketleme/arşivleme. Plugin marketplace'ten kuruluyor.",
    handle: "antigravity",
    seenAt: "29.11.2026 20:00",
    seenSort: "2026-11-29 20:00",
    sourcePost: "https://x.com/i/status/2127085180875685897",
  },
  {
    id: "2127074843183194613",
    kind: "launch",
    title: "Seedance 2.5 CapCut Video Studio'da yerel 4K",
    summary: "Seedance 2.5 artık CapCut Video Studio'da yerel 4K video üretiyor: çekim başına 30 sn'ye kadar; önce 480p taslak, sonra aynı çekimi 4K render. Gönderide 10 örnek ve prompt var. @ozansihay de CapCut'ta ciddi indirim olduğunu, ama 'unlimited' alanların sorun yaşadığını not etti.",
    handle: "minchoi",
    seenAt: "29.11.2026 19:18",
    seenSort: "2026-11-29 19:18",
    sourcePost: "https://x.com/i/status/2127074843183194613",
  },
  {
    id: "2127412564061770083",
    kind: "launch",
    title: "BytePlus Seed Audio 1.5: videoya göre ses/müzik/dublaj",
    summary: "Video referansıyla sahneye uyan ses efekti, müzik ve diyalog üretimi; 6 ses referansı, tek seferde 6 dk'ya kadar ses, ayrı kanallar (vokal/SFX/müzik) ve 30+ dilde dublaj. AI video üreticileri için.",
    handle: "BytePlusGlobal",
    seenAt: "30.11.2026 17:40",
    seenSort: "2026-11-30 17:40",
    sourcePost: "https://x.com/i/status/2127412564061770083",
  },
  {
    id: "2127404728443109398",
    kind: "launch",
    title: "Luma Brand Kit ve Character Library yayında",
    summary: "Luma'da marka kiti ve karakter kütüphanesiyle tek satırlık prompttan, her çekimde aynı karakter/ekipman/mekânla tutarlı reklam videosu.",
    handle: "LumaLabsAI",
    seenAt: "30.11.2026 17:09",
    seenSort: "2026-11-30 17:09",
    sourcePost: "https://x.com/i/status/2127404728443109398",
  },
  {
    id: "2127348087341395987",
    kind: "launch",
    title: "WrongStack 1.7.31",
    summary: "Ersin Koç'un açık kaynak kod ajanı sistemi: tek motor, çoklu arayüz (Desktop, WebUI, VibeUI, TUI, REPL, HQ), SAGE proje hafızası, Code Atlas, Director + uzman ajan orkestrasyonu, ajanlar arası mailbox.",
    handle: "ersinkoc",
    seenAt: "30.11.2026 13:24",
    seenSort: "2026-11-30 13:24",
    sourcePost: "https://x.com/i/status/2127348087341395987",
  },
  {
    id: "2127262604418547811",
    kind: "tip",
    title: "Stanford'un AI ajanları yüksek lisans dersi ücretsiz",
    summary: "2026 güz dönemi ders materyalleri (video, sunum, kod, okuma): ajan mimarileri, context engineering, RAG ve MCP, coding agent'lar, multi-agent, LangGraph/DSPy, ajan hafızası, değerlendirme ve güvenlik. Link gönderide.",
    handle: "bakigulai",
    seenAt: "30.11.2026 07:45",
    seenSort: "2026-11-30 07:45",
    sourcePost: "https://x.com/i/status/2127262604418547811",
  },
  {
    id: "2127372965197083011",
    kind: "tip",
    title: "Google AI Pro + Colab A100 ile ücretsiz AI video hattı",
    summary: "Bir kullanıcı: AI Pro ile gelen Colab kredisiyle (gönderiye göre ayda 200 kredi, A100 saatte ~8 kredi) açık kaynak VideoTurko'yu kurmuş; Flow/Nano Banana ile sahne görselleri, VideoTurko ile 8 sn'lik sesli klipler, SeedVR2 7B ile 2560x1440 upscale. Colab MCP ile kurulumu ajana yaptırmak mümkün. Kredi rakamları resmi olarak doğrulanmadı.",
    handle: "vracezt",
    seenAt: "30.11.2026 15:03",
    seenSort: "2026-11-30 15:03",
    sourcePost: "https://x.com/i/status/2127372965197083011",
  },
  {
    id: "2127230546287771678",
    kind: "warn",
    title: "Antigravity ücretsiz planı bugün tek modele indi",
    summary: "30 Kasım itibarıyla Antigravity'den Claude Opus/Sonnet 4.6, GPT-OSS-120b, Gemini 4 Argon ve Gemini 3.8 Flash kalkıyor; Free ve AI Plus'ta yalnızca Gemini 4 Hydrogen kalıyor (resmi model tablosu). Claude'u ücretsiz denemek için kullananlar alternatif aramalı.",
    handle: "sabrielatmojo",
    seenAt: "30.11.2026 05:37",
    seenSort: "2026-11-30 05:37",
    sourcePost: "https://x.com/i/status/2127230546287771678",
  },
  {
    id: "2126964391413252367",
    kind: "launch",
    title: "Mistral Managed Agents + Agents SDK (public preview)",
    summary: "Mistral, üretimde çökmeyen ajanlar için Managed Agents'ı public preview olarak açtı. Videoda Agents SDK ile ajan kurma ve Mistral Large 4 ajanının bir güvenlik açığını çözmesi gösteriliyor. Kurulum: uv add \"mistralai-agents==1.1.0\"; 'agents deploy' (Mistral barındırır) veya 'agents serve' (kendi altyapın). API ve limitler değişebilir.",
    handle: "MistralAI",
    seenAt: "29.11.2026 12:00",
    seenSort: "2026-11-29 12:00",
    sourcePost: "https://x.com/i/status/2126964391413252367",
  },
  {
    id: "2126722791189660143",
    kind: "cli",
    title: "Antigravity: Orchestrator/Executor model eşleştirme",
    summary: "Google Antigravity'de artık işi bölen Orchestrator ayarlanabiliyor: Settings > Models > Orchestrator Settings. Planlama ve inceleme için Gemini 4 Neon/Carbon, arama, düzenleme, build ve test için daha hızlı/ucuz Gemini 4 Hydrogen seçilebiliyor; kota tasarrufu için faydalı.",
    handle: "antigravity",
    seenAt: "28.11.2026 20:00",
    seenSort: "2026-11-28 20:00",
    sourcePost: "https://x.com/i/status/2126722791189660143",
  },
  {
    id: "2126996309919891813",
    kind: "launch",
    title: "WrongStack 1.7.28",
    summary: "Ersin Koç'un açık kaynak kod ajanı sistemi WrongStack 1.7.28 çıktı: SAGE proje hafızası, Code Atlas/CodeMap, Kanban görevleri, ajanlar arası mailbox, spec-driven geliştirme, provider routing ve fallback zincirleri; terminal REPL, TUI ve tarayıcı arayüzü.",
    handle: "ersinkoc",
    seenAt: "29.11.2026 14:06",
    seenSort: "2026-11-29 14:06",
    sourcePost: "https://x.com/i/status/2126996309919891813",
  },
  {
    id: "2126735062469370191",
    kind: "tip",
    title: "Simon Willison: kodla üretilen AI illüstrasyonları",
    summary: "Simon Willison, Claude gibi metin modellerine illüstrasyonu kodla (SVG/HTML) çizdirmenin, ayrı görsel modellerinden çoğu zaman daha kullanışlı olduğunu anlatıyor; düzenlenebilir ve tutarlı çıktı. Yazı: simonwillison.net/2026/Nov/28/code-driven-ai-illustrations/",
    handle: "simonw",
    seenAt: "28.11.2026 20:48",
    seenSort: "2026-11-28 20:48",
    sourcePost: "https://x.com/i/status/2126735062469370191",
  },
  {
    id: "2126896459442241598",
    kind: "tip",
    title: "Ücretsiz Claude Code 101: AI kodu nasıl incelenir",
    summary: "Anthropic'in ücretsiz Claude Code 101 kursunda (yaklaşık 1,5 saat) Code Review dersi var: /diff ile değişiklikleri okuma, temiz bağlamda /code-review ile bağımsız inceleme (low/high seçenekleri). Uygulama için Claude Pro/Max/Enterprise ya da API anahtarı gerekir. academy.claude.com",
    handle: "bakigulai",
    seenAt: "29.11.2026 07:30",
    seenSort: "2026-11-29 07:30",
    sourcePost: "https://x.com/i/status/2126896459442241598",
  },
  {
    id: "2126979489083392359",
    kind: "tip",
    title: "AI kokan web tasarımını silen 5 skill",
    summary: "Gönderi, ajanların ürettiği sitelerdeki tipik izleri (her yerde Inter, mor-mavi gradyan, kart içinde kart) azaltan skill'leri listeliyor: Taste Skill, Impeccable (24 komut, LLM gerektirmeyen 62 kural), Together AI'ın Hallmark'ı ve Emil Kowalski'nin skill'i. Yıldız sayıları gönderiye göre, doğrulanmadı.",
    handle: "atakantech",
    seenAt: "29.11.2026 13:00",
    seenSort: "2026-11-29 13:00",
    sourcePost: "https://x.com/i/status/2126979489083392359",
  },
  {
    id: "2126433856370638952",
    kind: "launch",
    title: "OpenCode Rune: yeni yerel masaüstü uygulamasının erken sürümü",
    summary: "OpenCode, masaüstü uygulamasının sıradaki sürümü Rune'un erken sürümünü açtı: kendi yerel uygulama çatısıyla, Electron olmadan yazıldı ve çok daha hızlı. GitHub deposunda (anomalyco/opencode-rune) macOS, Windows ve Linux için 'dev' derlemeleri var; henüz kararlı sürüm değil.",
    handle: "opencode",
    seenAt: "28.11.2026 00:51",
    seenSort: "2026-11-28 00:51",
    sourcePost: "https://x.com/i/status/2126433856370638952",
  },
  {
    id: "2126383370091556884",
    kind: "launch",
    title: "Google Antigravity: yeni sürüm, Auto modda %15 daha az onay + GitHub PR entegrasyonu",
    summary: "Varun Mohan, Şükran Günü ertesi yeni Antigravity sürümünü duyurdu: Auto modda gereksiz onaylar %15 daha azaltıldı ve yerel GitHub entegrasyonları geldi. Resmi hesaba göre sohbete PR linki yapıştırınca satır içi PR kartı çıkıyor; üzerine gelince durum, branch ve yorumlar görünüyor, tüm bağlı PR'lar Overview menüsünde.",
    handle: "_mohansolo",
    seenAt: "27.11.2026 21:31",
    seenSort: "2026-11-27 21:31",
    sourcePost: "https://x.com/i/status/2126383370091556884",
  },
  {
    id: "2126356576370049444",
    kind: "launch",
    title: "Kling 4.0: 4K ve 1080p'de 10-bit HDR çıktı",
    summary: "Kling, Kling 4.0'ın hem 4K hem 1080p'de 10-bit HDR video çıktısını üreticilerin örnekleriyle tanıttı (canlı renkler, dramatik ışık).",
    handle: "Kling_ai",
    seenAt: "27.11.2026 19:44",
    seenSort: "2026-11-27 19:44",
    sourcePost: "https://x.com/i/status/2126356576370049444",
  },
  {
    id: "2126425604614681050",
    kind: "tip",
    title: "OpenRouter MCP ile herhangi bir AI mesajını Neon'a 'deslop' ettirin",
    summary: "OpenRouter ipucu: OpenRouter MCP'yi Claude, ChatGPT veya başka bir MCP istemcisine ekleyip giriş adımlarını izleyin; ardından modelden son mesajını Neon ile 'deslop' etmesini (yapay zekâ kokan ifadeleri temizlemesini) isteyin.",
    handle: "OpenRouter",
    seenAt: "28.11.2026 00:19",
    seenSort: "2026-11-28 00:19",
    sourcePost: "https://x.com/i/status/2126425604614681050",
  },
  {
    id: "2126685067229769892",
    kind: "tip",
    title: "OpenRouter: token başına efektif fiyat bu yıl %83 düştü — asıl kazanç önbellekte",
    summary: "OpenRouter'a göre düşüşün %47'si daha iyi önbellekten (ajan trafiği arttıkça ve önbellek geliştikçe), %30'u iş yüklerinin daha ucuz açık ağırlıklı modellere kaymasından geliyor; liste fiyatı indirimlerinin payı %1'in altında. Pratik ders: maliyeti düşürmek için prompt caching ve açık modeller.",
    handle: "OpenRouter",
    seenAt: "28.11.2026 17:30",
    seenSort: "2026-11-28 17:30",
    sourcePost: "https://x.com/i/status/2126685067229769892",
  },
  {
    id: "2126622704081977836",
    kind: "tip",
    title: "Ozan Sihay: MAGI-2 video referansta başarılı, ucuz alternatif",
    summary: "Ozan Sihay, Higgsfield'daki MAGI-2'nin video referans konusunda iyi iş çıkardığını, Seedance seviyesinde olmasa da ucuz ve iyi model ihtiyacını karşılayabileceğini yazdı; YouTube'da yeni video paylaştı.",
    handle: "ozansihay",
    seenAt: "28.11.2026 13:22",
    seenSort: "2026-11-28 13:22",
    sourcePost: "https://x.com/i/status/2126622704081977836",
  },
  {
    id: "2126425820935897261",
    kind: "tip",
    title: "Higgsfield Selected: 55 üretimde 2D animasyon kısa film iş akışı",
    summary: "Higgsfield, Dream Bezier'in el çizimi tarzı 2D animasyon kısa filmi 'LET ME GROW'u seçkisine aldı; film Seedance 2.5 ve GPT Image 2.6 ile 55 üretimde yapıldı ve gönderide iş akışının dökümü var.",
    handle: "higgsfield_ai",
    seenAt: "28.11.2026 00:19",
    seenSort: "2026-11-28 00:19",
    sourcePost: "https://x.com/i/status/2126425820935897261",
  },
  {
    id: "2126564816194322871",
    kind: "launch",
    title: "Scarlet: ücretsiz ve açık kaynak AI video düzenleyici",
    summary: "Matthew Berman, Scarlet'i yapay zekâ ile video düzenlemenin en hızlı yolu olarak tanıttı; ücretsiz ve açık kaynak. Bir gün önce de ücretsiz, açık kaynak PDF okuyucu/düzenleyici Folio'ya Gemini desteği eklediğini duyurdu.",
    handle: "MatthewBerman",
    seenAt: "28.11.2026 09:32",
    seenSort: "2026-11-28 09:32",
    sourcePost: "https://x.com/i/status/2126564816194322871",
  },
  {
    id: "2126186758672961919",
    kind: "warn",
    title: "Uyarı: 'Gemini 4 Neon yarın sınırsız' iddiası doğrulanmadı",
    summary: "Birçok hesap 'Gemini yarın sınırsız Neon kullanımı veriyor' diye paylaştı. Resmi bir duyuru bulunamadı; gerçekleşen, Varun Mohan'ın duyurduğu tek seferlik Thanksgiving Antigravity kota sıfırlaması (26 Kasım). Grok da yanıtında iddianın yanlış olduğunu yazdı.",
    handle: "JamesMalsawm",
    seenAt: "27.11.2026 08:30",
    seenSort: "2026-11-27 08:30",
    sourcePost: "https://x.com/i/status/2126186758672961919",
  },
  {
    id: "2126163655477866825",
    kind: "launch",
    title: "Kling Image 4.0: yerel 8K görsel",
    summary: "Kling, Image 4.0'ın yerel 8K çıktısını üreticilerin örnekleriyle tanıttı. Resmi API kılavuzuna göre 8K tekil görsel ve uyumlu görsel setlerinde var (uzun sayfa görselleri 1K/2K); API'de settings.resolution: \"8k\".",
    handle: "Kling_ai",
    seenAt: "27.11.2026 06:58",
    seenSort: "2026-11-27 06:58",
    sourcePost: "https://x.com/i/status/2126163655477866825",
  },
  {
    id: "2126292459265442028",
    kind: "tip",
    title: "Türkçe transkripsiyon için Voxtral",
    summary: "Mistral: 5 Voxtral modeli Artificial Analysis transkripsiyon doğruluğu sıralamasında ilk 40'ta; vurgulanan diller arasında Türkçe de var. Türkçe ses/video deşifresi için denenebilir.",
    handle: "MistralAI",
    seenAt: "27.11.2026 15:30",
    seenSort: "2026-11-27 15:30",
    sourcePost: "https://x.com/i/status/2126292459265442028",
  },
  {
    id: "2126315017213759593",
    kind: "tip",
    title: "Ücretsiz 10 Three.js reposu (Türkçe video)",
    summary: "Ozan Sihay, tamamen ücretsiz 10 Three.js reposunu anlattığı yeni YouTube videosunu yayınladı; YZ ile 3B web deneyimleri yapmak isteyenler için.",
    handle: "ozansihay",
    seenAt: "27.11.2026 16:59",
    seenSort: "2026-11-27 16:59",
    sourcePost: "https://x.com/i/status/2126315017213759593",
  },
  {
    id: "2126267183605190909",
    kind: "tip",
    title: "Neon ile tipografik poster skill'i",
    summary: "fofr, Gemini 4 Neon için yazdığı tipografik poster skill'ini mevcut resim skill'leriyle birleştirerek yeni posterler üretti; dün de Neon ile yaptığı tipografik film posterlerini paylaşmıştı.",
    handle: "fofrAI",
    seenAt: "27.11.2026 13:49",
    seenSort: "2026-11-27 13:49",
    sourcePost: "https://x.com/i/status/2126267183605190909",
  },
  {
    id: "2126041603060162911",
    kind: "launch",
    title: "WrongStack 1.7.22",
    summary: "Ersin Koç'un kod ajanı aracı WrongStack 1.7.22 çıktı: kalıcı hafıza, çoklu ajan orkestrasyonu, geliştirilmiş araçlar ve iş akışları; test ve güvenlik odaklı.",
    handle: "ersinkoc",
    seenAt: "26.11.2026 22:53",
    seenSort: "2026-11-26 22:53",
    sourcePost: "https://x.com/i/status/2126041603060162911",
  },
  {
    id: "2125641696377712968",
    kind: "cli",
    title: "Antigravity'de Neon kotası daha uzun gidiyor",
    summary: "Varun Mohan: Neon önbellek isabet oranı %4,5 daha arttı; kota içinde %28 daha fazla görev. Son 5 günde önbellek ve harness iyileştirmeleriyle abonelikteki Neon kullanımı fiilen yaklaşık %75 arttı.",
    handle: "_mohansolo",
    seenAt: "25.11.2026 20:24",
    seenSort: "2026-11-25 20:24",
    sourcePost: "https://x.com/i/status/2125641696377712968",
  },
  {
    id: "2125737965871681587",
    kind: "launch",
    title: "OpenCode'a video üretim aracı",
    summary: "Video modeli olan bir sağlayıcı bağlıysa OpenCode artık video üretebiliyor. OpenCode Console kullananlar Grok Imagine ve Gemini Omni'ye erişiyor. Ekip, paylaştığı tüm videoların OpenCode içinde yapıldığını söylüyor.",
    handle: "opencode",
    seenAt: "26.11.2026 02:46",
    seenSort: "2026-11-26 02:46",
    sourcePost: "https://x.com/i/status/2125737965871681587",
  },
  {
    id: "2125681386388422775",
    kind: "cli",
    title: "Kod ajanınıza Gemini Neon: Gemini API CLI",
    summary: "Logan Kilpatrick: açık kaynak Gemini API CLI ile istediğiniz kod ajanı Gemini Neon'u ve diğer Gemini modellerini kullanabiliyor; yalnızca API anahtarı gerekiyor.",
    handle: "OfficialLoganK",
    seenAt: "25.11.2026 23:01",
    seenSort: "2026-11-25 23:01",
    sourcePost: "https://x.com/i/status/2125681386388422775",
  },
  {
    id: "2125627317263466739",
    kind: "tip",
    title: "Anthropic Messages API'yi Python'dan Rust'a taşıdı",
    summary: "Anthropic mühendislik blogu: eski servis yeni servisi doğrulamak için kullanıldı; Claude ajan ekipleri iki sürüm arasındaki farkları bulup düzeltti. Büyük yeniden yazımlarda ajan kullanımı için iyi bir vaka. https://www.anthropic.com/research/migrating-api-to-rust",
    handle: "AnthropicAI",
    seenAt: "25.11.2026 19:26",
    seenSort: "2026-11-25 19:26",
    sourcePost: "https://x.com/i/status/2125627317263466739",
  },
  {
    id: "2125709140425363612",
    kind: "launch",
    title: "Together Hurdle: açık kaynak ajan eval çerçevesi",
    summary: "Together AI iç ajan değerlendirme çerçevesini açtı: Claude Code ve Codex'in API'lerinizi, dokümanlarınızı, MCP'lerinizi ve skill'lerinizi gerçek görevlerde ne kadar iyi kullandığını test ediyor.",
    handle: "togethercompute",
    seenAt: "26.11.2026 00:52",
    seenSort: "2026-11-26 00:52",
    sourcePost: "https://x.com/i/status/2125709140425363612",
  },
  {
    id: "2125831117727015229",
    kind: "tip",
    title: "Seedance 2.5 vs MAGI-2: aynı prompt, 6,5 kat fiyat farkı",
    summary: "Ozan Sihay aynı referans ve prompt ile 30 sn 1080p iki video üretti; biri diğerinden 6,5 kat ucuz. Hangisinin hangisi olduğunu ve iş akışını YouTube videosunda anlatıyor.",
    handle: "ozansihay",
    seenAt: "26.11.2026 08:56",
    seenSort: "2026-11-26 08:56",
    sourcePost: "https://x.com/i/status/2125831117727015229",
  },
  {
    id: "2125683867310825821",
    kind: "launch",
    title: "fal Agent eklentisi Photoshop'ta",
    summary: "fal'ın yeni Agent eklentisiyle görseller doğrudan Adobe Photoshop içinde üretilip düzenlenebiliyor; YouTube'da tam eğitim var: https://www.youtube.com/watch?v=hagXh0juYBc",
    handle: "fal",
    seenAt: "25.11.2026 23:11",
    seenSort: "2026-11-25 23:11",
    sourcePost: "https://x.com/i/status/2125683867310825821",
  },
  {
    id: "2125621067725119910",
    kind: "launch",
    title: "MAI Image 2.7 fal'da",
    summary: "Microsoft'un yeni görsel modeli MAI Image 2.7 fal üzerinde kullanılabiliyor.",
    handle: "fal",
    seenAt: "25.11.2026 19:02",
    seenSort: "2026-11-25 19:02",
    sourcePost: "https://x.com/i/status/2125621067725119910",
  },
  {
    id: "2125629066006950339",
    kind: "launch",
    title: "Gemini'de 60+ yeni ses",
    summary: "Gemini uygulamasında ABD, İngiltere, Hindistan, Endonezya, Kore ve Brezilya yerel aksanlı 60'tan fazla yeni etkileyici ses; ayarlardan seçiliyor.",
    handle: "GeminiApp",
    seenAt: "25.11.2026 19:33",
    seenSort: "2026-11-25 19:33",
    sourcePost: "https://x.com/i/status/2125629066006950339",
  },
  {
    id: "2125702030832349374",
    kind: "launch",
    title: "OpenCode codemode çalışma zamanı ayrı paket oldu",
    summary: "OpenCode, codemode'u çalıştıran runtime'ı bağımsız bir pakete ayırdı (wasm yok): JS'i doğrudan çalıştırıp yürütme ortasında duraklatıp sürdürebiliyor. Rust sürümü yolda.",
    handle: "opencode",
    seenAt: "26.11.2026 00:23",
    seenSort: "2026-11-26 00:23",
    sourcePost: "https://x.com/i/status/2125702030832349374",
  },
  {
    id: "2125365818745921975",
    kind: "launch",
    title: "MAGI-2 video modeli Higgsfield'da",
    summary:
      "Higgsfield, MAGI-2'yi (Sand.ai) platformda ve API üzerinden yalnızca kendisinde sundu; örnek bir videonun 1,44 $'a mal olduğunu yazdı. Kamera kontrolü, Blender previz, çoklu referans ve hareket aktarımı demoları paylaştı. Sand.ai blogu modeli 480B (yaklaşık 28B aktif) olarak tanımlıyor; açık ağırlıklar 'yakında', tarih yok. @ozansihay de ilk denemesinde Seedance kalitesine yakın sonuç aldığını yazdı.",
    handle: "higgsfield_ai",
    seenAt: "25.11.2026 02:07",
    seenSort: "2026-11-25 02:07",
    sourcePost: "https://x.com/i/status/2125365818745921975",
  },
  {
    id: "2125328040624521639",
    kind: "launch",
    title: "Midjourney Niji V8",
    summary:
      "Midjourney'nin yeni anime modeli Niji V8 yayında: hassas istem takibi, tutarlı karakterler, daha iyi tutarlılık ve ayrı bir düzenleme modeli.",
    handle: "midjourney",
    seenAt: "24.11.2026 23:37",
    seenSort: "2026-11-24 23:37",
    sourcePost: "https://x.com/i/status/2125328040624521639",
  },
  {
    id: "2125315892695216483",
    kind: "launch",
    title: "Antigravity'de MCP Apps",
    summary:
      "Google Antigravity artık MCP Apps destekliyor: etkileşimli grafikler, sandbox'lar, sürüm panoları ve özel dosya görüntüleyicileri doğrudan çalışma alanında üretilebiliyor.",
    handle: "antigravity",
    seenAt: "24.11.2026 22:49",
    seenSort: "2026-11-24 22:49",
    sourcePost: "https://x.com/i/status/2125315892695216483",
  },
  {
    id: "2125337132021780867",
    kind: "cli",
    title: "Antigravity'de Neon artık daha az kota yiyor",
    summary:
      "Varun Mohan: yeni sürümde Neon görev başına %12 daha az kota tüketiyor ve %17 daha hızlı bitiriyor. Aynı sürümde Auto modda gereksiz onaylar %50 azaltıldı.",
    handle: "_mohansolo",
    seenAt: "25.11.2026 00:13",
    seenSort: "2026-11-25 00:13",
    sourcePost: "https://x.com/i/status/2125337132021780867",
  },
  {
    id: "2125307449951604860",
    kind: "launch",
    title: "Gemini 4 Neon OpenCode Console'da",
    summary:
      "OpenCode, Gemini 4 Neon'ın OpenCode Console'da kullanılabildiğini ve son bir haftadır ekibin varsayılan modeli olduğunu yazdı.",
    handle: "opencode",
    seenAt: "24.11.2026 22:15",
    seenSort: "2026-11-24 22:15",
    sourcePost: "https://x.com/i/status/2125307449951604860",
  },
  {
    id: "2125570824719499456",
    kind: "tip",
    title: "Gemini 4 Neon ile piksel art rehberi",
    summary:
      "fofr, Gemini 4 Neon ile piksel art nesne ve karakter üretimini anlatan bir blog yazısı paylaştı; kopyalanabilir ajan talimatları içeriyor.",
    handle: "fofrAI",
    seenAt: "25.11.2026 15:42",
    seenSort: "2026-11-25 15:42",
    sourcePost: "https://x.com/i/status/2125570824719499456",
  },
  {
    id: "2125348167688265991",
    kind: "launch",
    title: "Together GPU kümelerinde preemptible compute",
    summary:
      "Together AI'de preemptible compute genel kullanımda: on-demand ile aynı GPU tipleri, yarı fiyat (H100 2,00 $/GPU-saat). Düğüm geri alınırsa checkpoint için 5 dakika veriliyor.",
    handle: "togethercompute",
    seenAt: "25.11.2026 00:57",
    seenSort: "2026-11-25 00:57",
    sourcePost: "https://x.com/i/status/2125348167688265991",
  },
  {
    id: "2123198346802450926",
    kind: "launch",
    title: "Gemini 4 Neon Cursor'da",
    summary:
      "Cursor, Gemini 4 Neon'ın platformda canlı olduğunu duyurdu. Varsayılan eforla CursorBench 4.1'de %63,7 (Hydrogen %57,3). Fiyat: 3 $/M girdi, 15 $/M çıktı.",
    handle: "cursor_ai",
    seenAt: "19.11.2026 02:35",
    seenSort: "2026-11-19 02:35",
    sourcePost: "https://x.com/i/status/2123198346802450926",
  },
  {
    id: "2124980590717911527",
    kind: "launch",
    title: "OpenAI Shirudo",
    summary:
      "OpenAI, ajanların sistemleri kesinti olmadan savunan açık kaynaklı Linux çalışma zamanı Shirudo'yu duyurdu. Ajanlar dinamik eBPF kontrolleri yazabiliyor. Cisco ile birlikte geliştirilmiş.",
    handle: "OpenAI",
    seenAt: "24.11.2026 00:37",
    seenSort: "2026-11-24 00:37",
    sourcePost: "https://x.com/i/status/2124980590717911527",
  },
  {
    id: "2123506733524136446",
    kind: "launch",
    title: "GPT-Live-1.1 API'de",
    summary:
      "OpenAI Developers, GPT-Live-1.1'ın API'de canlı olduğunu duyurdu: daha doğal ve tutarlı aksanlar, yeni standby seçeneğiyle daha düşük boşta kalma maliyeti, daha güvenilir görev tamamlama.",
    handle: "OpenAIDevs",
    seenAt: "19.11.2026 23:00",
    seenSort: "2026-11-19 23:00",
    sourcePost: "https://x.com/i/status/2123506733524136446",
  },
  {
    id: "2125032843550028030",
    kind: "launch",
    title: "Antigravity ilerleme listeleri",
    summary:
      "Google Antigravity, ajan çalışması sırasında adım adım ilerleme listelerini canlıya aldı. Adımlar gerçek zamanda izlenebiliyor; ayrıntı genişletilebiliyor.",
    handle: "antigravity",
    seenAt: "24.11.2026 04:04",
    seenSort: "2026-11-24 04:04",
    sourcePost: "https://x.com/i/status/2125032843550028030",
  },
  {
    id: "2123921833883840650",
    kind: "cli",
    title: "Antigravity /btw yan iplikler",
    summary:
      "/btw artık yalnızca yan soru değil: ana ajan çalışırken yan iplikleri çatallayıp keşfedebiliyor ve yerinizi kaybetmeden öne çıkarabiliyorsunuz.",
    handle: "antigravity",
    seenAt: "21.11.2026 02:30",
    seenSort: "2026-11-21 02:30",
    sourcePost: "https://x.com/i/status/2123921833883840650",
  },
  {
    id: "2124037654639468759",
    kind: "cli",
    title: "OpenCode anahtarsız kimlik doğrulama",
    summary:
      "OpenCode Console, anahtarsız (keyless) kimlik doğrulamayı destekliyor. CI veya OIDC destekleyen ortamlarda uzun ömürlü API jetonu gerekmediği belirtiliyor.",
    handle: "opencode",
    seenAt: "21.11.2026 10:10",
    seenSort: "2026-11-21 10:10",
    sourcePost: "https://x.com/i/status/2124037654639468759",
  },
  {
    id: "2125202832660042052",
    kind: "launch",
    title: "Ideogram 4.6 Higgsfield'da",
    summary:
      "Higgsfield, Ideogram 4.6'ı açtı: daha az piksel kayması, daha tutarlı karakterler, daha doğru renkler, yerel 4K çıktı. Gönderide 166 düzenleme testi anlatılıyor.",
    handle: "higgsfield_ai",
    seenAt: "24.11.2026 15:20",
    seenSort: "2026-11-24 15:20",
    sourcePost: "https://x.com/i/status/2125202832660042052",
  },
  {
    id: "2123431119903461709",
    kind: "launch",
    title: "Kling 4.0 yerel 4K ve 10-bit HDR",
    summary:
      "Kling AI, 4.0'da yerel 4K çözünürlük ve 10-bit HDR çıktısının hem 4K hem 1080p'de geldiğini duyurdu.",
    handle: "Kling_ai",
    seenAt: "19.11.2026 18:00",
    seenSort: "2026-11-19 18:00",
    sourcePost: "https://x.com/i/status/2123431119903461709",
  },
  {
    id: "2122738136342282735",
    kind: "launch",
    title: "Midjourney edit modeline stil referansları",
    summary:
      "Midjourney, edit modeline Moodboard, Style Code ve Style Reference desteği ekledi. Görsel, istem çubuğunda 'attach to prompt' altına bırakılıyor; metin istemi gerekmediği belirtiliyor.",
    handle: "midjourney",
    seenAt: "17.11.2026 20:06",
    seenSort: "2026-11-17 20:06",
    sourcePost: "https://x.com/i/status/2122738136342282735",
  },
  {
    id: "2124938672399384681",
    kind: "launch",
    title: "Gemini API'ye doğrudan dosya ve medya",
    summary:
      "Logan Kilpatrick, Gemini API'ye PDF, Office dosyaları (belge, slayt, tablo), ses ve videonun doğrudan gönderilebildiğini ve yalnızca istenen sayfa, hücre, medya dilimi veya katmanın istenebildiğini duyurdu.",
    handle: "OfficialLoganK",
    seenAt: "23.11.2026 21:50",
    seenSort: "2026-11-23 21:50",
    sourcePost: "https://x.com/i/status/2124938672399384681",
  },
  {
    id: "2123813017855103449",
    kind: "launch",
    title: "Gemini uygulama içinde GIF",
    summary:
      "Google Gemini uygulaması, Gemini Omni 1.2 Flash ile döngülü foto efektlerinden memelere kadar GIF üretimini duyurdu.",
    handle: "GeminiApp",
    seenAt: "20.11.2026 19:17",
    seenSort: "2026-11-20 19:17",
    sourcePost: "https://x.com/i/status/2123813017855103449",
  },
  {
    id: "2123852779366298045",
    kind: "launch",
    title: "Luma MCP ChatGPT ve Claude'da",
    summary:
      "Luma, Luma MCP'ın ChatGPT ve Claude'da canlı olduğunu duyurdu. Paylaşılan kısa film örneği bu araçla yapılmış.",
    handle: "LumaLabsAI",
    seenAt: "20.11.2026 21:55",
    seenSort: "2026-11-20 21:55",
    sourcePost: "https://x.com/i/status/2123852779366298045",
  },
  {
    id: "2123486281644560724",
    kind: "launch",
    title: "Perplexity Teammates mobil uygulamada",
    summary:
      "Perplexity, Teammates özelliğinin iOS ve Android'de duyurulduğunu ve uygulamadan da çağrılabildiğini yazdı.",
    handle: "perplexity_ai",
    seenAt: "19.11.2026 21:39",
    seenSort: "2026-11-19 21:39",
    sourcePost: "https://x.com/i/status/2123486281644560724",
  },
  {
    id: "2125027182313672761",
    kind: "launch",
    title: "Together AI'de yeni modeller",
    summary:
      "Together AI, kod ajanları için DeepSeek V4.1 Flash 1017'yi (0,60 $/2,40 $), Hunyuan hy4'ü (1M bağlam, yerel görü, ajan/kod) ve Qwen3 TTS'i (9 ses, 10 dil, düz metin yönergesi) canlıya aldığını duyurdu.",
    handle: "togethercompute",
    seenAt: "24.11.2026 03:42",
    seenSort: "2026-11-24 03:42",
    sourcePost: "https://x.com/i/status/2125027182313672761",
  },
  {
    id: "2125018427790344654",
    kind: "launch",
    title: "Gemini 4 Neon Workspace'te",
    summary:
      "Logan Kilpatrick, Gemini 4 Neon'ın Google Workspace müşterilerine Gemini uygulaması üzerinden sunulmaya başlandığını yazdı.",
    handle: "OfficialLoganK",
    seenAt: "24.11.2026 03:07",
    seenSort: "2026-11-24 03:07",
    sourcePost: "https://x.com/i/status/2125018427790344654",
  },
  {
    id: "2125023133111562273",
    kind: "tip",
    title: "Claude + Suno MCP ile şarkı ve görsel",
    summary:
      "Min Choi, birkaç fotoğraftan kişiselleştirilmiş şarkı ve görsel üretme iş akışını paylaştı: söz ve stili Claude ile yazıp Suno MCP ve Suno Visuals'i tek sohbette kullanmış. 10 örnek ve anlatım gönderide.",
    handle: "minchoi",
    seenAt: "24.11.2026 03:26",
    seenSort: "2026-11-24 03:26",
    sourcePost: "https://x.com/i/status/2125023133111562273",
  },
  {
    id: "2124926392924012996",
    kind: "tip",
    title: "Higgsfield Origins açık iş akışı",
    summary:
      "Higgsfield, 7 dakikalık Origins EP. 01: ZARA filminin tüm istem ve varlıklarının herkese açık olduğunu ve iş akışının paylaşıldığını duyurdu.",
    handle: "higgsfield_ai",
    seenAt: "23.11.2026 21:01",
    seenSort: "2026-11-23 21:01",
    sourcePost: "https://x.com/i/status/2124926392924012996",
  },
  {
    id: "2124201177344582136",
    kind: "cli",
    title: "Antigravity kısayol özelleştirme",
    summary:
      "Antigravity, klavye kısayollarının Ayarlar'dan veya CLI'de `/keybindings` ile yeniden bağlanabildiğini gösterdi.",
    handle: "antigravity",
    seenAt: "21.11.2026 21:00",
    seenSort: "2026-11-21 21:00",
    sourcePost: "https://x.com/i/status/2124201177344582136",
  },
  {
    id: "2125007029442114041",
    kind: "tip",
    title: "Datasette Charts eklentisi",
    summary:
      "Simon Willison, Fable 5.2 yardımıyla yazdığı datasette-charts eklentisini paylaştı: Datasette'in atılan veri için görselleştirme seçmesini amaçlıyor.",
    handle: "simonw",
    seenAt: "24.11.2026 02:22",
    seenSort: "2026-11-24 02:22",
    sourcePost: "https://x.com/i/status/2125007029442114041",
  },
  {
    id: "2124886266835505473",
    kind: "cli",
    title: "OpenCode 2.4.0 otomasyonları",
    summary:
      "OpenCode 2.4.0, ajanın zamanlanmış veya MCP olaylarına tepki veren otomasyonlar kurabildiği yeni bir araçla geldi. Otomasyonlar prompt, kabuk komutu veya MCP araçlarına erişen code mode betiği tetikleyebiliyor.",
    handle: "opencode",
    seenAt: "23.11.2026 18:22",
    seenSort: "2026-11-23 18:22",
    sourcePost: "https://x.com/i/status/2124886266835505473",
  },
  {
    id: "2124954141084791201",
    kind: "launch",
    title: "Canva MCP genel kullanımda",
    summary:
      "Ozan Sihay, Canva'nın MCP'ye adım attığını paylaştı. Canva'nın resmi duyurusuna göre Canva MCP bekleme listesi olmadan genel kullanıma açıldı; ajanlar tasarım üretme, düzenleme, arama ve dışa aktarma yapabiliyor (kullanıcı başına OAuth).",
    handle: "ozansihay",
    seenAt: "23.11.2026 22:52",
    seenSort: "2026-11-23 22:52",
    sourcePost: "https://x.com/i/status/2124954141084791201",
  },
  {
    id: "2125017693917155424",
    kind: "launch",
    title: "GLM-5.4 çıktı",
    summary:
      "Simon Willison, GLM-5.4'ün çıktığını ve önceki sürümlerle karşılaştırmasını paylaştı. Z.ai blogu: Loop Transformer mimarili ilk amiral model, kodlamaya odaklı. Ağırlıklar henüz indirilebilir değil; Z.ai açık kaynak için tarih vermedi.",
    handle: "simonw",
    seenAt: "24.11.2026 03:04",
    seenSort: "2026-11-24 03:04",
    sourcePost: "https://x.com/i/status/2125017693917155424",
  },
  {
    id: "2125007927098699827",
    kind: "launch",
    title: "GPT-6 Cyber ile 948 çekirdek hatası",
    summary:
      "OpenAI, GPT-6 Cyber'ın tek bir çalıştırmada yerel root yetkisi verebilecek 948 Linux çekirdek hatasını doğrulamaya ve inceleme için yama üretmeye yardım ettiğini, düzeltmelerin bakımcılarla upstream'e taşındığını duyurdu.",
    handle: "OpenAI",
    seenAt: "24.11.2026 02:25",
    seenSort: "2026-11-24 02:25",
    sourcePost: "https://x.com/i/status/2125007927098699827",
  },
  {
    id: "2124894381249585505",
    kind: "tip",
    title: "ChatGPT içinde Runway + GPT-6.2 Astra",
    summary:
      "Runway, ChatGPT içinde GPT-6.2 Astra ile çalışan bir iş akışı gösterdi: Astra tarihi çizimlerden Pantheon'u modelledi, kamera hareketleri Blender'da, sahne Runway ile videoya dönüştürüldü.",
    handle: "runwayml",
    seenAt: "23.11.2026 18:54",
    seenSort: "2026-11-23 18:54",
    sourcePost: "https://x.com/i/status/2124894381249585505",
  },
];

const SOURCES: Source[] = [
  { handle: "patloeber", name: "Patrick Loeber (Google)", kind: "kisi", category: "LLM/API", followers: 83783 },
  { handle: "mattpocockuk", name: "Matt Pocock", kind: "kisi", category: "Geliştirici/eğitimci", followers: 405385 },
  { handle: "bcherny", name: "Boris Cherny", kind: "kisi", category: "Geliştirici/eğitimci", followers: 649901 },
  { handle: "MSFTResearch", name: "Microsoft Research", kind: "kurum", category: "Geliştirici/eğitimci", followers: 557044 },
  { handle: "vimtor", name: "victor (OpenCode)", kind: "kisi", category: "Açık kaynak ve CLI", followers: 2375 },
  { handle: "backnotprop", name: "Michael Ramos (Plannotator)", kind: "kisi", category: "Açık kaynak ve CLI", followers: 2649 },
  { handle: "analogalok", name: "Alok (yerel YZ)", kind: "kisi", category: "Açık kaynak ve CLI", followers: 6289 },
  { handle: "obra", name: "Jesse Vincent", kind: "kisi", category: "Açık kaynak ve CLI", followers: 5266 },
  { handle: "DeepTechTR", name: "DeepTechTR", kind: "kisi", category: "İçerik üreticisi", followers: 33876 },
  { handle: "OpenAI", name: "OpenAI", kind: "kurum", category: "LLM/API", followers: 5563607 },
  { handle: "OpenAIDevs", name: "OpenAI Developers", kind: "kurum", category: "LLM/API", followers: 485767 },
  { handle: "AnthropicAI", name: "Anthropic", kind: "kurum", category: "LLM/API", followers: 1966267 },
  { handle: "MistralAI", name: "Mistral AI", kind: "kurum", category: "LLM/API", followers: 233647 },
  { handle: "deepseek_ai", name: "DeepSeek", kind: "kurum", category: "LLM/API", followers: 1217077 },
  { handle: "Alibaba_Qwen", name: "Qwen", kind: "kurum", category: "LLM/API", followers: 324478 },
  { handle: "OpenRouter", name: "OpenRouter", kind: "kurum", category: "LLM/API", followers: 160243 },
  { handle: "togethercompute", name: "Together AI", kind: "kurum", category: "LLM/API", followers: 66686 },
  { handle: "huggingface", name: "Hugging Face", kind: "kurum", category: "LLM/API", followers: 855110 },
  { handle: "replicate", name: "Replicate", kind: "kurum", category: "LLM/API", followers: 53651 },
  { handle: "perplexity_ai", name: "Perplexity", kind: "kurum", category: "LLM/API", followers: 514067 },
  { handle: "GoogleAI", name: "Google AI", kind: "kurum", category: "LLM/API", followers: 2494200 },
  { handle: "GeminiApp", name: "Google Gemini", kind: "kurum", category: "LLM/API", followers: 630754 },
  { handle: "cursor_ai", name: "Cursor", kind: "kurum", category: "Kodlama aracı", followers: 502681 },
  { handle: "opencode", name: "OpenCode", kind: "kurum", category: "Kodlama aracı", followers: 241056 },
  { handle: "antigravity", name: "Google Antigravity", kind: "kurum", category: "Kodlama aracı", followers: 231033 },
  { handle: "higgsfield_ai", name: "Higgsfield AI", kind: "kurum", category: "Görsel/video üretimi", followers: 258019 },
  { handle: "midjourney", name: "Midjourney", kind: "kurum", category: "Görsel/video üretimi", followers: 463294 },
  { handle: "runwayml", name: "Runway", kind: "kurum", category: "Görsel/video üretimi", followers: 297958 },
  { handle: "pika_labs", name: "Pika", kind: "kurum", category: "Görsel/video üretimi", followers: 152752 },
  { handle: "Kling_ai", name: "Kling AI", kind: "kurum", category: "Görsel/video üretimi", followers: 139677 },
  { handle: "LumaLabsAI", name: "Luma", kind: "kurum", category: "Görsel/video üretimi", followers: 196220 },
  { handle: "bfl_ai", name: "Black Forest Labs", kind: "kurum", category: "Görsel/video üretimi", followers: 56688 },
  { handle: "ElevenLabs", name: "ElevenLabs", kind: "kurum", category: "Ses", followers: 213433 },
  { handle: "suno", name: "Suno", kind: "kurum", category: "Ses", followers: 114732 },
  { handle: "rowancheung", name: "Rowan Cheung", kind: "kisi", category: "İçerik üreticisi", followers: 604979 },
  { handle: "minchoi", name: "Min Choi", kind: "kisi", category: "İçerik üreticisi", followers: 392687 },
  { handle: "LinusEkenstam", name: "Linus Ekenstam", kind: "kisi", category: "İçerik üreticisi", followers: 249202 },
  { handle: "nickfloats", name: "Nick St. Pierre", kind: "kisi", category: "İçerik üreticisi", followers: 174940 },
  { handle: "MatthewBerman", name: "Matthew Berman", kind: "kisi", category: "İçerik üreticisi", followers: 157362 },
  { handle: "fofrAI", name: "fofr", kind: "kisi", category: "İçerik üreticisi", followers: 93484 },
  { handle: "ozansihay", name: "Ozan Sihay", kind: "kisi", category: "İçerik üreticisi", followers: 78869 },
  { handle: "karpathy", name: "Andrej Karpathy", kind: "kisi", category: "Geliştirici/eğitimci", followers: 4472845 },
  { handle: "AndrewYNg", name: "Andrew Ng", kind: "kisi", category: "Geliştirici/eğitimci", followers: 1984494 },
  { handle: "theo", name: "Theo - t3.gg", kind: "kisi", category: "Geliştirici/eğitimci", followers: 443597 },
  { handle: "OfficialLoganK", name: "Logan Kilpatrick", kind: "kisi", category: "Geliştirici/eğitimci", followers: 405055 },
  { handle: "simonw", name: "Simon Willison", kind: "kisi", category: "Geliştirici/eğitimci", followers: 258880 },
  { handle: "swyx", name: "swyx", kind: "kisi", category: "Geliştirici/eğitimci", followers: 215702 },
  { handle: "thdxr", name: "dax", kind: "kisi", category: "Geliştirici/eğitimci", followers: 194425 },
  { handle: "_mohansolo", name: "Varun Mohan", kind: "kisi", category: "Geliştirici/eğitimci", followers: 120988 },
];

const PAGE_SIZE = 12;

const MONTHS: Record<string, number> = {
  Ocak: 1,
  "Şubat": 2,
  Mart: 3,
  Nisan: 4,
  "Mayıs": 5,
  Haziran: 6,
  Temmuz: 7,
  "Ağustos": 8,
  "Eylül": 9,
  Ekim: 10,
  "Kasım": 11,
  "Aralık": 12,
};

const MONTH_SHORT = ["Oca", "Şub", "Mar", "Nis", "May", "Haz", "Tem", "Ağu", "Eyl", "Eki", "Kas", "Ara"];

const DATE_RE = /(\d{1,2})\s+(Ocak|Şubat|Mart|Nisan|Mayıs|Haziran|Temmuz|Ağustos|Eylül|Ekim|Kasım|Aralık)(?:\s+(\d{4}))?([^.;\n]{0,16}?)(kadar|bitiyor|biter|sona er|son gün)/g;
const UPDATED_RE = /(\d{1,2})\s+(Ocak|Şubat|Mart|Nisan|Mayıs|Haziran|Temmuz|Ağustos|Eylül|Ekim|Kasım|Aralık)\s+(\d{4})(?:,?\s*(\d{1,2}):(\d{2}))?/;
const STAMP_RE = /^(\d{4})-(\d{2})-(\d{2})(?:[ T](\d{2}):(\d{2}))?/;

// Eski kayıtlar için açık bitiş tarihi (yeni kayıtlarda `expires` alanını kullanın). approx: tahmini.
const LEGACY_EXPIRES: Record<string, { date: string; approx?: boolean }> = {
  "2128613836022526291": { date: "2026-12-10" },
  "2127538534982815833": { date: "2026-12-11" },
  "2127772793404379586": { date: "2026-12-31" },
  "2123494158707146874": { date: "2026-12-10", approx: true },
  "2125679477459910964": { date: "2026-11-29", approx: true },
  "2123831379825967126": { date: "2026-11-29", approx: true },
  "2125062647846694979": { date: "2026-11-30", approx: true },
};

// Eski kayıtların `saving` metni (yeni kayıtlarda alanı kaydın içine yazın).
const LEGACY_SAVING: Record<string, string> = {
  "2128814393064673746": "Fish Audio TTS ve STT çağrıları 31 Aralık'a kadar 0 $ (Vercel AI Gateway üzerinden).",
  "2128734796897538140": "Türkiye'de üniversite öğrencisiysen ilk 12 ay Google AI Plus ücretsiz; sonra aylık 199,99 TL.",
  "2128623432690803076": "Arama API'sinde her ay 10 $ kredi (yaklaşık 2.500 arama), kart gerekmez.",
  "2128613836022526291": "Hackathon ödülü 100.000 $ OpenAI API kredisi; yalnızca San Francisco'da yüz yüze.",
  "2128578326700995000": "DeepSeek V4.1 Flash ve GLM 5.3 Flash 15 Aralık'a kadar token başına 0 $.",
  "2128519629891121608": "Onaylanan açık kaynak geliştiriciler 6 ay Claude Ultra'yı ücretsiz alır.",
  "2128275078312014036": "Fish Audio S3 Pro TTS 31 Aralık'a kadar Pika'da ücretsiz; API tarafında ücretsiz katman yok.",
  "2128202754875441383": "Gemini Tasks 190 ülkede ücretsiz (AEA, İsviçre, Birleşik Krallık ve Nijerya hariç).",
  "2128177250336166383": "Canlı çeviri modeli Gemini API'nin ücretsiz katmanında kullanılabilir.",
  "2128122981260148794": "AI Ultra aboneliğine dahil Colab GPU birimlerini (A100, H100) terminalden kullanırsın; ek ödeme yok.",
  "2127923202923860274": "Temel hizmet sektörlerindeki uygun müşteriler GPT-6.2 Cyber için AWS kredisi alabilir (toplam 25 milyon $'a kadar).",
  "2127772793404379586": "ScaleDown'ın küçük görev modelleri Aralık boyunca OpenRouter'da ücretsiz.",
  "2127648858826223888": "Gemini kotası tek seferlik sıfırlandı: ek kullanım hakkı.",
  "2127585454010888632": "Kolibri 1.1 modeli 7 Aralık'a kadar Opper'da ücretsiz (kart gerekmiyor).",
  "2127538534982815833": "25.000 $ ödüllü film yarışması; son teslim 11 Aralık.",
  "2127413811905020140": "Ücretli Copilot planlarında Fusion kullanımı %30 indirimli (31 Aralık'a kadar).",
  "2127403304993132952": "Öğrencilere arama API'si için 4 ay ücretsiz Project planı.",
  "2127126952566043118": "Akademik ve kâr amacı gütmeyen araştırmacılar 20.000 $'a kadar Claude API kredisi için başvurabilir.",
  "2127047895593410900": "Coursera Google AI sertifikasıyla 3 ay ücretsiz Google AI Pro (iptal edilmezse 19,99 $/ay).",
  "2127039891582472565": "Topluluk çalışmasına karşılık ücretsiz Cursor kredisi; tutar belirtilmedi.",
  "2127034440866283902": "Google AI Pro/Ultra ile aylık 10 $ Gemini API / Cloud kredisi.",
  "2126674827079803026": "CapCut Pro üyelerine 10'a kadar ücretsiz Seedance 2.0 video (kısmen doğrulandı).",
  "2126634709560308181": "DeepSeek V4.1 Flash API'si ücretsiz; kota ve bitiş belirtilmedi.",
  "2126315605494239702": "Ücretsiz TTS API; 30 Kasım'da bitti.",
  "2126305657473409529": "%75'e varan Black Friday indirimi; bitti.",
  "2126215753154404551": "Ücretsiz TTS API; 30 Kasım'da bitti.",
  "2126087798956372300": "İlk yıl yıllık planda %55 indirim; bitti.",
  "2125851902009311306": "Tek seferlik kota sıfırlama.",
  "2125784147889393806": "Go, Plus, Pro ve Business planlarında bir adet ek kota sıfırlama hakkı.",
  "2125658421534056585": "Gemini 4 Carbon/Argon API fiyatı 1 Aralık'ta 2 katına çıktı: 2 $/10 $ yerine 4 $/20 $ (1M token).",
  "2125636143198941260": "Yarışma katılımcılarına compute ve OpenRouter kredisi; tutar belirtilmedi.",
  "2125634685300867283": "Stripe Atlas ile şirket kuranlara 500 $ OpenRouter kredisi.",
  "2125413495629926551": "OpenCode Go abonelerine 10 $ karşılığı 60 $ değerinde Kimi K3.1 Pro kullanımı (yaklaşık 6 kat).",
  "antigravity-free-hydrogen": "Kartsız Antigravity planı: 30 Kasım'dan beri yalnızca Gemini 4 Hydrogen, haftalık yenilenen kota.",
  "2124915567614398949": "Nebius Builder programıyla 25 $ AI Cloud kredisi, kart istenmiyor.",
  "2124860117409767931": "DeepSeek V4.1 Flash, MiniMax M3.1 Flash ve Qwen2.5 1.5B token başına 0 $ (16 Aralık'a kadar).",
  "2124505475517685845": "gpt-oss modellerinde günde 1.000 isteğe ve 200.000 token'a kadar ücretsiz API (resmi limit sayfası).",
  "2123831379825967126": "Higgsfield'ın Claude içindeki MCP GPU kiralama aracında %63'e varan Black Friday indirimi.",
  "2123541292076421249": "Her Together GPU kümesiyle ücretsiz depolama hızlandırıcı: yaklaşık 20 kat daha hızlı okuma.",
  "2123506774921695331": "Qwen4 Max Together AI'da %30 indirimli (bitiş belirtilmedi).",
  "2123494158707146874": "Perplexity Decider-v1.3 OpenRouter'da '3 hafta daha' ücretsiz.",
  "2123188195202617408": "Responses API background kipinde 2 saatlik pencerede %30, 8 saatlikte %40 indirim.",
  "2124905610386780451": "Avrupa'da bir ay Vibe Pro ücretsiz (kullanım kotası kalktı).",
  "2124922133545714160": "Küçük işletmeler için ücretsiz YZ eğitimi (OpenWorks programı).",
  "2125062647846694979": "HungerG modeli OpenCode Go abonelerine bir hafta ücretsizdi.",
  "2124899980632822148": "Qoder'da HungerG 23–30 Kasım arası ücretsizdi; bitti.",
  "2124943386729656773": "İlk yıl %30 indirim; bitti.",
  "2123106127030210786": "OpenCode'da Hy4 Flash bir süre ücretsizdi; bitti.",
  "2128815511832080851": "Free planda API çağrıları artık HTTP 402 dönüyor; API için ödeme gerekiyor.",
  "2127230546287771678": "Ücretsiz plan 30 Kasım'dan beri tek modelle sınırlı; Claude ve GPT-OSS ücretsiz kullanılamıyor.",
  "2128310795385840058": "OpenAI, Claude ve Gemini modelleri abonelik havuzundan çıktı; Premium ve üstünde ön ödemeli krediden API liste fiyatıyla ücretlenir.",
  "2126186758672961919": "Resmi duyuru olmadan 'sınırsız Neon' iddiasına güvenme.",
  "2125641696377712968": "Neon kotası daha uzun gidiyor: kota içinde %28 daha fazla görev.",
  "2125337132021780867": "Neon görev başına %12 daha az kota tüketiyor.",
  "2126685067229769892": "Token başına efektif fiyat düşüşünün %47'si önbellekten geliyor; önbellek isabeti maliyeti belirliyor.",
  "2125831117727015229": "Aynı prompt ve referansla 6,5 kat daha ucuz video modeli.",
  "2126622704081977836": "MAGI-2, Seedance'e yakın sonuçla daha ucuz bir alternatif (yazarın değerlendirmesi).",
  "2127372965197083011": "Google AI Pro ile gelen Colab kredisiyle A100'de ücretsiz video hattı.",
  "2127262604418547811": "Stanford'un YZ ajanları dersi ücretsiz.",
  "2126896459442241598": "Anthropic'in Claude Code 101 kursu ücretsiz.",
  "2127404355896897999": "Editing Room'da ilk 60 saniye ücretsiz.",
  "2128306630001594812": "Ücretsiz, açık kaynak AI video editörü.",
  "2126564816194322871": "Ücretsiz, açık kaynak AI video editörü.",
  "2125348167688265991": "On-demand ile aynı GPU tipleri yarı fiyatına (preemptible).",
};

function dayNumber(y: number, m: number, d: number): number {
  return Math.floor(Date.UTC(y, m - 1, d) / 86400000);
}

function dayOfIso(s: string): number | null {
  const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(s);
  return m ? dayNumber(Number(m[1]), Number(m[2]), Number(m[3])) : null;
}

function parseStamp(s: string): number | null {
  const m = STAMP_RE.exec(s);
  if (!m) return null;
  return (
    Date.UTC(Number(m[1]), Number(m[2]) - 1, Number(m[3]), Number(m[4] ?? "0"), Number(m[5] ?? "0")) / 60000
  );
}

function parseUpdated(s: string): number | null {
  const m = UPDATED_RE.exec(s);
  if (!m) return null;
  const mon = MONTHS[m[2]];
  if (!mon) return null;
  return Date.UTC(Number(m[3]), mon - 1, Number(m[1]), Number(m[4] ?? "0"), Number(m[5] ?? "0")) / 60000;
}

function newestStamp(): number {
  const all: string[] = [];
  for (const o of OFFERS) all.push(o.seenSort);
  for (const c of CONTENT) all.push(c.seenSort);
  for (const r of REPOS) all.push(r.seenSort);
  let best = 0;
  for (const s of all) {
    const t = parseStamp(s);
    if (t !== null && t > best) best = t;
  }
  return best;
}

// Sayfadaki "bugün" LAST_UPDATED'dan gelir (okuyucunun saatinden değil).
const NOW = parseUpdated(LAST_UPDATED) ?? newestStamp();
const TODAY_DAY = Math.floor(NOW / 1440);
const REF_YEAR = new Date(NOW * 60000).getUTCFullYear();

function trLower(s: string): string {
  return s.replace(/İ/g, "i").replace(/I/g, "ı").toLowerCase();
}

function savingOf(x: { id: string; saving?: string }): string | undefined {
  return x.saving ?? LEGACY_SAVING[x.id];
}

function expiryOf(o: Offer): Expiry | null {
  const legacy = LEGACY_EXPIRES[o.id];
  const iso = o.expires ?? (legacy ? legacy.date : undefined);
  if (iso) {
    const d = dayOfIso(iso);
    if (d !== null) {
      return { day: d, approx: o.expiresApprox === true || (legacy ? legacy.approx === true : false) };
    }
  }
  const text = o.name + " " + o.limits;
  const re = new RegExp(DATE_RE.source, "g");
  let found: Expiry | null = null;
  let m = re.exec(text);
  while (m) {
    const mon = MONTHS[m[2]];
    if (mon) {
      const d = dayNumber(m[3] ? Number(m[3]) : REF_YEAR, mon, Number(m[1]));
      if (found === null || d > found.day) found = { day: d, approx: false };
    }
    m = re.exec(text);
  }
  return found;
}

function isExpired(o: Offer, ex: Expiry | null): boolean {
  return o.status === "Süresi doldu" || (ex !== null && ex.day < TODAY_DAY);
}

function formatDay(day: number): string {
  const d = new Date(day * 86400000);
  return d.getUTCDate() + " " + MONTH_SHORT[d.getUTCMonth()] + " " + d.getUTCFullYear();
}

function expiryText(o: Offer, ex: Expiry | null): string {
  if (ex === null) return o.status === "Süresi doldu" ? "Süresi doldu" : "Belirtilmedi";
  return (ex.approx ? "~" : "") + formatDay(ex.day);
}

function expiryBadge(o: Offer, ex: Expiry | null): ReactNode {
  if (isExpired(o, ex)) return <Status tone="neutral">Süresi doldu</Status>;
  if (ex === null) {
    const seen = dayOfIso(o.seenSort);
    const age = seen === null ? 0 : TODAY_DAY - seen;
    return <Status tone="neutral">{age > 10 ? "Bitiş yok · " + age + " gün önce görüldü" : "Bitiş belirtilmedi"}</Status>;
  }
  const left = ex.day - TODAY_DAY;
  const mark = ex.approx ? "~" : "";
  if (left === 0) return <Status tone="warning">Bugün bitiyor</Status>;
  if (left <= 7) return <Status tone="warning">{mark + left + " gün kaldı"}</Status>;
  return <Status tone="accent">{"Bitiş " + mark + formatDay(ex.day)}</Status>;
}

function verifyOf(status: string | undefined): Verify {
  if (status === "Doğrulandı" || status === "Resmi") return "ok";
  if (status === "Kısmen doğrulandı") return "part";
  return "none";
}

function verifyBadge(status: string | undefined, repo: boolean): ReactNode {
  const v = verifyOf(status);
  if (v === "ok") {
    return <Status tone="success">{repo ? "GitHub'da doğrulandı" : status === "Resmi" ? "Resmi" : "Doğrulandı"}</Status>;
  }
  if (v === "part") return <Status tone="warning">Kısmen doğrulandı</Status>;
  return <Status tone="neutral">Doğrulanmadı</Status>;
}

function kindOf(c: ContentItem): KindKey {
  const k = c.kind;
  if (k === "lansman" || k === "launch") return "launch";
  if (k === "cli") return "cli";
  if (k === "warn" || k === "uyari") return "warn";
  return "tip";
}

function shortName(name: string): string {
  const i = name.indexOf(" — ");
  const head = i > 0 ? name.slice(0, i) : name;
  return head.length > 70 ? head.slice(0, 67) + "…" : head;
}

function restOfName(name: string): string {
  const i = name.indexOf(" — ");
  return i > 0 ? name.slice(i + 3) : "";
}

function firstSentence(s: string): string {
  const m = /^(.{30,200}?[.!?])(\s|$)/.exec(s);
  const t = m ? m[1] : s;
  return t.length > 200 ? t.slice(0, 197) + "…" : t;
}

function formatStars(n: number | null): string {
  if (n === null) return "bilinmiyor";
  if (n >= 1000) return (n / 1000).toFixed(1).replace(".", ",") + " bin";
  return String(n);
}

function linksLine(post: string, official?: string | null): string {
  const first = post.indexOf("x.com/") >= 0 ? "X: " + post : "Kaynak: " + post;
  return official ? first + "  ·  Resmi: " + official : first;
}

function uniq(values: string[]): string[] {
  const out: string[] = [];
  for (const v of values) {
    if (out.indexOf(v) < 0) out.push(v);
  }
  return out.sort((a, b) => a.localeCompare(b, "tr"));
}

function sortRows<T extends { seenSort: string }>(
  rows: T[],
  sort: SortKey,
  label: (r: T) => string,
  num: (r: T) => number,
): T[] {
  const copy = rows.slice();
  if (sort === "name") {
    copy.sort((a, b) => label(a).localeCompare(label(b), "tr"));
  } else if (sort === "old") {
    copy.sort((a, b) => a.seenSort.localeCompare(b.seenSort));
  } else if (sort === "expiry") {
    copy.sort((a, b) => num(a) - num(b) || b.seenSort.localeCompare(a.seenSort));
  } else if (sort === "stars") {
    copy.sort((a, b) => num(b) - num(a) || b.seenSort.localeCompare(a.seenSort));
  } else {
    copy.sort((a, b) => b.seenSort.localeCompare(a.seenSort));
  }
  return copy;
}

function offerCard(o: Offer, details: boolean): ReactNode {
  const ex = expiryOf(o);
  const saving = savingOf(o);
  const rest = restOfName(o.name);
  return (
    <Section key={o.id} heading={shortName(o.name)}>
      {rest ? <Text>{rest}</Text> : null}
      <Text>{saving ? "Ne kazandırır: " + saving : firstSentence(o.offer)}</Text>
      <Properties
        items={[
          { label: "Bitiş", value: expiryBadge(o, ex) },
          { label: "Doğrulama", value: verifyBadge(o.status, false) },
          { label: "Kategori", value: o.category },
          { label: "Görüldü", value: o.seenAt },
        ]}
      />
      {details ? <Text>{o.offer}</Text> : null}
      {details ? <Text>{"Limit: " + o.limits}</Text> : null}
      <Text>{linksLine(o.sourcePost, o.officialUrl)}</Text>
    </Section>
  );
}

function repoCard(r: Repo): ReactNode {
  const items: { label: string; value: ReactNode }[] = [
    { label: "Yıldız", value: formatStars(r.stars) + (r.checkedAt ? " (" + r.checkedAt + ")" : "") },
    { label: "Lisans", value: r.license },
    { label: "Doğrulama", value: verifyBadge(r.status ?? "Doğrulandı", true) },
  ];
  if (r.handle) items.push({ label: "Paylaşan", value: "@" + r.handle });
  items.push({ label: "Görüldü", value: r.seenAt });
  return (
    <Section key={r.id} heading={r.name}>
      <Text>{r.summary}</Text>
      <Text>{"Ne kazandırır: " + r.saving}</Text>
      <Properties items={items} />
      <Text>{"GitHub: " + r.repoUrl + "  ·  " + (r.sourcePost.indexOf("x.com/") >= 0 ? "X: " : "Kaynak: ") + r.sourcePost}</Text>
    </Section>
  );
}

function contentCard(c: ContentItem): ReactNode {
  const kind = kindOf(c);
  const saving = savingOf(c);
  const items: { label: string; value: ReactNode }[] = [];
  if (c.status) items.push({ label: "Doğrulama", value: verifyBadge(c.status, false) });
  items.push({ label: "Hesap", value: c.handle ? "@" + c.handle : "Kaynak belirtmedi" });
  items.push({ label: "Görüldü", value: c.seenAt });
  return (
    <Section key={c.id} heading={c.title}>
      {saving ? <Text>{(kind === "warn" ? "Etkisi: " : "Ne kazandırır: ") + saving}</Text> : null}
      <Text>{c.summary}</Text>
      <Properties items={items} />
      <Text>{linksLine(c.sourcePost, c.officialUrl)}</Text>
    </Section>
  );
}

const TAB_INFO: Record<Tab, string> = {
  ucretsiz: "Sürekli veya tarihi belli ücretsiz API, ücretsiz plan ve geliştirici katmanları. Süresi dolanlar altta toplanır.",
  kampanya: "Süreli krediler, abonelik denemeleri ve fiyat indirimleri. Süresi dolanlar altta toplanır.",
  repo: "X'te paylaşılan, maliyeti düşüren açık kaynak GitHub projeleri. Lisans ve yıldız sayıları GitHub'dan kontrol edildi.",
  cli: "Codex CLI, Claude Code, OpenCode, Gemini CLI ve Antigravity için kota ve token tasarrufu sağlayan komutlar ve ayarlar.",
  uyari: "Fiyat artışı, ücretsiz katman kaldırma ve kota değişiklikleri. Bunları kullanmadan önce resmi sayfadan kontrol edin.",
  yenilik: "Kaynak hesapların son günlerdeki model/araç lansmanları ve pratik ipuçları.",
  kaynak: "İçerik taradığımız resmi kurum hesapları ve önde gelen üretici/eğitimciler.",
};

export default function App() {
  const [tab, setTab] = useState<Tab>("ucretsiz");
  const [query, setQuery] = useState<string>("");
  const [sub, setSub] = useState<string>("all");
  const [sort, setSort] = useState<SortKey>("new");
  const [onlyVerified, setOnlyVerified] = useState<boolean>(false);
  const [details, setDetails] = useState<boolean>(false);
  const [shown, setShown] = useState<number>(PAGE_SIZE);

  const changeTab = (t: Tab): void => {
    setTab(t);
    setSub("all");
    setShown(PAGE_SIZE);
  };
  const changeQuery = (v: string): void => {
    setQuery(v);
    setShown(PAGE_SIZE);
  };
  const changeSub = (v: string): void => {
    setSub(v);
    setShown(PAGE_SIZE);
  };

  const q = trLower(query.trim());
  const hit = (parts: (string | undefined | null)[]): boolean =>
    q === "" || trLower(parts.join(" ")).includes(q);
  const passes = (status: string | undefined): boolean =>
    !onlyVerified || status === "Süresi doldu" || verifyOf(status) === "ok";
  const stampOf = (s: string): number => parseStamp(s) ?? 0;

  // Üst metrikler
  const freeActive = OFFERS.filter((o) => o.section === "ucretsiz" && !isExpired(o, expiryOf(o))).length;
  const promoActive = OFFERS.filter((o) => o.section === "kampanya" && !isExpired(o, expiryOf(o))).length;
  const dayAgo = NOW - 1440;
  const weekAgo = NOW - 7 * 1440;
  const newToday =
    OFFERS.filter((o) => stampOf(o.seenSort) >= dayAgo).length +
    CONTENT.filter((c) => stampOf(c.seenSort) >= dayAgo).length +
    REPOS.filter((r) => stampOf(r.seenSort) >= dayAgo).length;
  const soon = OFFERS.filter((o) => {
    const ex = expiryOf(o);
    return ex !== null && !isExpired(o, ex) && ex.day - TODAY_DAY <= 7;
  }).length;
  const newRepos = REPOS.filter((r) => stampOf(r.seenSort) >= weekAgo).length;

  const cliAll = CONTENT.filter((c) => kindOf(c) === "cli");
  const warnAll = CONTENT.filter((c) => kindOf(c) === "warn");
  const newsAll = CONTENT.filter((c) => kindOf(c) === "launch" || kindOf(c) === "tip");

  const isOfferTab = tab === "ucretsiz" || tab === "kampanya";

  // Sıralama seçenekleri sekmeye göre değişir
  let sortOptions: { value: SortKey; label: string }[] = [
    { value: "new", label: "Yeni → eski" },
    { value: "old", label: "Eski → yeni" },
    { value: "name", label: "Ada göre" },
  ];
  if (isOfferTab) {
    sortOptions = [
      { value: "new", label: "Yeni → eski" },
      { value: "expiry", label: "Bitişe göre" },
      { value: "name", label: "Ada göre" },
    ];
  } else if (tab === "repo") {
    sortOptions = [
      { value: "new", label: "Yeni → eski" },
      { value: "stars", label: "Yıldıza göre" },
      { value: "name", label: "Ada göre" },
    ];
  }
  const effSort: SortKey = sortOptions.some((o) => o.value === sort) ? sort : "new";

  // Alt filtre (kategori / tür)
  let subOptions: { value: string; label: string }[] = [];
  let subLabel = "Kategori";
  if (isOfferTab) {
    subOptions = uniq(OFFERS.filter((o) => o.section === tab).map((o) => o.category)).map((c) => ({ value: c, label: c }));
  } else if (tab === "yenilik") {
    subLabel = "Tür";
    subOptions = [
      { value: "launch", label: "Lansmanlar" },
      { value: "tip", label: "İpuçları" },
    ];
  } else if (tab === "kaynak") {
    subOptions = uniq(SOURCES.map((s) => s.category)).map((c) => ({ value: c, label: c }));
  }
  const subSelectOptions: { value: string; label: string }[] = [{ value: "all", label: "Tümü" }].concat(subOptions);

  const moreButton = (count: number): ReactNode =>
    count > shown ? (
      <Button label={"Daha fazla göster (" + (count - shown) + " kayıt daha)"} onClick={() => setShown(shown + PAGE_SIZE)} />
    ) : null;

  // Sekme gövdesi
  let body: ReactNode = null;
  let summaryLine = "";

  if (isOfferTab) {
    const base = OFFERS.filter(
      (o) =>
        o.section === tab &&
        (sub === "all" || o.category === sub) &&
        hit([o.name, o.offer, o.limits, o.category, savingOf(o)]) &&
        passes(o.status),
    );
    const active = sortRows(
      base.filter((o) => !isExpired(o, expiryOf(o))),
      effSort,
      (o) => o.name,
      (o) => {
        const ex = expiryOf(o);
        return ex === null ? 99999 : ex.day - TODAY_DAY;
      },
    );
    const expired = sortRows(
      base.filter((o) => isExpired(o, expiryOf(o))),
      "new",
      (o) => o.name,
      () => 0,
    );
    summaryLine = active.length + " aktif kayıt" + (expired.length > 0 ? " · " + expired.length + " süresi dolmuş (altta)" : "");
    body = (
      <Fragment>
        {active.length > 0 ? <Grid columns={2}>{active.slice(0, shown).map((o) => offerCard(o, details))}</Grid> : null}
        {moreButton(active.length)}
        {expired.length > 0 ? (
          <Section heading={"Süresi dolanlar (" + expired.length + ")"} collapsible defaultOpen={false}>
            <Table
              columns={["Ad", "Teklif", "Bitiş", "Kaynak"]}
              rows={expired.map((o) => [
                shortName(o.name),
                savingOf(o) ?? firstSentence(o.offer),
                expiryText(o, expiryOf(o)),
                o.sourcePost,
              ])}
              align={["start", "start", "end", "start"]}
            />
          </Section>
        ) : null}
      </Fragment>
    );
  } else if (tab === "repo") {
    const list = sortRows(
      REPOS.filter((r) => hit([r.name, r.summary, r.saving, r.license, r.repoUrl]) && passes(r.status ?? "Doğrulandı")),
      effSort,
      (r) => r.name,
      (r) => r.stars ?? 0,
    );
    summaryLine = list.length + " repo";
    body = (
      <Fragment>
        {list.length > 0 ? <Grid columns={2}>{list.slice(0, shown).map((r) => repoCard(r))}</Grid> : null}
        {moreButton(list.length)}
      </Fragment>
    );
  } else if (tab === "cli" || tab === "uyari") {
    const list = sortRows(
      (tab === "cli" ? cliAll : warnAll).filter((c) => hit([c.title, c.summary, savingOf(c), c.handle]) && passes(c.status)),
      effSort,
      (c) => c.title,
      () => 0,
    );
    summaryLine = list.length + " kayıt";
    body = (
      <Fragment>
        {list.length > 0 ? <Grid columns={2}>{list.slice(0, shown).map((c) => contentCard(c))}</Grid> : null}
        {moreButton(list.length)}
      </Fragment>
    );
  } else if (tab === "yenilik") {
    const list = sortRows(
      newsAll.filter(
        (c) => (sub === "all" || kindOf(c) === sub) && hit([c.title, c.summary, c.handle]) && passes(c.status),
      ),
      effSort,
      (c) => c.title,
      () => 0,
    );
    summaryLine = list.length + " kayıt";
    body = (
      <Fragment>
        {list.length > 0 ? (
          <Table
            columns={["Tür", "Başlık", "Özet", "Kaynak", "Tarih", "Gönderi"]}
            rows={list.slice(0, shown).map((c) => [
              <Status key={c.id} tone={kindOf(c) === "launch" ? "accent" : "neutral"}>
                {kindOf(c) === "launch" ? "Lansman" : "İpucu"}
              </Status>,
              c.title,
              c.summary,
              c.handle ? "@" + c.handle : "—",
              c.seenAt,
              c.sourcePost,
            ])}
            align={["start", "start", "start", "start", "end", "start"]}
          />
        ) : null}
        {moreButton(list.length)}
      </Fragment>
    );
  } else {
    const list = SOURCES.filter(
      (s) => (sub === "all" || s.category === sub) && hit([s.handle, s.name, s.category]),
    )
      .slice()
      .sort((a, b) => {
        if (a.category !== b.category) return a.category.localeCompare(b.category, "tr");
        return b.followers - a.followers;
      });
    summaryLine = list.length + " hesap";
    body = (
      <Fragment>
        {list.length > 0 ? (
          <Table
            columns={["Hesap", "Ad", "Tür", "Kategori", "Takipçi"]}
            rows={list.map((s) => [
              "https://x.com/" + s.handle,
              s.name,
              s.kind === "kurum" ? "Kurum" : "Kişi",
              s.category,
              s.followers.toLocaleString("tr-TR"),
            ])}
            align={["start", "start", "start", "start", "end"]}
          />
        ) : null}
        <Callout tone="info" lead="Not">
          Takipçi sayıları kaynak eklenirken alınan anlık X değerleridir (24 Kasım – 5 Aralık 2026). Groq için güvenilir resmi hesap doğrulanamadı. @Gemini bir kripto borsasıdır; Google Gemini için @GeminiApp kullanıldı. Codex duyuruları @OpenAIDevs üzerinden izlenir. Bu hesaplar X hesabınızda takip edilmedi veya listeye eklenmedi.
        </Callout>
      </Fragment>
    );
  }

  return (
    <Page
      title="YZ maliyet tasarrufu paneli"
      summary={`X'ten derlenen ücretsiz araçlar, kampanyalar, gizli kalmış repolar ve CLI ipuçları. Son güncelleme: ${LAST_UPDATED}.`}
      width="wide"
    >
      <Metrics
        metrics={[
          { value: String(freeActive), label: "Aktif ücretsiz teklif", detail: promoActive + " aktif kampanya ayrıca" },
          { value: String(newToday), label: "Son 24 saatte yeni", detail: "teklif, repo ve içerik" },
          { value: String(soon), label: "7 gün içinde bitiyor", tone: soon > 0 ? "warning" : undefined },
          { value: String(newRepos), label: "Yeni repo (7 gün)", detail: REPOS.length + " repo kayıtlı" },
        ]}
      />

      <Section heading="Ara ve filtrele" caption={TAB_INFO[tab]}>
        <Segmented<Tab>
          options={[
            { value: "ucretsiz", label: "Ücretsiz araç & API", count: freeActive },
            { value: "kampanya", label: "Kampanyalar", count: promoActive },
            { value: "repo", label: "Gizli repolar", count: REPOS.length },
            { value: "cli", label: "CLI ipuçları", count: cliAll.length },
            { value: "uyari", label: "Uyarılar", count: warnAll.length },
            { value: "yenilik", label: "Lansman & ipuçları", count: newsAll.length },
            { value: "kaynak", label: "Kaynaklar", count: SOURCES.length },
          ]}
          value={tab}
          onChange={changeTab}
        />
        <Input label="Ara" value={query} onChange={changeQuery} placeholder="Ad, araç, repo veya kelime yazın" />
        {subSelectOptions.length > 1 ? (
          <Select<string> label={subLabel} options={subSelectOptions} value={sub} onChange={changeSub} />
        ) : null}
        {tab !== "kaynak" ? (
          <Segmented<SortKey> options={sortOptions} value={effSort} onChange={setSort} />
        ) : null}
        {tab !== "kaynak" ? (
          <Toggle label="Yalnızca doğrulananlar" value={onlyVerified} onChange={setOnlyVerified} />
        ) : null}
        {isOfferTab ? <Toggle label="Limit ve ayrıntıları göster" value={details} onChange={setDetails} /> : null}
        <Text>{summaryLine}</Text>
      </Section>

      {body}

      <BackToTop label="Başa dön" />
    </Page>
  );
}
