import { Page, Section, Text, Callout, Table, Bars, Grid, Metrics, LinkCards, BulletList, NumberedList, ProsCons, Properties, CodeBlock, TableOfContents, Status } from "grok/canvas";

const channelsTarih = [
  { title: "Tarih 101", site: "120K abone · 222 video · harita ve animasyon, anlatıcı kanal sahibi (kanal açıklaması)", href: "https://www.youtube.com/@tarih101yt", mark: "TR" },
  { title: "Harp Tarihi", site: "882K abone · 212 video · 2D animasyon, seslendirme (channeldb: yüzsüz)", href: "https://www.youtube.com/@HarpTarihi", mark: "TR" },
  { title: "Kronik Tarih", site: "569K abone · 261 video · oyun görüntüleri ve görsellerle sinematik anlatım (kanal açıklaması)", href: "https://www.youtube.com/@KronikTarih", mark: "TR" },
  { title: "Historia Civilis", site: "1,09M abone · 89 video · animasyon (channeldb); son yükleme yaklaşık 7 ay önce", href: "https://www.youtube.com/@HistoriaCivilis", mark: "EN" },
  { title: "Epic History", site: "3,23M abone · 400 video · belgesel tarzı; yüz durumu doğrulanmadı", href: "https://www.youtube.com/@EpicHistoryTV", mark: "EN" },
  { title: "The Armchair Historian", site: "2,54M abone · 339 video · animasyon (channeldb)", href: "https://www.youtube.com/@TheArmchairHistorian", mark: "EN" },
];

const channelsBilim = [
  { title: "Astrapera", site: "176K abone · 175 video · tek kişi, özgün seslendirme ve kurgu (kanal açıklaması); yüz durumu doğrulanmadı", href: "https://www.youtube.com/@Astrapera", mark: "TR" },
  { title: "XTRA", site: "30,6K abone · 63 video · seslendirme, yüzsüz (channeldb)", href: "https://www.youtube.com/@xtrauzayvideolari", mark: "TR" },
  { title: "Bebar Bilim", site: "1,58M abone · 780 video · tek kişi; yüz durumu doğrulanmadı", href: "https://www.youtube.com/@BebarBilim", mark: "TR" },
  { title: "Kurzgesagt – In a Nutshell", site: "25,8M abone · 404 video · animasyon kanalı olarak biliniyor; format bu oturumda doğrulanmadı", href: "https://www.youtube.com/@kurzgesagt", mark: "EN" },
  { title: "Astrum", site: "2,92M abone · video sayısı görünmedi · format doğrulanmadı", href: "https://www.youtube.com/@AstrumSpace", mark: "EN" },
  { title: "Primal Space", site: "1,95M abone · video sayısı görünmedi · format doğrulanmadı", href: "https://www.youtube.com/@PrimalSpace", mark: "EN" },
];

const channelsIs = [
  { title: "Kadir Kuru", site: "439K abone · video sayısı görünmedi · tek anlatıcı; yüz durumu doğrulanmadı", href: "https://www.youtube.com/@KadirKuruMedia", mark: "TR" },
  { title: "FEY", site: "261K abone · 300 video · tek kişi; yüz durumu doğrulanmadı", href: "https://www.youtube.com/@FEYreal", mark: "TR" },
  { title: "Mr. Manager", site: "113K abone · video sayısı görünmedi · belgesel tarzı futbol finansı; yüz durumu doğrulanmadı", href: "https://www.youtube.com/@mr.manager442", mark: "TR" },
  { title: "MagnatesMedia", site: "1,86M abone · 255 video · kanal açıklamasında mini film; yüz durumu doğrulanmadı; ara vermiş (channeldb)", href: "https://www.youtube.com/@MagnatesMedia", mark: "EN" },
  { title: "Economics Explained", site: "2,9M abone · 464 video · seslendirme, yüzsüz (channeldb)", href: "https://www.youtube.com/@EconomicsExplained", mark: "EN" },
  { title: "PolyMatter", site: "1,93M abone · 188 video · format doğrulanmadı", href: "https://www.youtube.com/@PolyMatter", mark: "EN" },
];

