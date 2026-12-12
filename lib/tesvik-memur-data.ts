export type SupportCategory = "all" | "aile_cocuk" | "evlilik_genc" | "bakim_engelli" | "fatura_kira" | "iskur_kosgeb";

export type SupportProgram = {
  id: string;
  slug: string;
  title: string;
  shortTitle: string;
  category: Exclude<SupportCategory, "all">;
  badge: string;
  institution: string;
  amountSummary: string;
  paymentFrequency: string;
  incomeRuleType: "no_limit" | "one_third_min_wage" | "two_thirds_min_wage" | "entrepreneur";
  maxPerCapitaIncomeTL: number | null;
  requiresChildren?: boolean;
  summary: string;
  seoDescription: string;
  requirements: string[];
  steps: string[];
  applicationChannel: string;
  officialUrl: string;
  updatedAt: string;
};

// 2026 referans hane içi kişi başı gelir eşikleri (Net asgari ücretin 1/3 ve 2/3 dilimleri)
export const ONE_THIRD_THRESHOLD = 9358;
export const TWO_THIRDS_THRESHOLD = 18716;

export const SUPPORT_PROGRAMS: SupportProgram[] = [
  {
    id: "dogum-cocuk-yardimi",
    slug: "dogum-ve-cocuk-yardimi",
    title: "Yeni Doğum ve Çocuk Yardımı Başvuru Şartları (1., 2., 3. Çocuk Parası)",
    shortTitle: "Yeni Doğum ve Çocuk Yardımı (5.000 TL / Ay)",
    category: "aile_cocuk",
    badge: "GELİR ŞARTSIZ · E-DEVLET",
    institution: "Aile ve Sosyal Hizmetler Bakanlığı",
    amountSummary: "1. çocuk 5.000 TL tek seferlik · 2. çocuk 1.500 TL/ay · 3. ve sonraki çocuklar 5.000 TL/ay",
    paymentFrequency: "Çocuk 5 yaşını (60 ay) tamamlayana kadar her ay düzenli ödeme",
    incomeRuleType: "no_limit",
    maxPerCapitaIncomeTL: null,
    requiresChildren: true,
    summary:
      "Türk vatandaşlarına yeni doğan çocuklar için gelir şartı aranmaksızın verilen doğrudan nakdi aile desteğidir. 2. çocuk için aylık 1.500 TL, 3. ve sonraki çocuklar için aylık 5.000 TL çocuk 5 yaşını doldurana kadar annenin hesabına yatırılır.",
    seoDescription:
      "Doğum yardımı ve çocuk parası başvuru şartları: 1. çocuk 5.000 TL, 2. çocuk aylık 1.500 TL, 3. çocuk aylık 5.000 TL e-Devlet başvuru ekranı ve 60 aylık ödeme hesaplama.",
    requirements: [
      "Türkiye Cumhuriyeti vatandaşı veya Mavi Kart sahibi olmak",
      "Canlı doğumun gerçekleşmiş olması ve nüfus müdürlüğünde Kimlik Paylaşım Sistemine (KPS) kaydı",
      "Hane gelir şartı aranmaz; çalışan, emekli veya çalışmayan tüm aileler başvurabilir",
    ],
    steps: [
      "Çocuğun doğum raporunun ardından nüfus müdürlüğünden kimlik kaydını tamamlayın.",
      "e-Devlet Kapısı üzerinden 'Aile ve Sosyal Hizmetler Bakanlığı - Doğum Yardımı Başvurusu' ekranına girin.",
      "Ödemenin yatırılacağı IBAN / PTT bilgisini onaylayarak başvuruyu tamamlayın.",
    ],
    applicationChannel: "e-Devlet Kapısı (Doğum Yardımı Başvurusu)",
    officialUrl: "https://www.turkiye.gov.tr/ashb-dogum-yardimi-basvurusu",
    updatedAt: "2026-07-25",
  },
  {
    id: "sed-yardimi",
    slug: "aile-destek-ve-sed-yardimi",
    title: "SED Yardımı ve Aile Sosyal Destek Ödemesi Gelir Kriteri Hesaplama",
    shortTitle: "SED Yardımı (Okul & Çocuk Bakım Maaşı)",
    category: "aile_cocuk",
    badge: "AYLIK DÜZENLİ ÖDEME",
    institution: "Aile ve Sosyal Hizmetler Bakanlığı",
    amountSummary: "Çocuğun eğitim kademesine göre aylık ortalama 6.500 TL – 11.500 TL",
    paymentFrequency: "Her ayın 15'i ile 20'si arasında düzenli aylık ödeme",
    incomeRuleType: "one_third_min_wage",
    maxPerCapitaIncomeTL: ONE_THIRD_THRESHOLD,
    requiresChildren: true,
    summary:
      "Ekonomik güçlük çeken ailelerin çocuklarının okul, kırtasiye, beslenme ve temel bakım giderlerini karşılamak üzere okul öncesi, ilköğretim, ortaöğretim ve yükseköğrenim kademelerine göre her ay ödenir.",
    seoDescription:
      "SED yardımı (Sosyal ve Ekonomik Destek) ne kadar, kimlere verilir? Okul öncesi, ilkokul, lise ve üniversite çocuk bakım maaşı gelir sınırı ve e-Devlet başvuru rehberi.",
    requirements: [
      "Hane içinde kişi başına düşen gelirin net asgari ücretin 1/3'ünün altında olması",
      "Hanede eğitim gören veya bakım desteğine ihtiyaç duyan çocuk bulunması",
      "Sosyal Hizmet Merkezi uzmanlarının yaptığı sosyal inceleme raporunun olumlu olması",
    ],
    steps: [
      "e-Devlet üzerinden 'Sosyal ve Ekonomik Destek (SED) Ön Başvurusu' formunu doldurun.",
      "Sistem üzerinden veya Sosyal Hizmet Merkezi davetinde çocukların öğrenci belgelerini paylaşın.",
      "Onay sonrasında ödemeleri her ay PTT veya tanımlı banka hesabınızdan takip edin.",
    ],
    applicationChannel: "e-Devlet SED Başvurusu veya İl/İlçe Sosyal Hizmet Merkezleri",
    officialUrl: "https://www.turkiye.gov.tr/ashb-sosyal-ekonomik-destek-on-basvurusu",
    updatedAt: "2026-07-25",
  },
  {
    id: "aile-genclik-evlilik-kredisi",
    slug: "evlenecek-genclere-150-bin-tl-faizsiz-evlilik-kredisi",
    title: "Evlenecek Gençlere 150.000 TL Faizsiz Evlilik Kredisi (Aile ve Gençlik Fonu)",
    shortTitle: "150.000 TL Faizsiz Evlilik Kredisi",
    category: "evlilik_genc",
    badge: "FAİZSİZ · 2 YIL ÖDEMESİZ",
    institution: "Aile ve Sosyal Hizmetler Bakanlığı",
    amountSummary: "150.000 TL (0 Faiz · İlk 24 ay geri ödemesiz · 48 ay eşit taksit)",
    paymentFrequency: "Nikâh bildirimi sonrası tek seferde hesaba aktarım",
    incomeRuleType: "two_thirds_min_wage",
    maxPerCapitaIncomeTL: TWO_THIRDS_THRESHOLD,
    summary:
      "81 ilin tamamında yeni evlenecek genç çiftlere sunulan, ilk 2 yılı geri ödemesiz ve 48 ay vadeli tamamen faizsiz 150.000 TL tutarındaki çeyiz ve ev kurma desteğidir.",
    seoDescription:
      "Aile ve Gençlik Fonu 150 bin TL faizsiz evlilik kredisi başvuru şartları, yaş sınırı (18-29), gelir kriteri ve 2 yıl geri ödemesiz aylık taksit tablosu.",
    requirements: [
      "Başvuru tarihinde her iki eş adayının da 18–29 yaş aralığında olması (30 yaşından gün almamış olmak)",
      "Çiftlerin son 6 aylık toplam gelir ortalamasının 2 asgari ücretten fazla olmaması",
      "Resmî nikâh tarihine en az 2 ay, en fazla 6 ay kalmış olması ve evlilik öncesi eğitim programına katılmak",
    ],
    steps: [
      "Belediyeden alınan resmî nikâh gününüzle birlikte e-Devlet 'Evlenecek Gençlerin Desteklenmesi Projesi' ekranına girin.",
      "Eş adayının e-Devlet üzerinden başvuruyu onaylamasını sağlayın.",
      "Bakanlığın sunduğu ücretsiz evlilik öncesi eğitim ve danışmanlık modülünü tamamlayın.",
    ],
    applicationChannel: "e-Devlet / ailegenclikfonu.aile.gov.tr",
    officialUrl: "https://www.turkiye.gov.tr/ashb-evlenecek-genclere-destek-projesi",
    updatedAt: "2026-07-25",
  },
  {
    id: "evde-bakim-maasi",
    slug: "evde-bakim-maasi-ve-engelli-ayligi",
    title: "Evde Bakım Maaşı ve 65 Yaş / Engelli Aylığı Gelir Sınırı Hesaplama",
    shortTitle: "Evde Bakım Maaşı & Engelli/Yaşlı Aylığı",
    category: "bakim_engelli",
    badge: "MEMUR KATSAYILI AYLIK",
    institution: "Aile ve Sosyal Hizmetler Bakanlığı & SYDV",
    amountSummary: "Evde Bakım: Aylık 10.125 TL+ · 65 Yaş ve %40-%70+ Engelli Aylığı düzenli ödeme",
    paymentFrequency: "Her ay düzenli banka veya PTT ödemesi",
    incomeRuleType: "two_thirds_min_wage",
    maxPerCapitaIncomeTL: TWO_THIRDS_THRESHOLD,
    summary:
      "Tam bağımlı (ağır engelli) raporu bulunan vatandaşların ailesi yanında bakımını üstlenen yakınlarına ödenen Evde Bakım Maaşı ile sosyal güvencesi olmayan 65 yaş üstü ve engelli vatandaşlara bağlanan 2022 sayılı Kanun aylıklarını kapsar.",
    seoDescription:
      "Evde bakım maaşı ne kadar, gelir kriteri nasıl hesaplanır? 65 yaş yaşlılık aylığı ve engelli maaşı kişi başı gelir sınırı ve e-Devlet sorgulama rehberi.",
    requirements: [
      "Evde bakım için sağlık kurulu raporunda 'Tam Bağımlı' (çocuklarda 'Çok İleri Düzeyde ÖGV') ibaresi",
      "Evde bakım maaşında kişi başı gelirin net asgari ücretin 2/3'ünden az olması",
      "65 yaş ve engelli aylığında SGK geliri olmaması ve kişi başı gelirin asgari ücretin 1/3'ünden az olması",
    ],
    steps: [
      "Yetkili devlet/şehir hastanesinden alınan e-Rapor veya ÇÖZGER belgesini hazırlayın.",
      "Evde bakım için Aile ve Sosyal Hizmetler İl/İlçe Müdürlüğüne; 65 yaş/engelli aylığı için e-Devlet Sosyal Yardım ekranına başvurun.",
      "Ödeme durumunu her ay e-Devlet üzerinden T.C. kimlik numaranızla sorgulayın.",
    ],
    applicationChannel: "e-Devlet Sosyal Yardım Başvuru Hizmeti & İl Müdürlükleri",
    officialUrl: "https://www.turkiye.gov.tr/ashb-engelli-evde-bakim-odeme-bilgileri-sorgulama",
    updatedAt: "2026-07-25",
  },
  {
    id: "dogalgaz-elektrik-fatura-destegi",
    slug: "dogalgaz-elektrik-fatura-ve-kira-destegi",
    title: "Doğalgaz Tüketim Desteği, Elektrik Faturası Yardımı ve Kira Desteği",
    shortTitle: "Doğalgaz, Elektrik & Kira Yardımı",
    category: "fatura_kira",
    badge: "FATURA & KİRA DESTEĞİ",
    institution: "Aile Bakanlığı & Çevre, Şehircilik ve İklim Değişikliği Bakanlığı",
    amountSummary: "Doğalgaz: 1.500–3.500 TL/yıl · Elektrik: 155 kWh/ay · Dönüşüm Kira: 5.500–8.000 TL/ay",
    paymentFrequency: "Fatura ibrazıyla PTT'den aylık indirim & aylık kira ödemesi",
    incomeRuleType: "one_third_min_wage",
    maxPerCapitaIncomeTL: ONE_THIRD_THRESHOLD,
    summary:
      "Dar gelirli ev sahibi ve kiracı hanelere verilen Doğalgaz ve Elektrik Faturası Tüketim Desteği ile kentsel dönüşüm kapsamındaki konutlarda malik ve kiracılara ödenen karşılıksız kira yardımlarını içerir.",
    seoDescription:
      "e-Devlet doğalgaz tüketim desteği, elektrik faturası yardımı ve kentsel dönüşüm kira yardımı başvuru şartları. Kiracılar ve ev sahipleri nasıl başvurur?",
    requirements: [
      "Doğalgaz/elektrik desteği için ikamet adresinde geçerli abonelik ve SYDV gelir kriteri uygunluğu",
      "Kentsel dönüşüm kira yardımı için riskli yapı tespiti onaylanmış binada malik veya kiracı olmak (gelir şartı aranmaz)",
      "Evde tıbbi cihaza bağlı kronik hasta varsa ek Elektrik Tüketim Desteği ve kesinti güvencesi",
    ],
    steps: [
      "Enerji destekleri için e-Devlet 'Sosyal Yardım Başvuru Hizmeti' ekranından abone numaranızı girerek başvurun.",
      "Onaylanan doğalgaz/elektrik desteğini PTT şubelerinden veya e-Devlet 'PTT Üzerinden Yapılan Kurum Ödemeleri' ekranından faturanıza yansıtın.",
      "Kentsel dönüşüm kira yardımı için e-Devlet 'Hak Sahipleri İçin Kira Yardımı Başvurusu' ekranını kullanın.",
    ],
    applicationChannel: "e-Devlet Sosyal Yardım & Kentsel Dönüşüm Kira Başvurusu",
    officialUrl: "https://www.turkiye.gov.tr/ashb-sosyal-yardim-basvuru-hizmeti",
    updatedAt: "2026-07-25",
  },
  {
    id: "kosgeb-girisimci-hibe",
    slug: "kosgeb-girisimci-hibesi-ve-iskur-iup",
    title: "KOSGEB Kadın / Genç Girişimci Hibesi ve İŞKUR İşgücü Uyum Programı (İUP)",
    shortTitle: "KOSGEB 2 Milyon TL Destek & İŞKUR İUP",
    category: "iskur_kosgeb",
    badge: "HİBE + YARI ZAMANLI GELİR",
    institution: "KOSGEB & Türkiye İş Kurumu (İŞKUR)",
    amountSummary: "KOSGEB İş Geliştirme: 150.000 TL – 2.000.000 TL · İŞKUR İUP: Günlük Cep Harçlığı + GSS",
    paymentFrequency: "Proje/kuruluş ödemesi (KOSGEB) & Aylık çalışma günü ödemesi (İŞKUR)",
    incomeRuleType: "entrepreneur",
    maxPerCapitaIncomeTL: null,
    summary:
      "Kendi işini kurmak isteyen kadın, genç ve teknoloji girişimcilerine KOSGEB tarafından sağlanan kuruluş/makine-teçhizat destekleri ile İŞKUR'un kamu kurumlarında haftada 3 gün çalışma imkânı sunan İşgücü Uyum Programını (İUP) kapsar.",
    seoDescription:
      "KOSGEB kadın ve genç girişimci hibe desteği 2 milyon TL başvuru şartları ve İŞKUR İşgücü Uyum Programı (İUP / TYP) günlük ödeme hesaplama rehberi.",
    requirements: [
      "KOSGEB desteği için ücretsiz KOSGEB e-Akademi Girişimcilik Eğitimini iş kurmadan önce tamamlamak",
      "Kadın, genç (<30 yaş), engelli ve birinci derece şehit/gazi yakınlarına kuruluş desteğinde ek limit",
      "İŞKUR İUP için 18 yaşını doldurmuş, İŞKUR'a kayıtlı işsiz olmak (örgün üniversite öğrencileri de başvurabilir)",
    ],
    steps: [
      "Girişimciler için lms.kosgeb.gov.tr üzerinden Geleneksel veya İleri Girişimci eğitimini tamamlayın.",
      "Şirket kuruluşu sonrası e-Devlet KOSGEB ekranından İş Kurma / İş Geliştirme çağrısına başvurun.",
      "İŞKUR İUP için esube.iskur.gov.tr üzerinden ilinizdeki kamu kurumlarının açık İUP ilanlarına başvurun.",
    ],
    applicationChannel: "KOSGEB e-Hizmetler & İŞKUR e-Şube (esube.iskur.gov.tr)",
    officialUrl: "https://www.kosgeb.gov.tr/site/tr/genel/destekler/3/destekler",
    updatedAt: "2026-07-25",
  },
  {
    id: "sgk-dogum-parasi-analik-odenegi",
    slug: "sgk-dogum-parasi-sut-izni-ve-analik-is-goremezlik-odenegi",
    title: "SGK Doğum Parası (Analık İş Göremezlik Ödeneği) ve Emzirme / Süt Parası Hesaplama",
    shortTitle: "SGK 112 Gün Doğum Rapor Parası & Süt Parası",
    category: "aile_cocuk",
    badge: "112 GÜNLÜK MAAŞ ÖDEMESİ · SGK",
    institution: "Sosyal Güvenlik Kurumu (SGK 4A / 4B Analık Sigortası)",
    amountSummary: "Doğum Öncesi 8 Hafta + Doğum Sonrası 8 Hafta (112 Gün) Brüt Maaşın 2/3'ü + Tek Seferlik Emzirme Ödeneği",
    paymentFrequency: "Rapor bitimini takip eden ay Ziraat Bankası / PTT üzerinden tek seferde veya parçalı ödeme",
    incomeRuleType: "no_limit",
    maxPerCapitaIncomeTL: null,
    requiresChildren: true,
    summary:
      "Sigortalı çalışan (4A SSK ve kendi adına prim borcu olmayan 4B Bağ-Kur) annelere doğumdan önceki 8 hafta ve doğumdan sonraki 8 hafta (çoğul gebelikte 18 hafta / 126 gün) çalışmadıkları süre için SGK tarafından ödenen analık geçici iş göremezlik ödeneği ve emzirme yardımıdır.",
    seoDescription:
      "SGK doğum parası (analık rapor parası) ne kadar, nasıl hesaplanır? 112 günlük doğum izni ücreti, asgari ücretli doğum parası ve e-Devlet süt parası sorgulama.",
    requirements: [
      "Doğumdan önceki son 1 yıl içinde en az 90 gün kısa vadeli sigorta kolları (analık) primi bildirilmiş olması",
      "İstirahat (doğum izni) süresince işyerinde fiilen çalışmamış ve hastaneden e-Rapor düzenlenmiş olması",
      "Emzirme (süt) ödeneği için annenin veya sigortalı eşinin son 1 yılda en az 120 gün prim şartını sağlaması",
    ],
    steps: [
      "32. haftada hekiminizden 'Çalışamaz' (veya 37. haftaya kadar 'Çalışabilir') elektronik analık raporunuzu alın.",
      "İşvereninizin SGK e-Vizite sisteminden çalışmazlık onayını girmesinin ardından e-Devlet '4A/4B İşgöremezlik Ödemesi Görme' ekranını kontrol edin.",
      "e-Devlet 'Şahıs Ödemeleri Banka Hesabı Tanımlama' menüsünden kendi IBAN numaranızı kaydederek ödemeyi hesabınıza alın.",
    ],
    applicationChannel: "Otomatik e-Rapor / SGK e-Vizite & e-Devlet Şahıs Ödemeleri",
    officialUrl: "https://www.turkiye.gov.tr/sgk-isgoremezlik-odemesi-gorme",
    updatedAt: "2026-12-12",
  },
  {
    id: "iskur-issizlik-maasi",
    slug: "iskur-issizlik-maasi-sartlari-ve-hesaplama",
    title: "İŞKUR İşsizlik Maaşı Başvuru Şartları, Kaç Ay Alınır ve Maaşa Göre Hesaplama",
    shortTitle: "İŞKUR İşsizlik Maaşı (6 - 10 Ay Ödeme)",
    category: "iskur_kosgeb",
    badge: "6 - 10 AY NAKİT MAAŞ + GSS",
    institution: "Türkiye İş Kurumu (İŞKUR — 4447 Sayılı İşsizlik Sigortası Kanunu)",
    amountSummary: "Son 4 Aylık Brüt Kazanç Ortalamasının %40'ı (Brüt Asgari Ücretin %80 Tavan Sınırına Kadar) + Ücretsiz Sağlık (GSS)",
    paymentFrequency: "Her ayın 5'inde tanımlı IBAN veya PTT hesabına düzenli ödeme",
    incomeRuleType: "no_limit",
    maxPerCapitaIncomeTL: null,
    summary:
      "Kendi istek ve kusuru dışında işten çıkarılan (SGK Kod 04, 17, 18, 23, 24, 25/II hariç haklı fesih vb.) sigortalılara son 3 yıldaki prim gün sayısına göre 180 gün (6 ay), 240 gün (8 ay) veya 300 gün (10 ay) boyunca İŞKUR tarafından ödenen işsizlik ödeneğidir.",
    seoDescription:
      "İŞKUR işsizlik maaşı alma şartları ve hesaplama: 600, 900 ve 1080 prim gününe göre işsizlik ödeneği ne kadar, işten çıkış sonrası kaç gün içinde başvurulur?",
    requirements: [
      "İş sözleşmesinin sona erdiği tarihten önceki son 120 gün hizmet akdine tabi olmak",
      "Son 3 yıl içinde en az 600 gün işsizlik sigortası primi ödenmiş olmak (600 gün=6 ay, 900 gün=8 ay, 1080 gün=10 ay)",
      "İşten ayrılış tarihinden itibaren en geç 30 gün içinde e-Devlet veya İŞKUR üzerinden başvuru yapmak",
    ],
    steps: [
      "İşten çıkış bildirgenizdeki SGK işten ayrılış kodunun işsizlik maaşına uygun olduğunu e-Devlet'ten doğrulayın.",
      "30 günlük hak düşürücü süreyi geçirmeden e-Devlet 'İşsizlik Ödeneği Başvurusu' formunu IBAN bilginizle onaylayın.",
      "İzleyen ayın 5'inden itibaren ödemenizi ve Genel Sağlık Sigortası (GSS) kapsamınızı takip edin.",
    ],
    applicationChannel: "e-Devlet İşsizlik Ödeneği Başvurusu & İŞKUR e-Şube",
    officialUrl: "https://www.turkiye.gov.tr/iskur-issizlik-odenegi-basvurusu",
    updatedAt: "2026-12-12",
  },
  {
    id: "yaslilik-dul-yetim-ayligi",
    slug: "65-yas-ayligi-dul-ve-yetim-maasi-basvuru-rehberi",
    title: "65 Yaş Yaşlılık Aylığı, Eşi Vefat Eden Kadınlara Yardım ve Dul / Yetim Maaşı Hesaplama",
    shortTitle: "65 Yaş Maaşı & Dul / Yetim Aylığı",
    category: "bakim_engelli",
    badge: "DÜZENLİ SOSYAL GÜVENCE",
    institution: "Aile ve Sosyal Hizmetler Bakanlığı & SGK Hak Sahibi Aylıkları",
    amountSummary: "65 Yaş Aylığı (Memur Katsayısına Endeksli) · SGK Dul Aylığı (%50 veya %75 Hisse) + Yetim Aylığı (%25 Hisse)",
    paymentFrequency: "Aylık düzenli banka / PTT ödemesi + Bayram İkramiyesi hakkı (SGK hak sahipleri)",
    incomeRuleType: "one_third_min_wage",
    maxPerCapitaIncomeTL: ONE_THIRD_THRESHOLD,
    summary:
      "Hiçbir sosyal güvencesi olmayan 65 yaş üstü vatandaşlara bağlanan 2022 sayılı Yaşlılık Aylığını, eşi vefat etmiş sosyal güvencesiz kadınlara verilen düzenli nakdi yardımı ve SGK üzerinden bağlanan Dul/Yetim ölüm aylığı hisse oranlarını kapsar.",
    seoDescription:
      "65 yaş yaşlılık maaşı başvuru şartları ve dul-yetim aylığı hisse hesaplama (%50, %75, %25): Gelir sınırı, bayram ikramiyesi ve e-Devlet başvuru ekranı.",
    requirements: [
      "65 Yaş Aylığı için: Kendisi ve eşinin ortalama kişi başı gelirinin net asgari ücretin 1/3'ünden az olması ve SGK aylığı bulunmaması",
      "SGK Dul Aylığı için: Vefat eden eşin en az 1800 gün malullük/yaşlılık veya 5 yıl sigortalılık ve 900 gün (4A) primi bulunması",
      "Çalışmayan ve kendi emekli maaşı olmayan dul eşe çocuk yoksa %75, hak sahibi çocuk varsa %50 hisse bağlanır",
    ],
    steps: [
      "65 yaş veya eşi vefat eden kadın yardımı için e-Devlet 'Sosyal Yardım Başvuru Hizmeti' ekranından başvurun.",
      "SGK ölüm (dul/yetim) aylığı için e-Devlet 'Ölüm Aylığı / Geliri Bağlanması Talebi' hizmetini doldurun.",
      "Bağlanan aylığa ait hisse oranını ve bayram ikramiyesi tutarını e-Devlet SGK Emekli Aylık Bilgisi ekranından izleyin.",
    ],
    applicationChannel: "e-Devlet SGK Ölüm Aylığı Talebi & SYDV Sosyal Yardım Başvurusu",
    officialUrl: "https://www.turkiye.gov.tr/ashb-sosyal-yardim-basvuru-hizmeti",
    updatedAt: "2026-12-12",
  },
  {
    id: "kyk-burs-ogrenim-kredisi",
    slug: "kyk-burs-ogrenim-kredisi-ve-basari-tesvik-destegi",
    title: "KYK Karşılıksız Burs, Öğrenim Kredisi ve Üniversite Öğrencisi Sosyal Destekleri",
    shortTitle: "KYK Burs / Kredi & Öğrenci Destekleri",
    category: "evlilik_genc",
    badge: "ÜNİVERSİTE ÖĞRENCİLERİ · FAİZSİZ",
    institution: "Gençlik ve Spor Bakanlığı (Kredi ve Yurtlar Genel Müdürlüğü) & Vakıflar Genel Müdürlüğü",
    amountSummary: "Önlisans / Lisans, Yüksek Lisans (2 Kat) ve Doktora (3 Kat) Aylık KYK Bursu + VGM Yükseköğrenim Bursu",
    paymentFrequency: "Ekim – Haziran arası 12 ay kesintisiz T.C. kimlik son hanesine göre aylık ödeme",
    incomeRuleType: "two_thirds_min_wage",
    maxPerCapitaIncomeTL: TWO_THIRDS_THRESHOLD,
    summary:
      "Örgün yükseköğretim öğrencilerine Gençlik ve Spor Bakanlığı tarafından verilen karşılıksız KYK Bursu, mezuniyetten 2 yıl sonra anapara üzerinden faizsiz/endekssiz geri ödenen Öğrenim Kredisi ve belediye/VGM eğitim yardımlarını içerir.",
    seoDescription:
      "KYK burs ve öğrenim kredisi başvuru şartları: Kimlere karşılıksız KYK bursu çıkar, öncelikli öğrenciler kimlerdir, VGM üniversite bursu ile birlikte alınır mı?",
    requirements: [
      "Türkiye'deki veya KKTC'deki bir yükseköğretim kurumunda ilk kez örgün önlisans, lisans veya lisansüstü öğrenci olmak",
      "Öğrenim kredisinde artık Yİ-ÜFE faizi/farkı kaldırılmıştır; mezuniyetten 2 yıl sonra yalnızca alınan anapara taksitle ödenir",
      "Şehit/gazi çocuğu, %40+ engelli, anne-babası vefat etmiş, Darüşşafaka veya Bakanlık korumasındaki gençlere öncelikli burs verilir",
    ],
    steps: [
      "Ekim-Kasım başvuru takviminde e-Devlet 'GSB Burs / Öğrenim Kredisi Başvurusu' ekranından hane bilgilerinizi onaylayın.",
      "Sonuç açıklandığında e-Devlet üzerinden Burs/Kredi Taahhütnamesini süresi içinde onaylayın.",
      "Adınıza otomatik açılan Ziraat Bankası Genç Bankkart hesabından aylık ödemelerinizi kullanın.",
    ],
    applicationChannel: "e-Devlet Gençlik ve Spor Bakanlığı Burs / Kredi Başvurusu",
    officialUrl: "https://www.turkiye.gov.tr/kyk-krediburs-basvurusu",
    updatedAt: "2026-12-12",
  },
  {
    id: "esnaf-kefalet-halkbank-kredisi",
    slug: "esnaf-kefalet-halkbank-dusuk-faizli-esnaf-kredisi",
    title: "Halkbank Esnaf Kefalet (ESKKK) Hazine Destekli Düşük Faizli Esnaf Kredisi Şartları",
    shortTitle: "Hazine Destekli Esnaf Kefalet Kredisi",
    category: "iskur_kosgeb",
    badge: "%50 HAZİNE FAİZ DESTEKLİ · 60 AY",
    institution: "TESKOMB (Esnaf ve Sanatkârlar Kredi ve Kefalet Kooperatifleri) & Halkbank",
    amountSummary: "750.000 TL'ye Varan İşletme Kredisi · 1.500.000 TL'ye Varan İş Yeri ve Ticari Araç Edindirme Kredisi",
    paymentFrequency: "Aylık, 3 Aylık veya 6 Aylık Esnek Taksit Seçenekleri (36 - 60 Ay Vade)",
    incomeRuleType: "entrepreneur",
    maxPerCapitaIncomeTL: null,
    summary:
      "Vergi levhası ve Esnaf Odası / Sicil kaydı bulunan esnaf ve sanatkârlara Hazine ve Maliye Bakanlığı faiz sübvansiyonu ile piyasa ticari kredi faizlerinin çok altında sunulan işletme, teçhizat ve iş yeri edindirme finansmanıdır.",
    seoDescription:
      "Esnaf Kefalet kredisi şartları, üst limiti ve faiz oranı hesaplama: Halkbank Hazine destekli 750 bin TL işletme kredisi için kaç aylık esnaf olmak gerekir?",
    requirements: [
      "Vergi mükellefiyetinin ve Esnaf ve Sanatkârlar Odası ile Esnaf Sicil kaydının en az 3 veya 6 aydır aktif olması",
      "İş yerinin bulunduğu bölgedeki Esnaf ve Sanatkârlar Kredi ve Kefalet Kooperatifine (ESKKK) ortak olmak",
      "SGK ve Vergi Dairesine vadesi geçmiş borç bulunmaması (veya yapılandırılmış olması) ve KOSGEB hibe/kredisiyle aynı anda çakışmaması",
    ],
    steps: [
      "Vergi levhanız, Esnaf Sicil Tasdiknameniz ve Oda faaliyet belgenizle ilçenizdeki Esnaf Kefalet Kooperatifine başvurun.",
      "Kooperatif istihbarat ve kefalet limit onayının ardından dosyanızın anlaşmalı Halkbank şubesine sevkini takip edin.",
      "3 aylık veya aylık ödeme planını seçerek Hazine sübvansiyonlu kredinizi işletme hesabınıza kullanın.",
    ],
    applicationChannel: "İl/İlçe Esnaf ve Sanatkârlar Kredi Kefalet Kooperatifleri & Halkbank",
    officialUrl: "https://www.halkbankesnaf.com.tr",
    updatedAt: "2026-12-12",
  },
];

