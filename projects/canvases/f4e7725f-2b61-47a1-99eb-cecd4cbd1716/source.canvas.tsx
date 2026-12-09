import { Page, Section, Text, Callout, Metrics, Table, Properties, Grid, Image, LinkCards, BulletList, Status, TableOfContents } from "grok/canvas";

export default function App() {
  return (
    <Page
      title="Ürün Atölyesi — Ürün Kataloğu"
      summary="6 ürün hazır: dosyalar, kalite kontrol ve listing taslakları tamam. Hiçbir mağazada yayınlanmadı; her satır onayını bekliyor."
      width="wide"
    >
      <Metrics
        metrics={[
          { value: "6", label: "Hazır ürün", detail: "TR/EN çift dilli" },
          { value: "18", label: "Listing taslağı", detail: "6 ürün × 3 mağaza" },
          { value: "0", label: "Yayında", detail: "Tümü onay bekliyor" },
          { value: "0 $", label: "Harcama", detail: "Kredi/para harcanmadı" },
        ]}
      />

      <TableOfContents
        items={[
          { label: "Durum ve fiyatlar" },
          { label: "1. Gelir-Gider Takip Tablosu" },
          { label: "2. Sınav Hazırlık Seti" },
          { label: "3. Fiyat Listesi ve Menü Kiti" },
          { label: "4. Salon Randevu ve Müşteri Takip Tablosu" },
          { label: "5. Özel Ders Takip Tablosu" },
          { label: "6. Öğretmen Not ve Devamsızlık Defteri" },
          { label: "Onaydan önce bilinmesi gerekenler" },
        ]}
      />

      <Section heading="Durum ve fiyatlar">
        <Table
          columns={["Ürün", "Gumroad EN", "Etsy EN", "Shopier TR", "Satış"]}
          rows={[
            [
              "Gelir-Gider Takip Tablosu",
              "8 USD · onay bekliyor",
              "6,99 USD · onay bekliyor",
              "149 TL · onay bekliyor",
              "—",
            ],
            [
              "Sınav Hazırlık Seti",
              "7 USD · onay bekliyor",
              "5,99 USD · onay bekliyor",
              "99 TL · onay bekliyor",
              "—",
            ],
            [
              "Fiyat Listesi ve Menü Kiti",
              "12 USD · onay bekliyor",
              "9,99 USD · onay bekliyor",
              "129 TL · onay bekliyor",
              "—",
            ],
            [
              "Salon Randevu ve Müşteri Takip",
              "10 USD · onay bekliyor",
              "8,99 USD · onay bekliyor",
              "179 TL · onay bekliyor",
              "—",
            ],
            [
              "Özel Ders Takip Tablosu",
              "9 USD · onay bekliyor",
              "7,99 USD · onay bekliyor",
              "129 TL · onay bekliyor",
              "—",
            ],
            [
              "Öğretmen Not ve Devamsızlık Defteri",
              "8 USD · onay bekliyor",
              "6,99 USD · onay bekliyor",
              "129 TL · onay bekliyor",
              "—",
            ],
          ]}
        />
        <Text>Fiyatlar öneridir; rakip fiyat kanıtları her ürünün listings.md dosyasında ve aşağıdaki bağlantılarda. Satış sütunu yayından sonra gerçek verilerle doldurulacak.</Text>
      </Section>

      <Section heading="1. Gelir-Gider Takip Tablosu">
        <Properties
          items={[
            { label: "Niş", value: "Freelancer ve küçük işletmeler için çift dilli (TR/EN) gelir-gider takibi" },
            { label: "Dosyalar", value: "Excel/E-Tablolar (boş + dolu örnek), TR+EN kullanım kılavuzu PDF" },
            { label: "İçerik", value: "7 sayfa, 1.000 satırlık kayıt, KDV, aylık özet, kategori ve müşteri toplamları, panel ve 2 grafik" },
            { label: "Kalite kontrol", value: <Status tone="success">LibreOffice ile hesaplandı, hata yok</Status> },
            { label: "Mağaza durumu", value: "Gumroad, Etsy ve Shopier: onay bekliyor" },
            { label: "Klasör", value: "/workspace/urun-atolyesi/products/gelir-gider-takip-tr-en/" },
          ]}
        />
        <Grid columns={3}>
          <Image src="asset:p1-kapak.png" alt="Gelir-gider takip tablosunun kapak görseli" ratio="4/3" />
          <Image src="asset:p1-ozet.png" alt="Aylık özet sayfası önizlemesi" ratio="4/3" />
          <Image src="asset:p1-icerik.png" alt="Dosya içeriği önizlemesi" ratio="4/3" />
        </Grid>
        <LinkCards
          links={[
            { title: "Etsy: freelancer gelir-gider tablosu araması", site: "etsy.com", href: "https://www.etsy.com/search?q=freelancer+income+expense+tracker+spreadsheet" },
            { title: "Gumroad: freelancer income expense tracker (54 ürün)", site: "gumroad.com", href: "https://gumroad.com/discover?query=freelancer+income+expense+tracker" },
            { title: "Gumroad: google sheets tracker (1.146 ürün)", site: "gumroad.com", href: "https://gumroad.com/discover?query=google+sheets+tracker" },
            { title: "Shopier rakip: Ön Muhasebe Excel, 199 TL", site: "shopier.com", href: "https://www.shopier.com/miniihesap/50978858" },
            { title: "Shopier rakip: ERP Kontrol Paneli, 550 TL", site: "shopier.com", href: "https://www.shopier.com/46287691" },
          ]}
        />
      </Section>

      <Section heading="2. Sınav Hazırlık Seti">
        <Properties
          items={[
            { label: "Niş", value: "YKS (TYT/AYT) ve LGS öğrencileri için planlayıcı ve deneme net takibi" },
            { label: "Dosyalar", value: "29 sayfa yazdırılabilir PDF (A4 ve US Letter), Excel deneme net takibi (boş + dolu örnek), TR+EN kullanım kılavuzu PDF" },
            { label: "İçerik", value: "Sınav profilleri (TYT, AYT, LGS, özel), yanlış katsayısı ayarı, analiz sayfası ve 2 grafik" },
            { label: "Kalite kontrol", value: <Status tone="success">LibreOffice ile hesaplandı, hata yok</Status> },
            { label: "Mağaza durumu", value: "Gumroad, Etsy ve Shopier: onay bekliyor" },
            { label: "Klasör", value: "/workspace/urun-atolyesi/products/sinav-hazirlik-seti-tr-en/" },
          ]}
        />
        <Grid columns={3}>
          <Image src="asset:p2-kapak.png" alt="Sınav hazırlık setinin kapak görseli" ratio="4/3" />
          <Image src="asset:p2-net.png" alt="Deneme net takip tablosu önizlemesi" ratio="4/3" />
          <Image src="asset:p2-sayfalar.png" alt="Planlayıcı sayfaları önizlemesi" ratio="4/3" />
        </Grid>
        <LinkCards
          links={[
            { title: "Shopier rakip: Sınav Hazırlık Planlayıcısı PDF, 49 TL", site: "shopier.com", href: "https://www.shopier.com/SantiyeSablon/52458300" },
            { title: "Shopier rakip: Haftalık Ders Çalışma Excel, 59 TL", site: "shopier.com", href: "https://www.shopier.com/SantiyeSablon/52458257" },
            { title: "Shopier rakip: Dijital Öğrenci Takip Aracı", site: "shopier.com", href: "https://www.shopier.com/Emre_Aslan/35885762" },
            { title: "Gumroad: exam study planner (233 ürün, yalnız 4 xlsx)", site: "gumroad.com", href: "https://gumroad.com/discover?query=exam+study+planner" },
            { title: "Etsy: exam study planner printable araması", site: "etsy.com", href: "https://www.etsy.com/search?q=exam+study+planner+printable" },
            { title: "Net ve soru sayıları kaynağı (ücretsiz çizelge)", site: "derscepte.com", href: "https://derscepte.com/deneme-takip-cizelgesi" },
          ]}
        />
      </Section>

      <Section heading="3. Fiyat Listesi ve Menü Kiti">
        <Properties
          items={[
            { label: "Niş", value: "Kuaför, güzellik salonu, kafe ve berber için TR/EN fiyat listesi, menü ve sosyal medya kiti" },
            { label: "Dosyalar", value: "3 sayfa A4 düzenlenebilir PPTX + PDF, 6 gönderi 1080×1080 PPTX + PDF + PNG, TR+EN kullanım kılavuzu PDF" },
            { label: "Canva şablonu", value: <Status tone="warning">Yok: Canva tasarım aracı yönetici tarafından kapalı</Status> },
            { label: "Kalite kontrol", value: <Status tone="success">PDF ve PNG çıktıları gözle kontrol edildi</Status> },
            { label: "Mağaza durumu", value: "Gumroad, Etsy ve Shopier: onay bekliyor" },
            { label: "Klasör", value: "/workspace/urun-atolyesi/products/fiyat-listesi-menu-kiti-tr-en/" },
          ]}
        />
        <Grid columns={3}>
          <Image src="asset:p3-kapak.png" alt="Fiyat listesi ve menü kitinin kapak görseli" ratio="4/3" />
          <Image src="asset:p3-sosyal.png" alt="Sosyal medya gönderi paketi önizlemesi" ratio="4/3" />
          <Image src="asset:p3-duzenleme.png" alt="Düzenleme adımları önizlemesi" ratio="4/3" />
        </Grid>
        <LinkCards
          links={[
            { title: "Etsy: cafe menu template canva araması", site: "etsy.com", href: "https://www.etsy.com/search?q=cafe+menu+template+canva" },
            { title: "Gumroad: salon price list canva template (1 ürün)", site: "gumroad.com", href: "https://gumroad.com/discover?query=salon+price+list+canva+template" },
            { title: "Ücretsiz rakip: saç salonu fiyat listesi", site: "templaura.com", href: "https://templaura.com/b/free-hair-salon-pricing-list" },
            { title: "Talep işareti: kuaför fiyat listesi nasıl hazırlanır", site: "randevizyon.com", href: "https://randevizyon.com/blog/kuafor-fiyat-listesi-nasil-hazirlanir" },
          ]}
        />
      </Section>

      <Section heading="4. Salon Randevu ve Müşteri Takip Tablosu">
        <Properties
          items={[
            { label: "Niş", value: "Kuaför, güzellik, tırnak, kirpik salonu ve berberler için randevu, müşteri ve personel primi takibi (TR/EN)" },
            { label: "Dosyalar", value: "Excel/E-Tablolar (boş + dolu örnek), müşteri kartı ve günlük sayfalar PDF (A4 ve US Letter), TR+EN kullanım kılavuzu PDF" },
            { label: "İçerik", value: "Randevular (çakışma uyarısı), günlük plan, müşteriler (geri çağır, doğum günü), hizmetler, personel primi, aylık panel" },
            { label: "Kalite kontrol", value: <Status tone="success">LibreOffice ile hesaplandı, formül hatası yok</Status> },
            { label: "Mağaza durumu", value: "Gumroad, Etsy ve Shopier: onay bekliyor" },
            { label: "Klasör", value: "/workspace/urun-atolyesi/products/salon-randevu-musteri-takip-tr-en/" },
          ]}
        />
        <Grid columns={3}>
          <Image src="asset:p4-1.png" alt="Salon randevu ve müşteri takip tablosu önizlemesi 1" ratio="4/3" />
          <Image src="asset:p4-2.png" alt="Salon randevu ve müşteri takip tablosu önizlemesi 2" ratio="4/3" />
          <Image src="asset:p4-3.png" alt="Salon randevu ve müşteri takip tablosu önizlemesi 3" ratio="4/3" />
        </Grid>
        <LinkCards
          links={[
            { title: "Etsy: salon client tracker spreadsheet araması", site: "etsy.com", href: "https://www.etsy.com/search?q=salon+client+tracker+spreadsheet" },
            { title: "Gumroad: salon client tracker (6 ürün)", site: "gumroad.com", href: "https://gumroad.com/discover?query=salon+client+tracker" },
            { title: "Gumroad: salon spreadsheet (7 ürün)", site: "gumroad.com", href: "https://gumroad.com/discover?query=salon+spreadsheet" },
            { title: "Shopier rakip (sacredshoptr)", site: "shopier.com", href: "https://www.shopier.com/sacredshoptr/50330247" },
            { title: "Shopier rakip (miniihesap)", site: "shopier.com", href: "https://www.shopier.com/miniihesap/50978099" },
          ]}
        />
      </Section>

      <Section heading="5. Özel Ders Takip Tablosu">
        <Properties
          items={[
            { label: "Niş", value: "Bireysel özel ders öğretmenleri (okul dersleri, LGS/YKS, dil, müzik) için ders, ders ücreti, veli ödemesi ve ders paketi takibi (TR/EN)" },
            { label: "Dosyalar", value: "Excel/E-Tablolar (boş + dolu örnek), öğrenci kartı + haftalık program + veli için aylık özet PDF (A4 ve US Letter), TR+EN kullanım kılavuzu PDF" },
            { label: "İçerik", value: "7 sayfa: Dersler (1.000 satır), Ödemeler (500), Öğrenciler (150, bakiye ve kalan paket dersi), Veli Özeti (öğrenci + ay seçilir), Panel + 12 aylık grafik, Ayarlar (gelmedi dersi ücretlendirilsin mi?)" },
            { label: "Kalite kontrol", value: <Status tone="success">LibreOffice ile hesaplandı, formül hatası yok, bağımsız hesapla birebir</Status> },
            { label: "Mağaza durumu", value: "Gumroad, Etsy ve Shopier: onay bekliyor" },
            { label: "Klasör", value: "/workspace/urun-atolyesi/products/ozel-ders-takip-tr-en/" },
          ]}
        />
        <Grid columns={3}>
          <Image src="asset:p5-1.png" alt="Özel ders takip tablosunun kapak görseli" ratio="2000/1500" />
          <Image src="asset:p5-2.png" alt="Dersler, ödemeler ve veli özeti önizlemesi" ratio="2000/1500" />
          <Image src="asset:p5-3.png" alt="Paket içeriği önizlemesi" ratio="2000/1500" />
        </Grid>
        <LinkCards
          links={[
            { title: "Etsy: tutor spreadsheet araması (ilk 55 liste, ortanca 9,99 USD)", site: "etsy.com", href: "https://www.etsy.com/search?q=tutor+spreadsheet" },
            { title: "Gumroad: tutoring business spreadsheet (1 ürün)", site: "gumroad.com", href: "https://gumroad.com/discover?query=tutoring+business+spreadsheet" },
            { title: "Gumroad: tutor spreadsheet (9 ürün)", site: "gumroad.com", href: "https://gumroad.com/discover?query=tutor+spreadsheet" },
            { title: "Gumroad: tutoring tracker (7 ürün)", site: "gumroad.com", href: "https://gumroad.com/discover?query=tutoring+tracker" },
            { title: "TR ücretli rakip: Electronarium özel ders takip tablosu, 8,49 €", site: "electronarium.com", href: "https://electronarium.com/tr/produit/ozel-ders-takip-tablosu-ogrenciler-dersler-odemeler-pdf-defter" },
            { title: "Shopier rakip: Medemus Müzik öğrenci takip çizelgeleri PDF, 99 TL", site: "shopier.com", href: "https://www.shopier.com/medemusmuzik/39316899" },
          ]}
        />
      </Section>

      <Section heading="6. Öğretmen Not ve Devamsızlık Defteri">
        <Properties
          items={[
            { label: "Niş", value: "Öğretmenler için sınıf not defteri ve devamsızlık takibi (Excel/Google E-Tablolar, TR/EN): ağırlıklı kategori ortalamaları, 5'lik not, harf, Geçti/Kaldı, sıra, eksik not, devamsızlık uyarısı, öğrenci raporu, panel" },
            { label: "Dosyalar", value: "Excel/E-Tablolar (boş + dolu örnek), sınıf not çizelgesi + devamsızlık çizelgesi + öğrenci gelişim raporu PDF (A4 ve US Letter), TR+EN kullanım kılavuzu PDF" },
            { label: "İçerik", value: "8 sayfa; en çok 40 öğrenci, 12 değerlendirme, 15 ders günü; kapasite aşıldığında dosyanın kopyası gerekir (tek sınıf)" },
            { label: "Kalite kontrol", value: <Status tone="success">LibreOffice ile hesaplandı, formül hatası yok, bağımsız hesapla birebir</Status> },
            { label: "Mağaza durumu", value: "Gumroad, Etsy ve Shopier: onay bekliyor" },
            { label: "Klasör", value: "/workspace/urun-atolyesi/products/ogretmen-not-defteri-tr-en/" },
          ]}
        />
        <Grid columns={3}>
          <Image src="asset:p6-1.png" alt="Öğretmen not ve devamsızlık defterinin kapak görseli" ratio="2000/1500" />
          <Image src="asset:p6-2.png" alt="Notlar sayfası ve öğrenci raporu önizlemesi" ratio="2000/1500" />
          <Image src="asset:p6-3.png" alt="Paket içeriği önizlemesi" ratio="2000/1500" />
        </Grid>
        <LinkCards
          links={[
            { title: "Etsy: teacher gradebook spreadsheet araması (ilk 56 liste, ortanca 7,48 USD)", site: "etsy.com", href: "https://www.etsy.com/search?q=teacher+gradebook+spreadsheet" },
            { title: "Gumroad: teacher gradebook (5 ürün)", site: "gumroad.com", href: "https://gumroad.com/discover?query=teacher+gradebook" },
            { title: "Gumroad: gradebook (9 ürün)", site: "gumroad.com", href: "https://gumroad.com/discover?query=gradebook" },
            { title: "TR ücretli: Selin Çelik Eğitim öğretmen ajandası, 1.247 TL", site: "selincelikedu.com", href: "https://selincelikedu.com/products/ogretmen-ajandasi" },
          ]}
        />
      </Section>

      <Section heading="Onaydan önce bilinmesi gerekenler">
        <Callout tone="warning" lead="Etsy kuralı">
          Etsy, yapay zekâyla yazılmış işlevsel yönergeleri yasaklıyor. Altı ürünün kısa kullanım PDF'leri ve tablo içi rehber sayfaları yapay zekâ ile yazıldı; Etsy'de yayınlamadan önce yeniden yazılmalı ya da Etsy teslimatından çıkarılmalı.
        </Callout>
        <BulletList
          items={[
            "Listing metinlerindeki yapay zekâ bildirimi ancak sen ürünleri gerçekten gözden geçirdikten sonra doğru olur.",
            "Dosyalar yalnızca LibreOffice'te sınandı; Excel, Google E-Tablolar ve PowerPoint'te açılış testi yapılmadı.",
            "Canva şablon bağlantısı yok; yerine düzenlenebilir PPTX var.",
            "Shopier iade ve yasal metinleri yayından önce kontrol edilmeli.",
            "Rekabet verisi ekranda görünen sayfalara dayanır; satış sayısı verisi yoktur.",
          ]}
        />
      </Section>
    </Page>
  );
}
