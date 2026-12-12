export type InsaatGuide = {
  id: string;
  slug: string;
  title: string;
  shortTitle: string;
  badge: string;
  institution: string;
  metricSummary: string;
  summary: string;
  seoDescription: string;
  highlights: string[];
  steps: string[];
  officialUrl: string;
  updatedAt: string;
};

export const INSAAT_GUIDES: InsaatGuide[] = [
  {
    id: "mustakil-ev-insaat-maliyeti",
    slug: "mustakil-ev-ve-villa-insaat-maliyeti-hesaplama",
    title: "Müstakil Ev, Betonarme, Çelik ve Prefabrik Ev İnşaat Maliyeti Hesaplama",
    shortTitle: "Müstakil Ev & Villa m² İnşaat Maliyeti",
    badge: "KABA + ANAHTAR TESLİM",
    institution: "Çevre, Şehircilik ve İklim Değişikliği Bakanlığı Yapı Yaklaşık Birim Maliyetleri",
    metricSummary: "Betonarme: 19.500–28.000 TL/m² · Çelik: 17.500–24.500 TL/m² · Prefabrik: 12.500–17.500 TL/m²",
    summary:
      "Arsa üzerine 100 m², 120 m², 150 m² veya 200 m² müstakil ev yaptırmak isteyenler için kaba inşaat (temel, demir, beton, duvar, çatı) ve ince işçilik (tesisat, cephe, doğrama, mutfak/banyo) dahil anahtar teslim maliyet kırılımı.",
    seoDescription:
      "100 m², 120 m² ve 150 m² müstakil ev inşaat maliyeti ne kadar? Betonarme, hafif çelik ve prefabrik ev m² birim fiyatları, kaba inşaat ve anahtar teslim bütçe hesaplama.",
    highlights: [
      "100 m² betonarme evde ortalama 4,5 – 5,5 ton inşaat demiri ve 95 – 115 m³ C30 hazır beton kullanılır",
      "Toplam inşaat bütçesinin yaklaşık %42'si kaba inşaat, %48'i ince işçilik ve %10'u proje/ruhsat/SGK gideridir",
      "Bakanlık Yapı Sınıfı (III-A ve III-B) birim maliyetleri ruhsat harcı ve asgari işçilik hesabında esas alınır",
    ],
    steps: [
      "Belediyeden arsanızın imar durum belgesini (TAKS/KAKS ve kat adedi) alın ve zemin etüdü yaptırın.",
      "Mimari, statik, mekanik ve elektrik projelerini hazırlatarak yapı ruhsatı başvurusu yapın.",
      "Yapı denetim kuruluşu gözetiminde temel, kaba inşaat ve ince imalat aşamalarını tamamlayıp İskân (Yapı Kullanma İzin Belgesi) alın.",
    ],
    officialUrl: "https://www.csb.gov.tr",
    updatedAt: "2026-07-25",
  },
  {
    id: "yarisi-bizden-kentsel-donusum",
    slug: "yarisi-bizden-kentsel-donusum-hibe-ve-kredi-hesaplama",
    title: "Yarısı Bizden Kentsel Dönüşüm Kampanyası (Hibe + Kredi + Tahliye Desteği) Hesaplama",
    shortTitle: "Yarısı Bizden Hibe & Kredi Hesaplama",
    badge: "700 BİN TL HİBE + 700 BİN TL KREDİ",
    institution: "Kentsel Dönüşüm Başkanlığı (Çevre, Şehircilik ve İklim Değişikliği Bakanlığı)",
    metricSummary: "Konut başına 700.000 TL Hibe + 700.000 TL Kredi + 100.000 TL Taşınma Desteği (Toplam 1.500.000 TL)",
    summary:
      "Riskli yapıların yenilenmesi için devlet tarafından her bir konut hak sahibine verilen 700 bin TL karşılıksız hibe, 2 yıl geri ödemesiz ve 10 yıl vadeli 700 bin TL yapım kredisi ile 100 bin TL tek seferlik tahliye/taşınma desteğini hesaplar.",
    seoDescription:
      "Yarısı Bizden kentsel dönüşüm kampanyası şartları ve geri ödeme tablosu: 700 bin TL hibe, 700 bin TL kredi ve 100 bin TL taşınma desteği nasıl alınır?",
    highlights: [
      "700.000 TL hibe kısmı geri ödemesizdir; doğrudan bina yapım hakedişlerine aktarılır",
      "700.000 TL kredi kısmında ruhsat tarihinden itibaren ilk 24 ay ödeme yoktur; 10 yıl (120 ay) vade uygulanır",
      "İlk yıl faizsiz olan kredide sonraki yıllarda artış oranı TÜFE'nin yarısı (maksimum %15/30 sınırı) ile sınırlandırılır",
    ],
    steps: [
      "Lisanslı kuruluş aracılığıyla binanız için Riskli Yapı Tespiti yaptırın ve kat malikleriyle uzlaşma sağlayın.",
      "Müteahhit firma ile sözleşme imzalayıp yeni yapı ruhsatını alın.",
      "Hak sahipliği tespiti sonrasında hibe ve kredi sözleşmesiyle ödemelerin müteahhit hakedişlerine aktarılmasını başlatın.",
    ],
    officialUrl: "https://www.turkiye.gov.tr/csb-hak-sahipleri-icin-kira-yardimi-basvurusu",
    updatedAt: "2026-07-25",
  },
  {
    id: "toki-sosyal-konut-arsa",
    slug: "toki-sosyal-konut-ve-ilk-evim-arsa-basvuru-rehberi",
    title: "TOKİ Sosyal Konut, İlk Evim Arsa ve Kura Başvuru Şartları & Taksit Hesaplama",
    shortTitle: "TOKİ Sosyal Konut & İlk Evim Arsa",
    badge: "%10 PEŞİNAT · 240 AY VADE",
    institution: "Toplu Konut İdaresi Başkanlığı (TOKİ)",
    metricSummary: "2+1 ve 3+1 Konutlarda %10 Peşinat · 240 Ay Vade · Müstakil ve Müşterek İmarlı Arsa Tahsisi",
    summary:
      "Evi olmayan dar ve orta gelirli vatandaşlar, gençler, emekliler, engelliler ve şehit/gazi yakınları için TOKİ tarafından 81 ilde yürütülen sosyal konut ve altyapısı hazır imarlı arsa projelerinin başvuru kriterleri ve taksit yapısı.",
    seoDescription:
      "TOKİ sosyal konut ve İlk Evim Arsa başvuru şartları: Hane gelir sınırı, yaş şartı, e-Devlet TOKİ kura sonucu sorgulama ve 240 ay vadeli taksit hesaplama.",
    highlights: [
      "Başvuru sahibinin, eşinin ve velayeti altındaki çocuklarının üzerine kayıtlı tapuda bağımsız konut bulunmaması şarttır",
      "Genç kategorisi (18-30 yaş), Emekliler (%20 kontenjan) ve Engelliler (%5 kontenjan) için ayrı kura çekilir",
      "İlk Evim Arsa tahsislerinde 2 yıl içinde inşaatına başlama ve 10 yıl faizsiz sabit taksit imkânı sunulur",
    ],
    steps: [
      "TOKİ resmî duyuru takviminde e-Devlet 'TOKİ Konut / İş Yeri Başvurusu' ekranından il ve proje seçimi yapın.",
      "Ziraat Bankası veya Halkbank nezdinde açılan başvuru hesabına başvuru bedelini yatırın.",
      "Noter huzurunda yapılan hak sahipliği kurasını e-Devlet TOKİ Kura Sonucu Sorgulama ekranından takip edin.",
    ],
    officialUrl: "https://www.turkiye.gov.tr/toplu-konut-idaresi-baskanligi-toki",
    updatedAt: "2026-07-25",
  },
  {
    id: "arsa-taks-kaks-emsal",
    slug: "arsa-taks-kaks-emsal-ve-kat-karsiligi-hesaplama",
    title: "Arsa İmar Durumu (TAKS / KAKS / Emsal) ve Kat Karşılığı Daire Paylaşımı Hesaplama",
    shortTitle: "Arsa TAKS / KAKS (Emsal) & Kat Karşılığı",
    badge: "İMAR & MÜTEAHHİT PAYI ROBOTU",
    institution: "Planlı Alanlar İmar Yönetmeliği Standartları",
    metricSummary: "Taban Oturumu = Arsa m² × TAKS · Toplam İnşaat Alanı = Arsa m² × KAKS (Emsal) × 1,30 Brüt Katsayısı",
    summary:
      "Arsanızın yüzölçümüne, TAKS (Taban Alanı Katsayısı) ve KAKS/Emsal değerine göre kaç m² bina oturumu yapılacağını, toplam kaç daire çıkacağını ve kat karşılığı sözleşmede arsa sahibine kaç daire düşeceğini hesaplar.",
    seoDescription:
      "Arsa TAKS KAKS (emsal) hesaplama robotu: Arsaya kaç m² inşaat yapılır, kaç kat ve kaç daire çıkar? Kat karşılığı müteahhit arsa sahibi daire paylaşımı.",
    highlights: [
      "TAKS (Örn: 0.30), binanın zeminde oturabileceği maksimum taban alanını belirler",
      "KAKS / Emsal (Örn: 1.50), tüm katların toplam net emsal inşaat alanını belirler",
      "Balkon, merdiven evi, asansör ve ortak alanlarla birlikte brüt inşaat alanı emsal alanın yaklaşık %25-%30 fazlasına ulaşır",
    ],
    steps: [
      "Tapu parsel numaranızla ilgili belediyenin e-İmar uygulamasından TAKS, KAKS ve Yençok (kat yüksekliği) değerlerini öğrenin.",
      "Arsa m² × KAKS formülüyle emsale dahil alanı ve ortalama daire büyüklüğüne göre toplam daire sayısını hesaplayın.",
      "Bölgesel arsa payı oranına (%35 – %50) göre arsa sahibi ve müteahhit paylaşım tablosunu oluşturun.",
    ],
    officialUrl: "https://parselsorgu.tkgm.gov.tr",
    updatedAt: "2026-07-25",
  },
  {
    id: "demir-beton-malzeme-fiyatlari",
    slug: "hazir-beton-inssat-demiri-ve-malzeme-fiyatlari",
    title: "Güncel İnşaat Demiri (Ton), Hazır Beton (C25/C30 m³) ve Kaba İnşaat Malzeme Hesaplama",
    shortTitle: "İnşaat Demiri, Hazır Beton & Malzeme Hesabı",
    badge: "DEMİR TON & BETON m³ ROBOTU",
    institution: "Bölgesel Demir-Çelik Fabrikaları & Hazır Beton Birim Endeksi",
    metricSummary: "1 m² Betonarme İnşaat İçin Ortalama 45–52 kg Demir ve 0,95–1,10 m³ Hazır Beton",
    summary:
      "Kaba inşaat bütçesinin en büyük iki kalemi olan Q8–Q32 nervürlü inşaat demiri (ton) ve C25/C30/C35 hazır beton (m³) miktarlarını inşaat alanınıza göre hesaplar.",
    seoDescription:
      "100 m² ev için kaç ton demir ve kaç mikser (m³) hazır beton gider? Güncel inşaat demiri ton fiyatı ve C30 hazır beton m³ maliyeti hesaplama.",
    highlights: [
      "Radye temel ve perde beton yoğunluğuna göre 1 m² inşaat alanında ortalama 48 kg nervürlü çelik kullanılır",
      "Standart bir transmikser 8 ila 10 m³ hazır beton taşır; pompa bedeli döküm metrajına göre eklenir",
      "Gazbeton / tuğla duvar ve çimento-kum-çatı kerestesi kaba inşaatın kalan %30'luk bölümünü oluşturur",
    ],
    steps: [
      "Statik projedeki metraj cetvelinden (poz listesinden) toplam ince ve kalın demir tonajını kontrol edin.",
      "Temel, perde, kolon ve döşeme beton sınıflarına (C25/C30/C35) göre hazır beton santrallerinden teklif alın.",
      "Her beton dökümünde yapı denetim laboratuvarı tarafından taze beton numunesi alınmasını sağlayın.",
    ],
    officialUrl: "https://www.csb.gov.tr",
    updatedAt: "2026-07-25",
  },
  {
    id: "bina-guclendirme-deprem-testi",
    slug: "bina-guclendirme-ve-deprem-performans-analizi-maliyeti",
    title: "Bina Güçlendirme Maliyeti, Deprem Performans Analizi ve Yıkıp Yapma Karşılaştırması",
    shortTitle: "Bina Güçlendirme vs Yıkıp Yapma Maliyeti",
    badge: "TBDY DEPREM PERFORMANS",
    institution: "Türkiye Bina Deprem Yönetmeliği (TBDY) & Kentsel Dönüşüm Başkanlığı",
    metricSummary: "Güçlendirme Maliyeti: Yeniden Yapım Maliyetinin %30 – %45'i (%40 Üzerinde Yıkıp Yapmak Daha Ekonomik)",
    summary:
      "Mevcut apartman veya müstakil binalarda karot ve röntgen ile yapılan Deprem Performans Analizi sürecini, karbon fiber (CFRP) / çelik manto / perde duvar güçlendirme maliyetini ve yeniden yapım alternatifini karşılaştırır.",
    seoDescription:
      "Bina güçlendirme maliyeti ne kadar? Deprem performans analizi, kolon güçlendirme (karbon fiber / manto) fiyatları ve kentsel dönüşümle karşılaştırma.",
    highlights: [
      "Güçlendirme maliyeti yeniden yapım bedelinin %40'ını aşıyorsa mühendislik ve ekonomi açısından yıkıp yeniden yapmak önerilir",
      "Kat Mülkiyeti Kanunu'na göre bina güçlendirme kararı için kat maliklerinin 4/5 çoğunluğu gerekir",
      "Güçlendirme projesi onaylandıktan sonra daire tahliyesi süresi yeniden yapıma göre çok daha kısadır (4–6 ay)",
    ],
    steps: [
      "Yetkili üniversite veya deprem mühendisliği bürosuna TBDY kapsamlı Deprem Performans Analizi yaptırın.",
      "Analiz sonucunda 'Kontrollü Hasar' performans hedefini sağlayacak güçlendirme projesini hazırlatın.",
      "Güçlendirme bütçesini Yarısı Bizden kentsel dönüşüm hibe/kredi avantajlarıyla karşılaştırarak nihai kararı verin.",
    ],
    officialUrl: "https://www.csb.gov.tr",
    updatedAt: "2026-07-25",
  },
  {
    id: "cati-gunes-enerjisi-ges-maliyeti",
    slug: "cati-gunes-enerjisi-ges-kurulum-maliyeti-ve-amortisman",
    title: "Çatı Güneş Enerjisi (GES) Kurulum Maliyeti, kW Hesabı ve Elektrik Faturası Amortismanı",
    shortTitle: "Çatı Güneş Paneli (GES) Maliyeti & Amortisman",
    badge: "5 kW – 10 kW EV GES · MAHSUPLAŞMA",
    institution: "EPDK Lisanssız Elektrik Üretim Yönetmeliği & TEDAŞ Çatı GES Usul Esasları",
    metricSummary: "5 kW Konut Çatı GES: ~140.000–195.000 TL · 10 kW Villa/İşletme GES: ~250.000–340.000 TL · 3,5–5 Yıl Amortisman",
    summary:
      "Müstakil ev, villa, apartman ortak alanı ve KOBİ çatılarında lisanssız güneş enerjisi santrali (GES) kurulum maliyetini, gereken panel sayısını/çatı alanını (m²) ve aylık mahsuplaşmayla yatırımın kaç yılda kendini amorti ettiğini hesaplar.",
    seoDescription:
      "Ev çatı güneş enerjisi (GES) kurulum maliyeti ne kadar? 5 kW ve 10 kW güneş paneli fiyatları, gerekli çatı alanı ve elektrik faturası amortisman süresi hesaplama.",
    highlights: [
      "1 kW güneş enerjisi kurulu gücü Türkiye ortalamasında yılda yaklaşık 1.350 – 1.550 kWh elektrik üretir ve ~6 m² çatı alanı ister",
      "10 kW'a (25 kW cephe/çatı) kadar konut çatı GES projelerinde şirket kurmadan abonelik üzerinden aylık tüketim-üretim mahsuplaşması yapılır",
      "On-Grid (şebeke bağlantılı) sistemlerde batarya maliyeti olmadığı için yatırım geri dönüş süresi 3,5 – 5 yıl aralığına iner",
    ],
    steps: [
      "Son 12 aylık elektrik faturalarınızdaki toplam kWh tüketimini ve sözleşme gücünüzü (kW) kontrol edin.",
      "Bölgenizdeki elektrik dağıtım şirketine (EDAŞ) Çağrı Mektubu başvurusu yaparak çatı statik uygunluk belgesini sunun.",
      "TEDAŞ proje onayı ve çift yönlü sayaç değişimi sonrasında üretilen fazla elektriği şebekeyle mahsuplaştırmaya başlayın.",
    ],
    officialUrl: "https://www.epdk.gov.tr",
    updatedAt: "2026-12-12",
  },
  {
    id: "prefabrik-tiny-house-celik-ev",
    slug: "prefabrik-tiny-house-ve-celik-ev-anahtar-teslim-fiyatlari",
    title: "Prefabrik Ev, Tiny House ve Hafif Çelik Villa Anahtar Teslim Fiyatları & İmar / Ruhsat Kuralları",
    shortTitle: "Prefabrik Ev, Çelik Villa & Tiny House Fiyatları",
    badge: "2+1 & 3+1 ANAHTAR TESLİM · RUHSAT REHBERİ",
    institution: "3194 Sayılı İmar Kanunu & Planlı Alanlar / Köy Yerleşik Alanı İmar Yönetmeliği",
    metricSummary: "2+1 (80–100 m²) Prefabrik: Su Basmanı + Ruhsat Dahil Anahtar Teslim · Hafif Çelik: 50+ Yıl Yapısal Ömür",
    summary:
      "Fabrika üretimi prefabrik konut, galvaniz hafif çelik villa ve plakalı/ruhsatlı Tiny House modellerinin su basmanı (temel betonu), nakliye, şantiye montajı, ıslak hacim ve belediye/il özel idaresi yapı ruhsatı dahil gerçek maliyetini açıklar.",
    seoDescription:
      "Prefabrik ev ve hafif çelik ev anahtar teslim fiyatları: 2+1 100 m² prefabrik ev su basmanı ve ruhsat dahil kaça mal olur, tarlaya prefabrik ev veya Tiny House konur mu?",
    highlights: [
      "Üretici katalog fiyatlarına genellikle temel betonu (su basmanı), zemin şap/seramik, mutfak dolabı ve yapı ruhsatı dahil değildir (+%35–45 ek bütçe gerekir)",
      "Prefabrik evler de betonarme evler gibi 3194 sayılı İmar Kanunu'na tabidir; belediye veya İl Özel İdaresinden Yapı Ruhsatı alınması zorunludur",
      "Tarla vasıflı arazilerde en az %5 bağ/tarım imarı ve yola cephe şartı sağlanmadan ruhsatsız sabit yapı yapılması yıkım ve para cezasına tabidir",
    ],
    steps: [
      "Arsanızın belediye veya İl Özel İdaresinden imar durumunu (konut imarlı veya köy yerleşik alanı içi) yazılı olarak teyit edin.",
      "Üretici firmayla sözleşme yaparken temel betonu, çatı kaplaması, ısı yalıtım kalınlığı ve nakliye/konaklama kalemlerini yazılı netleştirin.",
      "Mimari/statik dosya ile yapı ruhsatını aldıktan sonra su basmanını döküp fabrika montajını başlatın.",
    ],
    officialUrl: "https://www.csb.gov.tr",
    updatedAt: "2026-12-12",
  },
  {
    id: "isi-yalitimi-mantolama-cati-maliyeti",
    slug: "isi-yalitimi-mantolama-ve-cati-tadilat-maliyeti",
    title: "Apartman Dış Cephe Mantolama (Isı Yalıtımı) ve Çatı Yenileme m² Maliyeti & Daire Payı Hesaplama",
    shortTitle: "Dış Cephe Mantolama & Çatı m² Maliyeti",
    badge: "%45 ENERJİ TASARRUFU · EKB ZORUNLULUĞU",
    institution: "5627 Sayılı Enerji Verimliliği Kanunu & TS 825 Binalarda Isı Yalıtım Kuralları",
    metricSummary: "Taş Yünü / EPS Karbonlu Mantolama (İskele + İşçilik + Boya Dahil m² Birim Fiyat) · Arsa Payına Göre Daire Bölüşümü",
    summary:
      "Apartman ve müstakil binalarda EPS karbonlu veya taş yünü dış cephe mantolama ile çatı aktarma/izolasyon uygulamalarının iskele, fileli sıva ve silikonlu dış cephe boyası dahil m² maliyetini ve Kat Mülkiyeti Kanunu'na göre daire başı ödeme payını hesaplar.",
    seoDescription:
      "Dış cephe mantolama m² fiyatları ve daire başı maliyet hesaplama: Taş yünü vs karbonlu EPS ısı yalıtımı farkı, Enerji Kimlik Belgesi (EKB) ve apartman karar nisabı.",
    highlights: [
      "Kat Mülkiyeti Kanunu Madde 42 uyarınca ısı yalıtımı (mantolama) kararı kat maliklerinin sayı ve arsa payı çoğunluğuyla (%51) alınır",
      "Ortak cephe ve çatı giderleri aksi sözleşmede yazmıyorsa eşit değil, her dairenin tapudaki 'Arsa Payı' oranına göre paylaştırılır",
      "TS 825 standardına uygun 5–8 cm taş yünü veya grafitli EPS mantolama doğalgaz ısıtma faturasında %35 – %45 tasarruf sağlar",
    ],
    steps: [
      "Kat malikleri genel kurulunda sayı ve arsa payı çoğunluğuyla mantolama kararını karar defterine işleyin.",
      "En az 3 uygulayıcı firmadan malzeme markası, levha kalınlığı/yoğunluğu (DNS), dübel sayısı ve iskele dahil teknik şartnameli teklif alın.",
      "Uygulama bitiminde binanız için en az C sınıfı Enerji Kimlik Belgesini (EKB) düzenletin.",
    ],
    officialUrl: "https://beptr.csb.gov.tr",
    updatedAt: "2026-12-12",
  },
  {
    id: "yapi-ruhsati-iskan-yapi-denetim",
    slug: "yapi-ruhsati-iskan-harci-ve-yapi-denetim-ucreti-hesaplama",
    title: "Yapı Ruhsatı, Yapı Denetim Hizmet Bedeli, SGK Asgari İşçilik ve İskân Harcı Hesaplama",
    shortTitle: "Yapı Ruhsatı, Yapı Denetim & İskân Maliyeti",
    badge: "RESMÎ HARÇLAR & YAPI DENETİM HAVUZU",
    institution: "Belediyeler, ÇŞİDB Ulusal Yapı Denetim Sistemi (UDS) & SGK İlişiksizlik Servisi",
    metricSummary: "Yapı Denetim Hizmet Bedeli (%1,5 + KDV) + Belediye Ruhsat/İmar Harçları + SGK Asgari İşçilik İlişiksizlik Belgesi",
    summary:
      "İnşaata başlamadan önce ödenen mimari/mühendislik proje, zemin etüdü, belediye ruhsat harcı ve UDS yapı denetim hizmet bedeli ile inşaat bitiminde Yapı Kullanma İzin Belgesi (İskân) ve cins tashihi almak için gereken SGK ilişiksizlik maliyetini açıklar.",
    seoDescription:
      "Yapı ruhsatı, yapı denetim ücreti ve iskân harcı ne kadar tutar? SGK inşaat asgari işçilik hesaplama, ilişiksizlik belgesi ve kat mülkiyetine geçiş rehberi.",
    highlights: [
      "Yapı denetim kuruluşu müteahhit tarafından seçilemez; Bakanlığın UDS elektronik havuz sisteminden otomatik atanır",
      "İskân (Yapı Kullanma İzni) alınabilmesi için SGK'dan inşaat m² maliyetine göre hesaplanan Asgari İşçilik İlişiksizlik Belgesi zorunludur",
      "İskân alındıktan sonra tapuda kat irtifakından Kat Mülkiyetine (cins tashihi) geçilerek bireysel elektrik/su/doğalgaz aboneliği açılır",
    ],
    steps: [
      "Zemin etüdü ve 4 ana proje (mimari, statik, elektrik, mekanik) onaylandıktan sonra UDS yapı denetim ilk taksitini ve belediye ruhsat harcını yatırın.",
      "İnşaat süresince çalışan ustaların SGK primlerini inşaat dosyası üzerinden eksiksiz bildirerek asgari işçilik barajını tamamlayın.",
      "SGK ilişiksizlik yazısı ve yapı denetim iş bitirme tutanağıyla belediyeden İskân belgenizi teslim alın.",
    ],
    officialUrl: "https://uds.csb.gov.tr",
    updatedAt: "2026-12-12",
  },
  {
    id: "komple-daire-banyo-mutfak-tadilati",
    slug: "banyo-mutfak-ve-komple-daire-tadilat-maliyeti-hesaplama",
    title: "Komple Daire, Mutfak ve Banyo Yenileme (Anahtar Teslim Tadilat) Maliyeti Hesaplama",
    shortTitle: "Komple Ev, Mutfak & Banyo Tadilat Maliyeti",
    badge: "TESİSAT + SERAMİK + DOLAP + BOYA",
    institution: "Anahtar Teslim İç Mimari Tadilat Kalemleri & Kat Mülkiyeti Tadilat Kuralları",
    metricSummary: "Banyo Komple Yenileme · Mutfak Dolabı & Tezgâh · Elektrik/Su Tesisatı, Parke, Pimapen ve Boya Kalem Kırılımı",
    summary:
      "2+1 veya 3+1 eski bir daireyi baştan sona yenilerken kırım-moloz atımı, temiz/pis su ve elektrik tesisatı değişimi, banyo seramik-duşakabin, mutfak dolabı-kuvars tezgâh, laminat parke, çelik kapı, PVC doğrama ve boya kalemlerinin bütçe planlamasını sunar.",
    seoDescription:
      "Komple daire tadilat maliyeti hesaplama: 100 m² 3+1 ev yenileme, banyo tadilatı ve mutfak dolabı yaptırma fiyatları ne kadar? Ruhsat gerektirmeyen tadilatlar.",
    highlights: [
      "Taşıyıcı kolon, kiriş ve perde duvarlara kesinlikle müdahale edilemez; taşıyıcı olmayan basit iç onarımlar (boya, seramik, dolap, tesisat) ruhsat gerektirmez",
      "20 yaş üstü dairelerde seramik kapatılmadan önce PPRC su borularının ve elektrik sigorta/kablo tesisatının yenilenmesi su kaçağı riskini sıfırlar",
      "Toplam tadilat bütçesinde beklenmeyen kırım/şap düzeltmeleri için %15 ihtiyat payı ayrılması önerilir",
    ],
    steps: [
      "Tadilat öncesinde yapılacak iş kalemlerini (m² seramik, metre tül mutfak dolabı, adet kapı/pencere) net bir metraj listesine dökün.",
      "Önce kırım-moloz ve gizli tesisat (su, kalorifer, elektrik) işlerini bitirip basınç testi yaptıktan sonra şap/seramik aşamasına geçin.",
      "Islak hacim, doğrama ve ilk kat boyanın ardından parke, kapı ve mutfak/banyo montajıyla tadilatı tamamlayın.",
    ],
    officialUrl: "https://www.csb.gov.tr",
    updatedAt: "2026-12-12",
  },
];

