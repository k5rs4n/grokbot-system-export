import {
  Page,
  Section,
  Text,
  Callout,
  Table,
  Metrics,
  Properties,
  BulletList,
  NumberedList,
  Steps,
  CodeBlock,
  LinkCards,
  Diagram,
  TableOfContents,
} from "grok/canvas";

export default function App() {
  return (
    <Page
      title="X hesabı büyüme ve güven planı: AI for less"
      summary="OldLaikDays hesabını İngilizce, kaynaklı ve güvenilir bir 'daha ucuza AI' hesabına çevirme planı. Denetim, X'te para kazanmanın 5 Aralık 2026 itibarıyla doğrulanmış kuralları, içerik sistemi, örnek gönderiler ve onay kartlı bot tasarımı."
      width="column"
    >
      <TableOfContents
        items={[
          { label: "Kısa özet", id: "ozet" },
          { label: "Hesap denetimi", id: "denetim" },
          { label: "X'ten para kazanma: doğrulanan kurallar", id: "para" },
          { label: "Güvenilir AI hesapları neyle çalışıyor", id: "arastirma" },
          { label: "Konumlandırma ve biyografi", id: "konum" },
          { label: "İçerik sütunları", id: "sutun" },
          { label: "Haftalık takvim", id: "takvim" },
          { label: "Güven protokolü", id: "guven" },
          { label: "Takipçi tutma", id: "tutma" },
          { label: "Yanıt ve topluluk stratejisi", id: "yanit" },
          { label: "30/60/90 gün", id: "yol" },
          { label: "Para kazanma sırası", id: "sira" },
          { label: "Riskler", id: "risk" },
          { label: "KPI'lar", id: "kpi" },
          { label: "Örnek gönderiler ve thread", id: "ornek" },
          { label: "Bot tasarımı", id: "bot" },
          { label: "İlk hafta planı", id: "hafta" },
          { label: "Vermen gereken kararlar", id: "karar" },
          { label: "Kaynaklar", id: "kaynak" },
        ]}
      />

      <Section heading="Kısa özet" id="ozet">
        <Callout tone="warning" lead="Dürüst sonuç">
          X'ten ödeme almak için bugün çok uzaktayız: 500 doğrulanmış takipçi gerekiyor, sende 71 var. İlk aylarda gerçekçi gelir yolu X ödemesi değil; Ürün Atölyesi ürünleri, bülten ve ileride danışmanlık. Hiçbir gelir rakamı vaat etmiyorum.
        </Callout>
        <BulletList
          items={[
            "Hesap bugün bir AI hesabı değil: son 50 gönderinin 21'i repost, 27'si çoğunlukla tek kelimelik yanıt, yalnızca 2'si özgün.",
            "Creator Revenue Sharing 7 Eylül 2026'da bitti. Yerine Original Content Rewards geldi: Premium, 500 doğrulanmış takipçi ve 90 günde 500.000 doğrulanmış ana akış gösterimi.",
            "Türkiye program ülkeleri listesinde. Ödeme için ABD dışında Stripe ödeme hesabı isteniyor; Türkiye'den bunun işleyip işlemediği tek başına doğrulanamadı, test edilecek.",
            "Boşluk: 'ucuz/ücretsiz AI' gönderileri bol ama çoğu tarihsiz ve kaynaksız. Kaynaklı, tarihli, test edilmiş ve düzeltmeye açık bir hesap az.",
            "Elindeki avantaj: her gün doğrulanmış maliyet düşürme verisi üreten rapor ve panel. Bunu toplama değil, kendi testin ve yorumunla özgün içeriğe çevireceğiz.",
          ]}
        />
      </Section>

      <Section heading="Hesap denetimi" id="denetim" caption="Yalnızca okuma yapıldı; hiçbir şey değiştirilmedi. Tarih: 5 Aralık 2026, Europe/Istanbul.">
        <Metrics
          metrics={[
            { value: "259", label: "Takipçi", detail: "aktif 152, doğrulanmış 71" },
            { value: "4.995", label: "Takip edilen", detail: "takipçinin yaklaşık 19 katı" },
            { value: "567", label: "Toplam gönderi", detail: "7 medya, liste üyeliği 0" },
            { value: "17", label: "Medyan gösterim", detail: "özgün/yanıt, son 29 gönderi" },
          ]}
        />
        <Properties
          items={[
            { label: "Hesap", value: "@old_laik, 6 Ağustos 2023'te açıldı" },
            { label: "Abonelik", value: "Premium+ (mavi tik)" },
            { label: "Biyografi, web sitesi", value: "İkisi de boş" },
            { label: "Sabit gönderi", value: "Yok" },
            { label: "Taranan dönem", value: "17 Ocak – 19 Kasım 2026, son 50 gönderi" },
          ]}
        />
        <Table
          columns={["Tür", "Adet", "Gözlem"]}
          rows={[
            ["Repost", "21", "13 Türkçe, 8 İngilizce. Türkçe olanların 12'si haber/siyaset, İngilizce olanların çoğu 'AI ile para kazan' iddiaları"],
            ["Yanıt", "27", "23'ü üç kelime veya daha kısa; çoğu 'openclaw', 'LEADS', 'AGENCY', 'Mass' gibi tek kelime. Hediye/rehber ('yorum yap, DM at') gönderilerine verilmiş"],
            ["Özgün gönderi", "2", "Biri yalnızca link, biri Türkçe bir sendika yorumu"],
            ["Erişim (repost hariç 29 öğe)", "1.651 gösterim", "En iyisi 373, toplam 7 beğeni. Repostların gösterimi 0 görünür"],
          ]}
          align={["start", "end", "start"]}
        />
        <Text>Dil karışımı: dil etiketlerine göre 24 İngilizce, 18 Türkçe, geri kalanı tek kelimelik yanıtlar nedeniyle tanınamadı. Güven hedefi için en büyük sorun biçim: hesabın kendi sesi neredeyse hiç yok.</Text>
        <Table
          columns={["Grup", "Neden gözden geçirilmeli", "Örnek bağlantılar"]}
          rows={[
            ["1. Aşağılayıcı genelleme içeren repost (1)", "Bir etnik grubun kadınları hakkında aşağılayıcı bir genelleme içeriyor. İçerik standartları ve güven hedefi için en yüksek risk", "https://x.com/old_laik/status/2063869920899715307"],
            ["2. Doğrulanmamış gelir/atılım iddiaları (8 repost)", "'7 günde 113.000 $', '500.000 $/yıl', '6 milyon $ ARR' gibi kanıtsız rakamlar. 'Sallama bilgi yok' hedefiyle çelişir", "https://x.com/old_laik/status/2035715673066713094 · https://x.com/old_laik/status/2027843101717307588 · https://x.com/old_laik/status/2015707000647069869"],
            ["3. Haber ve siyaset repostları (12)", "Yeni niş AI olduğu için kitleyi karıştırır. Ayrıca iddia içeren haberler yanlış çıkarsa hesabın güvenini zedeler", "https://x.com/old_laik/status/2039631899472048616 · https://x.com/old_laik/status/2065361600286990809 · https://x.com/old_laik/status/2052645104347709515"],
            ["4. Anahtar kelime yanıtları (yaklaşık 23)", "Zararsız ama gürültü. Silmek şart değil; yenilerini yapma", "https://x.com/old_laik/status/2027839855724560685 · https://x.com/old_laik/status/2024574513434816930"],
            ["5. Partilere etiketli yanıt (1)", "Siyasi hesaplara etiketli, haber hesabına yanıt", "https://x.com/old_laik/status/2038865749809279365"],
          ]}
        />
        <Callout tone="warning" lead="Temizlik durumu, 5 Aralık 2026, 15:25 (Europe/Istanbul): 0 / 20 kaldırıldı">
          Onayın üzerine repostları geri almayı denemedim, çünkü bağlı X eklentisinde repost geri alma ve gönderi silme aracı yok (yalnızca okuma, gönderi oluşturma, beğeni/yer imi ve liste araçları var). Tarayıcıyla yapmam yasak olduğu için durdum. Hiçbir gönderi, repost, profil veya takip değişmedi. Aşağıdaki liste elle yapman için hazır.
        </Callout>
        <Text>Sayım düzeltmesi: 3. grup 12 değil 11 repost. Önceki sayı 1. gruptaki repostu da içeriyordu. Doğru toplam 20 (1 + 8 + 11). 12 Ekim tarihli yapay zekâ esprili repost (@bay_klinton) listede hiç yoktu ve dokunulmayacak.</Text>
        <Table
          columns={["Grup", "Repost (hesap, tarih)", "Bağlantı"]}
          rows={[
            ["1", "@TurkOrthodox, 8 Haz 2026", "https://x.com/old_laik/status/2063869920899715307"],
            ["2", "@alex_whedon, 6 May 2026", "https://x.com/old_laik/status/2051958138526478465"],
            ["2", "@codewithimanshu, 22 Mar 2026", "https://x.com/old_laik/status/2035715673066713094"],
            ["2", "@lukepierceops, 28 Şub 2026", "https://x.com/old_laik/status/2027843101717307588"],
            ["2", "@codewithimanshu, 28 Şub 2026", "https://x.com/old_laik/status/2027839825181553133"],
            ["2", "@codewithimanshu, 28 Şub 2026", "https://x.com/old_laik/status/2027836434116190375"],
            ["2", "@ElsaSofia__AI, 26 Oca 2026", "https://x.com/old_laik/status/2015707226493653189"],
            ["2", "@ElsaSofia__AI, 26 Oca 2026", "https://x.com/old_laik/status/2015707000647069869"],
            ["2", "@higgsfield_ai, 25 Oca 2026", "https://x.com/old_laik/status/2015347243079905507"],
            ["3", "@bpthaber, 5 Eyl 2026", "https://x.com/old_laik/status/2096137880640827708"],
            ["3", "@TurkcuPaylasim, 12 Haz 2026", "https://x.com/old_laik/status/2065361600286990809"],
            ["3", "@ekomentalityyy, 22 May 2026", "https://x.com/old_laik/status/2057809226550894775"],
            ["3", "@yirmiucderece, 8 May 2026", "https://x.com/old_laik/status/2052645104347709515"],
            ["3", "@DogruTimucin, 2 Nis 2026", "https://x.com/old_laik/status/2039683232245973497"],
            ["3", "@Musaozsoy, 2 Nis 2026", "https://x.com/old_laik/status/2039635534142677293"],
            ["3", "@tuketicideney, 2 Nis 2026", "https://x.com/old_laik/status/2039631899472048616"],
            ["3", "@asayisberkemal0, 2 Nis 2026", "https://x.com/old_laik/status/2039630071665774782"],
            ["3", "@TwiterSonDakika, 2 Nis 2026", "https://x.com/old_laik/status/2039628843367973189"],
            ["3", "@haskologlu, 23 Şub 2026", "https://x.com/old_laik/status/2025840044380962851"],
            ["3", "@solcugazete60, 25 Oca 2026", "https://x.com/old_laik/status/2015437607748911126"],
          ]}
        />
        <Text>Elle geri alma: gönderiyi aç, yeşil repost simgesine dokun, 'Repostu geri al' seç. Önerim yine önce 1. grup. Silmek geçmiş ihlal kaydını değiştirmez, yalnızca profilin ilk izlenimini düzeltir. Taranan pencere son 50 gönderiydi; daha eski repostlar bu listede yok.</Text>
        <Callout tone="info" lead="Takip sayısı">
          4.995 takip karşısında 259 takipçi, güven sinyali olarak zayıf. X'in takip sınırı 5.000 (üstü için hesap bazlı oran uygulanıyor, ikincil kaynaklara göre; X'in resmi sayfası bu oturumda açılmadı). Temizliği elle, küçük partilerle yap: toplu otomatik takibi bırakma X kurallarında 'follow churn' ve 'indiscriminate following' olarak yasak. Ben takip listene dokunmuyorum.
        </Callout>
      </Section>

      <Section heading="X'ten para kazanma: doğrulanan kurallar" id="para" caption="Kontrol: 5 Aralık 2026. help.x.com bu araca 403 verdi; Original Content Rewards sayfasını aynı gün alınmış Internet Archive kopyasından okudum.">
        <Callout tone="warning" lead="Eski bilgi geçersiz">
          Creator Revenue Sharing'e 7 Ağustos 2026'dan beri yeni kayıt alınmıyor ve program 7 Eylül 2026'da bitti. '5 milyon gösterim + 500 doğrulanmış takipçi' kuralı artık yeni başvuranlar için geçerli değil.
        </Callout>
        <Table
          columns={["Program", "Şartlar", "Senin durumun"]}
          rows={[
            ["Original Content Rewards (resmi)", "Aktif Premium/Premium+; en az 500 doğrulanmış takipçi; son 90 günde doğrulanmış kullanıcılardan en az 500.000 ana akış gösterimi (yanıtlar hariç); 18+; hesap standardı; ülke listesinde olmak (Türkiye listede). Başvuru 3 iş gününde sonuçlanır; ret sonrası 42 gün bekleme", "Premium+ var. Doğrulanmış takipçi 71/500. Gösterim durumu Creator Studio > Original Content Rewards'ta görünür; API ile okuyamadım"],
            ["Creator Subscriptions (ikincil kaynak)", "2.000 doğrulanmış (Premium) takipçi, 3 ayda 5 milyon organik gösterim, hesap 3 ay+, profil tam, e-posta ve 2FA, kimlik doğrulama. Resmi sayfa açılmadı; iki bağımsız özet aynı şartları yazıyor", "Çok uzak. Creator Studio'daki durum belirleyici"],
          ]}
        />
        <Text>Ödeme kuralları (resmi sayfa, 5 Aralık kopyası): iki haftada bir ödeme, minimum 30 $. ABD kullanıcıları X Money ile, ABD dışındakiler Stripe ödeme hesabı bağlayıp Stripe kimlik doğrulamasından geçerek alıyor.</Text>
        <Table
          columns={["Ödül dışı kalan içerik", "Bizim için anlamı"]}
          rows={[
            ["Toplama (aggregated) içerik: başkalarının işini kendi katkın olmadan derlemek", "Günlük raporu olduğu gibi paylaşmak ödül dışı. Her gönderiye kendi testin, hesabın veya yorumun girmeli"],
            ["Yalnızca para kazanma koçluğu/tartışması", "Hesap 'AI ile para kazan' hesabı olamaz"],
            ["Otomatik araçlarla oluşturulan veya paylaşılan içerik", "Botun doğrudan yayınlaması riskli. 'Kararlar' bölümüne bak"],
            ["Yanıltıcı içerik ve yardımcı Topluluk Notu alan gönderiler", "Güven protokolünün zorunlu olma nedeni"],
            ["Tekrar tekrar beğeni, yanıt, takip, repost isteme", "Etkileşim tuzağı yok"],
          ]}
        />
        <Section heading="Türkiye ve ödeme: ne biliyoruz, ne bilmiyoruz">
          <BulletList
            items={[
              "Stripe'ın ödeme kabul eden işletme listesinde Türkiye yok (stripe.com/global). Türkiye'de kurulu bir işletme Stripe ile tahsilat hesabı açamaz.",
              "Ama sadece para alan 'Connect Express' hesapları daha çok ülkeyi kapsıyor: Polar'ın belgeleri Türkiye'yi bu ödeme ülkeleri arasında listeliyor. X'in Creator Studio'da istediği Stripe hesabının bu türde olup olmadığını doğrulayamadım.",
              "Önceki 'Stripe'ta Türkiye yok, ödeme alınamaz' sonucum bu yüzden kesin değil. Test: uygunluk gelince Creator Studio'daki ödeme adımına Türkiye bilgisiyle ilerle; hesap oluşturamıyorsan X desteğine (@Premium) sor.",
              "B planı: ABD LLC + EIN + ABD bankası ile ABD Stripe hesabı. Bağımsız kaynaklara göre mümkün (pasaport, adres, banka gerekir), ama kuruluş maliyeti, vergi ve uyum yükü getirir. Karar vermeden mali müşavire danış.",
              "X Money: resmi sayfada ABD kullanıcıları için. Türkiye için duyuru görmedim.",
            ]}
          />
        </Section>
        <Section heading="Diğer gelir yolları">
          <Table
            columns={["Yol", "Doğrulanan", "Not"]}
            rows={[
              ["Dijital ürün (Ürün Atölyesi)", "Gumroad, Türkiye'ye TRY banka ödemesi yapıyor; ödeme için 100 $ minimum bakiye", "Shopier ve Etsy ödeme şartları ayrıca doğrulanacak"],
              ["Merchant of record: Polar", "Ödeme ülkeleri listesinde Türkiye var (Stripe Connect Express ile)", "Kullanım şartlarını başvurmadan oku"],
              ["Bülten", "Bu oturumda doğrulanmadı", "Platform seçerken Türkiye'ye ödeme desteğini ilk bak"],
              ["Sponsorluk ve danışmanlık", "Kitle oluşmadan yok", "Rakam vermiyorum"],
              ["Affiliate bağlantılar", "ABD FTC kuralı 16 CFR 255.5: karşılık alıyorsan açık ve net belirt", "Türkiye reklam kuralları için mali müşavir/avukat. Her gönderide 'affiliate' ibaresi"],
            ]}
          />
          <Text>Ürün satışı gelirinin Türkiye'de vergilendirilmesi (GVK 20/B istisnası dahil) ayrı bir konu; satışa başlamadan mali müşavirle konuş.</Text>
        </Section>
      </Section>

      <Section heading="Güvenilir AI hesapları neyle çalışıyor" id="arastirma">
        <Text>Açık kaynak For You algoritması (xai-org/x-algorithm README'si) ve niş içinde 8 hesabın halka açık gönderileri. Gözlem sınırı: tek arama, Kasım sonu–Aralık başı, beğeni filtresi var; takipçi büyüklüğü sonucu etkiler, nedensellik iddia etmiyorum.</Text>
        <BulletList
          items={[
            "Skor, modelin tahmin ettiği eylem olasılıklarının ağırlıklı toplamı. Olumlu: beğeni, yanıt, repost, alıntı, paylaşım, bekleme (dwell), tıklama, yazarı takip. Olumsuz: ilgilenmiyorum, sustur, engelle, şikayet.",
            "README, ağırlıkların ham sayıları değil tahmin olasılıklarını ölçeklediğini vurguluyor. 'Bir şikayet 468 beğeniyi siler' gibi yorumlar yanlış.",
            "Takip edilmeyen hesaplardan gelen gönderiler ve takip edilenlerin yanıt/repostları çarpanla düşürülüyor. Repost ağırlıklı hesap dezavantajlı.",
            "Yazar çeşitliliği: aynı yazarın aynı akıştaki her ek gönderisi azalan çarpanla çarpılıyor. Arka arkaya 10 gönderi yerine güne yay.",
            "Yeni yazar desteği: gösterimi eşiğin altındaki yazarların gönderileri yukarı çekiliyor. İlk gönderilerin kalitesi önemli.",
            "48 saatten eski gönderiler For You adayı değil (AgeFilter). Kalıcı değer profil, sabit gönderi, yer imi ve bülten ile taşınmalı.",
          ]}
        />
        <Table
          columns={["Hesap", "Takipçi", "Gözlenen biçim", "Örnek"]}
          rows={[
            ["@simonw", "265 bin", "Kendi yaptığı iş + notlarına link; AI yardımını açıkça yazıyor ('with a lot of help from...')", "https://x.com/i/status/2125007029442114041"],
            ["@itsPaulAi", "220 bin", "Fayda odaklı 'hatırlatma' + GitHub bağlantısı; en yüksek yer imi (1.832)", "https://x.com/i/status/2126322133345153535"],
            ["@minchoi", "393 bin", "Sonucu ilk satırda veren demo, '10 örnek' + video; en yüksek erişim (yaklaşık 121 bin gösterim)", "https://x.com/i/status/2127976469821579632"],
            ["@omarsar0", "333 bin", "Makale ve araştırma yorumu, uzun metin; yüksek yer imi (519)", "https://x.com/i/status/2128235639829045605"],
            ["@svpino", "457 bin", "Tek başlık + kısa açıklama; yeni model/araç özetleri", "https://x.com/i/status/2128162626215854275"],
            ["@rowancheung", "608 bin", "Bülten kurucusu. 'AI gürültüsü X'te en kötü seviyede mi?' diye soruyor", "https://x.com/i/status/2128164082276876343"],
            ["@ridark_eth", "16 bin", "Ucuzlatma niş: '10 repo faturayı düşürür'; 105 beğeni, 73 yer imi", "https://x.com/ridark_eth/status/2128565398190559668"],
            ["@calbuldelis69", "3,9 bin", "'Ücretsiz API'ler inceliyor' + sayılı liste; 218 beğeni, 133 yer imi", "https://x.com/calbuldelis69/status/2122973915526132193"],
          ]}
        />
        <Callout tone="info" lead="Sahipleneceğin boşluk">
          Aynı aramada 'ücretsiz AI' gönderilerinin çoğu sirenli emojiyle başlıyor, tarih vermiyor ve kaynak göstermiyor. Biri 'bu gece bitiyor' diyor, bir başkası '34 sağlayıcı tek ücretsiz API' diyor ve her ikisi de on binler değil yüzlerce gösterim alıyor. Rowan Cheung'un kendi gönderisi de gürültüden şikayet ediyor. Kaynaklı, tarihli, 'checked' damgalı ve düzeltmeye açık bir 'AI for less' hesabı bu alanda net bir ayrım yaratır.
        </Callout>
        <Text>@simonw'un 25 Kasım'da 'tepki botlarının ne kadarı...' diye alay ettiği gönderi (https://x.com/i/status/2125619997796123135) ve 'Your post caught my eye' e-postalarının 'iç karartıcı' olduğunu yazdığı gönderi (680 beğeni) otomatik yanıtın bu kitlede nasıl karşılandığını gösteriyor.</Text>
      </Section>

      <Section heading="Konumlandırma ve biyografi" id="konum">
        <Text>Önerilen konum: AI for less. Fiyat, limit ve ücretsiz katman iddialarını resmi sayfadan kontrol edip tarihiyle paylaşan, test edebildiğini test eden hesap. Politika, haber ve para kazanma koçluğu yok. Biyografi seçenekleri (160 karakter altı):</Text>
        <CodeBlock>{"A) AI for less: verified free tiers, hidden repos and CLI tips for builders. Every claim sourced and dated. Corrections pinned. Istanbul."}</CodeBlock>
        <CodeBlock>{"B) Cutting your AI bill without cutting quality. Sourced, dated, tested where I can. Opinions labeled. Building from Istanbul."}</CodeBlock>
        <CodeBlock>{"C) Practical AI on a budget. I check the pricing pages so you don't have to. Free tiers · repos · CLI tips. Corrections welcome."}</CodeBlock>
        <Text>Sabit gönderi: aşağıdaki 5. örnek ('How this account works'). Web sitesi alanı: ürün veya bülten sayfası. Görünen ad kararı 'Kararlar' bölümünde.</Text>
      </Section>

      <Section heading="İçerik sütunları" id="sutun">
        <Table
          columns={["Sütun", "Biçim", "Örnek", "Pay"]}
          rows={[
            ["1. Doğrulanmış ücretsiz ve ucuz", "Kısa gönderi: teklif, limit, bitiş, kaynak, 'checked' tarihi", "Perplexity Orchestrator'da iki model 15 Aralık'a kadar 0 $", "30%"],
            ["2. Gizli repo incelemesi", "Repo ne yapar, lisans, yıldız, ne kadar tasarruf (yazar iddiası ayrı etiket), bir uyarı", "Token'ı kısan bir CLI vekilinin senin ölçümünle karşılaştırması", "25%"],
            ["3. CLI ve maliyet ipuçları", "Ekran görüntülü kısa ipucu; haftada bir thread", "/usage, /context, /compact ile kota denetimi", "20%"],
            ["4. İddia kontrolü ve fiyat değişimi", "Viral bir 'ücretsiz' iddiasını kaynağıyla doğrula veya çürüt; kişiyi değil iddiayı hedefle", "Bir ücretsiz katmanın kaldırılması; 'sınırsız' iddiasının resmi sayfada olmaması", "15%"],
            ["5. Yapım günlüğü", "Kendi botlarınla $0'a yaptığın şeyler, gerçek loglarla", "Günlük raporun nasıl doğrulandığı", "10%"],
          ]}
          align={["start", "start", "start", "end"]}
        />
      </Section>

      <Section heading="Haftalık takvim" id="takvim" caption="Saatler Europe/Istanbul (UTC+3). Önerilen pencere 18:30–20:30: ABD Doğu 10:30–12:30, Avrupa akşamı. Bu bir hipotez; 4 hafta test edip ayarlanır.">
        <Table
          columns={["Gün", "Gönderi", "Kaynak"]}
          rows={[
            ["Pazartesi", "Doğrulanmış ücretsiz/ucuz teklif (sütun 1) + 1 CLI ipucu", "Günlük rapor, 'Doğrulandı' kayıtlar"],
            ["Salı", "Repo incelemesi (sütun 2)", "Repo panelinden + senin denemen"],
            ["Çarşamba", "Haftanın thread'i: maliyet analizi (sütun 3)", "Resmi fiyat sayfaları"],
            ["Perşembe", "Denediğim araç: kısa ekran kaydı veya ekran görüntüsü", "Senin testin"],
            ["Cuma", "İddia kontrolü veya fiyat değişimi uyarısı (sütun 4)", "Uyarılar sekmesi"],
            ["Cumartesi", "Okur sorusu veya haftalık özet; hafif gün", "Yanıtlar"],
            ["Pazar", "Düzeltme günlüğü + gelecek haftanın fikirleri; gönderi zorunlu değil", "Haftalık inceleme"],
          ]}
        />
        <Text>Günde 1–2 özgün gönderi ve 15–20 dakikalık elle yanıt oturumu. Sayıyı X belirlemiyor; kalite önce, 4 hafta ölçüp ayarla.</Text>
      </Section>

      <Section heading="Güven protokolü" id="guven">
        <NumberedList
          items={[
            "Birincil kaynak: fiyat ve limit iddiası için resmi fiyat veya dokümantasyon sayfası. Bir gönderi tek başına kaynak olamaz.",
            "Her gönderide 'Checked: tarih'. Süreli tekliflerde bitiş tarihi de yazılır; bitince eski gönderiye 'Expired' yanıtı atılır.",
            "Test edildiyse 'Tested', edilmediyse 'Not tested'. Üreticinin kendi rakamı 'vendor claim' diye etiketlenir.",
            "Görüş 'My take' ile başlar; olgu ve yorum karışmaz.",
            "Etkileşim tuzağı yok: 'beğen/RT/yorum yaz, rehberi DM'le' kalıbı bırakılır. X bunu ödül şartlarında da yasaklıyor.",
            "AI açıklaması: biyografide veya sabit gönderide 'AI helps me draft, I check and approve every post'. AI üretimi görsel ve video etiketlenir.",
            "Düzeltme politikası: hata fark edilince 24 saat içinde yanıt olarak düzeltme, sabitleme ve haftalık düzeltme günlüğü. Küçük hatada ilk 1 saatte gönderi düzenlenebilir.",
            "Affiliate bağlantı varsa gönderide açık ve net belirtilir.",
          ]}
        />
        <Table
          columns={["İddia türü", "En az kanıt", "Etiket"]}
          rows={[
            ["Fiyat, limit, ücretsiz katman", "Resmi sayfa, açılma tarihi", "Checked + tarih"],
            ["'Şu kadar tasarruf ettirir'", "Kendi ölçümün ya da yazarın yöntemi", "Tested veya vendor claim"],
            ["Repo özelliği", "Repo, lisans, son commit, mümkünse çalıştırma", "Tested / Not tested"],
            ["Duyum, sızıntı, viral iddia", "Resmi doğrulama yoksa paylaşma", "Paylaşılmaz"],
          ]}
        />
      </Section>

      <Section heading="Takipçi tutma" id="tutma">
        <BulletList
          items={[
            "Vaadi net tut: her gönderi 'daha ucuza ne yapabilirim' sorusuna cevap versin. Konu dışına çıkma.",
            "Yer imi değeri üret: fayda gönderilerinde yer imi sayısı beğeniden yüksek (örnekler tablosunda). Hepsini kaydetmeye değer yap.",
            "Abartı başlık yok: başlıktaki rakam gönderide kaynaklı olmalı. Susturma, engelleme ve şikayet algoritmada olumsuz sinyal.",
            "Seri adları ve sabit günler: 'Free this week', 'Repo teardown', 'Claim check'.",
            "Süreli gönderilere bitiş yanıtı yaz; güvenilirlik birikir.",
            "Bülten: 48 saatten eski gönderi akışta kaybolur; kalıcı değer için haftalık özet.",
            "Toplu unfollow, takip-karşılık ve etkileşim grubu yok. Takipçi kaybını haftalık say, nedenini içerik bazında oku.",
          ]}
        />
      </Section>

      <Section heading="Yanıt ve topluluk stratejisi" id="yanit">
        <BulletList
          items={[
            "Günde 5–10 elle yazılmış yanıt, niş hesapların gönderilerine: kaynak, rakam veya karşı örnek ekle. 'Harika!' yok.",
            "Yanıtta reklam yok. Bağlantı yalnızca soruyu doğrudan cevaplıyorsa.",
            "Düzeltme istenen yerde teşekkür et, düzelt, sabitle.",
            "Hedef: 20–30 hesaplık kendi izleme listen (özel). Ben listeye dokunmuyorum; sen oluşturursan okurum.",
            "Otomatik yanıt, otomatik beğeni, otomatik takip yok. X, anahtar kelimeyle gelen otomatik yanıtı yasaklıyor; AI yanıt botu için X'in yazılı onayını şart koşuyor (ikincil kaynak özeti).",
            "Yanıtlar Original Content Rewards gösterim sayısına girmiyor; amaç takipçi ve ilişki kurmak.",
            "X Toplulukları'na elle bak; bu oturumda tarama yapmadım.",
          ]}
        />
      </Section>

      <Section heading="30/60/90 gün" id="yol" caption="Gerçekçi hedefler süreç hedefleridir. Takipçi ve gelir için garanti sayı vermiyorum.">
        <Table
          columns={["Dönem", "Süreç hedefi", "Karar kapısı"]}
          rows={[
            ["1–30 gün (7 Ara – 6 Oca)", "Profil düzeltilir, eski gönderi temizliği, 5 sütunun hepsinden en az 3 gönderi, 4 thread, %100 kaynaklı, günlük elle yanıt", "Haftalık medyan gösterim ve yer imi oranı ölçülür; 4 hafta üst üste artmıyorsa biçim değişir"],
            ["31–60 gün (7 Oca – 5 Şub)", "Sabit seriler oturur, bülten ve Ürün Atölyesi bağlantısı eklenir, gönderi saati testi", "Creator Studio'da OCR uygunluk durumunu kontrol et; doğrulanmış takipçi ve gösterim gidişatına bak"],
            ["61–90 gün (6 Şub – 7 Mar)", "En iyi 2 sütuna ağırlık, ilk iş birliği veya danışmanlık talebi toplama, ödeme hattı testi (Stripe/Türkiye)", "OCR eşiği makul uzaklıktaysa başvur; değilse ürün ve bülten gelirine odaklan, ABD LLC kararını yalnızca X geliri makulse ver"],
          ]}
        />
      </Section>

      <Section heading="Para kazanma sırası" id="sira">
        <Steps
          steps={[
            { title: "1. Güven ve kitle (0–90 gün)", detail: "Para yok. Amaç doğrulanmış takipçi ve sabit okuyucu." },
            { title: "2. Ürün ve bülten (30. günden itibaren)", detail: "Ürün Atölyesi'nin AI maliyet kılavuzu ve şablonları; Gumroad TRY ödeme yolunu kullanır. Onaylamadan hiçbir şey yayınlanmaz." },
            { title: "3. X ödül başvurusu (kapı geçilince)", detail: "500 doğrulanmış takipçi ve 500.000 doğrulanmış gösterim. Ödeme hattını erken test et." },
            { title: "4. Sponsorluk, danışmanlık, affiliate", detail: "Kitle oluşunca, her zaman açıklamayla. Rakam vaat edilmez." },
          ]}
        />
      </Section>

      <Section heading="Riskler" id="risk">
        <Table
          columns={["Risk", "Kural veya kanıt", "Önlem"]}
          rows={[
            ["Otomasyon ihlali", "X'in platform manipülasyon kuralı: yetkisiz otomasyon, toplu/duplicate içerik, anahtar kelimeyle toplu yanıt yasak; AI yanıt botu için yazılı onay (ikincil özet)", "Otomatik yanıt, takip, beğeni yok. Yalnızca taslak ve onay kartı"],
            ["Sahte etkileşim", "Etkileşim değişimi, takip-bırak (follow churn), etkileşim grupları yasak", "Etkileşim grubu ve takip-bırak yok; temizlik elle"],
            ["OCR 'otomatik araçla paylaşılan içerik' dışlaması", "OCR sayfası: otomatik araçlarla oluşturulan veya paylaşılan içerik ödül dışı. 'Otomatik' tanımı verilmemiş", "Resmi tanım için @Premium'a sor; riski bilerek taslakları elle düzenleyip kendin yayınla. 'Kararlar'a bak"],
            ["Toplama (aggregated) içerik", "Katkısız derleme ödül dışı", "Her gönderiye kendi test veya yorumunu ekle"],
            ["Yanlış bilgi", "Yanıltıcı içerik ve Topluluk Notu ödül dışı", "Güven protokolü; yayın öncesi kaynak yeniden açılır"],
            ["Eski gönderiler", "Düzenli ihlal geçmişi başvuruyu engeller", "1. ve 2. grup temizlik"],
            ["Süreli teklif bitmiş olabilir", "Fiyat ve ücretsiz katmanlar sık değişiyor", "Yayından hemen önce yeniden doğrulama, bitiş tarihi gönderide"],
          ]}
        />
      </Section>

      <Section heading="KPI'lar" id="kpi">
        <Table
          columns={["Ölçü", "Neden", "Bugün"]}
          rows={[
            ["Doğrulanmış takipçi", "OCR kapısı 500, Subscriptions 2.000", "71"],
            ["Özgün gönderi başına medyan gösterim", "Erişim sağlığı", "17 (son 29 öğe, özgün+yanıt)"],
            ["Yer imi / gösterim", "Faydalılık sinyali", "Ölçülmedi"],
            ["Kaynaklı gönderi oranı", "Güven; hedef %100", "Başlangıç yok"],
            ["Düzeltme sayısı ve düzeltme süresi", "Hata olursa ne kadar hızlı çözdüğün", "Başlangıç yok"],
            ["Profil ziyareti → takip", "Konumlandırma testi", "Ölçülmedi"],
            ["Bülten abonesi, ürün tıklaması (UTM)", "X dışı gelir", "Başlangıç yok"],
          ]}
        />
        <Text>Haftalık inceleme kendi gönderilerinin gösterim ve yer imlerini okur. Gizli (non-public) metrikleri API'den alabileceğimi ilk koşuda doğrulayacağım; bugün yalnızca halka açık sayıları okudum.</Text>
      </Section>

      <Section heading="Örnek gönderiler ve thread" id="ornek">
        <Text>Hepsi bu oturumda açtığım kaynaklara dayanıyor ve 280 karakterin altında. Yayından hemen önce yeniden kontrol edilir; özellikle 15 Aralık'ta biten teklif. Taslaktır, onayın olmadan paylaşılmaz.</Text>
        <Text>1. Doğrulanmış ücretsiz teklif. Kaynak: Perplexity Orchestrator modeller sayfası, 5 Aralık'ta açıldı.</Text>
        <CodeBlock>{"Free until Dec 15, 2026: Perplexity's Orchestrator API lists perplexity/deepseek-v4.1-flash and perplexity/glm-5.3-flash at $0.00 per 1M input, output and cache-read tokens. Token limits apply.\n\nSource: docs.perplexity.ai/docs/orchestrator/models\nChecked: Dec 5, 2026"}</CodeBlock>
        <Text>2. Ücretsiz katman. Kaynak: Exa fiyat sayfası, 5 Aralık.</Text>
        <CodeBlock>{"Exa's free Starter plan: $10 in credits at signup (up to 2,500 Lite searches), the free balance resets to $10 on the 1st of each month, no payment method required.\n\nMy take: enough to give an agent web search at $0.\n\nSource: exa.ai/pricing\nChecked: Dec 5, 2026"}</CodeBlock>
        <Text>3. CLI ipucu. Kaynak: Claude Code komut referansı, 5 Aralık.</Text>
        <CodeBlock>{"Three Claude Code commands to check before you blame the model:\n\n/usage: session cost, plan limits, activity (/cost and /stats are aliases)\n/context: what is filling the window\n/compact: summarize to free space\n\nSource: code.claude.com/docs/en/commands\nChecked: Dec 5, 2026"}</CodeBlock>
        <Text>4. Algoritma notu. Kaynak: xai-org/x-algorithm README.</Text>
        <CodeBlock>{"X's For You ranking code is open source (github.com/xai-org/x-algorithm).\n\nA transformer predicts how likely a viewer is to like, reply, share, dwell, mute, block or report each post. Score = weighted sum of those predictions.\n\nWeights scale predicted probabilities, not raw counts (README)."}</CodeBlock>
        <Text>5. Sabit gönderi: hesabın çalışma şekli.</Text>
        <CodeBlock>{"How this account works:\n\n1. Every claim links a primary source.\n2. Every post shows the date I checked it.\n3. Opinions start with \"My take\".\n4. If I'm wrong, I fix it in the replies and pin the correction.\n5. No engagement bait.\n\nAI helps me draft. I check and approve every post."}</CodeBlock>
        <Section heading="Thread (6 gönderi): AI faturası nereye gidiyor">
          <Text>Rakamlar Perplexity Orchestrator sayfasındaki liste fiyatlarıdır (5 Aralık). Oranlar buradan hesaplandı: 8/0,10 = 80, 40/0,50 = 80, 4,00/0,20 = 20, 2,00/0,10 = 20. Kalite karşılaştırması değildir.</Text>
          <CodeBlock>{"1/ Your AI coding bill comes down to three decisions: which model, how much context you resend, and whether it hits the cache.\n\nHere are real list prices (Perplexity Orchestrator API docs, checked Dec 5, 2026). Thread:"}</CodeBlock>
          <CodeBlock>{"2/ Model choice. Per 1M tokens, input / output:\n\nclaude-fable-5-2: $8 / $40\nclaude-opus-5-5: $4 / $20\nclaude-sonnet-5-5: $2 / $10\nclaude-haiku-5-5: $0.10 / $0.50 (up to 100k context)\n\nThat is an 80x gap inside one vendor's lineup."}</CodeBlock>
          <CodeBlock>{"3/ Cache reads. Same page:\n\nopus-5-5: $4.00 input vs $0.20 cache read (20x cheaper)\nsonnet-5-5: $2.00 vs $0.10 (20x)\n\nMy take: if your agent resends a long prefix every turn, cache hits can matter more than the headline price."}</CodeBlock>
          <CodeBlock>{"4/ Context you resend. In Claude Code:\n\n/context shows what fills the window\n/compact summarizes the chat to free space\n/usage shows session cost and plan limits\n\nSource: code.claude.com/docs/en/commands"}</CodeBlock>
          <CodeBlock>{"5/ Free right now: perplexity/deepseek-v4.1-flash and perplexity/glm-5.3-flash are $0.00 per 1M tokens until Dec 15, 2026 (token limits apply).\n\nMy take: good for tests and cheap sub-tasks. Promos end, so don't build production on them."}</CodeBlock>
          <CodeBlock>{"6/ These are list prices, not quality benchmarks. Cheaper only counts if the output is good enough.\n\nMy take: expensive model for planning and review, cheap one for bulk edits. Measure before trusting any \"90% cheaper\" claim, mine included.\n\nWrong number? Reply and I'll pin the fix."}</CodeBlock>
        </Section>
      </Section>

      <Section heading="Bot tasarımı" id="bot" caption="Henüz kurulmadı. Onayını alınca ayrı bir ajan olarak kurulacak.">
        <Diagram
          direction="horizontal"
          nodes={[
            { id: "digest", label: "Günlük rapor", detail: "18:00, yalnızca Doğrulandı kayıtlar", kind: "box" },
            { id: "draft", label: "Taslak yazar", detail: "İngilizce metin, kaynak, checked tarihi", kind: "box" },
            { id: "verify", label: "Doğrulayıcı", detail: "Kaynağı yeniden açar", kind: "decision" },
            { id: "card", label: "Onay kartı", detail: "Tam metin, create_posts", kind: "box" },
            { id: "you", label: "Sen", detail: "Onayla, düzenle, reddet", kind: "person" },
            { id: "posted", label: "Yayın ve kayıt", kind: "terminal" },
            { id: "review", label: "Haftalık inceleme", detail: "Metrikler, düzeltmeler", kind: "box" },
            { id: "queue", label: "Fikir kuyruğu", detail: "Sonraki haftanın konuları", kind: "box" },
          ]}
          edges={[
            { from: "digest", to: "draft" },
            { from: "draft", to: "verify" },
            { from: "verify", to: "card", label: "geçerse" },
            { from: "card", to: "you" },
            { from: "you", to: "posted", label: "onay" },
            { from: "posted", to: "review" },
            { from: "review", to: "queue" },
            { from: "queue", to: "draft" },
          ]}
        />
        <BulletList
          items={[
            "Günde en fazla 3 taslak. Hepsi için kaynak bağlantısı, checked tarihi ve doğrulama notu eklenir.",
            "Doğrulama durumu 'Doğrulandı' olmayan kayıt taslağa girmez. Süreli teklif yayından önce yeniden açılır.",
            "Yayın yalnızca senin onayladığın tam metinle yapılır. Her düzenleme yeni onay ister.",
            "Otomatik yanıt, takip, beğeni, DM yok. Hesapta takip veya liste değişikliği yapılmaz.",
            "Haftalık analiz: gösterim, yer imi, en iyi ve en kötü gönderi, düzeltme günlüğü, bir sonraki hafta için 3 öneri.",
            "Fikir kuyruğu: panel ve günlük rapordan gelen adaylar, sütuna ve riskine göre etiketli.",
          ]}
        />
      </Section>

      <Section heading="İlk hafta planı" id="hafta" caption="7–13 Aralık 2026">
        <Steps
          steps={[
            { title: "Pazartesi: kararlar ve profil", detail: "Aşağıdaki kararları ver. Biyografi, web sitesi ve sabit gönderiyi seçilen metinle düzenle. Creator Studio'da OCR uygunluk ve ödeme adımını kontrol et." },
            { title: "Salı: temizlik", detail: "1. gruptaki repostu kaldır; 2. grubu gözden geçir. Takip temizliğini elle, küçük bir partiyle başlat." },
            { title: "Çarşamba: bot kurulumu", detail: "Onay verirsen taslak yazar ve doğrulayıcıyı kurarım; ilk üç taslak onay kartı olarak gelir." },
            { title: "Perşembe: ilk üç gönderi", detail: "Örnek 1, 3 ve 5'i yeniden doğrulayıp onayına sunarım. Sabit gönderi 5." },
            { title: "Cuma: ilk iddia kontrolü", detail: "Panelde 'Doğrulanmadı' işaretli bir viral iddiayı kaynağıyla ele alan bir gönderi." },
            { title: "Cumartesi: thread", detail: "Yukarıdaki 6 gönderilik thread, yayından önce rakamları yeniden kontrol ederek." },
            { title: "Pazar: ilk haftalık inceleme", detail: "Gösterim, yer imi, düzeltmeler; ikinci hafta için sütun payları ayarlanır." },
          ]}
        />
      </Section>

      <Section heading="Vermen gereken kararlar" id="karar">
        <Table
          columns={["Karar", "Seçenekler", "Önerim"]}
          rows={[
            ["Yayın yöntemi", "Bot onay kartından yayınlasın (create_posts) veya taslağı kendin X uygulamasından yayınla", "OCR 'otomatik araçla paylaşılan içerik' dışlaması belirsiz. Başlangıçta taslağı düzenleyip kendin yayınla; netleşince kartlara geç"],
            ["Hesap kimliği", "@old_laik'i koru, görünen adı değiştir; veya yeni hesap", "Aynı hesabı koru (Premium+ ve 71 doğrulanmış takipçi var); görünen adı konuma uygun yap"],
            ["Eski gönderiler", "1. ve 2. grubu sil; 3. grubu sil/bırak; 4. ve 5. grubu bırak", "1. ve 2. grubu sil"],
            ["Takip temizliği", "Elle, küçük partilerle; veya dokunma", "Elle, hafta başına 100–200 civarı, alakasızlardan başla"],
            ["Biyografi", "A, B veya C", "A"],
            ["Yüz ve kimlik", "Gerçek adınla veya takma adla", "Güven için tutarlı bir kimlik; kararı sen ver"],
            ["AI açıklaması", "Bio'da veya sabit gönderide açıkla; yalnızca yayınlanan medyada etiketle", "Sabit gönderide açıkla (5. örnek)"],
            ["Gelir önceliği", "Ürün, bülten, X ödülü", "Önce ürün ve bülten; X ödülü kapı geçilince"],
            ["ABD LLC ve Stripe", "Şimdi araştır, X ödülü kapısına yaklaşınca araştır, hiç yapma", "Kapıya yaklaşınca; önce Creator Studio ödeme adımını test et"],
            ["Bot kurulumu", "Taslak yazar + doğrulayıcı + haftalık inceleme kur; veya yalnızca elle", "Kur, ama yalnızca taslak ve inceleme; yayın kararı sende"],
          ]}
        />
      </Section>

      <Section heading="Kaynaklar" id="kaynak">
        <LinkCards
          links={[
            { title: "Original Content Rewards (X Yardım)", site: "help.x.com", href: "https://help.x.com/en/using-x/original-content-rewards", mark: "1" },
            { title: "Original Content Rewards, 5 Aralık 2026 kopyası", site: "web.archive.org", href: "https://web.archive.org/web/20261205120753/https://help.x.com/en/using-x/original-content-rewards", mark: "2" },
            { title: "Platform manipulation and spam policy (X Yardım)", site: "help.x.com", href: "https://help.x.com/en/rules-and-policies/platform-manipulation", mark: "3" },
            { title: "xai-org/x-algorithm README", site: "github.com", href: "https://github.com/xai-org/x-algorithm", mark: "4" },
            { title: "Stripe global availability", site: "stripe.com", href: "https://stripe.com/global", mark: "5" },
            { title: "Polar: desteklenen ülkeler ve ödeme", site: "polar.sh", href: "https://polar.sh/docs/merchant-of-record/supported-countries", mark: "6" },
            { title: "Gumroad: getting paid", site: "gumroad.com", href: "https://gumroad.com/help/article/13-getting-paid", mark: "7" },
            { title: "Perplexity Orchestrator modelleri ve fiyatlar", site: "docs.perplexity.ai", href: "https://docs.perplexity.ai/docs/orchestrator/models", mark: "8" },
            { title: "Exa fiyatlandırma", site: "exa.ai", href: "https://exa.ai/pricing", mark: "9" },
            { title: "Claude Code komutları", site: "code.claude.com", href: "https://code.claude.com/docs/en/commands", mark: "10" },
            { title: "16 CFR 255.5: bağlantının açıklanması", site: "ecfr.gov", href: "https://www.ecfr.gov/current/title-16/section-255.5", mark: "11" },
            { title: "Creator Subscriptions özeti (ikincil kaynak)", site: "sirency.com", href: "https://www.sirency.com/blog/x-creator-subscriptions-explained", mark: "12" },
            { title: "X Automation rules özeti (ikincil kaynak)", site: "agentagency.si", href: "https://agentagency.si/guides/x-automation-rules", mark: "13" },
          ]}
        />
      </Section>
    </Page>
  );
}
