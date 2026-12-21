import type { SocialAiChannel } from "./types";

export const VERGI_AND_TARIM_CHANNELS: SocialAiChannel[] = [
  {
    slug: "vergi-ai",
    name: "VergiAI",
    handle: "@vergi.ai",
    category: "Vergi Okuryazarlığı & Girişim Mali Bilgisi",
    shortTagline: "Şahıs/Limited farkı, e-Fatura, kira beyanı & girişim rehberi",
    bio: "İlk şirketini kuracaklar, serbest çalışanlar, kira geliri elde edenler ve KOBİ'ler için sade Türkçe dikey postlar, Reels ve mali ön araştırma ajanı. Mali Müşavir yerine geçmez; görüşmeye hazırlıklı gitmeni sağlar.",
    monogram: "VG",
    accent: "#facc15",
    bgStart: "#221e0a",
    bgEnd: "#0f0d05",
    avatarBg: "#332c0f",
    verifiedLabel: "Üretir AI Profili",
    planetId: "finans",
    legalShield: {
      badge: "Mali Müşavirlik (SMMM) Hizmeti Değildir",
      shortBanner:
        "VergiAI bir Serbest Muhasebeci Mali Müşavir (SMMM) veya YMM değildir; sunulan bilgiler resmî vergi beyanı yerine geçmez. Tüm işlem ve beyanlar için yetkili Mali Müşavire ve GİB / VİMER 189'a başvurun.",
      fullNotice:
        "3568 sayılı Serbest Muhasebeci Mali Müşavirlik ve Yeminli Mali Müşavirlik Kanunu uyarınca defter tutma, beyanname düzenleme ve vergi danışmanlığı yalnızca yetkili meslek mensuplarınca yürütülür. VergiAI içerikleri ve ajan çıktıları yalnızca temel mali okuryazarlık ve ön hazırlık sağlar; vergi oranları, istisna hadleri ve takvimler her yıl değiştiğinden işlem öncesi mutlaka bir Mali Müşavir (SMMM) ve Gelir İdaresi Başkanlığı (GİB) ile doğrulayın.",
      consentLabel:
        "VergiAI yanıtlarının yalnızca genel vergi okuryazarlığı olduğunu; yetkili Mali Müşavir (SMMM) tavsiyesi veya resmî beyanname yerine geçmediğini ve her mali işlem öncesi SMMM / GİB doğrulaması yapmam gerektiğini okudum ve kabul ediyorum.",
      authorityBasis:
        "3568 sayılı Kanun kapsamında SMMM hizmeti dışı genel mali okuryazarlık ve ön hazırlık sunulur.",
      officialInstitutions: [
        {
          name: "Gelir İdaresi Başkanlığı",
          role: "Resmî Vergi Mevzuatı & Takvim",
          contact: "gib.gov.tr",
          url: "https://www.gib.gov.tr",
        },
        {
          name: "Dijital Vergi Dairesi",
          role: "Borç, Beyanname & e-Tebligat",
          contact: "dijital.gib.gov.tr",
          url: "https://dijital.gib.gov.tr",
        },
        {
          name: "VİMER 189",
          role: "Vergi İletişim Merkezi",
          contact: "189",
          url: "https://www.gib.gov.tr",
        },
        {
          name: "TÜRMOB",
          role: "Mali Müşavirler Odaları Birliği",
          contact: "turmob.org.tr",
          url: "https://www.turmob.org.tr",
        },
      ],
    },
    emergencyGuardrails: [
      {
        id: "vergi-deadline-alert",
        severity: "deadline",
        triggers: ["vergi cezası", "inceleme", "haciz", "ödeme emri", "e-tebligat", "beyanname son gün", "usulsüzlük", "vergi dairesi çağrı"],
        title: "VERGİ SÜRESİ & e-TEBLİGAT UYARISI (SMMM İLE ACİL TEYİT)",
        message:
          "Vergi ödeme emri, ceza ihbarnamesi veya e-Tebligat belgelerinde indirimli ödeme, uzlaşma ve dava süreleri (genellikle 15–30 gün) kesin sürelerdir. Bugün içinde yetkili Mali Müşaviriniz (SMMM) ve gerekirse vergi avukatıyla görüşün.",
        hotlines: [
          { label: "Dijital Vergi Dairesi", value: "dijital.gib.gov.tr", url: "https://dijital.gib.gov.tr" },
          { label: "VİMER", value: "189" },
        ],
      },
    ],
    quickQuestions: [
      "Şahıs şirketi mi kurmalıyım, Limited şirket mi? Temel farkları neler?",
      "Genç girişimci vergi ve Bağ-Kur desteği genel olarak kimleri kapsar?",
      "Kira gelirim var, yıllık kira geliri beyannamesi ne zaman ve nasıl verilir?",
      "Sosyal medya veya dijital içerik gelirlerinde istisna hesabı nasıl işler?",
      "e-Fatura, e-Arşiv, KDV ve stopaj kavramlarını sade Türkçe anlatır mısın?",
      "MTV, emlak vergisi ve vergi borcu kontrollerini resmî olarak nereden yaparım?",
    ],
    carousels: [
      {
        id: "sahis-mi-limited-mi-5-fark",
        title: "Şahıs Şirketi mi, Limited mi? Kurmadan Önce 5 Temel Fark",
        topicTag: "Şirket Kuruluşu",
        publishedLabel: "Güncel Rehber",
        savesHint: "Girişime başlarken kaydet",
        suggestedAgentPrompt: "Şahıs şirketi mi kurmalıyım, Limited şirket mi? Temel farkları neler?",
        caption:
          "İlk kez fatura kesecek girişimcilerin Mali Müşavirle görüşmeden önce bilmesi gereken 5 yapısal farkı 60 saniyede özetledik.",
        hashtags: ["#VergiAI", "#ŞahısŞirketi", "#Girişimcilik", "#ÜretirAI"],
        slides: [
          {
            kind: "cover",
            eyebrow: "Girişim Ön Bilgi",
            headline: "Şahıs şirketi mi, Limited mi? 5 temel fark",
            body: "İlk adımında doğru şirket türünü seçmek için Mali Müşavirine soracağın 5 başlık.",
          },
          {
            kind: "fact",
            eyebrow: "01 · Kuruluş & Kapanış",
            headline: "Şahıs hızlı kurulur ve kapanır; Limited tasfiye süreci ister",
            body: "Şahıs işletmesi genellikle 1–2 iş gününde açılıp kapanabilirken, Limited şirkette sermaye, ticaret sicili ve kapanışta tasfiye süreci vardır.",
          },
          {
            kind: "fact",
            eyebrow: "02 · Vergi Yapısı",
            headline: "Şahısta artan dilimli gelir vergisi, Limited'de kurumlar vergisi",
            body: "Düşük/orta kâr bandında şahıs işletmesi pratik olabilir; kâr yükseldikçe sabit kurumlar vergisi oranı ve kâr dağıtım dengesi SMMM ile hesaplanır.",
          },
          {
            kind: "checklist",
            eyebrow: "03 · Sabit Giderler",
            headline: "Hiç fatura kesmesen bile beyanname ve Bağ-Kur doğar",
            body: "Şirket açmadan önce aylık sabit maliyetini (damga, muhasebe, sigorta/Bağ-Kur) mutlaka Mali Müşavirle netleştir.",
          },
          {
            kind: "legal",
            eyebrow: "SMMM & GİB Uyarısı",
            headline: "Kesin karar ve kuruluş için yetkili Mali Müşavire (SMMM) başvur",
            body: "Oranlar ve sermaye sınırları her yıl güncellenir.",
            bullets: ["GİB: gib.gov.tr · VİMER 189", "TÜRMOB: turmob.org.tr"],
            footnote: "3568 s. Kanun uyarınca mali müşavirlik hizmeti değildir.",
          },
        ],
      },
      {
        id: "genc-girisimci-genel-cerceve",
        title: "Genç Girişimci Desteği Genel Çerçevesi: Başvurmadan 4 Kontrol",
        topicTag: "Girişim Desteği",
        publishedLabel: "Güncel Rehber",
        savesHint: "29 yaş altı girişimciler kaydet",
        suggestedAgentPrompt: "Genç girişimci vergi ve Bağ-Kur desteği genel olarak kimleri kapsar?",
        caption:
          "29 yaş altı ilk kez şahıs mükellefiyeti kuranlar için gelir vergisi istisnası ve prim desteği şartlarını kuruluş ÖNCESİNDE kontrol et.",
        hashtags: ["#VergiAI", "#GençGirişimci", "#Girişim", "#ÜretirAI"],
        slides: [
          {
            kind: "cover",
            eyebrow: "İstisna Okuryazarlığı",
            headline: "Genç girişimci desteğinde kuruluş öncesi 4 kritik şart",
            body: "Şirketi açtıktan sonra değil, açmadan önce kontrol etmen gereken temel kurallar.",
          },
          {
            kind: "checklist",
            eyebrow: "01 · Yaş & İlk Mükellefiyet",
            headline: "29 yaşını doldurmamış olmak ve ilk kez gelir vergisi mükellefi olmak",
            body: "Daha önce kendi adına ticari/serbest meslek mükellefiyeti açıp kapatanlar kapsam dışında kalabilir.",
          },
          {
            kind: "fact",
            eyebrow: "02 · Kendi İşinin Başında Olmak",
            headline: "İşi bizzat yürütme ve işe başlamanın süresinde bildirilmesi",
            body: "Gelir Vergisi Kanunu mükerrer m. 20 kapsamındaki yıllık kazanç istisna sınırı her yıl yeniden belirlenir.",
          },
          {
            kind: "mistake",
            eyebrow: "03 · Sık Yapılan Hata",
            headline: "Limited/A.Ş. kurup şahıs istisnası beklemek veya aile işini devralmak",
            body: "Şirket türü ve devralma şartları istisnayı doğrudan etkiler; kuruluş öncesi SMMM teyidi şarttır.",
          },
          {
            kind: "legal",
            eyebrow: "Resmî Doğrulama",
            headline: "Güncel istisna tutarı ve prim desteğini SMMM & GİB'den doğrula",
            body: "Vergi ve SGK teşvik mevzuatı yıllık olarak güncellenebilir.",
            bullets: ["GİB: gib.gov.tr · VİMER 189", "TeşvikAI: uretir.com/tesvik-ai"],
            footnote: "Genel bilgilendirmedir; mali müşavirlik tavsiyesi değildir.",
          },
        ],
      },
      {
        id: "efatura-earsiv-stopaj-sozluk",
        title: "e-Fatura, e-Arşiv, KDV ve Stopaj: Yeni Başlayanlar İçin Sade Özet",
        topicTag: "Mali Okuryazarlık",
        publishedLabel: "Güncel Rehber",
        savesHint: "İlk faturadan önce kaydet",
        suggestedAgentPrompt: "e-Fatura, e-Arşiv, KDV ve stopaj kavramlarını sade Türkçe anlatır mısın?",
        caption:
          "Fatura keserken en çok karıştırılan 4 mali terimi tek bakışta sade Türkçe anla; Mali Müşavirinle aynı dili konuş.",
        hashtags: ["#VergiAI", "#eFatura", "#KDV", "#ÜretirAI"],
        slides: [
          {
            kind: "cover",
            eyebrow: "Mali Sözlük",
            headline: "e-Fatura, e-Arşiv, KDV ve Stopaj ne demek? 60 sn özet",
            body: "İlk işletmeni kurarken karşına çıkacak 4 temel kavramı sade dille tanı.",
          },
          {
            kind: "fact",
            eyebrow: "01 · e-Fatura vs e-Arşiv",
            headline: "Karşı taraf da e-Fatura mükellefiyse e-Fatura, değilse e-Arşiv",
            body: "Her ikisi de elektronik fatura türüdür; alıcının vergi sistemindeki kayıt durumuna göre otomatik ayrılır.",
          },
          {
            kind: "fact",
            eyebrow: "02 · KDV (Katma Değer Vergisi)",
            headline: "Kestiğin KDV senin kazancın değil, devlete emanettir",
            body: "Satışta tahsil ettiğin KDV'den, işle ilgili belgeli alış KDV'leri düşülür; fark beyanla ödenir.",
          },
          {
            kind: "example",
            eyebrow: "03 · Stopaj",
            headline: "Stopaj, verginin kaynakta kesilip ödenmesidir",
            body: "Örneğin şahıstan işyeri kiraladığında veya çalışan maaşında kira/gelir vergisinin bir kısmı Muhtasar beyannameyle ödenir.",
          },
          {
            kind: "legal",
            eyebrow: "SMMM Hatırlatması",
            headline: "Fatura türü ve KDV oranı için Mali Müşavirinle ilerle",
            body: "Hatalı KDV oranı veya geç kesilen fatura usulsüzlük cezası doğurabilir.",
            bullets: ["Dijital Vergi Dairesi: dijital.gib.gov.tr", "VİMER: 189"],
            footnote: "Genel mali okuryazarlık içeriğidir.",
          },
        ],
      },
    ],
    reels: [
      {
        id: "reel-smmm-4-soru",
        title: "İlk Faturanı Kesmeden Mali Müşavirine Soracağın 4 Soru",
        topicTag: "Şirket Başlangıcı",
        durationLabel: "0:26",
        hookLine: "Şirket açtıktan sonra sürpriz vergi ve giderle karşılaşmamak için bu 4 soruyu baştan sor!",
        suggestedAgentPrompt: "Şahıs şirketi mi kurmalıyım, Limited şirket mi? Temel farkları neler?",
        caption: "İşletme açmadan önce aylık sabit maliyetini ve fatura akışını Mali Müşavirle netleştir.",
        hashtags: ["#VergiAI", "#MaliMüşavir", "#ŞirketKuruluşu", "#ReelsTR"],
        scenes: [
          {
            durationSec: 5,
            badge: "KANCA",
            headline: "Şirket açmadan önce Mali Müşavirine bu 4 soruyu mutlaka sor!",
            subline: "Sürpriz masrafları en baştan önlemenin en profesyonel yolu.",
            captionText: "İlk işletmeni kurmadan Mali Müşavirinle netleştirmen gereken 4 soru:",
            emphasis: "hook",
          },
          {
            durationSec: 5,
            badge: "01 · SABİT GİDER",
            headline: "Hiç satış yapmadığım ayda sabit masrafım ne olur?",
            subline: "Damga vergisi, Bağ-Kur ve muhasebe kalemlerini önceden bil.",
            captionText: "1. Sıfır gelirli aydaki sabit beyanname ve sigorta maliyetimi hesaplayalım.",
            emphasis: "step",
          },
          {
            durationSec: 6,
            badge: "02 · İSTİSNA & NACE",
            headline: "Doğru NACE kodum ne ve genç girişimci/destek şartım var mı?",
            subline: "Yanlış faaliyet kodu (NACE) teşvik ve KOSGEB başvurusunu etkileyebilir.",
            captionText: "2. İşime tam uyan NACE kodu ve yararlanabileceğim resmî istisnalar neler?",
            emphasis: "fact",
          },
          {
            durationSec: 5,
            badge: "03 · GİDER & TAKVİM",
            headline: "Hangi harcamalar yasal gider sayılır, evrak teslim günüm ne?",
            subline: "Şahsi harcamaları işletme hesabıyla karıştırma.",
            captionText: "3. Hangi harcamalar gider yazılır; 4. Beyanname ve e-Tebligat takibini nasıl yaparız?",
            emphasis: "step",
          },
          {
            durationSec: 5,
            badge: "YASAL UYARI",
            headline: "VergiAI SMMM değildir; yetkili Mali Müşavire başvur",
            subline: "Resmî bilgi: GİB (gib.gov.tr) · VİMER 189",
            captionText: "Bu video genel bilgilendirmedir; işlemleriniz için yetkili Mali Müşavire danışın.",
            emphasis: "legal",
          },
        ],
      },
      {
        id: "reel-kira-geliri-beyan",
        title: "Kira Geliri Beyannamesi Ne Zaman ve Nereden Verilir?",
        topicTag: "Kira Vergisi",
        durationLabel: "0:25",
        hookLine: "Evini kiraya verdiysen her yıl Mart ayında bu kontrolü atlama!",
        suggestedAgentPrompt:
          "Kira gelirim var, yıllık kira geliri beyannamesi ne zaman ve nasıl verilir?",
        caption: "Konut kira geliri yıllık istisna sınırını aştığında GİB Hazır Beyan Sistemi üzerinden beyan edilir.",
        hashtags: ["#VergiAI", "#KiraGeliri", "#HazırBeyan", "#ReelsTR"],
        scenes: [
          {
            durationSec: 5,
            badge: "KANCA",
            headline: "Kira gelirin varsa Mart ayını unutma!",
            subline: "İstisna sınırını aşan konut kira gelirleri beyana tabidir.",
            captionText: "Konut kira geliri olan ev sahiplerinin her yıl kontrol etmesi gereken 3 nokta:",
            emphasis: "hook",
          },
          {
            durationSec: 5,
            badge: "01 · İSTİSNA",
            headline: "GİB'in o yılki konut kira istisna tutarını kontrol et",
            subline: "İstisna sınırı her yıl yeniden güncellenir; bankadan tahsilat zorunludur.",
            captionText: "1. O yıla ait konut kira istisna sınırını gib.gov.tr'den kontrol et.",
            emphasis: "fact",
          },
          {
            durationSec: 5,
            badge: "02 · HAZIR BEYAN",
            headline: "Beyanname Mart ayında GİB Hazır Beyan'dan verilir",
            subline: "Götürü gider mi gerçek gider mi daha avantajlı, hesapla.",
            captionText: "2. Mart ayında Dijital Vergi Dairesi / Hazır Beyan ekranından bildirim yapılır.",
            emphasis: "step",
          },
          {
            durationSec: 5,
            badge: "03 · TAKSİT",
            headline: "Ödemeler kural olarak Mart ve Temmuz'da 2 taksittedir",
            subline: "Süresinde beyan etmemek istisna hakkını kaybettirebilir.",
            captionText: "3. Zamanında beyan etmezsen konut istisnasından yararlanamayabilirsin.",
            emphasis: "warning",
          },
          {
            durationSec: 5,
            badge: "YASAL UYARI",
            headline: "Kesin hesap için SMMM & GİB VİMER 189",
            subline: "VergiAI resmî beyanname hizmeti vermez.",
            captionText: "Güncel hadler ve kesin beyan için Mali Müşavirinize veya GİB'e başvurun.",
            emphasis: "legal",
          },
        ],
      },
      {
        id: "reel-dijital-icerik-istisna",
        title: "Sosyal Medya / Dijital Gelir İstisnası Temel Mantığı",
        topicTag: "Dijital Gelir",
        durationLabel: "0:26",
        hookLine: "YouTube, Instagram veya mobil uygulamadan gelir gelmeye başladıysa ilk bilmen gereken kural!",
        suggestedAgentPrompt:
          "Sosyal medya veya dijital içerik gelirlerinde istisna hesabı nasıl işler?",
        caption: "GVK mükerrer m. 20/B kapsamında özel banka hesabı ve istisna belgesiyle şirket kurmadan vergilendirme yolu (şartlara tabi).",
        hashtags: ["#VergiAI", "#İçerikÜretici", "#DijitalGelir", "#ReelsTR"],
        scenes: [
          {
            durationSec: 5,
            badge: "KANCA",
            headline: "Sosyal medyadan veya uygulamadan ilk kazancın mı geldi?",
            subline: "Kişisel hesabına gelen düzensiz görünen gelirler de vergi takibindedir.",
            captionText: "Sosyal medya ve uygulama gelirlerinde istisna sistemi nasıl işler?",
            emphasis: "hook",
          },
          {
            durationSec: 6,
            badge: "01 · BELGE",
            headline: "Dijital Vergi Dairesinden 'İstisna Belgesi' talep edilir",
            subline: "Belge ile Türkiye'de kurulu bir bankada özel bir hesap açılır.",
            captionText: "1. Önce vergi dairesinden istisna belgesi alınır ve buna özel banka hesabı açılır.",
            emphasis: "step",
          },
          {
            durationSec: 5,
            badge: "02 · OTOMATİK KESİNTİ",
            headline: "Hesaba gelen tutardan banka kaynağında %15 tevkifat keser",
            subline: "Yıllık belirli üst sınırı aşmayan uygun gelirlerde defter tutma yükü hafifler.",
            captionText: "2. Yalnızca o hesaba gelen uygun dijital gelirlerden banka %15 stopaj keser.",
            emphasis: "fact",
          },
          {
            durationSec: 5,
            badge: "03 · DİKKAT",
            headline: "Bağ-Kur ve yıllık üst sınır şartını mutlaka SMMM'ye sor",
            subline: "Sponsorluk/fiziksel ürün satışı kapsam dışı olabilir.",
            captionText: "3. Hangi gelirin kapsama girdiği ve Bağ-Kur durumunu mutlaka SMMM ile teyit et.",
            emphasis: "warning",
          },
          {
            durationSec: 5,
            badge: "SMMM & GİB UYARISI",
            headline: "İşlem öncesi Mali Müşavir & VİMER 189 doğrulaması şarttır",
            subline: "VergiAI genel bilgilendirme sunar.",
            captionText: "Kesin kapsam ve hadler için yetkili Mali Müşavirinize veya GİB VİMER 189'a başvurun.",
            emphasis: "legal",
          },
        ],
      },
    ],
    playbooks: [
      {
        id: "sahis-vs-limited",
        title: "Şahıs Şirketi mi Limited Şirket mi? Kuruluş Öncesi Kıyas",
        shortChip: "Şahıs vs Limited",
        keywords: ["şahıs şirketi", "limited", "şirket kurmak", "şirket açmak", "nace", "sermaye", "girişim"],
        situationSummary:
          "Yeni girişimciler için şahıs işletmesi ile limited şirket arasındaki seçim; beklenen yıllık kâr, ortaklık durumu, prestij/ihale ihtiyacı ve sabit gider kapasitesine bağlıdır.",
        rightsCheck:
          "Şirket kuruluşu ve vergi planlaması 3568 sayılı Kanun kapsamında Mali Müşavir (SMMM) yetkisindedir; burada sunulanlar ilk görüşmeye hazırlanmanız için genel çerçevedir.",
        legalOrOfficialBasis: [
          "6102 sayılı Türk Ticaret Kanunu — Limited şirket sermaye ve tescil esasları.",
          "193 sayılı Gelir Vergisi Kanunu & 5520 sayılı Kurumlar Vergisi Kanunu.",
        ],
        safeSteps: [
          "İlk 12 aylık tahmini ciro, gider ve kâr beklentinizi kâğıda dökün.",
          "Genç girişimci (29 yaş altı) veya KOSGEB hedefiniz varsa kuruluş öncesinde uygunluk kontrolü yaptırın.",
          "En az 1 yetkili Mali Müşavirle (SMMM) görüşüp her iki tür için aylık sabit gider + vergi simülasyonu isteyin.",
          "İşletmeniz için ayrı bir banka hesabı açarak şahsi harcamaları tamamen ayırın.",
        ],
        commonMistakes: [
          "Gelir modeli oturmadan yüksek sabit giderli şirket yapısı kurmak.",
          "Doğru NACE faaliyet kodunu araştırmadan kayıt yaptırmak.",
          "Şahsi kart/hesap hareketlerini şirket hesabıyla karıştırmak.",
        ],
        expertPrepChecklist: [
          "Yapılacak işin net tanımı (NACE kodu seçimi için)",
          "12 aylık tahmini ciro ve temel gider kalemleri",
          "Ortak olacak mı / home-office mi / dükkan mı?",
          "Mevcut SSK'lı çalışma durumu (Bağ-Kur muafiyeti kontrolü için)",
        ],
        draftTemplateTitle: "Mali Müşavir (SMMM) İlk Görüşme Soru Listesi",
        draftTemplateBody:
          "MALİ MÜŞAVİR İLK GÖRÜŞME SORULARIM\n\n1. İş tanımıma göre en doğru NACE kodu hangisidir?\n2. Tahmini kârıma göre şahıs işletmesi mi Limited şirket mi daha mantıklı?\n3. Hiç fatura kesmediğim bir aydaki sabit beyanname, damga ve Bağ-Kur giderim nedir?\n4. Genç girişimci istisnası veya başka bir resmî teşvikten yararlanabiliyor muyum?",
        relatedPostId: "sahis-mi-limited-mi-5-fark",
        relatedReelId: "reel-smmm-4-soru",
      },
      {
        id: "genc-girisimci-istisnasi",
        title: "Genç Girişimci Vergi ve Sigorta Desteği Ön Kontrolü",
        shortChip: "Genç girişimci desteği",
        keywords: ["genç girişimci", "29 yaş", "bağkur desteği", "istisna", "ilk şirket", "mükellefiyet"],
        situationSummary:
          "29 yaş altı ilk kez ticari veya serbest meslek faaliyeti başlatan girişimciler için kanunda tanımlı kazanç istisnası ve prim desteği mekanizmaları bulunur.",
        rightsCheck:
          "Şartlar ve yıllık tutarlar kanun değişikliklerine ve yeniden değerlemeye tabidir; şirketi açmadan önce SMMM ve GİB/SGK nezdinde güncel durumun teyit edilmesi şarttır.",
        legalOrOfficialBasis: [
          "193 sayılı Gelir Vergisi Kanunu Mükerrer Madde 20 — Genç girişimcilerde kazanç istisnası.",
          "5510 sayılı Kanun — Genç girişimci Bağ-Kur prim desteği düzenlemeleri (güncel yürürlük teyidi gerektirir).",
        ],
        safeSteps: [
          "29 yaş sınırını ve daha önce adınıza hiç mükellefiyet açılmadığını e-Devlet/GİB üzerinden kontrol edin.",
          "Kuruluş türünün (şahıs işletmesi / adi ortaklık kuralları) kapsama uygunluğunu Mali Müşavirinizle doğrulayın.",
          "İşe başlama bildirimini kanuni süresinde verin ve vergi dairesinden istisna uygunluk yazısını alın.",
          "Her yıl güncellenen istisna tutar sınırını ve prim desteği durumunu resmî duyurudan takip edin.",
        ],
        commonMistakes: [
          "Önce Limited şirket kurup sonra şahıs genç girişimci istisnasından yararlanabileceğini sanmak.",
          "Eş veya 3. dereceye kadar akrabadan mevcut işletmeyi devralıp kapsam dışı kalmak.",
          "Sosyal medyadaki eski yıllara ait rakam ve şartlara göre hesap yapmak.",
        ],
        expertPrepChecklist: [
          "Doğum tarihi (29 yaş kontrolü)",
          "Önceki mükellefiyet geçmişi (GİB kontrolü)",
          "Kurulacak işin sıfırdan başlangıç olması",
          "Mali Müşavirin güncel yıl istisna/prim desteği teyidi",
        ],
        draftTemplateTitle: "Genç Girişimci Uygunluk Ön Kontrol Listesi",
        draftTemplateBody:
          "GENÇ GİRİŞİMCİ ÖN KONTROLÜ (Kuruluş Öncesi)\n\n[ ] Yaş: 29 yaşından küçük mü?\n[ ] İlk kez gelir vergisi mükellefi mi olunuyor?\n[ ] Kendi işinin başında bizzat çalışılacak mı?\n[ ] Güncel yıl istisna tutarı ve prim desteği SMMM ile teyit edildi mi?",
        relatedPostId: "genc-girisimci-genel-cerceve",
        relatedReelId: "reel-smmm-4-soru",
      },
      {
        id: "kira-geliri-beyannamesi",
        title: "Yıllık Kira Geliri Beyannamesi (Hazır Beyan) Ön Hazırlığı",
        shortChip: "Kira geliri beyanı",
        keywords: ["kira geliri", "hazır beyan", "ev sahibi vergi", "mart ayı", "götürü gider", "gerçek gider", "gmsi"],
        situationSummary:
          "Konut veya işyeri kira geliri elde eden mülk sahiplerinin her yıl Mart ayında GİB istisna tutarlarını ve beyan zorunluluğunu kontrol etmesi gerekir.",
        rightsCheck:
          "İstisna tutarı ve ticari/ücret gelirleriyle birlikte beyan sınırları her yıl GİB tarafından yeniden belirlenir; kesin hesaplama Hazır Beyan veya Mali Müşavir aracılığıyla yapılmalıdır.",
        legalOrOfficialBasis: [
          "193 sayılı Gelir Vergisi Kanunu m. 21 & m. 70 — Gayrimenkul sermaye iradı (GMSİ) ve konut istisnası.",
          "GİB Hazır Beyan Sistemi (hazirbeyan.gib.gov.tr) — Resmî online beyan portalı.",
        ],
        safeSteps: [
          "Geçen takvim yılında bankaya yatan toplam kira tahsilatlarınızı toplayın.",
          "GİB'in o yıla ait konut kira istisna sınırını ve işyeri tevkifat sınırını gib.gov.tr'den doğrulayın.",
          "Götürü gider mi yoksa belgeli gerçek gider (kendi ödediğiniz kira, tadilat vb.) mi daha uygun karşılaştırın.",
          "Mart ayı içinde GİB Hazır Beyan Sistemi veya Mali Müşaviriniz aracılığıyla beyannamenizi verin.",
        ],
        commonMistakes: [
          "Kirayı elden tahsil etmek (hem usulsüzlük cezası hem ispat riski doğurur).",
          "Mart ayını geçirip konut istisna hakkını ve zamanında beyan avantajını kaybetmek.",
          "Eş/hisseli tapuda her hissedarın kendi payına düşen kira gelirini ayrı değerlendirmemek.",
        ],
        expertPrepChecklist: [
          "Önceki yıl banka kira tahsilat toplamı",
          "Tapu hisse oranı (birden fazla malik varsa)",
          "Gerçek gider seçilecekse kendi ödediğiniz kira dekontları veya belgeli giderler",
          "GİB Hazır Beyan (e-Devlet) girişi",
        ],
        draftTemplateTitle: "Yıllık Kira Beyanı Belge Hazırlık Listesi",
        draftTemplateBody:
          "KİRA GELİRİ BEYAN HAZIRLIĞI\n\n- Beyan Dönemi: [ÖNCEKİ YIL] (Mart Ayında Verilir)\n- Toplam Banka Kira Tahsilatı: [TUTAR] TL\n- Tapu Hisse Oranı: [%...]\n- Gider Yöntemi Kıyas: [Götürü Gider / Gerçek Gider]\n- Resmî Portal: hazirbeyan.gib.gov.tr · VİMER 189",
        relatedPostId: "efatura-earsiv-stopaj-sozluk",
        relatedReelId: "reel-kira-geliri-beyan",
      },
      {
        id: "dijital-icerik-istisna",
        title: "Sosyal Medya ve Mobil Uygulama Gelirleri İstisna Çerçevesi",
        shortChip: "Dijital gelir istisnası",
        keywords: ["sosyal medya vergi", "youtube vergi", "instagram gelir", "içerik üretici", "uygulama geliri", "20/b", "istisna hesabı"],
        situationSummary:
          "İnternet üzerinden içerik üreticiliği, reklam geliri veya mobil uygulama satışı yapan bireyler için özel istisna hesabı sistemi önemli kolaylık sağlar; ancak her gelir türü kapsama girmez.",
        rightsCheck:
          "GVK Mükerrer m. 20/B kapsamındaki uygunluk, yıllık üst sınır ve Bağ-Kur yükümlülüğü kişiye göre değiştiğinden hesap açmadan önce mutlaka Mali Müşavir (SMMM) ve GİB'den onay alınmalıdır.",
        legalOrOfficialBasis: [
          "193 sayılı Gelir Vergisi Kanunu Mükerrer Madde 20/B — Sosyal içerik üreticiliği ve mobil uygulama istisnası.",
          "Dijital Vergi Dairesi — İstisna Belgesi başvuru ekranı.",
        ],
        safeSteps: [
          "Gelir türünüzün (reklam geliri, uygulama mağazası, bireysel kurs vb.) Mükerrer m. 20/B kapsamına girip girmediğini SMMM ile doğrulayın.",
          "Dijital Vergi Dairesinden İstisna Belgesi alıp yalnızca bu iş için ayrı bir banka hesabı açın.",
          "Tüm uygun dijital kazançların yalnızca bu özel hesaba yatmasını sağlayın (banka otomatik %15 tevkifat uygular).",
          "Yıllık gelir dilimi üst sınırını ve SGK/Bağ-Kur durumunuzu takip edin.",
        ],
        commonMistakes: [
          "İstisna belgesi almadan şahsi hesaba düzenli reklam/sponsorluk ödemesi kabul etmek.",
          "Kapsam dışı fiziksel ürün satışını veya ajans hizmetini istisna hesabına yatırmak.",
          "Bağ-Kur tescil yükümlülüğünü (başka yerde SSK yoksa) gözden kaçırmak.",
        ],
        expertPrepChecklist: [
          "Gelir kaynaklarının net listesi (reklam, abonelik, uygulama, sponsorluk)",
          "Mevcut SSK'lı çalışma durumu",
          "Tahmini yıllık dijital gelir tutarı",
          "Dijital Vergi Dairesi istisna belgesi + özel banka hesabı bildirimi",
        ],
        draftTemplateTitle: "Dijital Gelir İstisnası SMMM Danışma Özeti",
        draftTemplateBody:
          "DİJİTAL GELİR İSTİSNASI ÖN ÖZETİ\n\n- Gelir Kanallarım: [Video reklam / Uygulama mağazası / Eğitim / Sponsorluk]\n- Aylık Tahmini Gelir: [TUTAR] TL\n- Başka İşyerinde 4A (SSK) Var mı?: [Evet / Hayır]\n\nSMMM'ye Sorularım:\n1. Tüm gelir kalemlerim GVK Mük. 20/B kapsamına giriyor mu?\n2. İstisna hesabı açarsam Bağ-Kur yükümlülüğüm nasıl oluşur?",
        relatedPostId: "genc-girisimci-genel-cerceve",
        relatedReelId: "reel-dijital-icerik-istisna",
      },
      {
        id: "efatura-kdv-stopaj",
        title: "e-Fatura, e-Arşiv, KDV ve Gider Okuryazarlığı",
        shortChip: "e-Fatura, KDV & stopaj",
        keywords: ["efatura", "e-fatura", "e-arşiv", "kdv", "stopaj", "gider", "fatura kesmek", "muhtasar"],
        situationSummary:
          "Yeni işletme sahiplerinin en sık yaşadığı nakit krizi, tahsil ettikleri KDV'yi kendi kârları sanıp harcamaları ve hangi harcamanın yasal gider olduğunu bilmemeleridir.",
        rightsCheck:
          "Doğru KDV oranı, fatura kesme süresi (teslimden itibaren 7 gün) ve gider kabul kuralları Vergi Usul Kanunu'na tabidir; muhasebe kaydı Mali Müşavir sorumluluğunda yürütülür.",
        legalOrOfficialBasis: [
          "213 sayılı Vergi Usul Kanunu (VUK) — Belge düzeni ve 7 günlük fatura düzenleme süresi.",
          "3065 sayılı Katma Değer Vergisi Kanunu — KDV oranları ve indirim mekanizması.",
        ],
        safeSteps: [
          "Her satışta tahsil ettiğiniz KDV tutarını ayrı bir alt hesapta tutarak ödeme gününe hazırlıklı olun.",
          "Mal teslimi veya hizmet bitiminden itibaren kanuni fatura düzenleme süresini (7 gün) kaçırmayın.",
          "Yalnızca ticari kazancın elde edilmesiyle doğrudan ilgili, işletme adına faturalı harcamaları Mali Müşavirinize iletin.",
          "Dijital Vergi Dairesinden e-Tebligat SMS/e-posta bildirimlerinizi aktif tutun.",
        ],
        commonMistakes: [
          "Kişisel market/tatil harcamalarını şirket gideri göstermeye çalışmak.",
          "Faturayı geç kesip özel usulsüzlük cezasıyla karşılaşmak.",
          "KDV ve geçici vergi dönemlerini takip etmeden nakdi harcamak.",
        ],
        expertPrepChecklist: [
          "Faaliyet alanınıza ait geçerli KDV oranı (SMMM teyitli)",
          "e-Fatura / e-Arşiv portal erişimi",
          "Aylık evrak teslim takvimi",
          "e-Tebligat bildirim ayarları",
        ],
        draftTemplateTitle: "Aylık İşletme Mali Düzen Kontrol Listesi",
        draftTemplateBody:
          "AYLIK MALİ DÜZEN KONTROLÜ\n\n[ ] Tüm satış faturaları teslimden itibaren 7 gün içinde kesildi\n[ ] Tahsil edilen KDV payı ayrı birikim hesabına ayrıldı\n[ ] Belgeli iş giderleri ay bitmeden SMMM'ye iletildi\n[ ] Dijital Vergi Dairesi e-Tebligat kutusu kontrol edildi",
        relatedPostId: "efatura-earsiv-stopaj-sozluk",
        relatedReelId: "reel-smmm-4-soru",
      },
      {
        id: "mtv-emlak-borc-sorgu",
        title: "MTV, Emlak Vergisi ve Vergi Borcu Resmî Kontrol Rehberi",
        shortChip: "MTV & emlak vergisi",
        keywords: ["mtv", "emlak vergisi", "vergi borcu", "yapılandırma", "dijital vergi", "tapu harcı", "gecikme zammı"],
        situationSummary:
          "Unutulan küçük MTV, trafik cezası veya belediye emlak vergisi borçları zamanla gecikme zammı ve e-Haciz sürprizlerine dönüşebilir.",
        rightsCheck:
          "Ödeme işlemlerini yalnızca resmî GİB Dijital Vergi Dairesi, belediye resmî portalları veya bankanızın resmî vergi ödeme menüsünden yapın; arama motorundaki sahte reklam sitelerine dikkat edin.",
        legalOrOfficialBasis: [
          "Dijital Vergi Dairesi (dijital.gib.gov.tr) — MTV, trafik cezası ve vergi borcu resmî sorgulama.",
          "1319 sayılı Emlak Vergisi Kanunu — Mayıs ve Kasım taksitleri (ilgili belediye).",
        ],
        safeSteps: [
          "Yılda iki kez (Ocak & Temmuz: MTV; Mayıs & Kasım: Emlak Vergisi) resmî takvim hatırlatması kurun.",
          "Borç sorgulamasını doğrudan tarayıcıya dijital.gib.gov.tr veya turkiye.gov.tr yazarak yapın.",
          "Emlak vergisinde emekli/tek konut (200 m² altı) muafiyet şartınız varsa belediyeye dilekçe ile bildirin.",
          "Yüksek tutarlı vergi borcu veya e-Haciz durumunda vakit kaybetmeden vergi dairesi / SMMM ile taksitlendirme yolunu görüşün.",
        ],
        commonMistakes: [
          "Arama motorundaki sahte 'MTV hemen öde' reklam linklerine kart bilgisi girmek.",
          "Tek konutu olan emekli/gelirsiz vatandaşın emlak vergisi muafiyet bildirimini belediyeye yapmaması.",
          "e-Tebligat veya borç kontrolünü hiç açmayıp banka hesabında e-Hacizle karşılaşmak.",
        ],
        expertPrepChecklist: [
          "e-Devlet / Dijital Vergi Dairesi borç dökümü",
          "Belediye emlak vergisi sorgusu (e-Devlet belediye hizmetleri)",
          "Varsa tek konut muafiyeti uygunluk kontrolü",
          "Ödeme dekontlarının dijital arşivi",
        ],
        draftTemplateTitle: "Yıllık 4 Dönem Kişisel Vergi Takvim Notu",
        draftTemplateBody:
          "KİŞİSEL RESMÎ VERGİ KONTROL TAKVİMİ\n\n- Ocak: MTV 1. Taksit (dijital.gib.gov.tr)\n- Mart: Kira Geliri Beyanı (varsa — hazirbeyan.gib.gov.tr)\n- Mayıs: Emlak Vergisi 1. Taksit (Belediye / e-Devlet)\n- Temmuz: MTV 2. Taksit & Kira 2. Taksit\n- Kasım: Emlak Vergisi 2. Taksit",
        relatedPostId: "efatura-earsiv-stopaj-sozluk",
        relatedReelId: "reel-kira-geliri-beyan",
      },
    ],
    relatedExistingTools: [
      {
        name: "FinansAI",
        href: "/finans-ai",
        reason: "Canlı döviz, altın ve piyasa göstergelerini tek ekranda takip et.",
      },
      {
        name: "TeşvikAI",
        href: "/tesvik-ai",
        reason: "KOSGEB ve devlet destekleri ön hazırlık kontrol listesini incele.",
      },
      {
        name: "EmlakAI",
        href: "/emlak-ai",
        reason: "Tapu harcı ve kira hesaplamalarını anında simüle et.",
      },
    ],
    seo: {
      title: "VergiAI — Şirket Kuruluşu, e-Fatura, Kira Beyanı ve Mali Ön Araştırma Ajanı",
      description:
        "Şahıs vs Limited şirket farkı, genç girişimci desteği, kira geliri beyannamesi, dijital gelir istisnası ve e-Fatura okuryazarlığı için dikey 4:5 postlar, 9:16 Reels ve ön araştırma ajanı.",
      keywords: ["vergi ai", "şahıs şirketi mi limited mi", "genç girişimci desteği", "kira geliri beyannamesi", "efatura"],
    },
    updatedAt: "2026-12-21",
  },
  {
    slug: "tarim-ai",
    name: "TarımAI",
    handle: "@tarim.ai",
    category: "ÇKS, TARSİM & Akıllı Tarım Rehberi",
    shortTagline: "ÇKS destek takvimi, TARSİM hasar, sulama & üretici rehberi",
    bio: "Çiftçiler ve tarımsal üreticiler için ÇKS başvurusu, TARSİM sigorta hasar ihbarı, damla sulama ve kuraklık planlaması, toprak analizi ve doğrudan pazarlama üzerine dikey postlar, Reels ve üretici ajanı.",
    monogram: "TR",
    accent: "#84cc16",
    bgStart: "#15230b",
    bgEnd: "#091005",
    avatarBg: "#1f3410",
    verifiedLabel: "Üretir AI Profili",
    planetId: "uretim",
    legalShield: {
      badge: "Ziraat Reçetesi / İlaç Doz Önerisi Değildir",
      shortBanner:
        "TarımAI genel tarımsal bilgilendirme ve takvim rehberliği sunar; ziraat mühendisliği reçetesi, tarım ilacı doz önerisi veya veteriner tavsiyesi değildir. Uygulama ve destekler için İl/İlçe Tarım Müdürlükleri, Ziraat Odaları ve yetkili ziraat mühendisleri/veteriner hekimlere başvurun.",
      fullNotice:
        "TarımAI içerikleri ve araştırma ajanı çıktıları ÇKS, TARSİM, sulama planlaması ve pazar hazırlığına ilişkin genel bilgilendirmedir. Bitki koruma ürünü (zirai ilaç) reçetesi, gübre dozu veya hayvan tedavisi önerisi sunmaz. Hatalı ilaçlama ürün ve insan sağlığına zarar verebilir; her tarımsal uygulama ve destek başvurusu için Tarım ve Orman İl/İlçe Müdürlükleri, TARSİM ve yetkili ziraat mühendisleri/veteriner hekimlerle ilerleyin.",
      consentLabel:
        "TarımAI yanıtlarının genel tarımsal bilgilendirme olduğunu; ziraat mühendisliği reçetesi, ilaç doz önerisi veya veteriner tavsiyesi yerine geçmediğini ve resmî işlemler için Tarım ve Orman Müdürlükleri / TARSİM / yetkili uzmanlara başvurmam gerektiğini okudum ve kabul ediyorum.",
      authorityBasis:
        "Genel tarımsal okuryazarlık ve resmî destek/sigorta hazırlığı sunulur; reçeteli uygulamalar yetkili ziraat mühendisleri ve veteriner hekimlere aittir.",
      officialInstitutions: [
        {
          name: "T.C. Tarım ve Orman Bakanlığı",
          role: "ÇKS, Destekler & Üretim Planlaması",
          contact: "tarimorman.gov.tr · ALO 180/174",
          url: "https://www.tarimorman.gov.tr",
        },
        {
          name: "TARSİM Tarım Sigortaları",
          role: "Poliçe & Hasar İhbarı",
          contact: "ALO 172 · tarsim.gov.tr",
          url: "https://www.tarsim.gov.tr",
        },
        {
          name: "e-Devlet ÇKS",
          role: "Çiftçi Kayıt Sistemi Online Başvuru",
          contact: "turkiye.gov.tr",
          url: "https://www.turkiye.gov.tr",
        },
        {
          name: "MGM Zirai Meteoroloji",
          role: "Don, Dolu & Kuraklık Uyarıları",
          contact: "mgm.gov.tr",
          url: "https://www.mgm.gov.tr",
        },
      ],
    },
    emergencyGuardrails: [
      {
        id: "tarim-disaster-deadline",
        severity: "deadline",
        triggers: ["don", "dolu", "sel", "fırtına", "yangın", "hasar", "tarsim", "salgın", "hayvan ölümü"],
        title: "ACİL HASAR İHBAR SÜRESİ — TARSİM ALO 172 & İLÇE TARIM",
        message:
          "Don, dolu, fırtına, sel veya hayvan hasarında TARSİM poliçenizde belirtilen hasar ihbar süresi içinde (hayvan hayatında acil / bitkisel üründe kural olarak kısa gün sınırı) bildirim yapılmalıdır; ürünü eksper görmeden kaldırmayın.",
        hotlines: [
          { label: "TARSİM Hasar İhbar", value: "ALO 172", url: "https://www.tarsim.gov.tr" },
          { label: "Acil / Orman Yangını", value: "112" },
        ],
      },
    ],
    quickQuestions: [
      "ÇKS (Çiftçi Kayıt Sistemi) başvurusu ve tarımsal destek takviminde neleri kaçırmamalıyım?",
      "Dolu veya don vurdu, TARSİM tarım sigortası hasar ihbarını nasıl ve kaç günde yapmalıyım?",
      "Damla sulamaya geçmek ve kuraklıkta su-enerji tasarrufu yapmak için nasıl plan kurarım?",
      "Toprak analizi yaptırmadan gübreleme yapmanın zararı ne, analize nasıl numune alınır?",
      "Ürünümde hastalık/zararlı şüphesi var, rastgele ilaç atmadan doğru süreç nedir?",
      "Ürettiğim mahsulü kooperatif, hal veya doğrudan tüketiciye daha kârlı nasıl satabilirim?",
    ],
    carousels: [
      {
        id: "cks-destek-5-adim",
        title: "ÇKS Başvurusu ve Tarımsal Desteklerde Kaçırılmayacak 5 Adım",
        topicTag: "ÇKS & Destekler",
        publishedLabel: "Güncel Rehber",
        savesHint: "Her üretim sezonunda kaydet",
        suggestedAgentPrompt:
          "ÇKS (Çiftçi Kayıt Sistemi) başvurusu ve tarımsal destek takviminde neleri kaçırmamalıyım?",
        caption:
          "ÇKS kaydını e-Devletten yenilemek ve ekim bilgilerini zamanında güncellemek temel desteklerin, TARSİM'in ve tarımsal kredilerin ilk şartıdır.",
        hashtags: ["#TarımAI", "#ÇKS", "#ÇiftçiDestek", "#ÜretirAI"],
        slides: [
          {
            kind: "cover",
            eyebrow: "Üretici Takvimi",
            headline: "ÇKS başvurusu ve desteklerde kaçırılmayacak 5 adım",
            body: "Sezonluk son tarihi kaçırmak hem temel destekleri hem sigorta prim desteğini etkiler.",
          },
          {
            kind: "checklist",
            eyebrow: "01 · e-Devlet Kolaylığı",
            headline: "Arazi bilgin değişmediyse e-Devletten 5 dakikada ÇKS yenile",
            body: "İlk kez kayıt veya parsel/kira değişikliği varsa İl/İlçe Tarım Müdürlüğüne başvuru gerekir.",
          },
          {
            kind: "fact",
            eyebrow: "02 · Üretim Planlaması",
            headline: "Havza ve ürün bazlı planlı destek farklarını kontrol et",
            body: "Planlı üretim kapsamındaki ürünlerde ilave destek katsayıları Tarım ve Orman Bakanlığınca açıklanır.",
          },
          {
            kind: "mistake",
            eyebrow: "03 · Ürün Değişikliği",
            headline: "Ektiğin ürün değiştiyse güncelleme penceresini kaçırma",
            body: "Beyan edilen ürünle tarladaki ürün uyuşmazsa hem destek hem TARSİM hasar sürecinde sorun çıkar.",
          },
          {
            kind: "legal",
            eyebrow: "Resmî Kaynak",
            headline: "Kesin takvim ve destek oranları: Tarım ve Orman Bakanlığı",
            body: "İl/İlçe Tarım Müdürlükleri ve Ziraat Odanızla teyit edin.",
            bullets: ["tarimorman.gov.tr", "e-Devlet ÇKS: turkiye.gov.tr"],
            footnote: "Genel tarımsal bilgilendirmedir; resmî mevzuat duyurusu değildir.",
          },
        ],
      },
      {
        id: "tarsim-hasar-ihbari",
        title: "TARSİM Tarım Sigortası Hasar İhbarında Hayati 5 Kural",
        topicTag: "TARSİM Sigorta",
        publishedLabel: "Güncel Rehber",
        savesHint: "Don & dolu sezonu için kaydet",
        suggestedAgentPrompt:
          "Dolu veya don vurdu, TARSİM tarım sigortası hasar ihbarını nasıl ve kaç günde yapmalıyım?",
        caption:
          "Afet sonrası ürünü eksper görmeden toplamak veya ihbar süresini geçirmek tazminat kaybına yol açabilir. 5 kuralı kaydet.",
        hashtags: ["#TarımAI", "#TARSİM", "#DonDolu", "#ÜretirAI"],
        slides: [
          {
            kind: "cover",
            eyebrow: "Hasar Kalkanı",
            headline: "Tarlanı don veya dolu vurdu: TARSİM hasarında 5 kural",
            body: "Doğru zamanda yapılan ihbar emeğini güvence altına alır.",
          },
          {
            kind: "checklist",
            eyebrow: "01 · İlk İhbar",
            headline: "ALO 172, TARSİM mobil veya acenten üzerinden hemen ihbar aç",
            body: "Poliçendeki hasar bildirim süresini (hayvan hayatında acil / bitkisel üründe kısa gün sınırı) kesinlikle geçirme.",
          },
          {
            kind: "mistake",
            eyebrow: "02 · Tarlaya Dokunma",
            headline: "Eksper gelmeden hasarlı ürünü hasat etme veya sökme",
            body: "Eksper tespiti öncesi arazi durumunu değiştirmek hasar ölçümünü zorlaştırır; bol fotoğraf çek ve bekle.",
          },
          {
            kind: "fact",
            eyebrow: "03 · Devlet Prim Desteği",
            headline: "TARSİM poliçesinde devlet prim desteği oranı yüksektir",
            body: "Güncel ÇKS kaydıyla poliçe yaptırmadan önce teminat kapsamını (don, dolu, kuraklık vb.) mutlaka oku.",
          },
          {
            kind: "legal",
            eyebrow: "Resmî Başvuru",
            headline: "Poliçe şartları ve hasar tespiti yalnızca TARSİM yetkisindedir",
            body: "TARSİM poliçeniz yoksa dahi afet tespiti için İlçe Tarım Müdürlüğüne başvurun.",
            bullets: ["TARSİM: ALO 172 · tarsim.gov.tr", "İl/İlçe Tarım Müdürlükleri"],
            footnote: "Genel bilgilendirmedir; sigorta poliçesi yerine geçmez.",
          },
        ],
      },
      {
        id: "damla-sulama-kuraklik-plani",
        title: "Damla Sulama ile Su ve Enerji Tasarrufu Planı (5 Adım)",
        topicTag: "Akıllı Sulama",
        publishedLabel: "Güncel Rehber",
        savesHint: "Sulama sezonu öncesi kaydet",
        suggestedAgentPrompt:
          "Damla sulamaya geçmek ve kuraklıkta su-enerji tasarrufu yapmak için nasıl plan kurarım?",
        caption:
          "Vahşi sulama hem su kaynağını hem elektrik/mazot bütçesini tüketir. Basınçlı sulama hibelerini ve temel kontrol adımlarını gör.",
        hashtags: ["#TarımAI", "#DamlaSulama", "#SuTasarrufu", "#ÜretirAI"],
        slides: [
          {
            kind: "cover",
            eyebrow: "Verimli Tarım",
            headline: "Damla sulamaya geçerken su ve enerji tasarrufu: 5 adım",
            body: "Doğru proje ve devlet hibe takibiyle kurulum maliyetini ciddi biçimde azaltabilirsin.",
          },
          {
            kind: "fact",
            eyebrow: "01 · Doğru Saat",
            headline: "Güneşin dik olduğu öğlen yerine sabah erken veya akşam sulama",
            body: "Buharlaşma kaybını azaltır, aynı suyla kök bölgesinde çok daha yüksek verim sağlar.",
          },
          {
            kind: "checklist",
            eyebrow: "02 · KKYDP Hibe & Kredi",
            headline: "Bireysel Sulama Sistemleri (%50 hibe) çağrılarını takip et",
            body: "Tarım ve Orman Bakanlığı kırsal kalkınma sulama hibeleri ile Ziraat Bankası sübvansiyonlu kredileri dönemsel açılır.",
          },
          {
            kind: "mistake",
            eyebrow: "03 · Filtre Bakımı",
            headline: "Filtre ve damlatıcı tıkanıklığını sezon başında kontrol et",
            body: "Tıkalı hatlar tarlanın bir ucunu susuz bırakıp diğer ucunu aşırı sular; verim dengesizleşir.",
          },
          {
            kind: "legal",
            eyebrow: "Uzman Onayı",
            headline: "Sulama projesi ve hibe şartları için İl/İlçe Tarım & mühendise danış",
            body: "Bitki su tüketimi toprak yapısına ve iklime göre ziraat mühendisince hesaplanır.",
            bullets: ["tarimorman.gov.tr", "MGM Zirai Tahmin: mgm.gov.tr"],
            footnote: "Genel tarımsal planlama rehberidir.",
          },
        ],
      },
    ],
    reels: [
      {
        id: "reel-don-dolu-24-saat",
        title: "Don ve Dolu Uyarısında İlk 24 Saatte Yapılacak 3 İş",
        topicTag: "Afet Önlem",
        durationLabel: "0:25",
        hookLine: "Meteoroloji zirai don uyarısı verdiğinde veya hasar oluştuğunda ilk 24 saatte bu sırayı uygula!",
        suggestedAgentPrompt:
          "Dolu veya don vurdu, TARSİM tarım sigortası hasar ihbarını nasıl ve kaç günde yapmalıyım?",
        caption: "MGM zirai don haritasını izlemek ve hasar anında TARSİM ALO 172'yi zamanında aramak kritik.",
        hashtags: ["#TarımAI", "#ZiraiDon", "#TARSİM", "#ReelsTR"],
        scenes: [
          {
            durationSec: 5,
            badge: "UYARI",
            headline: "Zirai don veya dolu uyarısı geldi: İlk 24 saat!",
            subline: "Öncesi takip, sonrası belge ve hızlı ihbar gerektirir.",
            captionText: "Zirai don ve dolu riskinde üreticinin bilmesi gereken 3 hızlı adım:",
            emphasis: "warning",
          },
          {
            durationSec: 5,
            badge: "01 · MGM TAKİP",
            headline: "MGM Zirai Don Uyarı Haritasını ilçe bazında izle",
            subline: "Hafif, orta ve kuvvetli don saatlerini önceden bil.",
            captionText: "1. mgm.gov.tr Zirai Don tahminini akşamdan kontrol et.",
            emphasis: "step",
          },
          {
            durationSec: 5,
            badge: "02 · HASAR OLDUYSA",
            headline: "Tarihli fotoğraf çek, TARSİM ALO 172'ye ihbar aç",
            subline: "Eksper gelmeden bahçe/tarlada temizlik veya hasat yapma.",
            captionText: "2. Hasar oluştuysa hemen fotoğraf çekip TARSİM ALO 172'yi ara.",
            emphasis: "fact",
          },
          {
            durationSec: 5,
            badge: "03 · İLÇE TARIM",
            headline: "Poliçen yoksa dahi İlçe Tarım Hasar Tespitine başvur",
            subline: "Resmî kayıt, borç erteleme veya afet destekleri için şarttır.",
            captionText: "3. Afet tespit kaydı için İlçe Tarım Müdürlüğüne bildirim yap.",
            emphasis: "step",
          },
          {
            durationSec: 5,
            badge: "RESMÎ KAYNAK",
            headline: "TARSİM ALO 172 · İlçe Tarım · Yetkili Ziraat Mühendisi",
            subline: "TarımAI reçete veya ilaç önerisi vermez.",
            captionText: "Resmî işlem ve teknik müdahale için TARSİM ve İlçe Tarım Müdürlüğüne başvurun.",
            emphasis: "legal",
          },
        ],
      },
      {
        id: "reel-toprak-analizi-maliyet",
        title: "Toprak Analizi Neden Gübre Maliyetini Düşürür?",
        topicTag: "Maliyet & Verim",
        durationLabel: "0:25",
        hookLine: "Komşunun attığı gübreyi ezbere atmak neden hem cebine hem toprağına zarar verir?",
        suggestedAgentPrompt:
          "Toprak analizi yaptırmadan gübreleme yapmanın zararı ne, analize nasıl numune alınır?",
        caption: "Toprak analizi, toprağının gerçekten eksik olan besinini göstererek gereksiz gübre harcamasını önler.",
        hashtags: ["#TarımAI", "#ToprakAnalizi", "#Gübre", "#ReelsTR"],
        scenes: [
          {
            durationSec: 5,
            badge: "KANCA",
            headline: "Ezbere gübre atmak neden para kaybettirir?",
            subline: "Toprağında zaten fazla olan elementi tekrar atmak bitkiyi kilitleyebilir.",
            captionText: "Toprak analizi yaptırmadan gübrelemenin 3 gizli maliyeti:",
            emphasis: "hook",
          },
          {
            durationSec: 5,
            badge: "01 · EKSİK NE?",
            headline: "Analiz; pH, kireç, organik madde ve gerçek eksikleri gösterir",
            subline: "Kireçli veya yüksek pH'lı toprakta yanlış gübre boşa gider.",
            captionText: "1. Toprağının pH'ını ve hangi besine gerçekten ihtiyacı olduğunu net görürsün.",
            emphasis: "fact",
          },
          {
            durationSec: 5,
            badge: "02 · ZİGZAG NUMUNE",
            headline: "Tarlanın 1 köşesinden değil, 8–10 noktadan karma numune al",
            subline: "Temiz kürek/burgu ile, gübre atmadan en az 1–2 ay önce örnek al.",
            captionText: "2. Tarlanın farklı noktalarından alınan karma numuneyi yetkili laboratuvara ver.",
            emphasis: "step",
          },
          {
            durationSec: 5,
            badge: "03 · REÇETE",
            headline: "Sonucu mutlaka yetkili bir ziraat mühendisine yorumlat",
            subline: "Ürüne özel doz planıyla daha az maliyetle daha sağlıklı verim al.",
            captionText: "3. Analiz raporuna göre gübreleme programını ziraat mühendisiyle belirle.",
            emphasis: "step",
          },
          {
            durationSec: 5,
            badge: "UZMAN UYARISI",
            headline: "Doz ve uygulama için yetkili ziraat mühendisine başvur",
            subline: "TarımAI gübre/ilaç reçetesi vermez.",
            captionText: "Bu video genel bilgilendirmedir; uygulama programını ziraat mühendisinizle yapın.",
            emphasis: "legal",
          },
        ],
      },
      {
        id: "reel-kooperatif-pazarlama",
        title: "Ürünü Daha Kârlı Pazarlamanın 4 Pratik Yolu",
        topicTag: "Tarım Ekonomisi",
        durationLabel: "0:26",
        hookLine: "Tarlada ucuza giden ürünü daha değerli satmak için üreticinin 4 gerçek adımı.",
        suggestedAgentPrompt:
          "Ürettiğim mahsulü kooperatif, hal veya doğrudan tüketiciye daha kârlı nasıl satabilirim?",
        caption: "Sınıflandırma, kooperatif işbirliği, coğrafi işaret ve izlenebilir ambalaj üreticinin pazarlık gücünü artırır.",
        hashtags: ["#TarımAI", "#Kooperatif", "#YerliÜretim", "#ReelsTR"],
        scenes: [
          {
            durationSec: 5,
            badge: "KANCA",
            headline: "Emeğin tarlada neden ucuza gidiyor? 4 değer artırma adımı",
            subline: "Aynı ürün doğru sınıflandırma ve kanalla çok daha iyi değer bulabilir.",
            captionText: "Üreticinin mahsulünden daha yüksek katma değer almasının 4 yolu:",
            emphasis: "hook",
          },
          {
            durationSec: 5,
            badge: "01 · BOYLAMA",
            headline: "1. kalite ile 2. kaliteyi aynı kasada karıştırma",
            subline: "Karışık kasa her zaman en düşük kalitenin fiyatından alıcı bulur.",
            captionText: "1. Hasatta boylama ve sınıflandırma yapmak kasa fiyatını anında korur.",
            emphasis: "step",
          },
          {
            durationSec: 6,
            badge: "02 · KOOPERATİF",
            headline: "Yerel üretici birliği veya kooperatifle toplu pazarlık gücü",
            subline: "Soğuk hava deposu ve nakliye maliyeti birlikte bölüşülür.",
            captionText: "2. Kooperatif ve birliklerle soğuk depo, lojistik ve girdi maliyetini düşür.",
            emphasis: "fact",
          },
          {
            durationSec: 5,
            badge: "03 · DOĞRUDAN KANAL",
            headline: "Yöresel/kurutulmuş ürünlerde gıda kayıtlı doğrudan satış",
            subline: "Gıda işletme kayıt belgesi ve temiz etiketle güven kazan.",
            captionText: "3. İşlenmiş ürünlerde İl Tarım gıda kaydı ve izlenebilir ambalajla doğrudan sat.",
            emphasis: "step",
          },
          {
            durationSec: 5,
            badge: "BİLGİLENDİRME",
            headline: "Resmî gıda izni & vergi için İlçe Tarım ve SMMM'ye danış",
            subline: "Destek ve ihracat: uretir.com/ihracat-ai",
            captionText: "Bu video genel bilgilendirmedir; gıda ve ticaret izinleri için resmî kurumlara başvurun.",
            emphasis: "legal",
          },
        ],
      },
    ],
    playbooks: [
      {
        id: "cks-destek-hazirlik",
        title: "ÇKS Başvurusu ve Tarımsal Destek Takvimi Ön Hazırlığı",
        shortChip: "ÇKS & destekler",
        keywords: ["çks", "çiftçi kayıt", "mazot", "gübre desteği", "destekleme", "tarım desteği", "planlı üretim"],
        situationSummary:
          "Çiftçi Kayıt Sistemi (ÇKS) güncellemesi, Türkiye'deki hemen tüm bitkisel üretim desteklerinin, TARSİM prim desteğinin ve sübvansiyonlu tarım kredilerinin temel kapısıdır.",
        rightsCheck:
          "Destekleme tutarları, planlı üretim havza listeleri ve başvuru son tarihleri her üretim yılı için Tarım ve Orman Bakanlığı tarafından yayımlanan tebliğlerle kesinleşir.",
        legalOrOfficialBasis: [
          "Tarım ve Orman Bakanlığı ÇKS Yönetmeliği & Yıllık Tarımsal Destekleme Tebliğleri.",
          "e-Devlet Çiftçi Kayıt Sistemi (ÇKS) Başvurusu ekranı.",
        ],
        safeSteps: [
          "Parsel bilgilerinizde değişiklik yoksa e-Devlet ÇKS ekranından yenilemenizi son haftaya kalmadan tamamlayın.",
          "Yeni kiralanan/hisseli araziler için kira sözleşmesi veya taahhütname evraklarıyla İl/İlçe Tarım Müdürlüğüne gidin.",
          "İliniz/ilçeniz için planlı üretim kapsamındaki destek katsayılarını İlçe Tarım'dan öğrenin.",
          "Ekim tercihiniz değişirse yasal ürün güncelleme döneminde kaydınızı mutlaka düzeltin.",
        ],
        commonMistakes: [
          "ÇKS son tarihini kaçırıp bir yıllık destek ve sigorta avantajını kaybetmek.",
          "Tarlaya ektiği ürün değiştiği halde ÇKS güncellemesi yapmamak.",
          "Hisseli veya kira arazisinin belgelerini son güne bırakmak.",
        ],
        expertPrepChecklist: [
          "Tapu / kira sözleşmesi ve parsel bilgileri",
          "Ziraat Odası çiftçi belgesi (gerekliyse)",
          "Ekilecek ürün ve dekar listesi",
          "e-Devlet başvuru onay çıktısı",
        ],
        draftTemplateTitle: "Sezonluk ÇKS & Destek Kontrol Listesi",
        draftTemplateBody:
          "ÜRETİM SEZONU ÇKS KONTROLÜ\n\n[ ] e-Devlet / İlçe Tarım ÇKS kaydı güncellendi\n[ ] Parsel ve ürün beyanları tarladaki ekimle birebir uyumlu\n[ ] Planlı üretim / havza destek listesi İlçe Tarım'dan teyit edildi\n[ ] TARSİM poliçesi sezon başı yaptırıldı",
        relatedPostId: "cks-destek-5-adim",
        relatedReelId: "reel-don-dolu-24-saat",
      },
      {
        id: "tarsim-hasar-ihbar",
        title: "TARSİM Tarım Sigortası Hasar İhbarı ve Eksper Hazırlığı",
        shortChip: "TARSİM hasar ihbarı",
        keywords: ["tarsim", "hasar", "dolu", "don", "sigorta", "eksper", "alo 172", "sel", "kuraklık"],
        situationSummary:
          "Dolu, don, fırtına veya sel sonrası hasar ihbarının süresinde yapılmaması ya da eksper gelmeden ürünün toplanması üreticinin tazminat hakkını zedeleyebilir.",
        rightsCheck:
          "Hasar kapsamı, muafiyet oranları ve ihbar süreleri tamamen TARSİM poliçe genel ve özel şartlarına tabidir; kesin tespit yalnızca TARSİM eksperlerince yapılır.",
        legalOrOfficialBasis: [
          "5363 sayılı Tarım Sigortaları Kanunu — TARSİM poliçe ve hasar tespiti esasları.",
          "TARSİM Hasar İhbar Hattı — ALO 172 & tarsim.gov.tr.",
        ],
        safeSteps: [
          "Afet gerçekleştiğinde vakit kaybetmeden TARSİM ALO 172, TARSİM Mobil veya acenteniz üzerinden hasar ihbarı açın.",
          "Hasarlı tarlanın/bahçenin tarihli geniş açı ve yakın plan fotoğraflarını çekin.",
          "TARSİM eksperi inceleme yapmadan ürünü hasat etmeyin, tarlayı sürmeyin veya ağaç/serayı kaldırmayın.",
          "Sigortanız yoksa bile afet kaydı için İl/İlçe Tarım Müdürlüğüne hasar tespit dilekçesi verin.",
        ],
        commonMistakes: [
          "Eksper gelmeden hasarlı ürünü toplayıp kanıtı ortadan kaldırmak.",
          "Poliçedeki hasar bildirim süresini geçirmek.",
          "Poliçe yaptırırken don veya kuraklık teminatının dahil olup olmadığını kontrol etmemek.",
        ],
        expertPrepChecklist: [
          "TARSİM poliçe numarası ve ÇKS belgesi",
          "Hasar ihbar kayıt numarası (ALO 172)",
          "Afet sonrası tarihli fotoğraf/video kayıtları",
          "Parsel konum ve ulaşım bilgisi (eksper için)",
        ],
        draftTemplateTitle: "TARSİM Hasar İhbarı Bilgi Fişi (ALO 172 Öncesi)",
        draftTemplateBody:
          "TARSİM HASAR İHBAR BİLGİ FİŞİ\n\n- Poliçe No: [NO]\n- T.C. Kimlik / ÇKS Parsel: [İL / İLÇE / KÖY / ADA-PARSEL]\n- Hasar Nedeni ve Tarihi: [Don / Dolu / Fırtına / Sel — TARİH]\n- Ürün ve Gelişme Dönemi: [ÜRÜN]\n- İhbar Kanalı: ALO 172 · tarsim.gov.tr",
        relatedPostId: "tarsim-hasar-ihbari",
        relatedReelId: "reel-don-dolu-24-saat",
        urgencyNote: "Afet hasarlarında ihbar süresini kaçırmadan hemen TARSİM ALO 172'yi arayın ve eksper gelmeden alana müdahale etmeyin.",
      },
      {
        id: "damla-sulama-planlama",
        title: "Damla Sulama, Enerji Tasarrufu ve Hibe Hazırlığı",
        shortChip: "Damla sulama & hibe",
        keywords: ["damla sulama", "sulama", "kuraklık", "su tasarrufu", "hibe", "kkydp", "pompa", "enerji"],
        situationSummary:
          "Basınçlı damla/yağmurlama sulama sistemleri hem su kullanımını azaltır hem elektrik/mazot giderini düşürerek verimi dengeler.",
        rightsCheck:
          "Kırsal Kalkınma Bireysel Sulama Sistemleri (%50 hibe vb.) ve sübvansiyonlu kredi şartları dönemsel çağrılara tabidir; kesin uygunluk İl Tarım Müdürlükleri ve ilgili bankalardan öğrenilir.",
        legalOrOfficialBasis: [
          "Tarım ve Orman Bakanlığı KKYDP Bireysel Sulama Sistemleri Destekleme Tebliğleri.",
          "İl/İlçe Tarım ve Orman Müdürlükleri Kırsal Kalkınma Şubeleri.",
        ],
        safeSteps: [
          "Parsel eğimi, su kaynağı debisi ve ürün desenine göre yetkili bir ziraat mühendisine ön sulama projesi hazırlatın.",
          "Tarım ve Orman Bakanlığı Bireysel Sulama Hibe çağrı tarihlerini ve belgelerini İl Tarım'dan takip edin.",
          "Mevcut sulamada buharlaşmayı azaltmak için sabah erken/akşam saatlerini seçin, kaçak ve filtre tıkanıklığını sezon başı giderin.",
          "Güneş enerjili sulama düşünüyorsanız pompa gücü ve yasal izin şartlarını önceden doğrulayın.",
        ],
        commonMistakes: [
          "Proje hesabı yaptırmadan rastgele boru çapı alıp basınç dengesizliği yaşamak.",
          "Hibe başvurusu onaylanmadan alım yapıp destek şartını kaybetmek.",
          "Su kaynağı kullanım izni/kuyu ruhsatı şartlarını önceden kontrol etmemek.",
        ],
        expertPrepChecklist: [
          "Güncel ÇKS belgesi ve tapu/kira kaydı",
          "Su kaynağı bilgisi (kuyu/kanal/gölet) ve su kullanım belgesi",
          "Arazi dekarı ve ürün türü",
          "Yetkili mühendis/firma proje ve proforma teklifleri",
        ],
        draftTemplateTitle: "Sulama Sistemi Yatırım & Hibe Hazırlık Listesi",
        draftTemplateBody:
          "SULAMA PROJESİ ÖN BİLGİLERİ\n\n- Arazi Alanı ve Ürün: [DEKAR — ÜRÜN]\n- Su Kaynağı ve Mesafe: [KUYU / KANAL — METRE]\n- Hedef Sistem: [Damla / Yağmurlama / Güneş Enerjili]\n- Resmî Kontrol: İl Tarım Kırsal Kalkınma Şubesi (%50 Hibe Takvimi)",
        relatedPostId: "damla-sulama-kuraklik-plani",
        relatedReelId: "reel-toprak-analizi-maliyet",
      },
      {
        id: "toprak-analizi-gubre",
        title: "Toprak Analizi ve Bilinçli Gübreleme Hazırlığı",
        shortChip: "Toprak analizi",
        keywords: ["toprak analizi", "gübre", "gübreleme", "ph", "numune", "verim", "kireç"],
        situationSummary:
          "Toprak analizi olmadan yapılan gübreleme çoğu zaman hem fazla maliyet yaratır hem de toprağın pH ve tuzluluk dengesini bozar.",
        rightsCheck:
          "TarımAI gübre çeşidi veya dekar başı doz reçetesi vermez; analiz raporuna göre uygulama programı mutlaka yetkili bir ziraat mühendisi tarafından hazırlanmalıdır.",
        legalOrOfficialBasis: [
          "Tarım ve Orman Bakanlığı Yetkili Toprak Analiz Laboratuvarları.",
          "İl/İlçe Tarım Müdürlükleri ve Ziraat Odaları teknik danışmanlık birimleri.",
        ],
        safeSteps: [
          "Tarlanızın farklı 8–10 noktasından zigzag yürüyerek (kenar, gübre yığını ve yol kenarı hariç) karma numune alın.",
          "Numuneyi temiz poşete koyup parsel ve ekilecek ürün bilgisiyle yetkili toprak laboratuvarına teslim edin.",
          "Çıkan pH, kireç, organik madde ve besin raporunu mutlaka bir ziraat mühendisiyle yorumlayıp sezonluk gübre planı çıkarın.",
          "Analiz raporlarını yıllara göre saklayıp toprağınızdaki değişimi takip edin.",
        ],
        commonMistakes: [
          "Tarlanın yalnızca tek bir köşesinden veya yeni gübre atılmış yerden numune almak.",
          "Komşunun tarlasına iyi gelen gübre programını kendi toprağına aynen uygulamak.",
          "Analiz yaptırıp raporu uzmana okutmadan kenara koymak.",
        ],
        expertPrepChecklist: [
          "Parsel numarası ve büyüklüğü (dekar)",
          "Önceki yıl ekilen ve bu yıl ekilecek ürün",
          "Temiz karma toprak örneği (~1 kg)",
          "Yetkili laboratuvar ve ziraat mühendisi iletişim bilgisi",
        ],
        draftTemplateTitle: "Toprak Numunesi Bilgi Etiketi",
        draftTemplateBody:
          "TOPRAK ANALİZİ NUMUNE ETİKETİ\n\n- Üretici / İl-İlçe-Köy: [BİLGİ]\n- Ada / Parsel / Dekar: [BİLGİ]\n- Örnek Derinliği: [Örn. Tarla bitkisi 0–20 cm / Meyve 0–30 ve 30–60 cm]\n- Ekilecek Ürün: [ÜRÜN]\n- Numune Alma Tarihi: [TARİH]",
        relatedPostId: "damla-sulama-kuraklik-plani",
        relatedReelId: "reel-toprak-analizi-maliyet",
      },
      {
        id: "hastalik-zararli-guvenli-surec",
        title: "Bitki Hastalığı & Zararlı Şüphesinde Güvenli Tespit Süreci",
        shortChip: "Hastalık & zararlı tespiti",
        keywords: ["hastalık", "zararlı", "böcek", "yaprak sarardı", "ilaçlama", "mantar", "zirai ilaç", "reçete"],
        situationSummary:
          "Yaprak sararması, leke veya zararlı görüldüğünde teşhis koymadan rastgele ilaç atmak hem ürünü yakabilir hem kalıntı (MRL) riski oluşturabilir.",
        rightsCheck:
          "TarımAI hiçbir bitki koruma ürünü (zirai ilaç) adı veya dozu önermez. Reçetesiz ve yanlış ilaçlama mevzuata aykırıdır ve halk sağlığı açısından risklidir; mutlaka yetkili ziraat mühendisi (BKÜ reçete yetkili) veya İlçe Tarım Müdürlüğüne başvurun.",
        legalOrOfficialBasis: [
          "5996 sayılı Veteriner Hizmetleri, Bitki Sağlığı, Gıda ve Yem Kanunu.",
          "B-Reçete / Bitki Koruma Ürünleri Reçete Sistemi ve İlçe Tarım Bitki Sağlığı Birimleri.",
        ],
        safeSteps: [
          "Etkilenen bitkinin hem genel görünümünü hem yaprak alt/üst yüzeyini gün ışığında net fotoğraflayın.",
          "Sorunun tarlanın tamamında mı yoksa sadece sulanan/çukur bölgede mi başladığını not edin.",
          "Örnek bitki/yaprakla İlçe Tarım Müdürlüğüne veya reçete yetkili ziraat mühendisine gidin.",
          "Reçete edilen uygulamada 'son ilaçlama ile hasat arası süre' (PHI) kuralına eksiksiz uyun.",
        ],
        commonMistakes: [
          "Sosyal medya gruplarındaki tahminlere bakarak tarlaya karışım ilaç atmak.",
          "Hasat öncesi bekleme süresine uymayıp kalıntı riski yaratmak.",
          "Sulama veya besin eksikliğini mantar/böcek hastalığı sanıp gereksiz ilaçlamak.",
        ],
        expertPrepChecklist: [
          "Bitki türü, çeşidi ve gelişme evresi",
          "Yaprak alt/üst ve kök bölgesi net fotoğrafları",
          "Son 15 günde yapılan sulama ve gübreleme kayıtları",
          "Son hava koşulları (ani yağış, sıcaklık düşüşü)",
        ],
        draftTemplateTitle: "Ziraat Mühendisi / İlçe Tarım Ön Tespit Notu",
        draftTemplateBody:
          "BİTKİ SAĞLIĞI ÖN TESPİT NOTU\n\n- Ürün ve Çeşit: [ÜRÜN]\n- Belirti Başlangıç Tarihi ve Yayılımı: [Tek bölge / Tüm parsel]\n- Gözlemlenen Belirti: [Sararma / Leke / Kuruma / Zararlı]\n- Son 15 Gün Uygulamaları: [Sulama / Gübre / İlaç]\n\nNot: Teşhis ve B-Reçete yalnızca yetkili ziraat mühendisi veya İlçe Tarım tarafından verilir.",
        relatedPostId: "cks-destek-5-adim",
        relatedReelId: "reel-toprak-analizi-maliyet",
      },
      {
        id: "kooperatif-dogrudan-satis",
        title: "Kooperatif, Hal ve Doğrudan Pazarlama Hazırlığı",
        shortChip: "Pazarlama & kooperatif",
        keywords: ["pazarlama", "satış", "kooperatif", "hal", "tüccar", "ihracat", "ambalaj", "doğrudan satış"],
        situationSummary:
          "Üreticinin kârlılığını artırmanın en sürdürülebilir yolu; boylama/kalite standardı, kooperatif dayanışması ve gıda mevzuatına uygun doğrudan kanallar kurmaktır.",
        rightsCheck:
          "İşlenmiş gıda satışı ve e-ticaret için Tarım ve Orman Bakanlığı Gıda İşletme Kayıt Belgesi ve vergi/müstahsil düzeni gerekir; başlamadan önce İlçe Tarım ve Mali Müşavire danışılmalıdır.",
        legalOrOfficialBasis: [
          "5957 sayılı Hal Kanunu — Hal Kayıt Sistemi (HKS) ve üretici birlikleri.",
          "Tarım ve Orman Bakanlığı Gıda İşletme Kayıt ve Coğrafi İşaret süreçleri.",
        ],
        safeSteps: [
          "Hasatta 1. ve 2. kalite ürünü mutlaka ayırarak boylama yapın; temiz ve sağlam kasa kullanın.",
          "Bölgenizdeki aktif tarımsal kalkınma kooperatiflerini ve üretici birliklerini inceleyin.",
          "Kurutulmuş/yöresel katma değerli ürün satmayı planlıyorsanız İlçe Tarım'dan Gıda İşletme Kaydı şartlarını öğrenin.",
          "İhracat veya şehir dışı toplu satış için maliyet tablonuzu Üretir FiyatAI ve İhracatAI ile önceden çıkarın.",
        ],
        commonMistakes: [
          "Tüm hasadı tek alıcıya piyasa araştırması yapmadan sözlü teslim etmek.",
          "Birim maliyetini (tohum, sulama, işçilik, nakliye) hesaplamadan fiyat kırmak.",
          "Gıda kayıt ve fatura/müstahsil belgesi olmadan online satış başlatmak.",
        ],
        expertPrepChecklist: [
          "Dekar başı toplam üretim maliyeti",
          "Kalite/boylama sınıfları ve tahmini tonaj",
          "Bölgedeki kooperatif veya soğuk hava deposu imkânları",
          "Doğrudan satış için gıda kaydı & SMMM bilgi notu",
        ],
        draftTemplateTitle: "Üretici Maliyet & Pazar Hazırlık Özeti",
        draftTemplateBody:
          "ÜRÜN PAZARLAMA & MALİYET ÖZETİ\n\n- Ürün ve Tahmini Rekolte: [ÜRÜN — KG/TON]\n- Kg Başı Üretim Maliyeti: [TUTAR] TL\n- Hedef Satış Kanalları: [Kooperatif / Hal / İşleyici Firma / Doğrudan]\n- Katma Değer Adımı: [Boylama / Paketleme / Soğuk Depo / Coğrafi İşaret]",
        relatedPostId: "cks-destek-5-adim",
        relatedReelId: "reel-kooperatif-pazarlama",
      },
    ],
    relatedExistingTools: [
      {
        name: "TeşvikAI",
        href: "/tesvik-ai",
        reason: "Devlet destekleri ve hibe başvuruları için adım adım hazırlık kontrol listesini kullan.",
      },
      {
        name: "İhracatAI",
        href: "/ihracat-ai",
        reason: "Tarımsal ürün ihracatı düşünenler için FOB/CIF maliyet ve belge hazırlığını gör.",
      },
      {
        name: "HaberAI",
        href: "/haber-ai",
        reason: "81 il tarım, ekonomi ve bölgesel gündemini kendi şehrin özelinde takip et.",
      },
    ],
    seo: {
      title: "TarımAI — ÇKS, TARSİM Hasar İhbarı, Damla Sulama ve Üretici Ajanı",
      description:
        "ÇKS destek takvimi, TARSİM hasar ihbarı, damla sulama hibeleri, toprak analizi ve üretici pazarlama rehberi için dikey 4:5 postlar, 9:16 Reels ve ön araştırma ajanı.",
      keywords: ["tarım ai", "çks başvurusu", "tarsim hasar ihbarı", "damla sulama hibesi", "toprak analizi"],
    },
    updatedAt: "2026-12-21",
  },
];