export type EducationLevel = "all" | "kpss_sartsiz" | "lise" | "onlisans" | "lisans";
export type InstitutionGroup = "all" | "bakanlik" | "belediye" | "saglik" | "adliye_guvenlik" | "iskur_isci";

export type RecruitmentTrack = {
  id: string;
  slug: string;
  title: string;
  shortTitle: string;
  institution: string;
  group: Exclude<InstitutionGroup, "all">;
  educationLevels: Array<Exclude<EducationLevel, "all">>;
  minKpssScore: number;
  positions: string[];
  badge: string;
  quotaType: string;
  summary: string;
  seoDescription: string;
  requirements: string[];
  applicationPortal: string;
  officialUrl: string;
  updatedAt: string;
};

export const RECRUITMENT_TRACKS: RecruitmentTrack[] = [
  {
    id: "kpss-sartsiz-iskur-kamu-isci",
    slug: "kpss-sartsiz-kamu-isci-alimi-ve-iskur-iup",
    title: "KPSS Şartsız Kamu İşçisi Alımı, Noter Kurası ve İŞKUR İUP İlanları",
    shortTitle: "KPSS Şartsız Kamu İşçisi & İUP Alımları",
    institution: "Bakanlıklar, Devlet Hastaneleri, Üniversiteler, Belediyeler & İŞKUR",
    group: "iskur_isci",
    educationLevels: ["kpss_sartsiz", "lise", "onlisans", "lisans"],
    minKpssScore: 0,
    positions: [
      "Temizlik Görevlisi (Sürekli İşçi)",
      "Klinik Destek Elemanı",
      "Özel Güvenlik Görevlisi (Silahlı/Silahsız)",
      "Bakım-Onarım / Elektrik / Sıhhi Tesisat Teknisyeni",
      "Şoför ve İş Makinesi Operatörü",
    ],
    badge: "KPSS ŞARTSIZ · NOTER KURASI",
    quotaType: "4857 Sayılı İş Kanunu Sürekli İşçi & İŞKUR Kurum Dışı Kamu İşçi İlanları",
    summary:
      "KPSS puan şartı aranmaksızın ilköğretim, lise, önlisans ve lisans mezunlarının İŞKUR e-Şube üzerinden başvurabildiği; noter huzurunda çekilen kura veya uygulamalı sınavla yapılan sürekli kamu işçisi ve belediye şirket personeli alımlarıdır.",
    seoDescription:
      "KPSS şartsız memur ve sürekli kamu işçisi alımı ilanları: İŞKUR e-Şube temizlik, güvenlik, şoför, klinik destek ve belediye kurum dışı işçi alımı başvuru ekranı.",
    requirements: [
      "18 yaşını tamamlamış ve ilanda belirtilen üst yaş sınırını (genellikle 35 veya 40) aşmamış olmak",
      "En az ilköğretim veya ortaöğretim (lise) mezunu olmak (KPSS şartı aranmaz)",
      "İlan edilen il veya ilçede ikamet ediyor olmak (ADNKS adres kaydı)",
    ],
    applicationPortal: "İŞKUR e-Şube (esube.iskur.gov.tr) & Kurum Dışı Kamu İşçi İlanları",
    officialUrl: "https://esube.iskur.gov.tr/Istihdam/AcikIsIlanAra.aspx",
    updatedAt: "2026-07-25",
  },
  {
    id: "dusuk-kpss-bakanlik-sozlesmeli",
    slug: "dusuk-kpss-puaniyla-50-55-60-memur-alimi",
    title: "50, 55 ve 60 KPSS Puanıyla Sözleşmeli Memur ve Personel Alan Kurumlar",
    shortTitle: "50 - 60 KPSS İle Bakanlık & Üniversite Alımları",
    institution: "Adalet Bakanlığı, Gençlik ve Spor Bakanlığı, Aile Bakanlığı & Devlet Üniversiteleri",
    group: "bakanlik",
    educationLevels: ["lise", "onlisans", "lisans"],
    minKpssScore: 50,
    positions: [
      "Büro Personeli (4/B Sözleşmeli)",
      "Destek Personeli (Yurt Yönetim / Temizlik / İklimlendirme)",
      "Koruma ve Güvenlik Görevlisi",
      "Yurt Yönetim Memuru",
      "Sosyal Çalışmacı / Psikolog / Çocuk Gelişimcisi",
    ],
    badge: "50 - 60 KPSS TABAN PUAN",
    quotaType: "657 Sayılı Kanun 4/B Sözleşmeli Personel (Mülakatsız KPSS Sıralaması veya Sözlü Sınav)",
    summary:
      "KPSS B grubu (P94 Lise, P93 Önlisans, P3 Lisans) puan türlerinden 50, 55 veya 60 taban puan barajıyla Cumhurbaşkanlığı Kariyer Kapısı üzerinden yapılan sözleşmeli kamu personeli alımlarıdır. Üniversite ve bakanlık destek/büro kadrolarında mülakatsız doğrudan KPSS sıralaması uygulanmaktadır.",
    seoDescription:
      "50, 55 ve 60 KPSS puanıyla memur alımı yapan bakanlıklar ve üniversiteler. Lise P94, Önlisans P93 ve Lisans P3 büro personeli, güvenlik ve destek personeli başvuru rehberi.",
    requirements: [
      "İlgili yılın KPSS (P94 Ortaöğretim, P93 Önlisans veya P3 Lisans) sınavından en az 50 veya 60 puan almış olmak",
      "657 sayılı Devlet Memurları Kanunu'nun 48. maddesindeki genel şartları taşımak",
      "Güvenlik kadroları için geçerli Özel Güvenlik Kimlik Kartı ve boy/kilo şartını sağlamak",
    ],
    applicationPortal: "Cumhurbaşkanlığı Kariyer Kapısı (isealimkariyerkapisi.cbiko.gov.tr)",
    officialUrl: "https://isealimkariyerkapisi.cbiko.gov.tr",
    updatedAt: "2026-07-25",
  },
  {
    id: "belediye-zabita-itfaiye-alimi",
    slug: "belediye-zabita-ve-itfaiye-eri-alimi",
    title: "Belediye Zabıta Memuru, İtfaiye Eri ve Düz Memur Alımı İlanları",
    shortTitle: "Belediye Zabıta, İtfaiye Eri & VHKİ Alımı",
    institution: "Büyükşehir, İl ve İlçe Belediyeleri (Mahalli İdareler)",
    group: "belediye",
    educationLevels: ["lise", "onlisans", "lisans"],
    minKpssScore: 60,
    positions: [
      "Zabıta Memuru (GİH Sınıfı)",
      "İtfaiye Eri (TH / GİH Sınıfı)",
      "Veri Hazırlama ve Kontrol İşletmeni (VHKİ)",
      "Tahsildar / Düz Memur / Mühendis / Mimar",
    ],
    badge: "60 KPSS · KADROLU MEMUR",
    quotaType: "657 Sayılı Kanun Kadrolu Belediye Memuru (KPSS + Uygulamalı Parkur)",
    summary:
      "Büyükşehir, il ve ilçe belediyelerinin Resmî Gazete ve Kariyer Kapısı'nda yayımladığı kadrolu zabıta memuru, itfaiye eri ve VHKİ (düz memur) alımlarıdır. Genellikle 55–65 KPSS taban puan şartı ile başvuru alınır.",
    seoDescription:
      "Belediye zabıta memuru, itfaiye eri ve VHKİ düz memur alımı ilanları: KPSS taban puanı, yaş sınırı (30 yaş), boy-kilo şartları ve başvuru takvimi.",
    requirements: [
      "Zabıta ve İtfaiye Eri kadroları için sınavın yapıldığı tarihte 30 yaşını doldurmamış olmak",
      "Erkeklerde en az 1.67 m, kadınlarda en az 1.60 m boyunda olmak ve boy-kilo farkının ±10 kg'ı aşmaması",
      "En az B veya C sınıfı sürücü belgesine sahip olmak ve KPSS'den ilanda belirtilen (genellikle 60) puanı almak",
    ],
    applicationPortal: "Resmî Gazete Çeşitli İlanlar & Kariyer Kapısı Kamu İlanları",
    officialUrl: "https://www.resmigazete.gov.tr/ilanlar/eskiilanlar/index.htm",
    updatedAt: "2026-07-25",
  },
  {
    id: "saglik-bakanligi-adliye-ikm",
    slug: "emekli-banka-promosyonu-karsilastirma",
    title: "Emekli ve Memur Banka Promosyonu Karşılaştırma (En Yüksek Promosyon Veren Bankalar)",
    shortTitle: "Emekli & Memur Banka Promosyonu Tablosu",
    institution: "SGK (SSK, Bağ-Kur, Emekli Sandığı) Anlaşmalı Kamu ve Özel Bankalar",
    group: "adliye_guvenlik",
    educationLevels: ["kpss_sartsiz", "lise", "onlisans", "lisans"],
    minKpssScore: 0,
    positions: [
      "SSK / Bağ-Kur / Emekli Sandığı Maaş Taşıma Promosyonu",
      "Dul ve Yetim Aylığı Banka Promosyonu",
      "Kamu Kurumu Memur Maaş Promosyon Anlaşmaları",
    ],
    badge: "NAKİT PROMOSYON · 20.000 TL'YE VARAN",
    quotaType: "3 Yıl Maaş Taahhüdü Karşılığı Peşin Nakit + Ek Ödül Promosyonu",
    summary:
      "Emekli maaşını veya kamu maaşını 3 yıl süreyle aynı bankadan alma taahhüdü veren vatandaşlara Ziraat Bankası, VakıfBank, Halkbank, Yapı Kredi, İş Bankası, Garanti BBVA ve Akbank tarafından ödenen güncel nakit promosyon tutarlarını karşılaştırır.",
    seoDescription:
      "Emekli banka promosyonu ne kadar oldu? En yüksek emekli promosyonu veren bankalar (Ziraat, VakıfBank, Halkbank, Yapı Kredi, Garanti, Akbank, İş Bankası) maaş dilimi tablosu.",
    requirements: [
      "SGK (4A SSK, 4B Bağ-Kur veya 4C Emekli Sandığı) emekli aylığı veya hak sahibi aylığı alıyor olmak",
      "e-Devlet veya banka mobil uygulaması üzerinden maaşı seçilen bankaya taşıyıp 3 yıllık taahhüt vermek",
      "Daha önce başka bankadan alınan promosyon varsa kalan sürenin kıstelyevm (oranlı) iadesini yapmak",
    ],
    applicationPortal: "e-Devlet Banka/Adres Değişikliği & Banka Mobil Uygulamaları",
    officialUrl: "https://www.turkiye.gov.tr/sosyal-guvenlik-kurumu",
    updatedAt: "2026-07-25",
  },
  {
    id: "memur-emekli-maas-zammi",
    slug: "memur-ve-emekli-maas-zammi-hesaplama",
    title: "Memur ve Emekli Maaş Zammı + Enflasyon Farkı Hesaplama Robotu",
    shortTitle: "Memur & Emekli Maaş Zammı Hesaplayıcı",
    institution: "Hazine ve Maliye Bakanlığı & TÜİK Enflasyon Farkı Katsayısı",
    group: "saglik",
    educationLevels: ["lise", "onlisans", "lisans"],
    minKpssScore: 65,
    positions: [
      "Öğretmen, Polis Memuru, Hemşire, Doktor, Mühendis",
      "Vaiz / İmam-Hatip, Zabıta, İnfaz ve Koruma Memuru (İKM)",
      "Memur Emeklisi (4C) ve SSK/Bağ-Kur Emeklisi (4A/4B)",
    ],
    badge: "MAAŞ & ENFLASYON FARKI ROBOTU",
    quotaType: "6 Aylık TÜFE Enflasyon Farkı + Toplu Sözleşme Zam Oranı Hesaplaması",
    summary:
      "Mevcut net maaşınızı, unvanınızı ve açıklanan 6 aylık TÜİK enflasyon farkı + toplu sözleşme zam oranını girerek yeni dönemde elinize geçecek net zamlı maaşı ve 14 günlük maaş farkını saniyeler içinde hesaplayın.",
    seoDescription:
      "Memur ve emekli maaş zammı hesaplama robotu: Öğretmen, polis, hemşire, mühendis ve emekli yeni zamlı maaş tablosu ve 6 aylık enflasyon farkı hesaplayıcı.",
    requirements: [
      "Memur ve memur emeklileri için Toplu Sözleşme zammı + 6 aylık TÜFE enflasyon farkı uygulanır",
      "SSK ve Bağ-Kur emeklileri için doğrudan son 6 aylık TÜİK TÜFE değişim oranı uygulanır",
      "Aile yardımı ödeneği (eş ve çocuk yardımı) memur maaş katsayısıyla birlikte otomatik artar",
    ],
    applicationPortal: "e-Devlet Hazine ve Maliye Bakanlığı e-Bordro Sorgulama",
    officialUrl: "https://www.turkiye.gov.tr/maliye-e-bordro-sorgulama",
    updatedAt: "2026-07-25",
  },
  {
    id: "kidem-ve-ihbar-tazminati",
    slug: "kidem-ve-ihbar-tazminati-tavan-hesaplama",
    title: "Kıdem ve İhbar Tazminatı Hesaplama: Kıdem Tavanı, Damga Vergisi ve Haklı Fesih Şartları",
    shortTitle: "Kıdem & İhbar Tazminatı Hesaplama",
    institution: "Çalışma ve Sosyal Güvenlik Bakanlığı & Hazine Kıdem Tazminatı Tavan Genelgesi",
    group: "iskur_isci",
    educationLevels: ["kpss_sartsiz", "lise", "onlisans", "lisans"],
    minKpssScore: 0,
    positions: [
      "Özel Sektör Çalışanları (4857 Sayılı İş Kanunu)",
      "Kamu Sürekli İşçileri (4/D Kadrolu İşçiler)",
      "Askerlik, Evlilik (1 Yıl İçinde) ve Emeklilik Nedeniyle Ayrılanlar",
    ],
    badge: "GELİR VERGİSİZ · TAVAN HESABI",
    quotaType: "Her Tam Çalışma Yılı İçin 30 Günlük Giydirilmiş Brüt Ücret (Yalnızca Binde 7,59 Damga Vergisi Kesilir)",
    summary:
      "Aynı işverene bağlı en az 1 yıl çalışan işçinin işten çıkarılması, emeklilik/yaş hariç prim gününü doldurma (SGK Kıdem Yazısı), erkek işçinin askerlik ve kadın işçinin evlilik tarihinden itibaren 1 yıl içinde ayrılması halinde alacağı net kıdem ve ihbar tazminatını açıklar.",
    seoDescription:
      "Kıdem ve ihbar tazminatı hesaplama rehberi: Güncel kıdem tazminatı tavanı ne kadar, kendi isteğiyle ayrılan kimler kıdem tazminatı alabilir, kaç günde ödenir?",
    requirements: [
      "Aynı işverenin işyerinde veya grup şirketlerinde en az 1 tam yıl (365 gün) kıdem süresini doldurmuş olmak",
      "Giydirilmiş brüt ücrete düzenli yemek, yol, ikramiye ve yakacak yardımları dahil edilir; yıllık tavan memur katsayısına göre belirlenir",
      "8 Eylül 1999 öncesi girişlilerde 15 yıl 3600 gün, sonrası girişlilerde 7000 gün (veya 25 yıl 4500 gün) SGK yazısıyla istifa halinde kıdem alınır",
    ],
    applicationPortal: "SGK Kıdem Tazminatı Esas Yazısı (e-Devlet) & Arabuluculuk Bürosu",
    officialUrl: "https://www.csgb.gov.tr",
    updatedAt: "2026-12-12",
  },
  {
    id: "bedelli-askerlik-ucreti",
    slug: "bedelli-askerlik-ucreti-ve-kredi-hesaplama",
    title: "Bedelli Askerlik Ücreti Hesaplama, Başvuru Takvimi ve Memur Katsayısı Formülü",
    shortTitle: "Bedelli Askerlik Ücreti & Başvuru Rehberi",
    institution: "Millî Savunma Bakanlığı (Askeralma Genel Müdürlüğü — ASAL)",
    group: "adliye_guvenlik",
    educationLevels: ["kpss_sartsiz", "lise", "onlisans", "lisans"],
    minKpssScore: 0,
    positions: [
      "Yoklama Kaçağı Olmayan Yükümlüler (240.000 × Memur Maaş Katsayısı)",
      "1 Aylık Temel Askerlik Eğitimi & Ücretsiz İzin Hakkı",
      "Kamu / Özel Sektör Çalışanları İçin Askerlik Nedeniyle Kıdem Tazminatı Hakkı",
    ],
    badge: "OCAK & TEMMUZ KATSAYI FORMÜLÜ",
    quotaType: "7179 Sayılı Askeralma Kanunu — 240.000 Gösterge × Güncel Memur Aylık Katsayısı",
    summary:
      "Ocak ve Temmuz aylarında memur maaş katsayısıyla güncellenen bedelli askerlik peşin ödeme tutarını, e-Devlet başvuru ve banka tahsilat kanallarını, sevk/celp tercihi kurallarını ve bedelli askerliğe giden çalışanların kıdem tazminatı/ücretsiz izin haklarını özetler.",
    seoDescription:
      "Bedelli askerlik ücreti ne kadar oldu, zam öncesi son ödeme tarihi ne zaman? MSB e-Devlet bedelli askerlik başvurusu, anlaşmalı bankalar ve kıdem tazminatı hakkı.",
    requirements: [
      "Fiilî askerlik hizmetine başlamamış olmak ve e-Devlet 'Askerliğim' ekranından yoklama + aile hekimi muayenesini tamamlamak",
      "Başvuru tarihinden itibaren 2 ay içinde (veya katsayı değişiminden önce) ücreti Ziraat, VakıfBank, Halkbank veya defterdarlığa tek seferde yatırmak",
      "Bedelli askerlik için işten ayrılan işçi kıdem tazminatına hak kazanır; dilerse işverenden ücretsiz izin de kullanabilir",
    ],
    applicationPortal: "e-Devlet MSB 'Askerliğim' Bütünleşik Hizmeti",
    officialUrl: "https://www.turkiye.gov.tr/msb-askerligim",
    updatedAt: "2026-12-12",
  },
  {
    id: "sgk-emeklilik-yasi-prim-hesaplama",
    slug: "sgk-ne-zaman-emekli-olurum-prim-gun-hesaplama",
    title: "SGK Ne Zaman Emekli Olurum? 4A (SSK), 4B (Bağ-Kur) ve 4C Emeklilik Yaşı & Prim Hesaplama",
    shortTitle: "Ne Zaman Emekli Olurum? (4A/4B/4C)",
    institution: "Sosyal Güvenlik Kurumu (SGK — Emeklilik Hizmetleri Genel Müdürlüğü)",
    group: "bakanlik",
    educationLevels: ["kpss_sartsiz", "lise", "onlisans", "lisans"],
    minKpssScore: 0,
    positions: [
      "8 Eylül 1999 Öncesi Girişliler (EYT Kapsamı — Yaş Şartsız 5000–5975 Gün)",
      "09.09.1999 – 30.04.2008 Arası Girişliler (Kadın 58, Erkek 60 Yaş · 7000 Gün)",
      "01.05.2008 Sonrası Girişliler (7200 Prim Günü — Kademeli Emeklilik Yaşı)",
    ],
    badge: "DOĞUM & ASKERLİK BORÇLANMASI",
    quotaType: "İlk Sigorta Giriş Tarihi, Sigorta Statüsü (Son 2520 Gün Kuralı) ve Prim Gün Sayısı Analizi",
    summary:
      "İlk sigorta tescil tarihinize, doğum yılınıza ve 4A/4B/4C prim gününüze göre emeklilik yaşınızı; kadınlarda 3 çocuğa kadar 2160 gün doğum borçlanması ve erkeklerde askerlik borçlanmasıyla emekliliği öne çekme kurallarını açıklar.",
    seoDescription:
      "SGK ne zaman emekli olurum hesaplama: İlk işe giriş tarihine göre 4A SSK, 4B Bağ-Kur ve 4C emeklilik tablosu, 3600/4500/5400 kısmi emeklilik ve borçlanma.",
    requirements: [
      "Birden fazla statüde (SSK + Bağ-Kur) çalışması olanlarda 2008 öncesi girişliler için son 7 yıllık (2520 gün) fiilî primin fazlası hangi statüdeyse o kurumdan emekli olunur",
      "Staj ve çıraklık sigortası başlangıcı emeklilik yaş hesabında başlangıç sayılmaz; ancak kadınlarda staj sonrası doğum borçlanmasına esas alınır",
      "Sigorta başlangıcından önce yapılan askerlik borçlanılırsa sigorta giriş tarihi borçlanılan gün kadar geriye çekilir",
    ],
    applicationPortal: "e-Devlet SGK 'Normal Şartlarda Ne Zaman Emekli Olabilirim?' & Çalışma Hayatım",
    officialUrl: "https://www.turkiye.gov.tr/sgk-ne-zaman-emekli-olabilirim",
    updatedAt: "2026-12-12",
  },
  {
    id: "saglik-bakanligi-personel-isci-alimi",
    slug: "saglik-bakanligi-hasta-bakici-sekreter-ve-personel-alimi",
    title: "Sağlık Bakanlığı Sürekli İşçi (Kura) ve Sözleşmeli Sağlık Personeli Alımı Rehberi",
    shortTitle: "Sağlık Bakanlığı İşçi & Personel Alımı",
    institution: "T.C. Sağlık Bakanlığı (Yönetim Hizmetleri Genel Müdürlüğü — YHGM)",
    group: "saglik",
    educationLevels: ["kpss_sartsiz", "lise", "onlisans", "lisans"],
    minKpssScore: 0,
    positions: [
      "Klinik Destek Elemanı, Hasta Karşılama ve Temizlik Görevlisi (KPSS Şartsız Kura)",
      "Özel Güvenlik Görevlisi (Silahsız) ve Ambulans Sürücüsü (İŞKUR Kura)",
      "Tıbbi Sekreter, Hemşire, Ebe, Paramedik (İlk ve Acil Yardım) — ÖSYM KPSS Tercihi",
    ],
    badge: "MÜLAKATSIZ KURAYLA VEYA ÖSYM İLE",
    quotaType: "4/D Sürekli İşçi (İŞKUR %100 Noter Kurası) & 4/B Sağlık Personeli (ÖSYM KPSS Mülakatsız Yerleştirme)",
    summary:
      "Sağlık Bakanlığı şehir hastaneleri ve devlet hastaneleri için İŞKUR üzerinden KPSS şartsız ve mülakatsız doğrudan noter kurasıyla alınan sürekli işçi kadroları ile ÖSYM merkezi KPSS tercih kılavuzuyla mülakatsız atanan sağlık personeli kadrolarını kapsar.",
    seoDescription:
      "Sağlık Bakanlığı işçi ve personel alımı başvuru şartları: İŞKUR temizlik, güvenlik, klinik destek noter kurası ile ÖSYM tıbbi sekreter, hemşire KPSS taban puanları.",
    requirements: [
      "Sürekli işçi (temizlik, güvenlik, klinik destek) alımlarında KPSS ve sözlü mülakat yoktur; %100 noter kurası uygulanır",
      "Başvuru yapılacak ilde ADNKS ikametgâh kaydının bulunması ve 18–40 yaş aralığı şartının sağlanması gerekir",
      "Hemşire, ebe, tıbbi sekreter ve sağlık teknikeri kadrolarında mülakat yapılmaz; ÖSYM AİS KPSS puan üstünlüğüyle doğrudan atama yapılır",
    ],
    applicationPortal: "İŞKUR e-Şube (İşçi Kurası) & ÖSYM AİS (KPSS Sağlık Tercihleri)",
    officialUrl: "https://yhgm.saglik.gov.tr",
    updatedAt: "2026-12-12",
  },
  {
    id: "adalet-bakanligi-ikm-katip-alimi",
    slug: "adalet-bakanligi-zabita-katibi-infaz-koruma-memuru-alimi",
    title: "Adalet Bakanlığı İnfaz ve Koruma Memuru (İKM / Gardiyan), Zabıt Kâtibi ve Mübaşir Alımı",
    shortTitle: "Adalet Bakanlığı İKM, Kâtip & Mübaşir",
    institution: "T.C. Adalet Bakanlığı (Personel Genel Müdürlüğü & CTE)",
    group: "adliye_guvenlik",
    educationLevels: ["lise", "onlisans", "lisans"],
    minKpssScore: 70,
    positions: [
      "İnfaz ve Koruma Memuru — İKM / Gardiyan (CTE)",
      "Zabıt Kâtibi (Adliye & İdare Mahkemeleri — Klavye Uygulama Sınavlı)",
      "Mübaşir, Koruma ve Güvenlik Görevlisi, Şoför ve Teknisyen",
    ],
    badge: "70 KPSS · ADLİYE & CTE KADROLARI",
    quotaType: "657 Sayılı Kanun 4/B Sözleşmeli Adliye ve Ceza Tevkifevleri Personeli",
    summary:
      "Adalet Bakanlığı ve Ceza ve Tevkifevleri Genel Müdürlüğü (CTE) tarafından lise (P94), önlisans (P93) ve lisans (P3) en az 70 KPSS puanıyla Kariyer Kapısı üzerinden alınan zabıt kâtibi, mübaşir ve infaz koruma memuru başvuru ve uygulama kriterlerini açıklar.",
    seoDescription:
      "Adalet Bakanlığı İKM (gardiyan), zabıt kâtibi ve mübaşir alımı şartları: 70 KPSS puanı, İKM boy-kilo ve yaş sınırı, zabıt kâtibi 3 dakikada 90 kelime klavye sınavı.",
    requirements: [
      "KPSS Lise P94, Önlisans P93 veya Lisans P3 puan türünden en az 70 puan almış olmak",
      "Zabıt kâtipliği uygulama sınavında yanlışsız en az 3 dakikada 90 kelime yazmak",
      "İnfaz ve Koruma Memuru (İKM) için 30 yaş sınırı, erkeklerde en az 170 cm, kadınlarda en az 160 cm boy ve boy-kilo endeksi uygunluğu",
    ],
    applicationPortal: "e-Devlet / Cumhurbaşkanlığı Kariyer Kapısı Adalet Bakanlığı Başvurusu",
    officialUrl: "https://pgm.adalet.gov.tr",
    updatedAt: "2026-12-12",
  },
];

