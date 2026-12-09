import { Page, Section, Text, Callout, Properties, Table, Diagram, Steps, BulletList, ProsCons, LinkCards, Checklist, TableOfContents, Segmented, useState } from "grok/canvas";

const repos = [
  { name: "HeyGen HyperFrames", cat: "Kod ile kurgu", stars: "96.037", lic: "Apache-2.0", push: "2026-12-05", url: "https://github.com/heygen-com/hyperframes", note: "HTML yaz, MP4 al. Node 22.19+ ve FFmpeg ister. Studio uygulamasının ücretsiz planı var, Pro $25/ay (gerekmez)." },
  { name: "Remotion", cat: "Kod ile kurgu", stars: "77.732", lic: "Özel (Remotion License)", push: "2026-12-05", url: "https://github.com/remotion-dev/remotion", note: "Birey ve en fazla 3 çalışanlı kâr amaçlı şirket için ticari kullanım dahil ücretsiz. Daha büyük şirket lisans ister." },
  { name: "Motion Canvas", cat: "Kod ile kurgu", stars: "20.759", lic: "MIT", push: "2026-07-02", url: "https://github.com/motion-canvas/motion-canvas", note: "Harita ve diyagram animasyonu için yedek." },
  { name: "Revideo", cat: "Kod ile kurgu", stars: "4.265", lic: "MIT", push: "2026-07-15", url: "https://github.com/midrender/revideo", note: "Depo redotvideo/revideo adresinden midrender/revideo adresine taşınmış." },
  { name: "MoviePy", cat: "Kod ile kurgu", stars: "15.266", lic: "MIT", push: "2026-08-26", url: "https://github.com/Zulko/moviepy", note: "Python ile basit kurgu. Yavaş ve sınırlı, yedek." },
  { name: "FFmpeg", cat: "Temel araç", stars: "68.927", lic: "LGPL/GPL (GitHub NOASSERTION gösteriyor)", push: "2026-12-05", url: "https://github.com/FFmpeg/FFmpeg", note: "Her şeyin altyapısı. Ken Burns için zoompan, birleştirme, kodlama." },
  { name: "Manim Community", cat: "Harita / diyagram", stars: "43.495", lic: "MIT", push: "2026-12-03", url: "https://github.com/ManimCommunity/manim", note: "Fetih rotaları, tarih çizelgeleri, animasyonlu çizgi ve oklar." },
  { name: "auto-editor", cat: "Otomatik kurgu", stars: "6.306", lic: "Unlicense", push: "2026-12-05", url: "https://github.com/WyattBlue/auto-editor", note: "Sessizlik kesme aracı. Anlatımlı belgeselde işe yarar kısmı küçük." },
  { name: "MoneyPrinterTurbo", cat: "Yüzsüz otomasyon", stars: "147.616", lic: "MIT", push: "2026-12-03", url: "https://github.com/harry0703/MoneyPrinterTurbo", note: "Konudan stok görüntülü kısa video üretir. Şablon ve toplu üretim izlenimi verir, kanalın ana hattı olmamalı." },
  { name: "ShortGPT", cat: "Yüzsüz otomasyon", stars: "8.242", lic: "MIT", push: "2025-02-10", url: "https://github.com/RayVentura/ShortGPT", note: "Son güncelleme Şubat 2025, durgun. Sadece fikir kaynağı." },
  { name: "short-video-maker", cat: "Yüzsüz otomasyon", stars: "1.536", lic: "MIT", push: "2026-12-01", url: "https://github.com/gyoridavid/short-video-maker", note: "Depo arşivlenmiş durumda." },
  { name: "MoneyPrinterV2", cat: "Yüzsüz otomasyon", stars: "32.666", lic: "AGPL-3.0", push: "2026-09-15", url: "https://github.com/FujiwaraChoki/MoneyPrinterV2", note: "Her şeyi otomatik para kazanma hedefli. AGPL ve politika riski, kullanmayız." },
  { name: "ComfyUI", cat: "Yerel yapay zeka", stars: "150.037", lic: "GPL-3.0", push: "2026-12-05", url: "https://github.com/Comfy-Org/ComfyUI", note: "README: 4 GB VRAM'e kadar ağırlık akışı ve model boşaltma ile çalışır. Güncel sürüm v0.47.0 (2 Aralık 2026)." },
  { name: "Wan2.1", cat: "Yerel yapay zeka", stars: "17.566", lic: "Apache-2.0", push: "2026-03-05", url: "https://github.com/Wan-Video/Wan2.1", note: "T2V-1.3B: 8,19 GB VRAM, 480p. RTX 4090'da 5 saniyelik klip yaklaşık 4 dakika (resmi README, optimizasyonsuz)." },
  { name: "Wan2.2", cat: "Yerel yapay zeka", stars: "19.221", lic: "Apache-2.0", push: "2026-09-21", url: "https://github.com/Wan-Video/Wan2.2", note: "TI2V-5B 720p: resmi komut en az 24 GB VRAM (RTX 4090) için. 14B modeller 80 GB ister." },
  { name: "LTX-2 / LTX-2.5", cat: "Yerel yapay zeka", stars: "10.519", lic: "Kod Apache-2.0, model LTX-2.x Community License", push: "2026-11-24", url: "https://github.com/Lightricks/LTX-2", note: "Yaklaşık 66 GiB indirme. Resmi ComfyUI düğümü 32 GB+ VRAM ve 100 GB+ disk ister. 12 GB için uygun değil." },
  { name: "HunyuanVideo", cat: "Yerel yapay zeka", stars: "12.874", lic: "Özel (GitHub NOASSERTION)", push: "2026-10-08", url: "https://github.com/Tencent-Hunyuan/HunyuanVideo", note: "En az 45 GB (544x960) ve 60 GB (720x1280) VRAM. Bu bilgisayar için uygun değil." },
  { name: "CogVideoX", cat: "Yerel yapay zeka", stars: "13.249", lic: "Apache-2.0 (CogVideoX-2B için README'ye göre)", push: "2025-11-04", url: "https://github.com/zai-org/CogVideo", note: "diffusers ile 2B model FP16 en az 4 GB, 5B model 5 GB'dan başlıyor (README, offload ile yavaş). Kalite Wan'ın altında beklenir, ölçülmedi." },
  { name: "FLUX.1 (resmi çıkarım)", cat: "Yerel görsel", stars: "26.098", lic: "Kod Apache-2.0", push: "2025-07-31", url: "https://github.com/black-forest-labs/flux", note: "Model ağırlıklarının lisansı ayrı. Bu oturumda doğrulanmadı, kullanmadan önce bakılacak." },
  { name: "Stable Diffusion WebUI Forge", cat: "Yerel görsel", stars: "13.175", lic: "AGPL-3.0", push: "2025-07-31", url: "https://github.com/lllyasviel/stable-diffusion-webui-forge", note: "Son güncelleme Temmuz 2025. ComfyUI tercih edilir." },
  { name: "Kokoro", cat: "Yerel TTS", stars: "10.601", lic: "Apache-2.0 (ağırlıklar dahil, README)", push: "2025-08-06", url: "https://github.com/hexgrad/kokoro", note: "82M parametre, hafif, İngilizce anlatım için ana aday. espeak-ng gerekir." },
  { name: "Chatterbox", cat: "Yerel TTS", stars: "28.476", lic: "MIT", push: "2026-11-04", url: "https://github.com/resemble-ai/chatterbox", note: "README: depo arşiv olarak açık, destek ve güncelleme yok. Her çıktıya PerTh filigranı ekliyor. Turbo 350M İngilizce." },
  { name: "F5-TTS", cat: "Yerel TTS", stars: "15.722", lic: "Kod MIT, modeller CC-BY-NC", push: "2026-11-26", url: "https://github.com/SWivid/F5-TTS", note: "Önceden eğitilmiş modeller ticari değil. Monetize kanal için kullanma." },
  { name: "Piper (piper1-gpl)", cat: "Yerel TTS", stars: "6.528", lic: "GPL-3.0", push: "2026-12-03", url: "https://github.com/OHF-Voice/piper1-gpl", note: "Eski rhasspy/piper arşivlenmiş. Her ses modelinin kendi lisansı var, kullanmadan önce bakılacak." },
  { name: "Coqui TTS (idiap fork)", cat: "Yerel TTS", stars: "2.361", lic: "MPL-2.0 (kod)", push: "2026-12-05", url: "https://github.com/idiap/coqui-ai-TTS", note: "Orijinal coqui-ai/TTS son güncelleme Ağustos 2024. XTTS model lisansı bu oturumda doğrulanmadı." },
  { name: "faster-whisper", cat: "Altyazı", stars: "27.240", lic: "MIT", push: "2026-11-25", url: "https://github.com/SYSTRAN/faster-whisper", note: "GPU'da hızlı transkripsiyon ve kelime zamanlaması." },
  { name: "WhisperX", cat: "Altyazı", stars: "26.508", lic: "BSD-2-Clause", push: "2026-11-21", url: "https://github.com/m-bain/whisperX", note: "Kelime düzeyinde hizalama, altyazı zamanlaması için." },
];

