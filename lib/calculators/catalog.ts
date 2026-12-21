export type CalculatorSlug =
  | "mevduat-faizi-getirisi"
  | "kredi-taksit-hesaplama"
  | "ev-boyama-maliyeti"
  | "banyo-seramik-metraj"
  | "laminat-parke-hesaplama"
  | "birim-fiyat-karsilastirma"
  | "kidem-ve-ihbar-tazminati"
  | "tufe-kira-artisi"
  | "tapu-harci-hesaplama"
  | "elektrikli-arac-sarj-maliyeti"
  | "kdv-dahil-haric-hesaplama"
  | "ihracat-fob-cif-maliyet"
  | "brutten-nete-maas-hesaplama"
  | "bes-devlet-katkisi-hesaplama"
  | "mtv-ve-yillik-arac-gideri"
  | "dask-ve-konut-sigortasi-tahmini"
  | "altin-doviz-reel-getiri"
  | "sahis-vs-limited-sirket-maliyeti";

export type CalculatorSpec = {
  slug: CalculatorSlug;
  title: string;
  h1: string;
  category: "Finans & Kredi" | "Emlak & Mimari" | "Çalışma & Vergi" | "Tasarruf & Ticaret";
  shortAnswer: string;
  description: string;
  parentToolName: string;
  parentToolHref: string;
  relatedAiProfileName: string;
  relatedAiProfileHref: string;
  aiPromptTemplate: string;
  officialSource: string;
  disclaimer: string;
  faqs: Array<{ q: string; a: string }>;
  updatedAt: string;
};