export const BANK_PROMOTIONS = [
  {
    bank: "Kamu Bankaları (Ziraat, VakıfBank, Halkbank)",
    tier1: "8.000 TL (10.000 TL altı maaş)",
    tier2: "10.000 TL (10.000 – 14.999 TL)",
    tier3: "12.000 TL (15.000 – 19.999 TL)",
    tier4: "12.000 TL+ (20.000 TL ve üzeri maaş)",
    bonus: "Bankkart / Troy ile fatura ve market harcamasına ek puan avantajı",
    url: "https://www.ziraatbank.com.tr",
  },
  {
    bank: "Yapı Kredi",
    tier1: "6.250 TL + Ek Ödül",
    tier2: "10.000 TL + Ek Ödül",
    tier3: "12.500 TL + Ek Ödül",
    tier4: "15.000 TL – 20.000 TL'ye varan nakit + fatura/kart ödülü",
    bonus: "2 yeni otomatik fatura talimatı ve kredi kartı harcamasına ek nakit",
    url: "https://www.yapikredi.com.tr",
  },
  {
    bank: "Akbank",
    tier1: "6.250 TL",
    tier2: "10.000 TL",
    tier3: "12.500 TL",
    tier4: "15.000 TL nakit + 2.500 TL chip-para (Toplam 17.500 TL)",
    bonus: "Otomatik fatura talimatı başına 500 TL, toplam 2.500 TL chip-para",
    url: "https://www.akbank.com",
  },
  {
    bank: "Garanti BBVA",
    tier1: "6.250 TL",
    tier2: "10.000 TL",
    tier3: "12.500 TL",
    tier4: "15.000 TL'ye varan nakit promosyon + mobil müşteri bonusu",
    bonus: "Emekli maaş müşterilerine ücretsiz EFT/FAST ve bonus kampanyası",
    url: "https://www.garantibbva.com.tr",
  },
  {
    bank: "Türkiye İş Bankası",
    tier1: "5.000 TL",
    tier2: "8.000 TL",
    tier3: "10.000 TL",
    tier4: "12.000 TL nakit promosyon + Maximum Kart MaxiPuan ayrıcalığı",
    bonus: "Diğer banka ATM'lerinden ayda 2 kez ücretsiz nakit çekim",
    url: "https://www.isbank.com.tr",
  },
];