const cats = ["Hepsi", "Kod ile kurgu", "Harita / diyagram", "Yerel yapay zeka", "Yerel görsel", "Yerel TTS", "Altyazı", "Yüzsüz otomasyon"];

export default function App() {
  const [cat, setCat] = useState<string>("Hepsi");
  const shown = repos.filter((r) => cat === "Hepsi" || r.cat === cat || (cat === "Kod ile kurgu" && r.cat === "Temel araç") || (cat === "Yüzsüz otomasyon" && r.cat === "Otomatik kurgu"));

  return (
    <Page
      width="wide"
      title="Yerel video üretim planı"
      summary="Bilgisayarının donanımına göre kod tabanlı, ücretsiz ve yerel bir belgesel hattı. Aşama 0 ve 1 kuruldu ve test edildi, aşama 2 ve 3 kuruldu ama testleri bekliyor. 4–6 bilgisayar tekrar çevrimiçi olunca çalışacak. Durum 5 Aralık 2026, 17:15 (TSİ)."
      sources={[
        "https://support.google.com/youtube/answer/1311392",
        "https://support.google.com/youtube/thread/356734251",
        "https://github.com/remotion-dev/remotion/blob/main/LICENSE.md",
        "https://github.com/Lightricks/LTX-2",
      ]}
    >
      <TableOfContents
        items={[
          { label: "Kurulum durumu" },
          { label: "Bilgisayar özeti" },
          { label: "Önerilen yığın" },
          { label: "Üretim hattı" },
          { label: "Yapay zeka modelleri ve 12 GB VRAM" },
          { label: "Kurulum aşamaları" },
          { label: "Ajanlar nasıl çalışacak" },
          { label: "GitHub araç listesi" },
          { label: "YouTube politikası" },
          { label: "Maliyet, risk ve lisanslar" },
          { label: "Senin kararların" },
        ]}
      />

      <Section heading="Kurulum durumu">
        <Table
          columns={["Aşama", "Kurulan", "Test ve ölçüm", "Durum"]}
          rows={[
            ["0 Hazırlık", "C:\\GrokStudio klasörleri, FFmpeg 9.1 (winget Gyan.FFmpeg, sabit sürüm), Python 3.12.16 (uv)", "10 sn 1080p kodlama: libx264 1,1 sn, NVENC 1,2 sn. Aşama toplamı 59 sn.", { text: "Tamam", tone: "success" }],
            ["1 Kod ile kurgu", "HyperFrames 0.10.15 + gsap 3.15.0 (npm, sabit sürüm), headless Chrome 158", "30 sn 1080p render: CPU 26,7 sn, NVENC (--gpu) 21,3 sn. İki dosya da 30,0 sn. Remotion kurulmadı (HyperFrames yetti).", { text: "Tamam", tone: "success" }],
            ["2 Ses ve altyazı", "studio venv: torch 2.14.1+cu130 (CUDA açık, RTX 4070), Kokoro 0.9.4, faster-whisper 1.2.1, CUDA 12 kütüphaneleri", "Kurulum 10,5 dk (torch 355 sn, diğerleri 269 sn), 11 GB. Test betiğinde değişken hatası vardı, düzeltildi. Yeniden test bilgisayar kopunca yarım kaldı.", { text: "Test bekliyor", tone: "warning" }],
            ["3 Arşiv ve hareket", "Manim 0.22.1 (studio venv)", "Commons indirme testi geçti (Zonaro tablosu, Public domain, 1,7 MB). Manim testi aynı hata yüzünden çalışmadı, düzeltildi.", { text: "Test bekliyor", tone: "warning" }],
            ["4 Yerel görsel", "ComfyUI v0.47.0 (ayrı venv) + SDXL base 1.0 (6,94 GB, lisans OpenRAIL++-M kontrol edildi)", "Betik hazır, bilgisayara kopyalandı.", { text: "Bekliyor", tone: "warning" }],
            ["5 Yerel klip", "Wan2.1 T2V-1.3B fp16 (2,84 GB) + umt5 fp8 (6,74 GB) + VAE (0,25 GB), lisans Apache-2.0 kontrol edildi", "Betik hazır. 2 sn ve 3 sn kliplerde süre ölçülecek.", { text: "Bekliyor", tone: "warning" }],
            ["6 Pilot", "Hat (run_job.ps1/.py) + 1453 pilotu", "Bilgisayar çevrimdışıyken kutuda yapay zekasız taslak render edildi: 70,8 sn 1080p, toplam 200 sn. SDXL/Wan ve Manim sahneleri yok, Commons 429 nedeniyle 2 görsel eksik.", { text: "Taslak hazır", tone: "warning" }],
          ]}
        />
        <Callout tone="warning" lead="Bilgisayar çevrimdışı">
          DESKTOP-3T8K47G 15:25 civarında bağlantıyı kaybetti ve 17:15'te hâlâ çevrimdışıydı. Kalan her şey tek bir arka plan betiğinde (run_rest.ps1) toplandı. Bilgisayar açılıp Grok Bot uygulaması bağlanınca tek onayla 2–6 arası aşamalar çalışır ve her aşamadan sonra C:\GrokStudio\logs\STATUS.txt yazılır.
        </Callout>
        <Properties
          items={[
            { label: "İşlemci", value: "Windows 16 çekirdekten 8'ini etkin görüyor (NumberOfEnabledCore 8, ThreadCount 32, Hyper-V açık). BIOS veya Windows tarafında bir çekirdek sınırı olabilir, sadece okundu ve hiçbir şey değiştirilmedi." },
            { label: "Disk kullanımı", value: "C:\\GrokStudio 11,4 GB (aşama 3 sonrası). Aşama 4–5 ile yaklaşık 17 GB model eklenecek. Chrome ayrıca C:\\Users\\Admin\\.cache altına indi, uv Python C:\\Users\\Admin\\AppData\\Roaming\\uv altında." },
            { label: "Drive", value: "GrokStudio klasörü, jobs/ ve outputs/ alt klasörleri oluşturuldu: https://drive.google.com/drive/folders/1WdJxYsngvb3XdsGyjO6k8hXui1WQFuYJ" },
            { label: "Drive masaüstü", value: "Bilgisayarda Google Drive for desktop kurulu değil. Dosyalar kutu üzerinden aktarılıyor." },
            { label: "Altyazı", value: "Kokoro'nun kelime zamanları kullanılıyor, faster-whisper metni kontrol ediyor. Kutuda eşleşme %86,6. Whisper'a tam senaryoyu ipucu olarak vermek zamanlamayı bozuyordu, bu kaldırıldı." },
          ]}
        />
      </Section>

      <Section heading="Bilgisayar özeti">
        <Properties
          items={[
            { label: "Bilgisayar", value: "DESKTOP-3T8K47G, Gigabyte X870 AORUS ELITE WIFI7 ICE anakart" },
            { label: "İşletim sistemi", value: "Windows 11 Pro, 64 bit (sürüm 10.0.28000)" },
            { label: "İşlemci", value: "AMD Ryzen 9 9950X3D. Windows 8 çekirdek ve 8 iş parçacığı bildiriyor. Bu model normalde 16 çekirdektir, fark doğrulanmadı." },
            { label: "RAM", value: "31,1 GB" },
            { label: "Ekran kartı", value: "NVIDIA GeForce RTX 4070, 12 GB VRAM (nvidia-smi: 12.282 MiB), sürücü 630.20. AMD Radeon entegre grafik de var." },
            { label: "Disk boş alan", value: "C: 1.608 GB, D: 45 GB, E: 75 GB, F: 68 GB, G: 82 GB" },
            { label: "Kurulu", value: "Node v26.13.0, npm 11.20.0, git 2.56.0, winget 1.29, uv (WinGet)" },
            { label: "Kurulu değil", value: "ffmpeg yok. python komutu sadece Windows Mağaza kısayolu, gerçek Python kurulu görünmüyor. nvcc (CUDA araç seti) yok, PyTorch için gerekmez." },
          ]}
        />
        <Callout tone="info" lead="Sonuç">
          12 GB VRAM bu işin sınırını belirliyor. Kod ile kurgu, yerel seslendirme, altyazı ve görsel üretimi rahat çalışır. Yerel yapay zeka videosu sadece küçük modellerle ve sınırlı sürede mümkün. Büyük modeller (LTX-2.5, HunyuanVideo, Wan 14B) bu kartta çalışmaz.
        </Callout>
        <Text>Bu bilgiler yalnızca okuma komutlarıyla alındı. Yerel bilgisayarda her komut senin onayını istiyor.</Text>
      </Section>

      <Section heading="Önerilen yığın">
        <Table
          columns={["Görev", "Ana seçim", "Yedek", "Not"]}
          rows={[
            ["Kurgu ve birleştirme", "HyperFrames (Apache-2.0) + FFmpeg", "Remotion (bireye ücretsiz), MoviePy", "İlk aşamada 30 saniyelik aynı örneği iki araçla yapıp birini seçeriz."],
            ["Ken Burns ve paralaks", "FFmpeg zoompan veya HyperFrames/Remotion içinde kod", "Python betikleri", "Gravür ve haritalara yavaş yaklaşma ve kaydırma."],
            ["Harita ve diyagram", "Manim Community (MIT)", "Motion Canvas (MIT)", "Fetih rotaları, tarih çizelgesi, vurgu okları."],
            ["Anlatım (TTS)", "Kokoro (Apache-2.0)", "Chatterbox (MIT)", "F5-TTS ve XTTS ticari kanal için önerilmez. Piper ses modeli lisansına bağlı."],
            ["Altyazı", "faster-whisper (MIT)", "WhisperX (BSD-2)", "Senaryo zaten elimizde, ses ile hizalayıp kelime zamanlaması çıkarılır."],
            ["Arşiv görselleri", "Wikimedia Commons, Met Open Access (CC0), Library of Congress", "Rijksmuseum, Europeana, Internet Archive", "Her dosyanın lisansı tek tek kaydedilir."],
            ["Yapay zeka görseli", "ComfyUI + SDXL tabanlı model", "FLUX (ağırlık lisansına bağlı)", "12 GB'a sığması en güvenli seçenek SDXL. FLUX için küçültülmüş sürümler gerekir."],
            ["Yapay zeka klip", "Wan2.1 T2V-1.3B veya Wan2.2 TI2V-5B (ComfyUI ile)", "Google Flow günlük ücretsiz kredi, Higgsfield sonra", "Sadece açılış ve kilit sahnelerde, birkaç saniyelik."],
            ["Müzik", "YouTube Audio Library", "Telifsiz arşivler (lisans tek tek kontrol edilir)", "Creative Commons parçalarda açıklamaya atıf şart."],
            ["Küçük resim", "ComfyUI görseli + HyperFrames/Remotion ile yazı", "Canva", "Küçük resim üretimi hatta dahil."],
          ]}
        />
      </Section>

      <Section heading="Üretim hattı">
        <Diagram
          direction="horizontal"
          nodes={[
            { id: "script", label: "Senaryo ve sahne listesi", detail: "Klip Ustası", kind: "terminal" },
            { id: "tts", label: "Anlatım sesi", detail: "Kokoro" },
            { id: "arch", label: "Arşiv görselleri", detail: "Commons, Met" },
            { id: "ai", label: "Yapay zeka görsel ve klip", detail: "ComfyUI" },
            { id: "maps", label: "Harita animasyonu", detail: "Manim" },
            { id: "asm", label: "Kod ile birleştirme", detail: "HyperFrames / FFmpeg" },
            { id: "subs", label: "Altyazı", detail: "faster-whisper" },
            { id: "thumb", label: "Küçük resim" },
            { id: "out", label: "MP4 çıktı ve kalite kontrol", kind: "terminal" },
          ]}
          edges={[
            { from: "script", to: "tts" },
            { from: "script", to: "arch" },
            { from: "script", to: "ai" },
            { from: "script", to: "maps" },
            { from: "tts", to: "asm" },
            { from: "arch", to: "asm" },
            { from: "ai", to: "asm" },
            { from: "maps", to: "asm" },
            { from: "tts", to: "subs" },
            { from: "subs", to: "asm" },
            { from: "asm", to: "out" },
            { from: "script", to: "thumb" },
            { from: "thumb", to: "out" },
          ]}
        />
        <Text>Yayın adımı hatta dahil değil. Yükleme ve yayın senin onayınla ayrı yapılır.</Text>
      </Section>

      <Section heading="Yapay zeka modelleri ve 12 GB VRAM">
        <Table
          columns={["Model", "Resmi VRAM bilgisi", "RTX 4070 12 GB için durum", "Lisans"]}
          rows={[
            ["Wan2.1 T2V-1.3B", "8,19 GB, 480p", "Sığar. Hız bu kartta ölçülmedi. Resmi sayı RTX 4090'da 5 saniye için yaklaşık 4 dakika.", "Apache-2.0"],
            ["Wan2.2 TI2V-5B", "En az 24 GB (RTX 4090)", "Resmi komutla sığmaz. ComfyUI'de küçültülmüş (fp8/GGUF) sürümlerle 12 GB'da çalıştığı topluluk raporlarında geçiyor, doğrulanmadı. Deneme aşamasında test edilecek.", "Apache-2.0"],
            ["Wan2.2 14B", "80 GB", "Uygun değil.", "Apache-2.0"],
            ["LTX-2.5", "ComfyUI düğümü 32 GB+, ~66 GiB model", "Uygun değil. fp8 ve disk boşaltma bayrakları var ama 12 GB için doğrulanmadı.", "Model: LTX-2.x Community License. Yıllık geliri 10 milyon dolar ve üzeri olan kuruluşlar ücretli lisans ister."],
            ["HunyuanVideo", "45–60 GB", "Uygun değil.", "Özel lisans"],
            ["CogVideoX 2B/5B", "2B: en az 4 GB, 5B: en az 5 GB (offload ile)", "Çalışır ama yavaş ve kalite düşük beklenir. Ölçülmedi.", "2B Apache-2.0"],
          ]}
        />
        <Callout tone="warning" lead="Gerçekçi beklenti">
          Yerel yapay zeka klip, belgeselin ana görüntüsü olmamalı. Arşiv gravürleri, haritalar ve kod ile hareket verilmiş sahneler ana taşıyıcı. Yapay zeka klipler birkaç saniyelik vurgu için kullanılır. Hız rakamlarını kendi kartında ölçene kadar kesin söyleyemem.
        </Callout>
      </Section>

      <Section heading="Kurulum aşamaları">
        <Text>Süreler benim tahminim, ölçüm değil. Disk rakamlarından yalnızca LTX için olan resmi README'den. Diğerleri tahmindir ve kurulumda gerçek boyut kaydedilir. Her aşama başlamadan sana sorulur.</Text>
        <Table
          columns={["Aşama", "Ne kurulur", "Nerede çalışır", "Tahmini süre", "Disk / VRAM"]}
          rows={[
            ["0 Hazırlık", "ffmpeg (winget), gerçek Python (uv ile), çalışma klasörü C:\\GrokStudio", "Bilgisayar", "10–20 dk", "Bir kaç GB altı (tahmin). VRAM gerekmez."],
            ["1 Kod ile kurgu", "HyperFrames ve Remotion denemesi, 30 saniyelik örnek proje", "Bilgisayar (Chrome ile render)", "30–60 dk", "Birkaç GB (tahmin). GPU gerekmez."],
            ["2 Ses ve altyazı", "Kokoro (+ espeak-ng), faster-whisper, PyTorch CUDA", "Bilgisayar GPU", "30–60 dk", "Birkaç GB (tahmin)."],
            ["3 Arşiv ve hareket", "Commons/Met indirme betikleri, lisans kayıt dosyası, Ken Burns şablonları, Manim", "Bilgisayar. İndirme ve araştırma benim kutumda da yapılabilir.", "1–2 saat", "Bölüm sayısına bağlı."],
            ["4 Yerel görsel", "ComfyUI + ComfyUI-Manager + SDXL tabanlı model", "Bilgisayar GPU", "45–90 dk", "Onlarca GB'a çıkabilir (tahmin). 12 GB VRAM'e sığar."],
            ["5 Yerel klip (isteğe bağlı)", "Wan2.1 1.3B, sonra Wan2.2 5B küçültülmüş sürüm denemesi", "Bilgisayar GPU", "1–2 saat", "Resmi: 1.3B için 8,19 GB VRAM."],
            ["6 Uçtan uca pilot", "60–90 saniyelik deneme bölümü, küçük resim, kalite kontrol listesi", "Bilgisayar", "2–4 saat", "—"],
          ]}
        />
        <Text>Hangi işin nerede çalıştığı: render, TTS ve yapay zeka üretimi bilgisayarın GPU'sunda. Senaryo yazımı, araştırma, istem hazırlama ve dosya yönetimi bulutta (Klip Ustası ve benim kutum).</Text>
      </Section>

      <Section heading="Ajanlar nasıl çalışacak">
        <Steps
          steps={[
            { title: "Klip Ustası iş dosyasını hazırlar", detail: "Senaryo, sahne listesi, görsel istemleri ve arşiv arama anahtar kelimeleri tek bir job.json dosyasında." },
            { title: "Dosya bilgisayara taşınır", detail: "Kutudan bilgisayardaki C:\\GrokStudio\\jobs\\bölüm-kodu klasörüne kopyalanır. Alternatif: ortak bir Drive klasörü." },
            { title: "Bilgisayardaki Grok Bot işi çalıştırır", detail: "Tek bir betik: ses, görseller, birleştirme, altyazı, çıktı. Her komut onay istediği için işler tek betikte toplanır, böylece bölüm başına bir onay yeter." },
            { title: "Çıktı geri gelir", detail: "MP4, küçük resim ve lisans/atıf listesi Drive'a veya kutuya gönderilir. Klip Ustası kalite kontrolünü yapar." },
            { title: "Sen onaylarsın", detail: "YouTube'a yükleme ve yayın senin onayınla, ayrı adım." },
          ]}
        />
        <Callout tone="warning" lead="Pratik sınır">
          Bilgisayardaki her komut için onay gerekiyor ve bilgisayar açık ve bağlı olmalı. Tam otomatik gece üretimi için sürekli onay vermen gerekir. Çözüm: bölüm başına tek betik ve tek onay.
        </Callout>
      </Section>

      <Section heading="GitHub araç listesi">
        <Segmented options={cats} value={cat} onChange={setCat} />
        <Table
          columns={["Araç", "Yıldız", "Lisans", "Son güncelleme", "Değerlendirme"]}
          rows={shown.map((r) => [r.name, r.stars, r.lic, r.push, r.note])}
        />
        <Text>Yıldız, lisans ve tarihler 5 Aralık 2026'da GitHub'dan alındı. Aşağıdaki bağlantılar depoların kendisi.</Text>
        <LinkCards
          links={shown.map((r) => ({ title: r.name, site: "github.com", href: r.url }))}
        />
      </Section>

      <Section heading="YouTube politikası">
        <Text>YouTube'un yardım sayfasına göre 15 Temmuz 2025'te "tekrarlı içerik" politikası "özgün olmayan (inauthentic) içerik" adını aldı ve seri üretilmiş, tekrarlı içeriğin para kazanamayacağı netleştirildi. Yapay zeka kullanımı yasak değil.</Text>
        <ProsCons
          prosHeading="İzin verilen"
          consHeading="Para kazanmayı engelleyen"
          pros={[
            "Aynı giriş ve çıkış, ama içeriğin büyük kısmı farklı",
            "Her videonun ayrı bir konusu, odağı ve hikayesi olan seri",
            "Yapay zeka ile anlatım ve görsel, özgün bakış ve eğitici değer varsa",
          ]}
          cons={[
            "Anlatım veya yorumu çok az olan görsel slayt gösterisi",
            "Şablonla üretilmiş, videodan videoya birbirinin aynısı hissi veren içerik",
            "Genel ve özgün olmayan yapay zeka şablonlarıyla seri üretim",
            "Sadece yüzeysel farklarla yayınlanan anlatımlı hikayeler",
          ]}
        />
        <Text>Sonuç: arşiv görseli ve yapay zeka sesiyle yapılan bölümler, her biri gerçek araştırmaya dayalı farklı bir hikaye ve özgün anlatım taşıyorsa uygun. MoneyPrinterTurbo gibi tek tıkla şablon üreten araçlar tam da riskli kalıp. Ayrıca gerçekçi yapay zeka sahneleri için YouTube "değiştirilmiş veya sentetik içerik" bildirimi ister.</Text>
        <Text>Ek olarak mevcut "yeniden kullanılmış içerik" politikası, arşivden alınan görüntülerde anlamlı özgün yorum ve değer katmayı bekler. Kaynaklar: https://support.google.com/youtube/answer/1311392 ve https://support.google.com/youtube/thread/356734251.</Text>
      </Section>

      <Section heading="Maliyet, risk ve lisanslar">
        <Table
          columns={["Konu", "Durum"]}
          rows={[
            ["Maliyet", "Hedef 0 TL. Tüm ana araçlar ücretsiz. Elektrik ve disk dışında harcama yok."],
            ["Remotion", "Birey ve en fazla 3 çalışanlı kâr amaçlı şirket için ticari kullanım dahil ücretsiz. İleride şirket büyürse lisans gerekir."],
            ["LTX-2.5", "Yıllık geliri 10 milyon dolar ve üzeri kuruluşlar ücretli lisans ister. Bu kartta zaten çalışmaz."],
            ["F5-TTS", "Önceden eğitilmiş modeller CC-BY-NC, ticari kullanım için uygun değil."],
            ["Chatterbox", "MIT, ancak depo destek ve güncelleme almıyor. Çıktıya filigran ekliyor."],
            ["Wikimedia Commons", "Dosyaların lisansı farklı. Atıf gerekenler açıklamaya yazılır. Her dosya lisans kaydına eklenir. Bu oturumda ayrıntılı politika sayfası okunmadı."],
            ["Met Open Access", "Kamu malı eserlerin görüntüleri CC0 (Met'in resmi sayfası)."],
            ["YouTube Audio Library", "Telif güvenli. Creative Commons parçalarda atıf açıklamaya yazılmalı."],
            ["Yapay zeka sesi", "Birinin sesi klonlanmaz. Hazır Kokoro sesi kullanılır."],
            ["Kalite riski", "Yerel yapay zeka klip bu kartta sınırlı. Gerçek kalite pilot bölümde görülür, şimdi söz veremem."],
            ["Güvenlik", "Depolardan indirilen kod bilgisayarında çalışacak. Sadece bu listedeki resmi depolardan, sürüm etiketiyle kurulur."],
          ]}
        />
      </Section>

      <Section heading="Senin kararların">
        <Checklist
          items={[
            { text: "Kuruluma başlayalım mı? Aşama 0 ve 1 ile başlamayı öneriyorum.", meta: "Karar bekliyor" },
            { text: "Kurulum klasörü: C: (1.608 GB boş) üzerinde C:\\GrokStudio uygun mu?", meta: "Karar bekliyor" },
            { text: "Bilgisayardaki komut onayları: bölüm başına tek betik ve tek onay yeterli mi?", meta: "Karar bekliyor" },
            { text: "Dosya taşıma yolu: kutudan kopyalama mı, ortak Drive klasörü mü?", meta: "Karar bekliyor" },
            { text: "Higgsfield: en ucuz paketi almadan önce yerel hattın pilot kalitesini görmek ister misin?", meta: "Karar bekliyor" },
            { text: "İşlemci çekirdek sayısı Windows'ta 8 görünüyor, 9950X3D normalde 16. Bir sınırlama mı var, bilgin var mı?", meta: "Doğrulanmadı" },
          ]}
        />
        <Text>Durumlar 5 Aralık 2026 itibarıyla. Cevaplarına göre sayfayı güncelleyeceğim.</Text>
      </Section>
    </Page>
  );
}