export type EmlakGuide = {
  id: string;
  slug: string;
  title: string;
  shortTitle: string;
  badge: string;
  institution: string;
  metricSummary: string;
  summary: string;
  seoDescription: string;
  highlights: string[];
  steps: string[];
  officialUrl: string;
  updatedAt: string;
};

export const EMLAK_GUIDES: EmlakGuide[] = [
  {
    id: "tufe-kira-artis-orani",
    slug: "tufe-kira-artis-orani-ve-kira-zammi-hesaplama",
    title: "TÜFE Kira Artış Oranı ve Konut / İş Yeri Kira Zammı Hesaplama Robotu",
    shortTitle: "TÜFE Kira Artış Oranı & Kira Zammı",
    badge: "TÜİK 12 AYLIK TÜFE ORTALAMASI",
    institution: "Türkiye İstatistik Kurumu (TÜİK) & Türk Borçlar Kanunu Madde 344",
    metricSummary: "Kira Artış Üst Sınırı = TÜİK Son 12 Aylık TÜFE Ortalaması (Konut ve Çatılı İş Yeri İçin Ortak Yasal Tavan)",
    summary:
      "Türk Borçlar Kanunu'nun 344. maddesi uyarınca hem konut hem de çatılı iş yeri kiralarında uygulanabilecek en yüksek yasal kira zam oranını (TÜİK 12 aylık TÜFE ortalaması) ve yeni kira bedelini hesaplar.",
    seoDescription:
      "Bu ay TÜFE kira artış oranı yüzde kaç oldu? Konut ve iş yeri yasal kira zammı hesaplama robotu ile mevcut kiranıza göre yeni kira tutarını hesaplayın.",
    highlights: [
      "%25 sabit kira sınırı sona ermiştir; konut ve iş yerlerinde yasal üst sınır yeniden TÜİK 12 aylık TÜFE ortalamasıdır",
      "Ev sahibi 12 aylık TÜFE ortalamasının üzerinde zam talep edemez; ancak taraflar daha düşük bir oranda anlaşabilir",
      "5 yılı dolduran kira sözleşmelerinde kira bedeli TÜFE, emsal kira ve taşınmazın durumu gözetilerek belirlenir",
    ],
    steps: [
      "Her ayın 3'ünde saat 10.00'da TÜİK tarafından açıklanan 'On İki Aylık Ortalamalara Göre TÜFE (%)' oranını kontrol edin.",
      "Mevcut net kira bedelinizi EmlakAI Kira Zammı Robotuna girerek yasal tavan artış tutarını hesaplayın.",
      "Yeni kira bedelini banka açıklamasına 'Kira Bedeli (Ay/Yıl)' belirterek IBAN üzerinden gönderin.",
    ],
    officialUrl: "https://www.tuik.gov.tr",
    updatedAt: "2026-07-25",
  },
  {
    id: "tapu-harci-hesaplama",
    slug: "tapu-harci-ve-doner-sermaye-bedeli-hesaplama",
    title: "Tapu Harcı (%4 Alıcı-Satıcı Payı), Döner Sermaye ve Emlakçı Komisyonu Hesaplama",
    shortTitle: "Tapu Harcı & Döner Sermaye Hesaplama",
    badge: "%2 ALICI + %2 SATICI TAPU HARCI",
    institution: "Tapu ve Kadastro Genel Müdürlüğü (TKGM) & Gelir İdaresi Başkanlığı",
    metricSummary: "Tapu Harcı: %2 Alıcı + %2 Satıcı (Toplam %4) + TKGM Döner Sermaye Ücreti + Maks. %4+KDV Hizmet Bedeli",
    summary:
      "Konut, arsa, tarla veya iş yeri alım-satımında tapu müdürlüğüne ödenecek %4 tapu harcını, döner sermaye bedelini ve taşınmaz ticareti yönetmeliğine göre emlak danışmanı hizmet bedelini kuruşu kuruşuna hesaplar.",
    seoDescription:
      "Tapu harcı hesaplama robotu: Ev ve arsa satışında %4 tapu harcı ne kadar tutar? Alıcı-satıcı payı, döner sermaye ücreti ve emlakçı komisyonu hesaplama.",
    highlights: [
      "Yasal olarak tapu harcı satış bedelinin binde 20'si (%2) alıcıdan, binde 20'si (%2) satıcıdan olmak üzere toplam %4 tahsil edilir",
      "Tapuda beyan edilen satış bedeli belediye emlak vergisi rayiç değerinden ve kullanılan konut kredisinden düşük olamaz",
      "Gerçek satış bedelinin altında beyan yapılması halinde Gelir İdaresi Başkanlığı %25 vergi ziyaı cezası uygular",
    ],
    steps: [
      "Satıcı tarafından WebTapu (webtapu.tkgm.gov.tr) üzerinden satış başvurusu oluşturulur.",
      "Cep telefonunuza gelen SMS'teki 13 haneli seri numarasıyla e-Devlet veya kamu bankalarından tapu harcı ve döner sermaye ödenir.",
      "Randevu saatinde tapu müdürlüğünde (veya Güvenli Ödeme Sistemi ile) ıslak imzalar atılarak tescil tamamlanır.",
    ],
    officialUrl: "https://webtapu.tkgm.gov.tr",
    updatedAt: "2026-07-25",
  },
  {
    id: "konut-kredisi-hesaplama",
    slug: "konut-kredisi-faiz-orani-ve-aylik-taksit-hesaplama",
    title: "Konut Kredisi Faiz Oranları, Aylık Taksit ve Krediye Uygunluk (LTV) Hesaplama",
    shortTitle: "Konut Kredisi Aylık Taksit & Faiz Robotu",
    badge: "120 AY VADE · BDDK LTV KURALLARI",
    institution: "BDDK Konut Kredisi Sınırları & Banka Konut Finansmanı",
    metricSummary: "60 – 120 Ay Vade · KKDF ve BSMV Muafiyeti · İlk Evini Alacaklara Yüksek Kredi/Değer Oranı",
    summary:
      "Çekmek istediğiniz konut kredisi tutarına, vade sayısına (60–120 ay) ve aylık faiz oranına göre aylık taksitinizi, toplam geri ödemeyi ve BDDK'nın birinci/ikinci el konutlar için uyguladığı ekspertiz kredi limitini hesaplar.",
    seoDescription:
      "Konut kredisi hesaplama robotu: 1 milyon TL, 2 milyon TL ve 3 milyon TL konut kredisinin 120 ay vadeli aylık taksiti ve toplam geri ödemesi ne kadar?",
    highlights: [
      "Bireysel konut kredilerinde ihtiyaç kredisinden farklı olarak %15 KKDF ve %15 BSMV vergisi alınmaz",
      "Kendisinin, eşinin veya 18 yaş altı çocuğunun üzerine kayıtlı evi olmayanlarda (İlk Ev) kredi/ekspertiz oranı çok daha yüksektir",
      "SPK lisanslı gayrimenkul değerleme (ekspertiz) raporu ile kat irtifakı veya kat mülkiyeti tapusu zorunludur",
    ],
    steps: [
      "Alacağınız konutun tapu fotokopisiyle bankaya ön başvuru yaparak SPK lisanslı ekspertiz talebi oluşturun.",
      "Ekspertiz değerine göre onaylanan kredi tutarı için ödeme planını inceleyin.",
      "Tapu devri günü banka ipotek evraklarıyla işlemi tamamlayıp krediyi satıcı hesabına aktarın.",
    ],
    officialUrl: "https://www.bddk.org.tr",
    updatedAt: "2026-07-25",
  },
  {
    id: "konut-kira-carpani",
    slug: "konut-kira-carpani-ve-amortisman-suresi-hesaplama",
    title: "Konut Kira Çarpanı (Amortisman Süresi) ve Bölgesel m² Adil Değer Hesaplama",
    shortTitle: "Konut Kira Çarpanı & Amortisman Yılı",
    badge: "YATIRIM GERİ DÖNÜŞ ANALİZİ",
    institution: "TCMB Konut Fiyat Endeksi (KFE) & Bölgesel Kira/Satış Medyanı",
    metricSummary: "Amortisman Yılı = Satış Fiyatı ÷ (Aylık Kira × 12) · 14–16 Yıl Altı Yüksek Kira Getirili Fırsat",
    summary:
      "Satın almayı düşündüğünüz daire veya dükkanın satış fiyatını aylık kira potansiyeliyle karşılaştırarak kaç yılda (kaç kira çarpanında) kendini amorti ettiğini ve adil piyasa değerini hesaplar.",
    seoDescription:
      "Konut kira çarpanı ve amortisman süresi hesaplama: Alacağınız ev kaç yılda kendini amorti ediyor? Kira gelirine göre evin gerçek değeri ne kadar?",
    highlights: [
      "Türkiye genelinde konutlarda 180–200 ay (15–16,5 yıl) ideal denge; 15 yıl altı ise yüksek kira getirili fırsat kabul edilir",
      "Ticari dükkan ve mağazalarda ise ideal amortisman süresi genellikle 12–15 yıl aralığındadır",
      "22 yılın üzerindeki konutlarda satış fiyatı kira gelirine kıyasla primli olduğundan sıkı pazarlık önerilir",
    ],
    steps: [
      "İlgilendiğiniz dairenin satış fiyatını ve aynı apartmandaki/sokaktaki güncel kira bedelini öğrenin.",
      "EvAI / EmlakAI Kira Çarpanı Robotuna değerleri girerek amortisman yılını ve yıllık brüt kira getirisini (%) görün.",
      "16 yıllık adil değer fiyatını referans alarak satıcıya rasyonel teklifinizi sunun.",
    ],
    officialUrl: "https://www.tcmb.gov.tr",
    updatedAt: "2026-07-25",
  },
  {
    id: "milli-emlak-hazine-arsasi",
    slug: "milli-emlak-hazine-arsasi-ve-kamu-ihale-ilanlari",
    title: "Milli Emlak Hazine Arsası Satışları, KDV/Harç Muafiyeti ve Kamu Taşınmaz İhaleleri",
    shortTitle: "Milli Emlak Hazine Arsası & Kamu İhale",
    badge: "KDV YOK · TAPU HARCI YOK · 24 AY TAKSİT",
    institution: "Milli Emlak Genel Müdürlüğü (Çevre, Şehircilik ve İklim Değişikliği Bakanlığı)",
    metricSummary: "Hazine Taşınmaz Satışlarında KDV Muafiyeti + Tapu Harcı Muafiyeti + 5 Yıl Emlak Vergisi Muafiyeti",
    summary:
      "Milli Emlak tarafından 81 ilde ihale yoluyla satışa çıkarılan Hazineye ait arsa, tarla, bağ-bahçe ve konutların başvuru kurallarını, vergi muafiyetlerini ve peşin/taksitli ödeme avantajlarını açıklar.",
    seoDescription:
      "Milli Emlak satılık Hazine arsaları ve tarla ihaleleri: KDV ve tapu harcı muafiyeti, %25 peşinatla 24 ay taksit imkânı ve e-Devlet başvuru rehberi.",
    highlights: [
      "Milli Emlak'tan satın alınan Hazine taşınmazlarında KDV (%10/%20) ve %4 Tapu Harcı ödenmez",
      "Satışı yapılan Hazine arsaları satış tarihini takip eden 5 yıl boyunca belediye Emlak Vergisinden muaftır",
      "İhale bedelinin peşin ödenmesi halinde %20 indirim uygulanır; talep edilirse %25 peşinatla 24 aya kadar taksit yapılır",
    ],
    steps: [
      "milliemlak.gov.tr üzerinden il ve ilçenizdeki güncel satış/kiralama ihalelerini ve tahmin edilen bedeli inceleyin.",
      "İhale saatinden önce tahmin edilen bedelin %10-%20'si oranındaki geçici teminatı defterdarlık/malmüdürlüğü veznesine yatırın.",
      "Komisyon huzurunda yapılan açık teklif veya kapalı zarf ihalesine katılarak teklifinizi verin.",
    ],
    officialUrl: "https://www.milliemlak.gov.tr",
    updatedAt: "2026-07-25",
  },
  {
    id: "deger-artis-kazanci-kira-vergisi",
    slug: "deger-artis-kazanci-vergisi-ve-kira-geliri-beyannamesi",
    title: "5 Yıl İçinde Satılan Evde Değer Artış Kazancı Vergisi ve Kira Geliri İstisnası Hesaplama",
    shortTitle: "Değer Artış Kazancı & Kira Vergisi",
    badge: "5 YIL KURALI · Yİ-ÜFE ENDEKSLEME",
    institution: "Gelir İdaresi Başkanlığı (GİB) — Hazır Beyan Sistemi",
    metricSummary: "Tapu İktisap Tarihinden İtibaren 5 Tam Yıl Geçtikten Sonra Satılan Konutlarda Gelir Vergisi 0 TL",
    summary:
      "Satın aldığı konut veya arsayı 5 yıl dolmadan satanların Yİ-ÜFE endekslemesiyle ödeyeceği Değer Artış Kazancı Vergisini ve ev sahiplerinin yıllık konut kira geliri istisnası beyannamesini açıklar.",
    seoDescription:
      "Ev satışında 5 yıl kuralı ve değer artış kazancı vergisi hesaplama: Yİ-ÜFE endekslemesi nasıl yapılır, kimler vergiden muaftır, kira beyannamesi ne zaman verilir?",
    highlights: [
      "Gayrimenkulün tapuda edinme tarihinden itibaren 5 tam yıl geçtikten sonra satılması halinde kazanç ne olursa olsun vergi doğmaz",
      "Miras veya bağış (ivazsız) yoluyla edinilen taşınmazların satışında 5 yıl şartı aranmaksızın Değer Artış Kazancı Vergisi yoktur",
      "5 yıl içinde yapılan satışlarda alış bedeli TÜİK Yİ-ÜFE oranında bugünkü değere endekslenerek sadece reel fark vergilendirilir",
    ],
    steps: [
      "Tapu alış tarihiniz ile satış tarihiniz arasındaki Yİ-ÜFE endeks artış oranını kontrol edin.",
      "Endekslenmiş alış maliyeti, tapu harcı ve kredi faiz giderlerini satış bedelinden düşün.",
      "Yıllık istisna sınırını aşan net kazanç veya kira geliri için Mart ayında GİB Hazır Beyan (hazirbeyan.gib.gov.tr) sisteminden beyanname verin.",
    ],
    officialUrl: "https://hazirbeyan.gib.gov.tr",
    updatedAt: "2026-07-25",
  },
  {
    id: "dask-zorunlu-deprem-sigortasi",
    slug: "dask-zorunlu-deprem-sigortasi-ve-konut-sigortasi-hesaplama",
    title: "DASK Zorunlu Deprem Sigortası Prim Hesaplama, m² İnşaat Bedeli ve Teminat Tavanı",
    shortTitle: "DASK Zorunlu Deprem Sigortası Hesaplama",
    badge: "TAPU & ABONELİKTE ZORUNLU · ENFLASYON KORUMALI",
    institution: "Doğal Afet Sigortaları Kurumu (DASK) & SEDDK Tarife ve Talimatı",
    metricSummary: "7 Risk Bölgesi × Yapı Tarzı × Brüt m² · Yenilemede %20'ye Varan İndirim + Enflasyon Endeksli Teminat Artışı",
    summary:
      "Tapu alım-satımında, konut kredisinde ve elektrik/su/doğalgaz abonelik işlemlerinde zorunlu olan DASK poliçesinin deprem risk bölgesine, bina yaşına ve brüt yüzölçümüne (m²) göre prim hesabını ve ihtiyari konut sigortasıyla farkını açıklar.",
    seoDescription:
      "DASK zorunlu deprem sigortası fiyatları ve hesaplama: 100 m² evin DASK ücreti ne kadar, azami teminat tutarı kaç TL oldu, e-Devlet DASK poliçe sorgulama.",
    highlights: [
      "DASK yalnızca bina (duvar, tavan, temel, merdiven) hasarını teminat tavanına kadar karşılar; eşya ve tam piyasa değeri farkı için Konut Sigortası eklenmelidir",
      "Poliçe her yıl vadesi dolmadan yenilenirse %10–%20 yenileme indirimi, 2000 yılı sonrası inşa edilen binalara ise ek %10 yapı indirimi uygulanır",
      "Enflasyon korumalı tarife sayesinde poliçedeki azami teminat tutarı her ay TÜİK Yİ-ÜFE artışına paralel otomatik yükselir",
    ],
    steps: [
      "e-Devlet 'Adres Kodu (UAVT) Sorgulama' ekranından 10 haneli Ulusal Adres Veri Tabanı kodunuzu ve tapudaki brüt m² bilgisini öğrenin.",
      "Banka veya sigorta acentesinden DASK poliçenizi kestirip 10 haneli poliçe numarasını e-Devlet 'DASK Poliçe Sorgulama' ekranından doğrulayın.",
      "Bina yeniden yapım değeri DASK üst limitini aşıyorsa aradaki fark için tamamlayıcı İhtiyari Deprem / Konut Sigortası teklifi alın.",
    ],
    officialUrl: "https://www.dask.gov.tr",
    updatedAt: "2026-12-12",
  },
  {
    id: "emlak-vergisi-muafiyeti-hesaplama",
    slug: "emlak-vergisi-muafiyeti-ve-hesaplama-rehberi",
    title: "Belediye Emlak Vergisi Hesaplama ve Tek Konut (Emekli, Ev Hanımı, Engelli) Sıfır Oranlı Muafiyet",
    shortTitle: "Emlak Vergisi Hesaplama & Emekli Muafiyeti",
    badge: "BÜYÜKŞEHİR BİNDE 2 · TEK EVDE 0 TL MUAFİYET",
    institution: "1319 Sayılı Emlak Vergisi Kanunu & Belediyeler / e-Devlet Sicil Bildirimi",
    metricSummary: "Konut: Binde 1 (Büyükşehir Binde 2) · İş Yeri: Binde 2 (Büyükşehir Binde 4) · Arsa: Binde 3 (Büyükşehir Binde 6)",
    summary:
      "Her yıl Mayıs ve Kasım aylarında iki eşit taksitte belediyelere ödenen konut, iş yeri, arsa ve arazi Emlak Vergisi oranlarını; emekli, ev hanımı, işsiz, engelli ve şehit/gazi yakınlarının 200 m² altı tek konut sıfır oranlı vergi muafiyetini açıklar.",
    seoDescription:
      "Emlak vergisi nasıl hesaplanır, ne zaman ödenir? Emekli, ev hanımı ve engelli tek konut emlak vergisi muafiyeti dilekçesi ve geriye dönük 5 yıllık iade alma.",
    highlights: [
      "Türkiye sınırları içinde brüt 200 m²'yi geçmeyen tek konutu olan emekliler (çalışmayan), geliri olmayan ev hanımları, işsizler ve engelliler 0 TL emlak vergisi öder",
      "Engelli vatandaşlarda ve gazilerde tek konut emlak vergisi muafiyeti için çalışmama veya ek gelir olmama şartı da aranmaz",
      "Muafiyet hakkı olup geçmiş yıllarda yanlışlıkla emlak vergisi ödeyenler belediyeye başvurarak geriye dönük 5 yıllık ödemelerini iade alabilir",
    ],
    steps: [
      "Taşınmaz satın aldığınız yılın sonuna kadar belediyeye (veya e-Devlet üzerinden) Emlak Vergisi Bildirimi verin.",
      "Tek konut muafiyet şartını taşıyorsanız belediye emlak servisine bir kez 'Tek Mesken Muafiyet Taahhütnamesi' teslim edin.",
      "Muafiyet kapsamı dışındaki taşınmazlar için 1. taksiti 31 Mayıs, 2. taksiti 30 Kasım'a kadar e-Belediye üzerinden ödeyin.",
    ],
    officialUrl: "https://www.gib.gov.tr",
    updatedAt: "2026-12-12",
  },
  {
    id: "emlakci-komisyonu-tahliye-taahhutnamesi",
    slug: "emlakci-komisyonu-hizmet-bedeli-ve-kira-sozlesmesi-kurallari",
    title: "Emlakçı Komisyonu (%2 + %2), Kira Hizmet Bedeli ve Tahliye Taahhütnamesi Yasal Kuralları",
    shortTitle: "Emlakçı Komisyonu & Kira Sözleşmesi Hakları",
    badge: "TAŞINMAZ TİCARETİ YÖNETMELİĞİ · TBK",
    institution: "Ticaret Bakanlığı Taşınmaz Ticareti Hakkında Yönetmelik & Türk Borçlar Kanunu",
    metricSummary: "Satışta Üst Sınır: %2 Alıcı + %2 Satıcı (+%20 KDV) · Kiralamada Üst Sınır: En Fazla 1 Aylık Kira Bedeli (+%20 KDV)",
    summary:
      "Konut ve iş yeri satış veya kiralamalarında Yetki Belgeli emlak işletmelerinin talep edebileceği yasal tavan hizmet bedelini, depozito (en fazla 3 kira) kurallarını, e-Devlet kira sözleşmesini ve geçerli tahliye taahhütnamesi şartlarını açıklar.",
    seoDescription:
      "Emlakçı komisyonu yasal olarak yüzde kaç, kim öder? Kiralık evde emlakçı ücreti, 3 kira depozito sınırı ve kira sözleşmesiyle aynı gün imzalanan tahliye taahhütnamesi.",
    highlights: [
      "Satış işlemlerinde toplam hizmet bedeli KDV hariç satış bedelinin %4'ünü (%2 alıcı + %2 satıcı; yazılı anlaşma varsa tek taraftan %4) aşamaz",
      "Kiralama işlemlerinde emlak komisyonu üst sınırı KDV hariç bir aylık kira bedelidir",
      "Yargıtay içtihadına göre kira sözleşmesiyle aynı tarihte (eve girmeden önce) imzalatılan tahliye taahhütnameleri serbest irade taşımadığından geçersiz sayılabilir",
    ],
    steps: [
      "Çalışacağınız emlak danışmanının Ticaret Bakanlığı TTBS (Taşınmaz Ticareti Bilgi Sistemi) Yetki Belgesi numarasını sorgulayın.",
      "Kira sözleşmesini e-Devlet 'Kira Sözleşmesi İşlemleri' üzerinden veya yazılı olarak yapıp depozitoyu vadeli/güvenceli banka hesabına yatırın.",
      "Ödediğiniz emlak hizmet bedeli karşılığında mutlaka KDV dahil resmî e-Arşiv faturanızı talep edin.",
    ],
    officialUrl: "https://ttbs.gtb.gov.tr",
    updatedAt: "2026-12-12",
  },
  {
    id: "veraset-intikal-miras-tapu",
    slug: "veraset-ve-intikal-vergisi-miras-tapu-devri-hesaplama",
    title: "Miras Kalan Ev ve Arsalarda Veraset ve İntikal Vergisi ile Tapu İntikal Harcı Hesaplama",
    shortTitle: "Miras Tapu İntikali & Veraset Vergisi",
    badge: "TAPU İNTİKAL HARCI 0 TL · E-DEVLET BAŞVURU",
    institution: "Gelir İdaresi Başkanlığı (İnteraktif Vergi Dairesi) & Tapu ve Kadastro Genel Müdürlüğü",
    metricSummary: "Miras Tapu İntikalinde %4 Tapu Harcı Alınmaz (Sadece Döner Sermaye) · Eş ve Çocuklara Yüksek Vergi İstisnası",
    summary:
      "Vefat sonrası mirasçılara kalan konut, arsa, tarla ve banka mevduatlarının veraset ilamıyla (mirasçılık belgesi) intikal sürecini, eş ve çocuk başına düşen vergisiz istisna tutarını ve WebTapu üzerinden harçsız tapu devrini adım adım anlatır.",
    seoDescription:
      "Miras kalan evin tapu devri (intikal) masrafı ve veraset intikal vergisi hesaplama: Eş ve çocuk istisna sınırı, veraset beyannamesi süresi ve WebTapu başvurusu.",
    highlights: [
      "Miras (intikal) yoluyla tapu tescilinde normal satıştaki %4 tapu harcı alınmaz; yalnızca TKGM döner sermaye hizmet bedeli ödenir",
      "Her bir çocuk ve eş için ayrı ayrı yüksek tutarlı Veraset ve İntikal Vergisi istisnası uygulanır; istisnayı aşan kısım %1'den başlayan düşük dilimle3 yılda 6 taksitte ödenir",
      "Vefat Türkiye'de gerçekleşmişse 4 ay içinde İnteraktif Vergi Dairesinden Veraset ve İntikal Vergisi Beyannamesi verilmelidir",
    ],
    steps: [
      "Noterden veya Sulh Hukuk Mahkemesinden Mirasçılık Belgesi (Veraset İlamı) alın ve belediyeden taşınmazların vefat yılı rayiç bedel yazısını temin edin.",
      "ivd.gib.gov.tr (İnteraktif Vergi Dairesi) üzerinden Veraset ve İntikal Vergisi Beyannamesini onaylayıp 'İlişiksizlik Yazısı' oluşturun.",
      "Mirasçılardan sadece birinin WebTapu üzerinden intikal başvurusu yapması tüm mirasçılar adına elbirliği/paylı tapu tescili için yeterlidir.",
    ],
    officialUrl: "https://ivd.gib.gov.tr",
    updatedAt: "2026-12-12",
  },
  {
    id: "ilk-evim-konut-kredisi-ltv-pesinat",
    slug: "ilk-evim-dusuk-faizli-konut-kredisi-ve-pesinat-hesaplama",
    title: "İlk Kez Ev Alacaklara Konut Kredisi Ekspertiz Oranı (LTV), Peşinat ve Dosya Masrafı Hesaplama",
    shortTitle: "İlk Ev Konut Kredisi Peşinat & Ekspertiz",
    badge: "İLK EVİNİ ALANA YÜKSEK KREDİ · 2. EVE %22,5 SINIRI",
    institution: "BDDK Konut Kredisi LTV Kararları & Enerji Sınıfına (A/B/C) Göre Kredi Oranları",
    metricSummary: "İlk Konut Alımında Ekspertiz Değerinin %80–90'ına Varan Kredi · Üzerine Kayıtlı Evi Olana %75 Daraltılmış Limit",
    summary:
      "BDDK'nın ilk kez ev sahibi olacaklar ile halihazırda kendisi, eşi veya 18 yaş altı çocuğu üzerine konut tapusu bulunanlara uyguladığı farklı kredi/ekspertiz (LTV) oranlarını, gereken asgari peşinatı ve ekspertiz/ipotek/tahsis masraflarını hesaplar.",
    seoDescription:
      "İlk kez ev alacaklara konut kredisi ne kadar çıkar, yüzde kaç peşinat gerekir? BDDK birinci ev ve ikinci ev ekspertiz kredi kullanım oranları ve masraf tablosu.",
    highlights: [
      "Kendisi, eşi veya 18 yaş altı çocuğunun üzerine kayıtlı en az 1 konutu (veya %50'den fazla hissesi) olanlarda konut kredisi LTV limiti %75 oranında daraltılır",
      "A ve B Enerji Kimlik Belgesi (EKB) sınıfındaki sıfır konutlarda ilk evini alanlar için kredi kullanım oranı C sınıfı ve ikinci el konutlardan daha yüksektir",
      "Konut kredisinde banka dosya masrafı (kredi tahsis ücreti) yasal olarak kredi anaparasının binde 5'ini (%0,5) geçemez ve BSMV'den muaftır",
    ],
    steps: [
      "e-Devlet 'Tapu Bilgileri Sorgulama' ekranından hane halkı üzerinde tam veya >%50 hisseli mesken tapusu olup olmadığını kontrol edin.",
      "Alacağınız evin Enerji Kimlik Belgesi (EKB) sınıfını ve tahmini SPK ekspertiz değerini baz alarak gereken net peşinatı hesaplayın.",
      "En az 3 kamu ve özel bankadan sadece faiz oranını değil, hayat/konut sigortası ve ekspertiz dahil Yıllık Maliyet Oranını (YMO) karşılaştırarak teklif alın.",
    ],
    officialUrl: "https://www.bddk.org.tr",
    updatedAt: "2026-12-12",
  },
];

export function getInsaatGuideBySlug(slug: string): InsaatGuide | undefined {
  return INSAAT_GUIDES.find((item) => item.slug === slug);
}

export function getEmlakGuideBySlug(slug: string): EmlakGuide | undefined {
  return EMLAK_GUIDES.find((item) => item.slug === slug);
}