export type GalaxyCluster = {
  id: "yardim-tasarruf" | "memur-kariyer" | "emlak-insaat" | "finans-gundem" | "teknoloji-uretim";
  name: string;
  badge: string;
  tagline: string;
  description: string;
  accentColor: string;
  tools: Array<{
    slug: string;
    href: string;
    badge: string;
    title: string;
    desc: string;
    metric: string;
  }>;
};

export const GALAXY_CLUSTERS: GalaxyCluster[] = [
  {
    id: "yardim-tasarruf",
    name: "1. Galaksi: Yardım, Teşvik & Tasarruf Evreni",
    badge: "AİLE YARDIMLARI · BANKA PUAN · İNDİRİM",
    tagline: "Hane bütçesini büyüten devlet destekleri, kredi kartı puanları ve gerçek dip fiyatlar.",
    description:
      "Aile ve çocuk yardımlarından 150 bin TL faizsiz evlilik kredisine, banka kampanya puanlarından 360 günlük sahte indirim dedektörüne kadar cebinizi koruyan araçlar.",
    accentColor: "emerald",
    tools: [
      {
        slug: "tesvik-ai",
        href: "/tesvik-ai",
        badge: "AİLE YARDIMLARI & HİBE",
        title: "TeşvikAI · Aile Yardımları, e-Devlet Sosyal Destek ve Hibe Robotu",
        desc: "Hane gelirinizi ve kişi sayısını girin; Doğum Yardımı (5.000 TL), SED Maaşı, 150 Bin TL Faizsiz Evlilik Kredisi, Evde Bakım ve KOSGEB hibelerinden size çıkanları görün.",
        metric: "Gelir Kriteri Robotu · e-Devlet Linkli",
      },
      {
        slug: "puan-ai",
        href: "/puan-ai",
        badge: "BANKA & KART PUAN",
        title: "PuanAI · Kredi Kartı Kampanya ve Taksit Asistanı",
        desc: "Axess, Bonus, World, Maximum, Bankkart, Paraf ve CardFinans kampanyalarını harcamadan önce karşılaştırın; cüzdanınızdaki kartla maksimum puanı yakalayın.",
        metric: "8 Banka Resmî Dizin · FreeClaude AI",
      },
      {
        slug: "indirim-ai",
        href: "/indirim-ai",
        badge: "GERÇEK İNDİRİM RADARI",
        title: "İndirimAI · 30/90/360 Gün Fiyat Geçmişi & Dip Fiyatlar",
        desc: "Şişirilmiş etiket indirimlerini eleyin. Mağaza fiyat geçmişini banka kartı puanıyla birleştirerek cebinizden çıkacak gerçek dip maliyeti hesaplayın.",
        metric: "Sahte İndirim Dedektörü · Kuponlar",
      },
    ],
  },
  {
    id: "memur-kariyer",
    name: "2. Galaksi: Memur, Kariyer & Kamu İlan Evreni",
    badge: "MEMUR ALIMI · KPSS ROBOTU · MAAŞ & PROMOSYON",
    tagline: "KPSS şartsız kamu işçisi ilanları, 50-60 puanla memur alımları ve maaş/promosyon hesaplama.",
    description:
      "Bakanlık, belediye, hastane ve İŞKUR güncel personel alımlarını eğitim ve KPSS puanınıza göre filtreleyin; memur maaş zammı ve emekli banka promosyonlarını karşılaştırın.",
    accentColor: "amber",
    tools: [
      {
        slug: "memur-ai",
        href: "/memur-ai",
        badge: "KAMU İLAN & KPSS ROBOTU",
        title: "MemurAI · Kamu Personeli Alımı, KPSS Puan Robotu ve Promosyon",
        desc: "KPSS şartsız noter kurası ilanlarını, 50-60 KPSS ile memur alan kurumları, İŞKUR İUP başvurularını, memur maaş zammını ve emekli banka promosyonlarını tek ekranda hesaplayın.",
        metric: "Kariyer Kapısı · İŞKUR · Maaş Robotu",
      },
      {
        slug: "kpss-sartsiz-isci",
        href: "/memur-ai/kpss-sartsiz-kamu-isci-alimi-ve-iskur-iup",
        badge: "KPSS ŞARTSIZ KURA",
        title: "KPSS Şartsız Kamu İşçisi & İŞKUR İUP Başvuru Rehberi",
        desc: "Belediye, devlet hastanesi ve bakanlıklarda KPSS şartı aranmadan noter kurasıyla yapılan temizlik, güvenlik, şoför ve klinik destek alımları.",
        metric: "İŞKUR e-Şube · Günlük Cep Harçlığı",
      },
      {
        slug: "emekli-promosyon",
        href: "/memur-ai/emekli-banka-promosyonu-karsilastirma",
        badge: "BANKA PROMOSYON YARIŞI",
        title: "Emekli & Memur Banka Promosyonu Karşılaştırma Tablosu",
        desc: "Maaş diliminize göre Ziraat, VakıfBank, Halkbank, Yapı Kredi, Akbank, Garanti BBVA ve İş Bankası güncel nakit promosyon tutarlarını karşılaştırın.",
        metric: "20.000 TL'ye Varan Nakit Promosyon",
      },
    ],
  },
  {
    id: "emlak-insaat",
    name: "3. Galaksi: Emlak, İnşaat & Kentsel Dönüşüm Evreni",
    badge: "İNŞAAT MALİYETİ · TÜFE KİRA ZAMMI · TAPU HARCI · TOKİ & İMAR",
    tagline: "Müstakil ev inşaat maliyeti, TAKS/KAKS imar hesabı, TÜFE kira zammı, tapu harcı ve konut kredisi.",
    description:
      "Betonarme/prefabrik/çelik ev yapım bütçesinden arsa kat karşılığı hesabına, yasal TÜFE kira artış oranından %4 tapu harcına ve kamu taşınmaz ihalelerine kadar tüm yapı ve gayrimenkul araçları.",
    accentColor: "orange",
    tools: [
      {
        slug: "insaat-ai",
        href: "/insaat-ai",
        badge: "İNŞAAT MALİYET & İMAR",
        title: "İnşaatAI · Müstakil Ev Maliyeti, Demir/Beton Metrajı ve TAKS/KAKS",
        desc: "Betonarme, çelik ve prefabrik ev m² anahtar teslim maliyetini, demir tonajını, hazır beton mikser sayısını, arsa emsal hesabını ve Yarısı Bizden hibesini hesaplayın.",
        metric: "Birim Maliyet · Demir/Beton · İmar Robotu",
      },
      {
        slug: "emlak-ai",
        href: "/emlak-ai",
        badge: "KİRA ZAMMI & TAPU HARCI",
        title: "EmlakAI · TÜFE Kira Artış Oranı, Tapu Harcı (%4) ve Konut Kredisi",
        desc: "TÜİK 12 aylık TÜFE yasal kira zammını, tapu alıcı-satıcı harcını, 120 ay konut kredisi taksitini ve Milli Emlak Hazine arsası muafiyetlerini hesaplayın.",
        metric: "TÜİK TÜFE · WebTapu Harç · Konut Kredisi",
      },
      {
        slug: "ev-ai",
        href: "/ev-ai",
        badge: "KİRA ÇARPANI & İHALE",
        title: "EvAI · Konut Kira Çarpanı (Amortisman Yılı) ve Kamu İhaleleri",
        desc: "Satılık daire ve arsaları bölgesel m² medyanı ve kira amortisman süresiyle (yıl) test edin; resmî kamu/icra taşınmaz ilanlarını haritada inceleyin.",
        metric: "Kira Amortisman Hesaplayıcı · Haritalı",
      },
    ],
  },
  {
    id: "finans-gundem",
    name: "4. Galaksi: Finans, Otomobil & Gündem Evreni",
    badge: "MEVDUAT FAİZİ · ALTIN/DÖVİZ · OTOMOBİL · 81 İL HABER",
    tagline: "Mevduat getirisi, altın/döviz, 2. el otomobil ekspertiz değerlemesi ve 81 il canlı gündem.",
    description:
      "32 günlük mevduat faiz getirisinden 2. el araç yaş/KM/boya ekspertiz değerlemesine ve 81 il canlı haber haritasına kadar tüm piyasa masaları.",
    accentColor: "sky",
    tools: [
      {
        slug: "finans-ai",
        href: "/finans-ai",
        badge: "CANLI PİYASA & FAİZ",
        title: "FinansAI · Döviz, Gram Altın, Mevduat Faizi ve BIST 100",
        desc: "TCMB gösterge kurları, 24 ayar gram altın, Borsa İstanbul, 32 günlük net mevduat faizi simülatörü ve kişisel yatırım sepeti çevirici.",
        metric: "TCMB & BIST Kaynaklı · Faiz Robotu",
      },
      {
        slug: "araba-ai",
        href: "/araba-ai",
        badge: "SIFIR & 2. EL OTOMOBİL",
        title: "ArabaAI · Sıfır Araç Liste Fiyatları ve 2. El Değerleme",
        desc: "BYD, Renault, Toyota, VW, Peugeot, Ford sıfır liste fiyatlarını ve 2. el araçlarda yaş, KM, boya/değişen farkına göre adil piyasa değerini hesaplayın.",
        metric: "Ekspertiz & Pazarlık Hesaplayıcı",
      },
      {
        slug: "haber-ai",
        href: "/haber-ai",
        badge: "81 İL GÜNDEM HARİTASI",
        title: "HaberAI · 81 İl Kaynaklı Türkiye Gündem Haritası",
        desc: "Türkiye'nin 81 ilindeki ekonomi, üretim, bilim ve yerel gelişmeleri birincil haber kaynağı ve zaman damgasıyla interaktif harita üzerinde takip edin.",
        metric: "81 İl Canlı Harita · Kaynak Doğrulamalı",
      },
    ],
  },
  {
    id: "teknoloji-uretim",
    name: "5. Galaksi: Teknoloji, Yapay Zekâ & Spor/Oyun Evreni",
    badge: "ÜRETİRAİ · SPOR xG · OYUN RADARI · EKOSİSTEM",
    tagline: "Yapay zekâ bilgi grafiği, Süper Lig xG analizi ve dijital oyun ekonomisi.",
    description:
      "Türkiye'nin sanayi ve teknoloji bilgi grafiğini, Süper Lig/UEFA ülke puanı istatistiklerini ve Steam MENA-USD oyun indirimlerini keşfedin.",
    accentColor: "violet",
    tools: [
      {
        slug: "uretir-ai",
        href: "/uretir-ai",
        badge: "BİLGİ GRAFİĞİ & SANAYİ",
        title: "ÜretirAI · Türkiye Üretim, Teknoloji ve Şirket Bilgi Grafiği",
        desc: "Türkiye'nin sanayi kuruluşlarını, teknoloji kümelerini, üretim standartlarını ve şirket-fabrika ilişkilerini doğrulanmış bilgi grafiğinde inceleyin.",
        metric: "Doğrulanmış Varlık & İlişki Grafiği",
      },
      {
        slug: "spor-ai",
        href: "/spor-ai",
        badge: "FUTBOL & VERİ ANALİZİ",
        title: "SporAI · Süper Lig xG Analizi ve UEFA Ülke Puanı",
        desc: "Süper Lig gol beklentisi (xG) tablolarını, şampiyonluk olasılıklarını ve Türkiye'nin UEFA ülke puanı sıralamasındaki anlık durumunu inceleyin.",
        metric: "Süper Lig xG · UEFA Katsayı Radarı",
      },
      {
        slug: "oyun-ai",
        href: "/oyun-ai",
        badge: "OYUN & MENA-USD RADARI",
        title: "OyunAI · Steam MENA-USD İndirimleri ve Türk Stüdyoları",
        desc: "Steam MENA-USD bölgesel fiyat düşüşlerini, haftanın ücretsiz oyunlarını, Türk oyun stüdyolarını ve refleks/hafıza oyunlarını keşfedin.",
        metric: "Steam Dip Fiyatlar · Oyun Ekosistemi",
      },
    ],
  },
];

export function getSupportProgramBySlug(slug: string): SupportProgram | undefined {
  return SUPPORT_PROGRAMS.find((item) => item.slug === slug);
}

export function getRecruitmentTrackBySlug(slug: string): RecruitmentTrack | undefined {
  return RECRUITMENT_TRACKS.find((item) => item.slug === slug);
}