export const CALCULATOR_CATALOG: CalculatorSpec[] = [
  {
    slug: "mevduat-faizi-getirisi",
    title: "32 Günlük Net Mevduat Faizi Getirisi Hesaplayıcı",
    h1: "Mevduat faizi net getiri hesaplayıcı",
    category: "Finans & Kredi",
    shortAnswer:
      "Brüt mevduat getirisi (Ana Para × Yıllık Faiz Oranı × Vade Günü) / 36.500 formülüyle hesaplanır; çıkan brüt kazançtan güncel stopaj oranı düşülerek elinize geçecek net TL getiri bulunur.",
    description:
      "100 bin, 500 bin veya 1 milyon TL için 32 günlük, 92 günlük veya özel vadeli mevduat faiz getirisini stopaj kesintisi dahil anında hesaplayın.",
    parentToolName: "FinansAI",
    parentToolHref: "/finans-ai",
    relatedAiProfileName: "VergiAI",
    relatedAiProfileHref: "/vergi-ai",
    aiPromptTemplate:
      "Elimde [TUTAR] TL birikim var. Bankanın sunduğu %[ORAN] yıllık mevduat oranında [GUN] günlük stopaj sonrası net getiri ile enflasyon riskini sade Türkçe karşılaştır. Yatırım tavsiyesi vermeden yalnızca karar kontrol soruları çıkar.",
    officialSource: "TCMB & Gelir İdaresi Başkanlığı mevduat stopaj tebliğleri",
    disclaimer:
      "Simülasyon amaçlıdır; kesin faiz, valör ve stopaj kesintisini işlem yapacağınız bankanın resmî ekranından teyit edin. Yatırım tavsiyesi değildir.",
    faqs: [
      {
        q: "32 günlük mevduat faizi net kazancı nasıl hesaplanır?",
        a: "Brüt kazanç = Ana Para × (Yıllık Oran / 100) × (Gün / 365). Ardından geçerli stopaj oranı brüt kazançtan düşülür.",
      },
      {
        q: "Mevduat stopaj oranı vadeye göre değişir mi?",
        a: "Evet. 6 aya kadar, 1 yıla kadar ve 1 yıldan uzun vadelerde resmî Cumhurbaşkanı Kararlarına göre stopaj oranı farklılaşabilir.",
      },
      {
        q: "Hoş geldin faizi bittikten sonra neye dikkat edilmelidir?",
        a: "Vade sonunda otomatik yenilemede banka standart tabela oranına geçebilir; vade bitiş gününü önceden not etmek önemlidir.",
      },
    ],
    updatedAt: "2026-12-21",
  },
  {
    slug: "kredi-taksit-hesaplama",
    title: "Konut, Taşıt ve İhtiyaç Kredisi Aylık Taksit Hesaplayıcı",
    h1: "Kredi aylık taksit ve toplam geri ödeme hesaplayıcı",
    category: "Finans & Kredi",
    shortAnswer:
      "Eşit taksitli kredi hesabında aylık akdi faize varsa KKDF (%15) ve BSMV (%15) vergileri eklenir; efektif aylık oran üzerinden her ay ödenecek sabit taksit ve toplam faiz maliyeti çıkarılır.",
    description:
      "Konut (vergisiz), taşıt veya ihtiyaç kredisi için aylık taksit tutarını, toplam geri ödemeyi ve faiz yükünü şeffaf biçimde hesaplayın.",
    parentToolName: "EmlakAI",
    parentToolHref: "/emlak-ai",
    relatedAiProfileName: "TüketiciAI",
    relatedAiProfileHref: "/tuketici-ai",
    aiPromptTemplate:
      "[TUTAR] TL kredi için [AY] ay vadede aylık %[ORAN] faiz teklifi aldım. Aylık taksitin hane gelirime oranını ve bankaya sormam gereken dosya masrafı, sigorta ve erken kapama sorularını 5 maddede listele.",
    officialSource: "BDDK Kredi Mevzuatı & Bankalar Sözleşme Öncesi Bilgi Formu",
    disclaimer:
      "Genel bilgilendirme simülasyonudur; dosya masrafı, ekspertiz ve hayat sigortası bankaya göre değişir.",
    faqs: [
      {
        q: "Konut kredisi ile ihtiyaç kredisi vergisi neden farklıdır?",
        a: "Bireysel konut kredileri genel kural olarak KKDF ve BSMV'den muaftır; ihtiyaç ve taşıt kredilerinde faiz tutarı üzerinden vergi uygulanır.",
      },
      {
        q: "Kredi çekerken en önemli oran hangisidir?",
        a: "Sadece aylık faiz oranına değil, sigorta ve masrafları da içeren Yıllık Maliyet Oranına (YMO) bakılmalıdır.",
      },
      {
        q: "Krediyi erken kapatırsam indirim olur mu?",
        a: "İşlememiş dönem faizinden kanuni indirim yapılır; sabit faizli konut kredisinde kalan vadeye göre erken ödeme tazminatı uygulanabilir.",
      },
    ],
    updatedAt: "2026-12-21",
  },
  {
    slug: "ev-boyama-maliyeti",
    title: "Ev Boyama Boya Litresi, Kat Sayısı ve Maliyet Hesaplayıcı",
    h1: "Ev boyama metraj ve bütçe hesaplayıcı",
    category: "Emlak & Mimari",
    shortAnswer:
      "Standart iç cephe boyası çift kat uygulamada ortalama 1 litre ile 6–8 m² duvar boyar. Zemin alanının yaklaşık 2,8–3,2 katı net duvar + tavan yüzeyini verir; %10 yedek pay eklenir.",
    description:
      "100 m² veya özel ölçülü daireler için gereken duvar boyası litresi, 15 L kova sayısı, astar ve tahmini işçilik bütçesini hesaplayın.",
    parentToolName: "MimarAI",
    parentToolHref: "/mimar-ai",
    relatedAiProfileName: "TüketiciAI",
    relatedAiProfileHref: "/tuketici-ai",
    aiPromptTemplate:
      "[M2] m² daireyi [KAT] kat boyatmak için boyacı ustasıyla görüşeceğim. Alçı/macun tamiratı, tavan boyası, süpürgelik maskeleme ve teslim süresi için yazılı teklife koymam gereken 6 kontrol sorusu hazırla.",
    officialSource: "MimarAI Metraj & Uygulama Standartları",
    disclaimer:
      "Koyu renkten açık renge geçişte veya emici sıvalı duvarlarda 3. kat veya ekstra astar gerekebilir; kesin metraj ustanızca doğrulanmalıdır.",
    faqs: [
      {
        q: "100 m² eve kaç litre (kaç kova) boya gider?",
        a: "Ortalama 2,80 m tavan yüksekliğinde net duvar alanı ~240–280 m² olur; çift katta genellikle 2 adet 15 litrelik (yaklaşık 30–35 L) boya yeterlidir.",
      },
      {
        q: "Astar ne zaman zorunludur?",
        a: "Koyu renkten beyaza dönerken, yeni alçı/sıva yüzeylerde veya parlak yağlı boya üzerine su bazlı geçerken dönüşüm astarı şarttır.",
      },
      {
        q: "Tavan boyası ayrı mı alınmalıdır?",
        a: "Evet, tavanlar için mat, nefes alan ve rulo izi bırakmayan özel tavan boyası tercih edilir.",
      },
    ],
    updatedAt: "2026-12-21",
  },
  {
    slug: "banyo-seramik-metraj",
    title: "Banyo & Mutfak Seramik m², Kutu ve Fire Hesaplayıcı",
    h1: "Seramik m² ve fire kutu hesaplayıcı",
    category: "Emlak & Mimari",
    shortAnswer:
      "Seramik siparişinde net alan hesabına düz döşemede en az %10, diyagonal veya 60×120 büyük ebatta %15 kesim firesi eklenir ve çıkan metraj kutu içi m² değerine bölünerek yukarı yuvarlanır.",
    description:
      "Banyo, mutfak veya balkon için net seramik metrajını, fireli sipariş alanını, tam kutu adedini ve yapıştırıcı çuval ihtiyacını hesaplayın.",
    parentToolName: "MimarAI",
    parentToolHref: "/mimar-ai",
    relatedAiProfileName: "TüketiciAI",
    relatedAiProfileHref: "/tuketici-ai",
    aiPromptTemplate:
      "Banyom için [ALAN] m² seramik alacağım. Kalibre ve ton kodu kontrolü, su yalıtımı (izolasyon) ve C2TE S1 esnek yapıştırıcı için mağaza ve ustaya soracağım kısa kontrol listesi çıkar.",
    officialSource: "TS EN 14411 Seramik Kaplama Standartları",
    disclaimer:
      "Niş, köşe pahı ve pencere dönüşlerinde ek kesim firesi oluşabilir; aynı üretim tonu (kalibre) kutularını tek seferde sipariş edin.",
    faqs: [
      {
        q: "Seramikte neden %10–15 fire eklenir?",
        a: "Kenar kesimleri, boru/tesisat delikleri, kırılma riski ve ileride olası tamirat için aynı ton kodunda yedek bulundurmak içindir.",
      },
      {
        q: "Kutu üzerindeki ton ve kalibre kodu neden önemlidir?",
        a: "Aynı model seramik farklı fırın partilerinde hafif renk veya 1 mm boyut farkı gösterebilir; tüm kutuların aynı kodda olması gerekir.",
      },
      {
        q: "Kaç çuval seramik yapıştırıcısı gerekir?",
        a: "Ortalama 25 kg'lık bir çuval tarak dişine göre 4–5 m² alan döşer.",
      },
    ],
    updatedAt: "2026-12-21",
  },
  {
    slug: "laminat-parke-hesaplama",
    title: "Laminat Parke Paket, Şilte ve Süpürgelik Hesaplayıcı",
    h1: "Laminat parke paket ve fire hesaplayıcı",
    category: "Emlak & Mimari",
    shortAnswer:
      "Oda alanı (En × Boy) üzerine düz döşemede %8–10, balıksırtı/çapraz döşemede %15 fire eklenir; paket içi m² değerine bölünerek tam paket adedi ve çevre uzunluğundan süpürgelik boy sayısı çıkarılır.",
    description:
      "Odanızın ölçüsüne göre kaç paket laminat parke, kaç m² şilte ve kaç boy süpürgelik gerektiğini anında hesaplayın.",
    parentToolName: "MimarAI",
    parentToolHref: "/mimar-ai",
    relatedAiProfileName: "TüketiciAI",
    relatedAiProfileHref: "/tuketici-ai",
    aiPromptTemplate:
      "[ALAN] m² odama laminat parke yaptıracağım. AC4/32. sınıf aşınma, 8mm vs 10mm kalınlık ve kapı altı kesimi konularında satıcıya soracağım 5 pratik soruyu listele.",
    officialSource: "EN 13329 Laminat Zemin Kaplama Sınıfları",
    disclaimer:
      "L şeklinde veya kolonlu odalarda kesim firesi artabilir; parkeler montajdan 24–48 saat önce odada bekletilmelidir.",
    faqs: [
      {
        q: "Ev için hangi parke sınıfı idealdir?",
        a: "Yoğun kullanılan salon ve koridorlarda en az 32. sınıf (AC4) ve 8 mm veya 10 mm kalınlık önerilir.",
      },
      {
        q: "Süpürgelik sayısı nasıl hesaplanır?",
        a: "Oda çevresinden (2 × (En + Boy)) kapı genişliği düşülür, %10 köşe kesim firesi eklenip standart 2,40 m boya bölünür.",
      },
      {
        q: "Parke altı şilte ne işe yarar?",
        a: "Zemindeki milimetrik pürüzleri dengeler, yürüme sesini azaltır ve nem bariyeri sağlar.",
      },
    ],
    updatedAt: "2026-12-21",
  },
  {
    slug: "birim-fiyat-karsilastirma",
    title: "Zeytinyağı, Deterjan ve Market Birim Fiyat (₺/kg · ₺/L) Kıyaslayıcı",
    h1: "İki paket gerçek birim fiyat karşılaştırıcı",
    category: "Tasarruf & Ticaret",
    shortAnswer:
      "Farklı gramaj ve litrelerdeki iki ürünün fiyatını aynı 1 kg / 1 L / 1 adet tabanına böldüğünüzde 'ekonomik boy' görünen paketin gerçekten ucuz olup olmadığını saniyeler içinde görürsünüz.",
    description:
      "Market ve e-ticarette farklı gramaj/yıkama sayısındaki iki ürünü tek birim fiyata indirgeyin, gerçek yüzde tasarrufu görün.",
    parentToolName: "FiyatAI",
    parentToolHref: "/fiyat-ai",
    relatedAiProfileName: "TüketiciAI",
    relatedAiProfileHref: "/tuketici-ai",
    aiPromptTemplate:
      "Aynı kategoride iki paket arasında kaldım: Paket A ([FIYAT_A] TL / [MIKTAR_A]) ve Paket B ([FIYAT_B] TL / [MIKTAR_B]). Birim fiyat farkına ek olarak son kullanma tarihi ve içerik oranında nelere bakmalıyım?",
    officialSource: "6502 sayılı Kanun Fiyat Etiketi Yönetmeliği (Birim Fiyat Zorunluluğu)",
    disclaimer:
      "Etiketlerdeki net ağırlık/hacim esas alınmalıdır; konserve ve salamura ürünlerde süzme ağırlık kontrol edilmelidir.",
    faqs: [
      {
        q: "Büyük boy paket her zaman daha mı ucuzdur?",
        a: "Hayır. Kampanya dönemlerinde küçük paketlerin birim fiyatı (₺/kg veya ₺/L) büyük aile boyundan daha düşük çıkabilir.",
      },
      {
        q: "Deterjan kıyaslarken kg yerine neye bakılmalı?",
        a: "Sadece litre/kg değil, kutu üzerindeki resmî 'yıkama sayısı'na bölerek yıkama başı TL maliyetini kıyaslamak daha doğrudur.",
      },
      {
        q: "Etikette birim fiyat yazması zorunlu mu?",
        a: "Evet, Fiyat Etiketi Yönetmeliği uyarınca perakende satış etiketlerinde satış fiyatının yanında birim fiyat da gösterilmelidir.",
      },
    ],
    updatedAt: "2026-12-21",
  },
  {
    slug: "kidem-ve-ihbar-tazminati",
    title: "Kıdem ve İhbar Tazminatı Ön Hesaplayıcı (Brüt Maaşa Göre)",
    h1: "Kıdem ve ihbar tazminatı ön hesaplayıcı",
    category: "Çalışma & Vergi",
    shortAnswer:
      "Kıdem tazminatı her tam çalışma yılı için 30 günlük giydirilmiş brüt ücret (yasal kıdem tavanı sınırı içinde) üzerinden hesaplanır ve yalnızca binde 7,59 damga vergisi kesilir.",
    description:
      "Çalışma yılınız, brüt maaşınız ve güncel kıdem tavanına göre tahmini kıdem ve ihbar tazminatı tutarlarını ön bilgi olarak görün.",
    parentToolName: "MemurAI",
    parentToolHref: "/memur-ai",
    relatedAiProfileName: "HukukAI",
    relatedAiProfileHref: "/hukuk-ai",
    aiPromptTemplate:
      "[YIL] yıldır çalıştığım işyerinden ayrılış sürecindeyim. Kıdem, ihbar, yıllık izin alacağı ve SGK çıkış kodu kontrolü için iş hukuku avukatıyla görüşmeye giderken yanımda götüreceğim belgeleri listele.",
    officialSource: "1475 s. Kanun m. 14, 4857 s. İş Kanunu m. 17 & Hazine Kıdem Tavanı",
    disclaimer:
      "Genel ön bilgilendirme simülasyonudur; hukuki mütalaa yerine geçmez. Kıdem tavanı her Ocak ve Temmuz'da güncellenir; kesin hesap için avukat veya mali müşavire başvurun.",
    faqs: [
      {
        q: "Kıdem tazminatında hangi vergiler kesilir?",
        a: "Kıdem tazminatından gelir vergisi kesilmez; yalnızca binde 7,59 oranında damga vergisi kesilir (ihbar tazminatında gelir ve damga vergisi kesilir).",
      },
      {
        q: "Kıdem tavanı ne demektir?",
        a: "Brüt maaşınız devletin 6 ayda bir açıkladığı kıdem tazminatı tavanından yüksekse, yıllık kıdem hesabı tavan tutar üzerinden sınırlandırılır.",
      },
      {
        q: "İhbar süresi çalışma yılına göre kaç haftadır?",
        a: "6 aydan az: 2 hafta · 6 ay–1,5 yıl: 4 hafta · 1,5–3 yıl: 6 hafta · 3 yıldan fazla: 8 haftadır.",
      },
    ],
    updatedAt: "2026-12-21",
  },
  {
    slug: "tufe-kira-artisi",
    title: "TÜFE Kira Artış Oranı ve Yeni Kira Bedeli Hesaplayıcı",
    h1: "TÜFE kira artışı ve yeni kira hesaplayıcı",
    category: "Emlak & Mimari",
    shortAnswer:
      "Türk Borçlar Kanunu m. 344 uyarınca konut ve çatılı işyeri yenileme kira artış oranı, bir önceki kira yılında açıklanan 12 aylık TÜFE ortalamasını aşamaz.",
    description:
      "Mevcut kira bedelinize ve TÜİK 12 aylık TÜFE ortalamasına göre yeni aylık kira bedelini, aylık farkı ve yıllık toplam artışı hesaplayın.",
    parentToolName: "EmlakAI",
    parentToolHref: "/emlak-ai",
    relatedAiProfileName: "HukukAI",
    relatedAiProfileHref: "/hukuk-ai",
    aiPromptTemplate:
      "Mevcut kiram [MEVCUT] TL, yenileme ayımda 12 aylık TÜFE oranı %[ORAN]. Bankadan açıklamalı ödeme ve ev sahibiyle yazılı mutabakat kurmak için kibar ve net bir mesaj taslağı yaz.",
    officialSource: "TÜİK 12 Aylık TÜFE Ortalamaları & 6098 s. TBK m. 344",
    disclaimer:
      "Genel hesaplama aracıdır; hukuki tavsiye yerine geçmez. 5 yıllık dönem ve özel sözleşme hükümleri için baroya kayıtlı bir avukata danışın.",
    faqs: [
      {
        q: "Kira zammı hangi TÜFE verisine göre yapılır?",
        a: "Aylık veya yıllık enflasyona değil, yenileme ayından bir önceki ay açıklanan TÜİK '12 Aylık Ortalamalara Göre Değişim (%)' oranına bakılır.",
      },
      {
        q: "Sözleşmede daha düşük bir oran yazıyorsa ne olur?",
        a: "Sözleşmedeki oran 12 aylık TÜFE ortalamasından düşükse kiracı lehine sözleşmedeki oran geçerlidir.",
      },
      {
        q: "Yeni kirayı öderken dekont açıklaması nasıl olmalıdır?",
        a: "Örneğin 'Ocak 2027 Kira Bedeli — [Açık Adres]' yazarak mutlaka banka üzerinden gönderilmelidir.",
      },
    ],
    updatedAt: "2026-12-21",
  },
  {
    slug: "tapu-harci-hesaplama",
    title: "Konut & Arsa Tapu Harcı (%2 Alıcı + %2 Satıcı) Hesaplayıcı",
    h1: "Tapu harcı ve toplam alım-satım masraf hesaplayıcı",
    category: "Emlak & Mimari",
    shortAnswer:
      "Gayrimenkul satışında kanuni tapu harcı satış bedelinin alıcıdan %2, satıcıdan %2 olmak üzere toplam %4'üdür; buna ek olarak tapu döner sermaye bedeli ödenir.",
    description:
      "Ev veya arsa satış bedeline göre alıcı payı (%2), satıcı payı (%2), toplam harç (%4) ve tahmini döner sermaye tutarını hesaplayın.",
    parentToolName: "EmlakAI",
    parentToolHref: "/emlak-ai",
    relatedAiProfileName: "VergiAI",
    relatedAiProfileHref: "/vergi-ai",
    aiPromptTemplate:
      "[TUTAR] TL değerinde konut alırken tapu devrinden önce belediye rayiç bedeli, ipotek/haciz sorgusu, DASK ve güvenli ödeme (Takasbank) için kontrol listesi hazırla.",
    officialSource: "492 sayılı Harçlar Kanunu & TKGM Web Tapu",
    disclaimer:
      "Beyan edilen değer belediye emlak rayiç bedelinin altında olamaz; gerçek satış bedeli üzerinden beyan esastır. Döner sermaye her yıl güncellenir.",
    faqs: [
      {
        q: "Tapu harcı kim tarafından ödenir?",
        a: "Yasal olarak %2 alıcı ve %2 satıcı öder; taraflar aralarında farklı bir paylaşım kararlaştırsa da vergi dairesi karşısında kanuni sorumluluk devam eder.",
      },
      {
        q: "Tapuda düşük bedel göstermenin riski nedir?",
        a: "Eksik harç tespiti halinde alıcı ve satıcıya cezalı harç tahakkuku ile 5 yıl içinde satışta yüksek değer artış kazancı vergisi riski doğar.",
      },
      {
        q: "Tapu güvenliği için nakit yerine ne kullanılmalıdır?",
        a: "Tapu Takas (Takasbank) veya bankaların Güvenli Ödeme sistemleri devir ve para transferini eşzamanlı güvenceye alır.",
      },
    ],
    updatedAt: "2026-12-21",
  },
  {
    slug: "elektrikli-arac-sarj-maliyeti",
    title: "Elektrikli Araç 100 km Şarj Maliyeti & Benzin Kıyaslayıcı",
    h1: "Elektrikli araç şarj maliyeti ve yakıt kıyaslayıcı",
    category: "Tasarruf & Ticaret",
    shortAnswer:
      "100 km'de ortalama 16–18 kWh tüketen bir elektrikli araçta 100 km maliyeti (Tüketim kWh × kWh Birim Fiyatı) formülüyle bulunur; evden AC şarj ile hızlı DC istasyon ve benzinli araç farkı anında kıyaslanır.",
    description:
      "Aracınızın 100 km elektrik tüketimi, ev/DC şarj birim fiyatı ve benzinli muadiliyle aylık/yıllık tasarruf farkını hesaplayın.",
    parentToolName: "ArabaAI",
    parentToolHref: "/araba-ai",
    relatedAiProfileName: "TüketiciAI",
    relatedAiProfileHref: "/tuketici-ai",
    aiPromptTemplate:
      "Ayda ortalama [KM] km yol yapıyorum. Evden AC şarj ve hızlı DC şarj karışımıyla elektrikli araç ile benzinli araç arasında 3 yıllık toplam sahip olma maliyeti kıyaslarken hangi kalemleri (bakım, MTV, kasko) hesaba katmalıyım?",
    officialSource: "EPDK Elektrik Tarifeleri & Şarj Ağı Birim Fiyatları",
    disclaimer:
      "Kış soğuğu, otoyol hızı ve klima kullanımı elektrik tüketimini %15–25 artırabilir; güncel kWh fiyatını kendi tarifenizden girin.",
    faqs: [
      {
        q: "Evden şarj ile dışarıdaki hızlı (DC) şarj farkı neden yüksektir?",
        a: "Mesken elektrik tarifesi ticari yüksek hızlı DC şarj istasyonu kWh tarifesinden belirgin biçimde daha uygundur.",
      },
      {
        q: "Batarya sağlığı için günlük şarj oranı kaç önerilir?",
        a: "NMC bataryalarda günlük kullanımda %20–%80 aralığı sık önerilir; LFP bataryalarda üretici kılavuzundaki haftalık %100 kalibrasyon notuna uyulmalıdır.",
      },
      {
        q: "Elektrikli araçta bakım masrafı farklı mıdır?",
        a: "Motor yağı, buji ve triger gibi kalemler yoktur; ancak lastik, polen filtresi, fren hidroliği ve periyodik yazılım/batarya kontrolleri sürer.",
      },
    ],
    updatedAt: "2026-12-21",
  },
  {
    slug: "kdv-dahil-haric-hesaplama",
    title: "%1, %10, %20 KDV Dahil / Hariç Hızlı Hesaplayıcı",
    h1: "KDV dahil ve KDV hariç hızlı hesaplayıcı",
    category: "Çalışma & Vergi",
    shortAnswer:
      "KDV hariç tutardan KDV dahil tutar (Tutar × (1 + Oran/100)) ile; KDV dahil tutardan KDV hariç matrah ise (Tutar / (1 + Oran/100)) formülüyle bulunur.",
    description:
      "Fatura keserken veya teklif hazırlarken %1, %10 ve %20 oranlarıyla KDV dahil/hariç matrah ve KDV tutarını hatasız hesaplayın.",
    parentToolName: "FiyatAI",
    parentToolHref: "/fiyat-ai",
    relatedAiProfileName: "VergiAI",
    relatedAiProfileHref: "/vergi-ai",
    aiPromptTemplate:
      "Yeni işletme olarak müşteriye [TUTAR] TL + %[ORAN] KDV teklif hazırlıyorum. Teklifte KDV dahil/hariç netliği, ödeme vadesi ve teslim kapsamını anlatan 4 satırlık profesyonel Türkçe teklif notu yaz.",
    officialSource: "3065 sayılı Katma Değer Vergisi Kanunu & GİB",
    disclaimer:
      "Hangi mal veya hizmetin hangi KDV oranına tabi olduğunu fatura kesmeden önce Mali Müşaviriniz (SMMM) ile doğrulayın.",
    faqs: [
      {
        q: "KDV dahil 1.200 TL'nin %20 KDV'si kaç TL'dir?",
        a: "Matrah = 1.200 / 1,20 = 1.000 TL; KDV tutarı = 200 TL'dir. (Doğrudan 1.200 × 0,20 almak yaygın bir hatadır!)",
      },
      {
        q: "Türkiye'de temel KDV oranları nelerdir?",
        a: "Genel olarak temel gıdada %1, belirli hizmet/gıda/tekstil gruplarında %10 ve genel mal/hizmetlerde %20 uygulanır.",
      },
      {
        q: "Fatura kesme süresi kaç gündür?",
        a: "Vergi Usul Kanunu'na göre malın teslimi veya hizmetin yapıldığı tarihten itibaren azami 7 gün içinde fatura düzenlenir.",
      },
    ],
    updatedAt: "2026-12-21",
  },
  {
    slug: "ihracat-fob-cif-maliyet",
    title: "İhracat FOB / CIF Birim Maliyet ve Kâr Marjı Hesaplayıcı",
    h1: "İhracat FOB & CIF teklif maliyet hesaplayıcı",
    category: "Tasarruf & Ticaret",
    shortAnswer:
      "FOB ihracat fiyatı (Üretim + Ambalaj + İç Nakliye + Gümrük + Kâr Marjı) toplamından oluşur; CIF teklifinde bunun üzerine uluslararası navlun ve sigorta bedeli eklenir.",
    description:
      "İlk ihracat teklifinizi hazırlarken ürün adedine göre EXW, FOB ve CIF birim USD/EUR fiyatlarını ve net kâr marjınızı hesaplayın.",
    parentToolName: "İhracatAI",
    parentToolHref: "/ihracat-ai",
    relatedAiProfileName: "VergiAI",
    relatedAiProfileHref: "/vergi-ai",
    aiPromptTemplate:
      "Yurt dışı alıcıya [ADET] adet ürün için FOB ve CIF teklif hazırlıyorum. GTİP kodu, ödeme yöntemi (peşin/akreditif), teslim süresi ve numune şartları için İngilizce-Türkçe teklif kontrol listesi hazırla.",
    officialSource: "ICC Incoterms 2020 & Ticaret Bakanlığı Kolay İhracat Platformu",
    disclaimer:
      "Kesin gümrük masrafları, GTİP mevzuatı ve ihracat KDV iadesi için gümrük müşaviri ve mali müşavirle teyit edilmelidir.",
    faqs: [
      {
        q: "EXW, FOB ve CIF arasındaki temel fark nedir?",
        a: "EXW fabrika kapısı teslimidir; FOB yükleme limanında gemiye teslimi, CIF ise varış limanına kadar navlun ve sigorta dahil teslimi ifade eder.",
      },
      {
        q: "İhracat teklifinde en sık unutulan gizli maliyet hangisidir?",
        a: "İhracat ambalajı/paletleme, gümrük müşavirlik gideri, bankacılık/SWIFT komisyonları ve kur farkı payı sık unutulur.",
      },
      {
        q: "İhracat desteklerini nereden kontrol edebilirim?",
        a: "Ticaret Bakanlığı (ticaret.gov.tr), Kolay İhracat Platformu ve Üretir TeşvikAI / İhracatAI üzerinden güncel çerçeveye ulaşabilirsiniz.",
      },
    ],
    updatedAt: "2026-12-21",
  },
  {
    slug: "brutten-nete-maas-hesaplama",
    title: "2027 Brüt'ten Nete Maaş, Vergi Dilimi ve İşveren Maliyeti Hesaplayıcı",
    h1: "Brüt'ten nete maaş ve işveren maliyeti hesaplayıcı",
    category: "Çalışma & Vergi",
    shortAnswer:
      "Brüt maaştan %14 SGK işçi payı ve %1 işsizlik sigortası düşülerek gelir vergisi matrahı bulunur; kümülatif vergi dilimine göre gelir vergisi ile binde 7,59 damga vergisi hesaplanır ve asgari ücret vergi istisnası eklenerek net maaş elde edilir.",
    description:
      "2027 bordro planlamasında brüt maaşınıza göre aylık net ele geçen tutarı, gelir vergisi dilimi etkisini, SGK kesintilerini ve toplam işveren maliyetini saniyeler içinde hesaplayın.",
    parentToolName: "MemurAI",
    parentToolHref: "/memur-ai",
    relatedAiProfileName: "KariyerAI",
    relatedAiProfileHref: "/kariyer-ai",
    aiPromptTemplate:
      "Aylık [BRUT] TL brüt maaş teklifi aldım. Yılın ilk ayları ile son aylarında vergi dilimi değişiminin net maaşıma etkisini, yemek/yol/yan hak sorularını ve zam görüşmesi kontrol listesini 6 maddede hazırla.",
    officialSource: "5510 sayılı SSGSS Kanunu, 193 sayılı Gelir Vergisi Kanunu & GİB Tarife Cetveli",
    disclaimer:
      "Simülasyon amaçlı ön hesaptır; kümülatif matrah, engellilik indirimi, BES otomatik katılımı ve işveren 5 puanlık Hazine teşviki bordroya göre değişir. Kesin bordro için SMMM veya İK biriminize danışın.",
    faqs: [
      {
        q: "Yıl ortasında net maaşım neden düşer?",
        a: "Kümülatif gelir vergisi matrahınız arttıkça %15'lik ilk dilimden %20 ve %27 dilimlerine geçilir; brüt sözleşmelerde bu durum net maaşta kademeli azalmaya yol açar.",
      },
      {
        q: "Asgari ücret vergi istisnası herkese uygulanır mı?",
        a: "Evet, tüm ücretlilerin brüt maaşının asgari ücrete isabet eden kısmı gelir vergisi ve damga vergisinden istisnadır.",
      },
      {
        q: "İşveren maliyeti brüt maaşın ne kadar üzerindedir?",
        a: "5 puanlık düzenli ödeme teşvikiyle yaklaşık %17,5 (teşviksiz %22,5) işveren SGK + işsizlik primi brüt maaşa eklenir.",
      },
    ],
    updatedAt: "2026-12-21",
  },
  {
    slug: "bes-devlet-katkisi-hesaplama",
    title: "BES %30 Devlet Katkısı ve Uzun Vadeli Birikim Hesaplayıcı",
    h1: "BES %30 devlet katkısı ve birikim hesaplayıcı",
    category: "Finans & Kredi",
    shortAnswer:
      "Bireysel Emeklilik Sistemi'nde (BES) ödediğiniz her katkı payına devlet yıllık brüt asgari ücret tavanı içinde %30 oranında ek katkı sağlar; birikim hem kendi fon getiriniz hem devlet katkısı fon getirisiyle bileşik olarak büyür.",
    description:
      "Aylık BES katkı payınız, birikim süresi ve yıllık tahmini fon getirisine göre toplam kendi katkınızı, %30 devlet katkısını ve vade sonu tahmini fon büyüklüğünü hesaplayın.",
    parentToolName: "FinansAI",
    parentToolHref: "/finans-ai",
    relatedAiProfileName: "VergiAI",
    relatedAiProfileHref: "/vergi-ai",
    aiPromptTemplate:
      "Aylık [KATKI] TL ile [YIL] yıl boyunca BES birikimi planlıyorum. %30 devlet katkısı hak ediş süreleri (3-6-10 yıl ve 56 yaş), fon dağılım değişikliği ve erken çıkış stopaj kesintileri hakkında sade kontrol soruları listele.",
    officialSource: "Emeklilik Gözetim Merkezi (EGM) & SEDDK BES Mevzuatı",
    disclaimer:
      "Yatırım tavsiyesi değildir; tahmini getiri oranı simülasyon içindir. Devlet katkısı hak edişi 3. yılda %15, 6. yılda %35, 10. yılda %60 ve 10 yıl + 56 yaş emeklilikte %100'dür.",
    faqs: [
      {
        q: "BES %30 devlet katkısının yıllık üst sınırı nedir?",
        a: "Bir takvim yılında yararlanılabilecek azami devlet katkısı, ilgili yılın yıllık toplam brüt asgari ücretinin %30'u ile sınırlıdır.",
      },
      {
        q: "Devlet katkısının tamamını ne zaman hak ederim?",
        a: "Sistemde en az 10 yıl kalıp 56 yaşını doldurarak emeklilik hakkı kazandığınızda devlet katkısı ve getirilerinin %100'ü size ödenir.",
      },
      {
        q: "BES fon dağılımını yılda kaç kez değiştirebilirim?",
        a: "Mevzuat gereği katılımcılar fon dağılım tercihlerini yılda en fazla 12 kez güncelleyebilir.",
      },
    ],
    updatedAt: "2026-12-21",
  },
  {
    slug: "mtv-ve-yillik-arac-gideri",
    title: "2027 MTV Taksit ve Yıllık Araç Sahip Olma Maliyeti Hesaplayıcı",
    h1: "MTV ve yıllık araç toplam maliyet hesaplayıcı",
    category: "Tasarruf & Ticaret",
    shortAnswer:
      "Motorlu Taşıtlar Vergisi (MTV) her yıl Ocak ve Temmuz aylarında iki eşit taksitte ödenir; gerçek araç bütçesi için yıllık MTV'ye zorunlu trafik sigortası, kasko, periyodik bakım ve yıllık yakıt/şarj tutarı eklenerek aylık sabit araç gideri bulunur.",
    description:
      "Ocak ve Temmuz MTV taksitlerinizle birlikte kasko, trafik sigortası, bakım ve yakıt giderlerini tek tabloda toplayıp aracınızın gerçek aylık ve kilometre başı maliyetini görün.",
    parentToolName: "ArabaAI",
    parentToolHref: "/araba-ai",
    relatedAiProfileName: "TüketiciAI",
    relatedAiProfileHref: "/tuketici-ai",
    aiPromptTemplate:
      "Aracımın yıllık MTV, sigorta, bakım ve yakıt toplam giderini bütçelemek istiyorum. Kasko poliçesinde İMM limiti, ikame araç ve yetkili/özel servis farkı için sigorta acentesine soracağım 6 soruyu yaz.",
    officialSource: "Gelir İdaresi Başkanlığı (GİB) MTV Tarifesi & SBM Sigorta Rehberi",
    disclaimer:
      "Resmî MTV tutarı aracın tescil yılı, motor hacmi/kW gücü ve taşıt değerine göre GİB Dijital Vergi Dairesi'nden kesinleştirilmelidir.",
    faqs: [
      {
        q: "MTV taksitleri hangi aylarda ödenir?",
        a: "Birinci taksit her yıl 1–31 Ocak arasında, ikinci taksit ise 1–31 Temmuz arasında ödenir.",
      },
      {
        q: "Elektrikli araçlarda MTV nasıl hesaplanır?",
        a: "Sadece elektrikli motorlu araçlar, motor gücü (kW) ve araç yaşına göre belirlenen tarifenin %25'i oranında indirimli MTV öder.",
      },
      {
        q: "Kredi kartıyla MTV ödemesinde taksit yapılır mı?",
        a: "Birçok banka Ocak ve Temmuz dönemlerinde GİB üzerinden yapılan MTV ödemelerine 2–4 faizsiz taksit kampanyası sunar; PuanAI üzerinden bankanızın güncel koşullarını inceleyebilirsiniz.",
      },
    ],
    updatedAt: "2026-12-21",
  },
  {
    slug: "dask-ve-konut-sigortasi-tahmini",
    title: "DASK & Konut Sigortası Teminat ve Yıllık Prim Ön Hesaplayıcı",
    h1: "DASK teminatı ve konut sigortası bütçe hesaplayıcı",
    category: "Emlak & Mimari",
    shortAnswer:
      "Zorunlu Deprem Sigortası (DASK) teminat tutarı dairenin brüt m² alanı ile resmî m² birim maliyetinin çarpımıyla (azami teminat tavanı dahilinde) hesaplanır; binanın gerçek yeniden yapım ve eşya değeri için ek isteğe bağlı konut sigortası tamamlayıcı olarak yapılır.",
    description:
      "Konutunuzun brüt metrekaresi, deprem risk bölgesi ve eşya değerine göre DASK bina teminatını, tahmini yıllık prim aralığını ve eksik sigorta açığını ön bilgi olarak hesaplayın.",
    parentToolName: "EmlakAI",
    parentToolHref: "/emlak-ai",
    relatedAiProfileName: "HukukAI",
    relatedAiProfileHref: "/hukuk-ai",
    aiPromptTemplate:
      "[M2] m² dairem için DASK ve tamamlayıcı konut sigortası yaptıracağım. Deprem sonrası eksik sigorta (underinsurance) riski, eşya teminatı, su baskını ve kira kaybı klozları için sigortacıma soracağım 6 kritik soruyu çıkar.",
    officialSource: "Doğal Afet Sigortaları Kurumu (DASK) Tarife ve Talimat Tebliği",
    disclaimer:
      "Ön bilgilendirme simülasyonudur; kesin DASK primi UAVT adres kodu, yapı tarzı, bina inşa yılı ve güncel DASK m² birim bedeline göre sigorta şirketinizce belirlenir.",
    faqs: [
      {
        q: "DASK tüm ev değerini karşılar mı?",
        a: "Hayır. DASK arsa payını değil, yalnızca binanın belirlenen m² birim bedeli ve üst tavan sınırına kadar yeniden inşa maliyetini karşılar; kalan kısım için konut sigortası yaptırılır.",
      },
      {
        q: "DASK olmadan elektrik/su aboneliği veya tapu işlemi yapılır mı?",
        a: "Hayır. Tapu devri, konut kredisi kullanımı ve elektrik/su/doğalgaz aboneliklerinde geçerli DASK poliçesi zorunludur.",
      },
      {
        q: "Kiracılar konut sigortası yaptırabilir mi?",
        a: "DASK mal sahibi adına yapılır; ancak kiracılar kendi mobilya, beyaz eşya ve elektronik eşyaları için 'eşya sigortası' yaptırabilir.",
      },
    ],
    updatedAt: "2026-12-21",
  },
  {
    slug: "altin-doviz-reel-getiri",
    title: "Altın & Döviz Enflasyon Arındırılmış Reel Getiri Hesaplayıcı",
    h1: "Enflasyon arındırılmış reel getiri hesaplayıcı",
    category: "Finans & Kredi",
    shortAnswer:
      "Nominal kazanç tek başına alım gücünü göstermez; gerçek (reel) getiri Fisher formülüyle ((1 + Nominal Getiri) / (1 + Enflasyon Oranı) − 1) şeklinde hesaplanır ve birikiminizin alım gücünün artıp artmadığını netleştirir.",
    description:
      "Altın, döviz, mevduat veya herhangi bir varlıktaki alış-satış fiyatınız ile aynı dönemdeki enflasyon oranını girin; nominal kârın ötesinde gerçek alım gücü kazancınızı hesaplayın.",
    parentToolName: "FinansAI",
    parentToolHref: "/finans-ai",
    relatedAiProfileName: "VergiAI",
    relatedAiProfileHref: "/vergi-ai",
    aiPromptTemplate:
      "Bir birikim aracında %[NOMINAL] nominal artış, aynı dönemde %[ENFLASYON] enflasyon yaşandı. Alım gücü korunması, alım-satım makas maliyeti ve sepet çeşitlendirmesi kavramlarını yatırım tavsiyesi vermeden sade Türkçe açıkla.",
    officialSource: "TÜİK Finansal Yatırım Araçlarının Reel Getiri Oranları Metodolojisi",
    disclaimer:
      "Eğitim ve finansal okuryazarlık simülasyonudur; yatırım tavsiyesi değildir. Kur/altın alış-satış makası ve kambiyo/stopaj kesintileri gerçek net sonucu etkiler.",
    faqs: [
      {
        q: "Nominal %45 kazanç, %40 enflasyonda neden %5 reel getiri etmez?",
        a: "Reel getiri basit çıkarma ile değil bölme (Fisher formülü) ile bulunur: (1,45 / 1,40) − 1 = %3,57 reel getiri eder.",
      },
      {
        q: "Alım-satım makas farkı getiriyi nasıl etkiler?",
        a: "Özellikle kısa vadede banka veya kuyumcu alış-satış makası %2–%5 arası başlangıç maliyeti doğurabilir; reel kazanç için makasın aşılması gerekir.",
      },
      {
        q: "Hangi enflasyon verisini kullanmalıyım?",
        a: "Resmî dönem karşılaştırmalarında TÜİK TÜFE veya kendi hane sepetinizin aynı dönemdeki fiyat artış oranını baz alabilirsiniz.",
      },
    ],
    updatedAt: "2026-12-21",
  },
  {
    slug: "sahis-vs-limited-sirket-maliyeti",
    title: "Şahıs Şirketi vs Limited Şirket Yıllık Vergi & Maliyet Kıyaslayıcı",
    h1: "Şahıs şirketi vs Limited şirket maliyet kıyaslayıcı",
    category: "Çalışma & Vergi",
    shortAnswer:
      "Şahıs şirketinde kâr artan oranlı gelir vergisi (%15–%40) ile vergilendirilirken Limited şirkette sabit kurumlar vergisi (%25) uygulanır; ancak Limited şirkette kuruluş, aylık SMMM ve kâr dağıtımı stopajı da toplam hesaba katılmalıdır.",
    description:
      "Yıllık tahmini net kârınız, 29 yaş altı Genç Girişimci istisnası durumunuz ve aylık muhasebe/Bağ-Kur giderlerinize göre Şahıs ve Limited şirket toplam yıllık yükünü karşılaştırın.",
    parentToolName: "VergiAI",
    parentToolHref: "/vergi-ai",
    relatedAiProfileName: "VergiAI",
    relatedAiProfileHref: "/vergi-ai",
    aiPromptTemplate:
      "Yıllık tahmini [KAR] TL net kâr hedefleyen bir iş kuruyorum. Şahıs şirketi mi Limited şirket mi seçerken mali müşavirime (SMMM) soracağım kâr dağıtımı, Genç Girişimci istisnası, e-Fatura ve şirket kapatma maliyet sorularını 7 maddede hazırla.",
    officialSource: "193 s. Gelir Vergisi Kanunu, 5520 s. Kurumlar Vergisi Kanunu & GİB",
    disclaimer:
      "Genel karşılaştırma simülasyonudur; mali müşavirlik veya hukuki danışmanlık yerine geçmez (3568 s. Kanun). Kesin şirket türü kararı için yetkili SMMM ile görüşün.",
    faqs: [
      {
        q: "Hangi kâr seviyesinde Limited şirket avantajlı olmaya başlar?",
        a: "Şahıs şirketinde gelir vergisi dilimi %35 ve %40'a çıktıkça kurumlar vergisi (%25) farkı büyür; ancak Limited'den şahsa nakit kâr dağıtımı yapıldığında stopaj ekleneceği unutulmamalıdır.",
      },
      {
        q: "Genç Girişimci istisnası Limited şirkette geçerli midir?",
        a: "Hayır. 18–29 yaş arası ilk kez mükellef olanlara sağlanan 3 yıllık gelir vergisi istisnası ve 1 yıllık Bağ-Kur desteği yalnızca şahıs işletmeleri ve adi ortaklıklarda geçerlidir.",
      },
      {
        q: "Hangi şirketi açmak ve kapatmak daha kolaydır?",
        a: "Şahıs şirketi aynı gün dijital vergi dairesinden düşük maliyetle açılıp kapatılabilir; Limited şirkette ticaret sicil tescili ve tasfiye süreci daha uzun ve maliyetlidir.",
      },
    ],
    updatedAt: "2026-12-21",
  },
];

export function getCalculatorBySlug(slug: string): CalculatorSpec | undefined {
  return CALCULATOR_CATALOG.find((c) => c.slug === slug);
}