const narration: string[][] = [
  ["0:00", "Seventy warships. One hill. One night.", "Gece, tepeyi tırmanan yelkenli savaş gemisi silüeti. Sert açılış, yazı yok.", "Higgsfield video (5 sn)"],
  ["0:02", "April 1453. Constantinople is under siege by an Ottoman army, led by a twenty-one-year-old sultan named Mehmed. And he has a problem.", "Genç Fatih Sultan Mehmed portresi, Osmanlı minyatür üslubunda, yavaş zoom. Ekranda Nisan 1453 etiketi.", "Higgsfield görsel + Canva etiket"],
  ["0:11", "The city sits on a triangle of land. Walls face the countryside. Walls face the sea. And across the mouth of the harbour, the Golden Horn, the defenders had stretched a giant chain, held up by floating timbers. Ottoman ships could not get through.", "Yarımada ve Haliç haritası. Kara surları çizilir, Haliç ağzında zincir belirir, Osmanlı gemileri geri döner.", "Canva grafik (animasyonlu harita)"],
  ["0:30", "Why does that matter? Because the defenders had only about seven thousand men to guard walls running for roughly twenty kilometres. Every new front Mehmed opened meant a thinner line somewhere else.", "Sayaçlar: yaklaşık 7.000 savunmacı, yaklaşık 20 km sur. Sur hattı kırmızı çizgiyle incelir.", "Canva grafik"],
  ["0:43 · PI-1", "Mehmed did have one terrifying advantage: cannon. A Hungarian engineer named Urban had first offered his skills to the Byzantine emperor, who could not afford him. Mehmed could. Urban cast bronze guns so huge, the accounts say, that it took dozens of oxen to drag them into place.", "Üslup değişir: top dökümhanesi, dev bronz top teknik çizim kesiti. Etiket: Urban.", "Higgsfield görsel + Canva etiket"],
  ["1:03", "And those walls were no ordinary walls. The great Theodosian land walls had stood since the fifth century, and had turned back attackers for roughly a thousand years. Cannon were finally starting to change that. But on the water side, the story was different.", "Theodosius surları geniş plan; iki katmanlı sur kesit diyagramı.", "Higgsfield görsel"],
  ["1:21 · PI-2", "So here is the question. How do you attack a harbour you cannot enter?", "Ses düşer, siyah ekranda soru metni; ardından boş Haliç ve zincir yakın planı.", "Canva metin kartı + Higgsfield görsel"],
  ["1:27", "Mehmed had already tried the direct way. On the eighteenth of April his troops stormed the walls, and were thrown back. Two days later, the sea handed the defenders a gift.", "Sur önünde geri çekilen askerler, ressam üslubu. Tarih etiketi: 18 Nisan.", "Higgsfield görsel + Canva etiket"],
  ["1:40", "On April twentieth, four Christian ships, three from Genoa and one Byzantine, fought their way through the Ottoman blockade and slipped into the Golden Horn as the chain was lowered for them. The walls erupted in cheers.", "Dört geminin zincir açılırken Haliç'e girişi; surlarda sevinç.", "Higgsfield video (5 sn)"],
  ["1:55", "For Mehmed, it was a humiliation. His admiral lost his command. And his fleet was still locked outside the harbour, watching the defenders celebrate.", "Çadırda öfkeli Fatih, başı eğik amiral; Haliç dışında bekleyen filo.", "Higgsfield görsel"],
  ["2:05 · PI-3", "Then Mehmed had an idea that sounds like a joke.", "Kısa sessizlik, Fatih'in hafif gülümseyen yakın planı (minyatür üslubu).", "Higgsfield görsel"],
  ["2:10", "If his ships could not go through the water, he would take them around it. Behind the suburb of Galata runs a ridge. Over that ridge, from the Bosphorus down to the Golden Horn, is a route of a few kilometres. Not a river. A hill.", "Harita: Boğaz kıyısı, Galata arkası sırt, Haliç. Rota çizgisi ve mesafe etiketi.", "Canva grafik (animasyonlu harita)"],
  ["2:29", "Think about what that means. Ships were built to float, not to climb. A single hull weighs many tons. And the men doing this work were doing it in the dark, on a slope, within sight of the enemy's walls. One slip, one shout, and the whole plan could fall apart.", "Kesit grafik: gemi gövdesi, eğim, ton etiketi; metin: tek hata, plan çöker.", "Canva grafik"],
  ["2:50", "His engineers laid a road of wooden rails and smeared them with grease, animal fat in some accounts. Oxen and thousands of men hauled the ships up on cradles, through the dark. Cannon fire against the walls may have helped cover the noise.", "Tahta raylar, yağlama, öküzler ve çekişen adamlar; meşale ışığı.", "Higgsfield video (5 sn)"],
  ["3:08 · PI-4", "Picture it. A wooden hull sliding uphill on greased timber. Sails raised as if the ship were at sea. In some accounts, drums and trumpets keep the men in rhythm. And down in the city, the guards see nothing.", "Birinci şahıs bakışa geçiş: gemi gövdesi yakın plan, açık yelkenler; uzakta sessiz nöbetçi.", "Higgsfield video (5 sn)"],
  ["3:24", "But why did this matter so much? Because of what happened at dawn.", "Siyah ekran, tek cümle; kısa müzik vuruşu.", "Canva metin kartı"],
  ["3:29", "On the morning of April twenty-second, the defenders looked out at the Golden Horn, and a fleet was floating where no fleet could be. The Venetian sailor Nicolo Barbaro, who kept a diary of the siege, records the shock. The chain had just become useless.", "Şafakta surlardan bakış: Haliç'te yelkenli filo. Etiket: 22 Nisan 1453.", "Higgsfield görsel + Canva etiket"],
  ["3:48", "In Turkish, this episode is remembered with a simple phrase: the ships that walked over land. And that is the part everyone remembers. But there is a second half of the story, one that matters more.", "Günlük sayfası stilinde kart; Türkçe ifade altyazı olarak: Gemilerin karadan yürütülmesi.", "Canva grafik"],
  ["4:03 · PI-5", "Now the Byzantine commanders had to move men from the land walls to the harbour walls. Seven thousand defenders were being stretched across a longer and longer line. Mehmed had not broken a single wall. He had simply made the city too big to defend.", "Sayaç ve ok animasyonu: askerler kara surlarından Haliç surlarına kayar; hat inceldikçe kırmızıya döner.", "Canva grafik"],
  ["4:22", "And the defenders did not give up. On the night of April twenty-eighth, Venetian and Genoese sailors tried to burn the Ottoman ships with a surprise attack.", "Karanlık Haliç'te ateş gemisi saldırısı.", "Higgsfield görsel"],
  ["4:33 · PI-6", "It failed. The Ottomans were waiting, warned, according to many accounts, from the Genoese colony of Galata, which was officially neutral and talking to both sides. Dozens of sailors were captured. The Ottoman cannon sank one ship.", "Sert kesme; Galata'dan işaret fenerleri, yakalanan denizciler.", "Higgsfield görsel"],
  ["4:49", "Inside the city, Emperor Constantine the Eleventh knew exactly how little time he had. He asked for help from Venice, from Genoa, from the Pope. Help came, but not enough. A handful of ships. Rome's last emperor was going to have to hold the line with what he had.", "XI. Konstantinos portresi (minyatür üslubu); Venedik, Cenova ve Papa'ya giden harita okları.", "Higgsfield görsel + Canva harita okları"],
  ["5:11 · PI-7", "Pause here. Notice what Mehmed actually did. He did not have better ships. He did not have a bigger army than he had a week earlier. He changed where the battle happened.", "Ekran donar; üç maddelik kart: aynı gemiler, aynı ordu, farklı savaş alanı.", "Canva grafik"],
  ["5:24", "That is the lesson historians keep returning to. Sieges are not only about walls and cannon. They are about logistics, nerve, and who forces the other side to make the first impossible choice.", "Üç ikon: lojistik, cesaret, zorlanan karar. Sade, yavaş geçişler.", "Canva grafik"],
  ["5:38", "Over the next five weeks the Ottomans pounded the walls, dug mines, and built a floating bridge across the Golden Horn. The defenders held on, stretched thinner every day.", "Mayın galerisi çizimi, fıçılardan yüzer köprü, kuşatma haritası.", "Canva grafik + Higgsfield görsel"],
  ["5:50", "On May twenty-ninth, 1453, the final assault began before dawn. By the end of the day, Emperor Constantine the Eleventh was dead, the city had fallen, and the Roman Empire, in the east, was over.", "29 Mayıs şafağı son hücum, şiddet göstermeden; şehir silüeti üzerinde bayrak değişimi.", "Higgsfield video (5 sn)"],
  ["6:04 · PI-8", "But hold on. Was the hill story even true? Some historians question the exact details, and our sources disagree on the number of ships and the route. That is why, on this channel, we show you where the accounts disagree.", "Kaynak karşılaştırma tablosu: Barbaro, Tursun Bey ve diğerleri; gemi sayısı sütunu farklı değerlerle yanıp söner.", "Canva grafik"],
  ["6:21", "The Ottoman chronicler Tursun Beg, who travelled with the sultan's army, tells the story from the other side. In the next video, we will meet the soldiers who actually carried the sultan's will into the city: the Janissaries. Where did they come from? And how did an army of boys become kingmakers?", "Osmanlı minyatürü üslubunda kronikçi; ardından Yeniçeri video fragmanı kolajı.", "Higgsfield görsel + Canva kolaj"],
  ["6:42", "Watch that next, it is on your screen now. And if you want more stories told from both sides of the wall, subscribe. See you at the next gate.", "Bitiş ekranı: sonraki video kartı (Yeniçeriler) ve abone ol düğmesi, kapı görseli.", "Canva bitiş ekranı"],
];

export default function App() {
  const narrationRows = narration.map((r, i) => [String(i + 1), r[0], r[1], r[2], r[3]]);
  return (
    <Page
      title="Yüzsüz YouTube nişi araştırması: öneri ve başlangıç planı"
      summary="Üç finalist niş (tarih, uzay ve bilim, iş hikâyeleri) Türkçe ve İngilizce kitle için karşılaştırıldı, 18 gerçek kanal sayfası açılarak doğrulandı. Öneri: İngilizce, Osmanlı ve Avrasya odaklı yüzsüz tarih belgeseli. Sayfanın sonunda başlangıç planı ve örnek senaryo var."
      width="wide"
    >
      <TableOfContents
        items={[
          { label: "Karar özeti", id: "ozet" },
          { label: "RPM kanıtı", id: "rpm" },
          { label: "Para kazanma eşikleri ve politika uyumu", id: "ypp" },
          { label: "Kısa liste: 7 niş", id: "kisaliste" },
          { label: "Finalist 1: Tarih ve savaş belgeseli", id: "tarih" },
          { label: "Finalist 2: Uzay ve bilim anlatımı", id: "bilim" },
          { label: "Finalist 3: İş ve şirket hikâyeleri", id: "is" },
          { label: "Öneri ve yedek", id: "oneri" },
          { label: "Başlangıç planı: kanal adı fikirleri", id: "adlar" },
          { label: "Başlangıç planı: 2 haftalık takvim", id: "takvim" },
          { label: "Başlangıç planı: örnek senaryo ve çekim listesi", id: "senaryo" },
          { label: "Kaynaklar", id: "kaynaklar" },
        ]}
      />

      <Section heading="Karar özeti" id="ozet">
        <Callout lead="Öneri: İngilizce dilinde, Osmanlı ve Avrasya odaklı yüzsüz tarih belgeseli. Yedek: İngilizce uzay ve bilim anlatımı.">
          <Text>Neden İngilizce: Türkiye izleyicisinde ölçülen RPM çok düşük, ABD izleyicisinde yaklaşık 37 kat yüksek. Neden tarih: Türkçe kaynaklara erişimin gerçek bir özgün araştırma avantajı yaratması, harita ve illüstrasyonla AI üretime çok uygun olması, Shorts için doğal parçalara bölünmesi.</Text>
        </Callout>
        <Metrics
          metrics={[
            { value: "$0,119", label: "Türkiye izleyici RPM (ölçülen, Dynamoi)" },
            { value: "$4,37", label: "ABD izleyici RPM (ölçülen, Dynamoi)" },
            { value: "$10,22", label: "Eğitim ve Bilim medyan RPM, karışık küresel kitle (AIR)" },
            { value: "18", label: "Sayfası açılıp doğrulanan örnek kanal" },
          ]}
        />
        <BulletList items={[
            "Tarih için doğrudan RPM verisi bulamadım: unverified. Yakın referans Eğitim ve Bilim ($10,22) ile Eğlence ($2,43) arasındadır; tarihin hangisine yakın olduğu doğrulanmadı.",
            "Türkiye RPM kaynakları birbiriyle çelişiyor ($0,119 ölçülen, yaklaşık $1,10 ve $1,21 tahmin). Hangisi doğru olursa olsun İngilizce hedef kitle çok daha yüksek kazandırır.",
            "Para kazanmak için eşik 1.000 abone ve 4.000 genel izlenme saati (veya 10 milyon Shorts izlenmesi); inceleme yaklaşık 1 ay sürer.",
            "YouTube politikası: AI üretim tek başına yetmez; her videoda özgün senaryo, araştırma ve yorum şart.",
          ]} />
      </Section>

      <Section heading="RPM kanıtı" id="rpm">
        <Text>İlk grafik niş medyanlarını (AIR Media-Tech, 300 kanal, Mayıs 2025 – Mayıs 2026, karışık küresel kitle), ikinci grafik izleyici ülkesine göre ölçülen yaratıcı RPM değerlerini gösteriyor (Dynamoi, YouTube Analytics toplulaştırması). Değerler 1.000 izlenme başına ABD doları.</Text>
        <Grid columns={2}>
          <Bars
            bars={[
              { label: "Eğitim ve Bilim", value: 10.22, display: "$10,22", meta: "aralık 2,31 – 19,50" },
              { label: "Yaşam tarzı", value: 2.98, display: "$2,98" },
              { label: "Eğlence", value: 2.43, display: "$2,43" },
              { label: "Teknoloji", value: 2.33, display: "$2,33" },
              { label: "Oyun", value: 2.05, display: "$2,05" },
              { label: "İş ve Finans", value: 2.01, display: "$2,01", meta: "3 kanal, yönlü" },
            ]}
            emphasis={0}
          />
          <Bars
            bars={[
              { label: "Avustralya", value: 5.98, display: "$5,98" },
              { label: "ABD", value: 4.37, display: "$4,37" },
              { label: "Tüm pazar ortalaması", value: 1.02, display: "$1,02" },
              { label: "Türkiye", value: 0.119, display: "$0,119" },
            ]}
            emphasis={3}
          />
        </Grid>
        <Table
          columns={["Kaynak", "Türkiye RPM", "Yöntem", "Güvenilirlik"]}
          rows={[
            ["Dynamoi", "$0,119 (CPM $1,29)", "YouTube Analytics, bağlı kanallardan toplulaştırılmış", "Ölçüm; örnek Dynamoi'ye bağlı kanallarla sınırlı"],
            ["RevenueLab", "Tipik $1,10 (aralık $0,50 – 2,80)", "Yaratıcı bildirimli AdSense ödemeleri ve CPM açıklamaları", "Kitle kaynaklı, doğrulanmadı"],
            ["TubeMind", "Ortalama $1,21; eğitim $0,90; Shorts $0,01", "ABD niş tabanı çarpı ülke katsayısı (0,18)", "Model, YouTube verisi değil"],
          ]}
          align={["start", "start", "start", "start"]}
        />
        <Text>Dynamoi'de Türkiye için izlenme başına izleme süresi 2,3 dakika ve 100 izlenmede 14 reklam oynatımı görünüyor; bu, örneğin Shorts ağırlıklı olabileceğini düşündürüyor (benim yorumum, doğrulanmadı). Uzun video ağırlıklı bir Türkçe kanalda RPM bu ölçümden yüksek çıkabilir. Shorts RPM'i çoğu nişte 1.000 izlenme başına $0,07 – 0,20 (ReachMath, AIR verisi), yani Shorts gelir kaynağı değil, uzun videoya trafik kaynağı olarak düşünülmeli.</Text>
      </Section>

      <Section heading="Para kazanma eşikleri ve politika uyumu" id="ypp">
        <Table
          columns={["Seviye", "Koşul", "Ne açar", "Türkiye"]}
          rows={[
            ["Genişletilmiş YPP", "500 abone ve son 90 günde 3 geçerli genel yükleme ve son 12 ayda 3.000 genel izlenme saati; veya 500 abone ve 3 yükleme ve son 90 günde 3 milyon Shorts izlenmesi", "Üyelik, Super Chat, Super Thanks, Shopping", "Listede (resmi sayfa)"],
            ["Tam YPP", "1.000 abone ve son 12 ayda 4.000 genel izlenme saati; veya 1.000 abone ve son 90 günde 10 milyon Shorts izlenmesi", "Reklam gelir paylaşımı ve Premium geliri", "Listede (resmi sayfa)"],
            ["Ortak koşullar", "Kanal para kazanma politikalarına uygun, aktif Topluluk Kuralları ihlali yok, 2 Adımlı Doğrulama açık, AdSense hesabı bağlı", "Başvuru incelemesi yaklaşık 1 ay", "Aynı"],
          ]}
          align={["start", "start", "start", "start"]}
        />
        <BulletList items={[
            "1 Şubat 2027'den itibaren YPP güncellemeleri geliyor; YouTube Studio'da güncellenmiş şartları 31 Ocak 2027'ye kadar kabul etmek gerekiyor (resmi YPP sayfasındaki duyuru).",
            "15 Temmuz 2025'te 'tekrarlanan içerik' politikası 'inauthentic content' (özgün olmayan içerik) adını aldı ve seri üretilmiş ya da tekrarlayan içeriği açıkça kapsıyor. YouTube bunun AI'ya özel bir yasak olmadığını, aracı fark etmeksizin geçerli olduğunu söylüyor.",
            "İzin verilmeyen örnekler arasında: küçük farklarla anlatılan hikâyeler, aynı anlatımlı slayt gösterileri, anlatı ve yorum içermeyen görsel akışlar, jenerik şablonla yapılmış AI içerik.",
            "İzin verilen örnekler: aynı giriş ve çıkış ama içeriğin büyük kısmı farklı olan videolar; her videoda ayrı hikâye, odak ya da kavram olan seriler.",
            "Yeniden kullanım politikası aynen geçerli: kırpma, derleme ve yorum içerikleri anlamlı özgün yorum ve değişiklik içermeli.",
            "Gerçekçi görünen değiştirilmiş veya sentetik içerik için yükleme sırasında açıklama zorunlu. Önerim (benim yorumum): gerçek tarihi olayları fotoğraf gibi gösteren sahneler yerine minyatür veya resim üslubu kullanmak, yine de şüphede etiketlemek.",
          ]} />
        <Callout tone="warning" lead="Bu planın uyum anahtarı: her videonun senaryosunu, kaynak karşılaştırmasını ve yorumunu insan olarak sizin onaylamanız.">
          <Text>Kanal bir bütün olarak incelenir: ana tema, en çok izlenen videolar, en yeniler ve metadata. Yalnızca görsel akışı AI'dan gelen, anlatısı özgün ve kaynaklı bir kanal korunur; aynı şablonun 30 kopyası korunmaz.</Text>
        </Callout>
      </Section>

      <Section heading="Kısa liste: 7 niş" id="kisaliste">
        <Table
          columns={["Niş", "RPM kanıtı", "Rekabet", "AI uyumu", "Shorts", "Politika riski", "Sonuç"]}
          rows={[
            ["Tarih ve savaş belgeseli", "Doğrudan veri yok (unverified)", "EN yüksek ama büyükler yavaş yüklüyor", "Yüksek", "Yüksek", "Orta", "Finalist"],
            ["Uzay ve bilim anlatımı", "EN Eğitim ve Bilim medyan $10,22 (AIR)", "Tepede devler; orta ölçek boş", "Çok yüksek", "Yüksek", "Orta (bilimsel doğruluk)", "Finalist"],
            ["İş ve şirket hikâyeleri", "EN İş ve Finans medyan $2,01, 3 kanal (AIR)", "Orta ila yüksek", "Yüksek", "Orta", "Orta (iftira, yatırım iddiası)", "Finalist"],
            ["Kişisel finans ve yatırım", "ABD tahmini $10,5 – 20,25 (NicheRPM modeli)", "Yüksek, otorite gerekir", "Orta", "Orta", "Yüksek (yatırım tavsiyesi)", "Elendi"],
            ["Teknoloji ve AI araçları", "EN Teknoloji medyan $2,33 (AIR)", "Çok yüksek, çabuk eskir", "Yüksek", "Yüksek", "Orta", "Elendi"],
            ["Psikoloji ve felsefe", "Doğrudan veri yok (unverified)", "Yüksek", "Orta", "Yüksek", "Orta (sağlık iddiaları)", "Elendi"],
            ["Gizem ve gerçek suç", "Doğrudan veri yok (unverified)", "Yüksek", "Yüksek", "Yüksek", "Yüksek (rahatsız edici içerik, gerçek kişiler)", "Elendi"],
          ]}
          align={["start", "start", "start", "start", "start", "start", "start"]}
        />
        <Text>Rekabet, AI uyumu, Shorts ve politika riski sütunları benim değerlendirmem; RPM sütunu yalnızca kaynaklı veri taşıyor.</Text>
      </Section>

      <Section heading="Finalist 1: Tarih ve savaş belgeseli" id="tarih">
        <Table
          columns={["Boyut", "Türkçe kitle", "İngilizce kitle"]}
          rows={[
            ["RPM", "Niş verisi yok (unverified). Ülke ölçümü $0,119; tahminler $0,90 – 1,21", "Tarih için doğrudan veri yok (unverified). Yakın referans: Eğitim ve Bilim $10,22, Eğlence $2,43 (AIR)"],
            ["Rekabet", "Dolu ama Tarih 101'in 120K ile Harp Tarihi'nin 882K'sı arasında geniş bir orta alan var; yükleme sıklığı ayda 1,7 – 2,7 video (channeldb)", "Çok yüksek: Epic History 3,23M, Armchair Historian 2,54M. Fakat Historia Civilis'in son yüklemesi yaklaşık 7 ay önce ve Armchair ayda yaklaşık 2,4 video (channeldb)"],
            ["Pazar büyüklüğü (kanal kanıtı)", "İlk üç örnekte en büyük kanal 882K", "En büyük örnek 3,23M, yani TR örneğinin yaklaşık 3,7 katı"],
            ["Sizin avantajınız", "Ana dil, tanıdık kaynaklar, TR'de rakip çok", "Osmanlı ve Türkçe birincil kaynaklara erişim; baktığım EN kanal açıklamalarında Osmanlı odaklı bir kanal görmedim (kapsamlı tarama değil)"],
            ["AI üretim", "Harita, minyatür ve illüstrasyon Higgsfield ve Canva ile kolay", "Aynı; ek olarak tek AI ses İngilizce'de tutarlı kalır"],
          ]}
          align={["start", "start", "start"]}
        />
        <LinkCards links={channelsTarih} />
        <Text>Not: Tarih 101'in sahibi, Türkçe kanalının yanında 15 bin abone ve 36 videosu olan bir İngilizce kardeş kanal açmış (@history101_eng, YouTube sayfasında görüldü). Bu yönde bir deneme olduğunu gösteriyor, başarı kanıtı değil.</Text>
      </Section>

      <Section heading="Finalist 2: Uzay ve bilim anlatımı" id="bilim">
        <Table
          columns={["Boyut", "Türkçe kitle", "İngilizce kitle"]}
          rows={[
            ["RPM", "Niş ölçümü yok. Model: eğitim $0,90 (TubeMind, YouTube verisi değil)", "AIR Eğitim ve Bilim medyan $10,22, aralık $2,31 – 19,50, görüntülemelerin %77'sinde reklam. ByNiche uzay için $3 – 7,5 gösteriyor (yöntem belirsiz, unverified)"],
            ["Rekabet", "Astrapera 176K, Bebar Bilim 1,58M (ayda yaklaşık 17 yükleme, channeldb); XTRA 30,6K ile küçük kanallar da var", "Tepede Kurzgesagt 25,8M; orta ölçek Astrum 2,92M, Primal Space 1,95M"],
            ["Pazar büyüklüğü (kanal kanıtı)", "En büyük örnek 1,58M", "En büyük örnek 25,8M; orta ölçek 1,95 – 2,92M"],
            ["Sizin avantajınız", "Düşük: bilim kaynakları zaten İngilizce", "Dil avantajı yok; fark yaratmak zorlaşır"],
            ["AI üretim", "Uzay sahneleri Higgsfield için ideal; ama bilimsel doğruluk titizlik ister", "Aynı; NASA ve makale verilerine dayalı kaynak gerekir"],
          ]}
          align={["start", "start", "start"]}
        />
        <LinkCards links={channelsBilim} />
        <Text>ByNiche'ın izlediği örnekte (pazar belirtilmemiş) uzay ve astronomi nişinde 89 uzun video kanalı var, bunların yaklaşık %82'si yüzsüz; son 90 günde açılan 13 yeni kanaldan hiçbiri patlamamış. Bu, açık bir rekabet göstergesi: yüzsüz format kalabalık.</Text>
      </Section>

      <Section heading="Finalist 3: İş ve şirket hikâyeleri" id="is">
        <Table
          columns={["Boyut", "Türkçe kitle", "İngilizce kitle"]}
          rows={[
            ["RPM", "Niş ölçümü yok. Model: Türkiye'de en yüksek niş sigorta $2,52 (TubeMind modeli)", "AIR İş ve Finans medyan $2,01, aralık $0,73 – 5,17, yalnızca 3 kanal, yönlü; Q4'te yaklaşık %60 artış. ABD finans tahmini $10,5 – 20,25 (model, ölçüm değil)"],
            ["Rekabet", "Kadir Kuru 439K (haftalık), FEY 261K (haftada birkaç), Mr. Manager 113K", "MagnatesMedia 1,86M (ara vermiş), Economics Explained 2,9M (haftalık), PolyMatter 1,93M"],
            ["Pazar büyüklüğü (kanal kanıtı)", "En büyük örnek 439K", "En büyük örnek 2,9M"],
            ["Sizin avantajınız", "Türk marka ve holding hikâyeleri için yerel bilgi", "Orta: Türk şirketleri EN'de ilgi görür mü doğrulanmadı"],
            ["AI üretim", "Grafik ve animasyon ağırlıklı, Canva ile güçlü", "Aynı; yatırım tavsiyesi ve kişiler hakkında iddia riski yüksek"],
          ]}
          align={["start", "start", "start"]}
        />
        <LinkCards links={channelsIs} />
        <Text>Bu üç kanalın TR tarafında yüzsüz olup olmadığını doğrulayamadım; kanal sayfalarına ve channeldb özetlerine göre tek anlatıcılı kanallar. Kendi kanalınız tamamen yüzsüz olacağı için bu örnekleri iş modeli referansı olarak okuyun, birebir format referansı olarak değil.</Text>
      </Section>

      <Section heading="Öneri ve yedek" id="oneri">
        <Properties
          items={[
            { label: "Birinci seçim", value: "İngilizce, Osmanlı ve Avrasya odaklı yüzsüz tarih belgeseli" },
            { label: "Yedek", value: "İngilizce uzay ve bilim anlatımı" },
            { label: "Üçüncü", value: "İş ve şirket hikâyeleri (önce Türkçe doğrulama, sonra İngilizce)" },
          ]}
        />
        <ProsCons
          prosHeading="Neden tarih ve İngilizce"
          consHeading="Riskler ve önlemler"
          pros={[
            "Gelir tavanı: izleyici ülkesi RPM'i belirliyor; ABD ölçümü Türkiye'nin yaklaşık 37 katı.",
            "Özgün değer: Türkçe birincil kaynaklar ve iki taraflı anlatım, politikanın istediği özgün araştırma ve yorumu sağlar.",
            "Üretim: harita, minyatür ve illüstrasyon AI ve Canva ile kolay; tek AI ses tutarlı kalır.",
            "Shorts: her kuşatma, savaş ve karakter 30 – 60 saniyelik parçalara bölünür.",
            "Rakip boşluğu: Historia Civilis ara vermiş, büyük kanallar ayda 2 – 3 video yüklüyor.",
          ]}
          cons={[
            "Tarih için doğrudan RPM verisi yok: ilk 3 ayda gerçek Studio RPM'ine bakıp karar verin.",
            "İngilizce rekabet çok yüksek: genel tarih yerine Osmanlı ve Avrasya alt nişinde kalın.",
            "Yanlış tarih bilgisi güveni bitirir: her videoda iddia doğrulama listesi (aşağıda) şart.",
            "AI sesin İngilizce telaffuzu (Osmanlı isimleri): pronunciation sözlüğü hazırlayın.",
            "Gerçekçi sentetik görseller için açıklama gerekebilir: minyatür üslubu bunu azaltır.",
          ]}
        />
        <Text>Neden Türkçe değil: Türkiye ölçümü $0,119 – 1,21 arasında; aynı emeğin İngilizce karşılığı birkaç kat yüksek olabilir. Neden uzay ve bilim ikinci: RPM referansı en yüksek ama dil avantajınız yok ve orta ölçekte yüzsüz kalabalık. Kontrol noktası: ilk 10 videodan sonra abone, izlenme süresi ve gerçek RPM'e bakıp yedek niş ya da Türkçe dublaj kararını verin.</Text>
      </Section>

      <Section heading="Başlangıç planı: kanal adı fikirleri" id="adlar">
        <Table
          columns={["Ad", "Kanal adresi denemesi", "Not"]}
          rows={[
            ["Golden Horn Chronicles", "youtube.com/@GoldenHornChronicles: 404", "Örnek senaryoyla uyumlu; ilk tercih"],
            ["Bosphorus Atlas", "youtube.com/@BosphorusAtlas: 404", "Harita ağırlıklı konumlanma"],
            ["Sublime Porte History", "youtube.com/@SublimePorteHistory: 404", "Osmanlı kimliği güçlü"],
            ["Two Seas History", "youtube.com/@TwoSeasHistory: 404", "İki deniz: Karadeniz ve Akdeniz hikâyeleri"],
            ["Second Rome Stories", "youtube.com/@SecondRomeStories: 404", "Bizans ve Osmanlı geçişi"],
            ["Threshold of Empires", "youtube.com/@ThresholdOfEmpires: 404", "Dönüm noktaları vurgusu"],
            ["Empire of Two Seas", "youtube.com/@EmpireOfTwoSeas: 404", "Daha geniş, her döneme açık"],
            ["The Gate and the Steppe", "youtube.com/@TheGateAndTheSteppe: 404", "Avrasya ve Orta Asya'ya açılır"],
          ]}
          align={["start", "start", "start"]}
        />
        <Text>404, bu adların 5 Aralık 2026'da youtube.com adresinde bulunmadığını gösterir; müsaitlik garantisi değildir ve marka taraması yapmadım. Kanalı açarken YouTube Studio'da doğrulayın.</Text>
      </Section>

      <Section heading="Başlangıç planı: 2 haftalık takvim" id="takvim">
        <Table
          columns={["Gün", "Format", "Başlık (EN)", "Açı", "Not"]}
          rows={[
            ["Pzt 7 Ara", "Uzun (7 dk)", "The Night Mehmed Sailed Ships Over a Hill", "Hikâye (viral) ve arama", "Örnek senaryo aşağıda"],
            ["Sal 8 Ara", "Shorts", "The Cannon Maker Nobody Could Afford", "Viral", "Senaryo satırı 5'ten"],
            ["Çar 9 Ara", "Shorts", "Why Constantinople's Walls Held for 1,000 Years", "Arama", "Senaryo satırı 6'dan"],
            ["Per 10 Ara", "Shorts", "70 Ships. 1 Hill. 1 Night.", "Viral", "Senaryo satırları 1 ve 12 – 15"],
            ["Cum 11 Ara", "Shorts", "The Janissaries: The Army Built From Boys", "Arama ve viral", "Video 2 fragmanı"],
            ["Cmt 12 Ara", "Shorts", "The Ottoman Empire in 60 Seconds (Map)", "Arama", "Canva harita animasyonu"],
            ["Paz 13 Ara", "Dinlenme", "Studio analitiğini incele; ilk topluluk gönderisi", "Ölçüm", "İzlenme süresi ve kaynak verisi"],
            ["Pzt 14 Ara", "Uzun (8 dk)", "How the Janissaries Were Made, and Why They Became Kingmakers", "Arama", "Video 1'in sonundaki sonraki video"],
            ["Sal 15 Ara", "Shorts", "The Battle of Mohács in 90 Seconds", "Arama", "1526; harita ağırlıklı"],
            ["Çar 16 Ara", "Shorts", "The Day the Janissaries Flipped the Soup Pots", "Viral", "Kazan devirme ayaklanması motifi"],
            ["Per 17 Ara", "Shorts", "Why the Ottomans Never Took Vienna", "Arama ve viral", "Video 3'ün merak fragmanı"],
            ["Cum 18 Ara", "Uzun (8 dk)", "Why the Ottomans Never Took Vienna: 1529 and 1683", "Arama", "Kaynak karşılaştırma bölümü içerir"],
            ["Cmt 19 Ara", "Shorts", "3 Myths About 1453", "Viral", "Video 1 ve 3'ten kısa kesitler"],
            ["Paz 20 Ara", "Shorts", "Where Do Janissary Stories Disagree?", "Viral", "Kaynak çelişkisi vurgusu; 2. haftayı kapatır"],
          ]}
          align={["start", "start", "start", "start", "start"]}
        />
        <Text>Bu takvim üç uzun video ve on Shorts içerir; bilinçli olarak haftada bir ya da iki uzun videoda tutuldu. Politika açısından kanalın şablonlu görünmemesi daha önemli: her uzun video farklı bir soru ve farklı bir anlatı kuruluşu taşımalı. Tarihler, başlıklar ve iddialar üretimden önce doğrulanmalı.</Text>
      </Section>

      <Section heading="Başlangıç planı: örnek senaryo ve çekim listesi" id="senaryo">
        <Properties
          items={[
            { label: "Video", value: "The Night Mehmed Sailed Ships Over a Hill" },
            { label: "Süre", value: "yaklaşık 6:54 (994 kelime, dakikada 144 kelime varsayımıyla; AI ses hızına göre 6 – 8 dk)" },
            { label: "Anlatım dili", value: "İngilizce; çekim notları Türkçe" },
            { label: "Kanca", value: "İlk 5 saniye: Seventy warships. One hill. One night." },
            { label: "Desen kırma", value: "PI-1 – PI-8 ile işaretli, yaklaşık 30 – 60 saniyede bir" },
            { label: "Sonraki video çağrısı", value: "Satır 28 – 29: Yeniçeriler videosu ve abone ol" },
            { label: "AI video payı", value: "5 klip x 5 sn: satırlar 1, 9, 14, 15 ve 26 (son hücum). Geri kalan görsel ve Canva grafik" },
          ]}
        />
        <Table
          columns={["#", "Süre ve desen kırma", "Anlatım (İngilizce seslendirme)", "Görsel planı", "Kaynak"]}
          rows={narrationRows}
          align={["start", "start", "start", "start", "start"]}
        />
        <Text>Bu tabloyu üretmedim; yalnızca plan. Higgsfield ve Canva için herhangi bir kredi harcanmadı, hiçbir görsel ya da video üretilmedi.</Text>
        <CodeBlock>
{`Stil rehberi (tüm Higgsfield görselleri ve kliplerinde aynı):
Ottoman miniature painting meets painterly historical illustration, warm parchment tones,
deep teal and crimson accents, flat perspective with subtle depth, visible brush texture,
no photorealism, no modern elements, no text in the image, 16:9, cinematic framing.
Gece sahneleri: torch-lit, low-key lighting, same palette.`}
        </CodeBlock>
        <Section heading="Yayından önce doğrulanacak iddialar">
          <BulletList items={[
              "Gemi sayısı (kanca 70 diyor; kaynaklar farklı sayılar veriyor), rotanın uzunluğu ve ayrıntıları (yağlanmış raylar, davul ve trompet, top ateşiyle ses örtme).",
              "Savunmacı sayısı (yaklaşık 7.000) ve sur uzunluğu (yaklaşık 20 km).",
              "20 Nisan'da dört geminin geçişi, amiralin görevden alınması, 18 Nisan saldırısı.",
              "28 Nisan ateş gemisi saldırısı ve Galata'nın rolü; yakalanan denizci sayısı ve batan gemi.",
              "Urban'ın hikâyesi (önce Bizans'a, sonra Fatih'e hizmet teklifi) ve topların ağırlığı, öküz sayısı.",
              "Kaynak atıfları: Nicolò Barbaro günlüğü ve Tursun Bey'in kuşatmada orduyla birlikte olduğu bilgisi; en az iki modern akademik kaynakla karşılaştırın ve videoda adlarını gösterin.",
              "Türkçe ifade: Gemilerin karadan yürütülmesi, yaygın kullanım olarak doğrulanmalı.",
            ]} />
        </Section>
        <Section heading="Shorts ve Reels için kesit önerisi">
          <NumberedList
            items={[
              "Kanca Shorts: satırlar 1 – 4 ve 11 – 12 (yaklaşık 45 sn), ses ve metin ekranda.",
              "Dikey harita Shorts: satır 12 – 15 harita ve rota animasyonu.",
              "Ders Shorts: satırlar 23 – 24, üç kartlı grafik.",
            ]}
          />
        </Section>
      </Section>

      <Section heading="Kaynaklar" id="kaynaklar">
        <Text>Tüm sayfalar 5 Aralık 2026'da (İstanbul saati) açıldı. Abone ve video sayıları, kanal sayfalarından aynı gün okundu; sayılar değişir. Kanal biçimi bilgisi "channeldb" ya da kanal açıklamasından geldiyse belirtildi, aksi halde doğrulanmadı.</Text>
        <LinkCards
          links={[
            { title: "YouTube Partner Program: genel bakış ve uygunluk", site: "YouTube Help", href: "https://support.google.com/youtube/answer/72851" },
            { title: "Genişletilmiş YouTube Partner Program (500 abone eşiği)", site: "YouTube Help", href: "https://support.google.com/youtube/answer/13429240?hl=en" },
            { title: "YouTube Partner Program kullanılabilirlik listesi", site: "YouTube Help", href: "https://support.google.com/youtube/answer/7101720?hl=en" },
            { title: "YouTube kanal para kazanma politikaları (inauthentic content)", site: "YouTube Help", href: "https://support.google.com/youtube/answer/1311392?hl=en" },
            { title: "Response to creator questions about YPP policies (July 2025)", site: "YouTube Community", href: "https://support.google.com/youtube/thread/356734251/response-to-creator-questions-about-ypp-policies-july-2025?hl=en-GB" },
            { title: "Which YouTube niche makes the most money in 2026", site: "AIR Media-Tech", href: "https://air.io/en/air-data-findings/which-youtube-niche-makes-the-most-money-in-2026-ranked-by-real-rpm-and-cpm" },
            { title: "YouTube RPM by niche and month (2026 data)", site: "ReachMath", href: "https://reachmath.com/data/youtube-rpm-by-niche/" },
            { title: "YouTube RPM by country (2026)", site: "Dynamoi", href: "https://dynamoi.com/data/youtube-adsense-rpm" },
            { title: "Turkey YouTube RPM (2026)", site: "Dynamoi", href: "https://dynamoi.com/data/youtube-adsense-rpm/tr" },
            { title: "YouTube RPM by country 2026", site: "RevenueLab", href: "https://www.revenuelab.fyi/youtube-rpm-by-country" },
            { title: "YouTube RPM in Turkey 2026", site: "TubeMind", href: "https://tubemind.io/youtube-rpm-in-turkey" },
            { title: "YouTube RPM by niche (US audience estimates)", site: "NicheRPM", href: "https://www.nicherpm.com/youtube-rpm-by-niche" },
            { title: "Uzay ve astronomi YouTube nişi", site: "ByNiche", href: "https://byniche.app/tr/niches/space" },
            { title: "YouTube clarifies its plan to demonetize spammy AI slop", site: "The Verge", href: "https://www.theverge.com/news/703772/youtube-monetization-policy-update-ai-spam" },
          ]}
        />
      </Section>
    </Page>
  );
}
