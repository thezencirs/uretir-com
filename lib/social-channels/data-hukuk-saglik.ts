import type { SocialAiChannel } from "./types";

export const HUKUK_AND_SAGLIK_CHANNELS: SocialAiChannel[] = [
  {
    slug: "hukuk-ai",
    name: "HukukAI",
    handle: "@hukuk.ai",
    category: "Hak & Mevzuat Ön Araştırma",
    shortTagline: "Kira, iş, icra & günlük hak ön araştırması",
    bio: "Kira zammı, işten çıkış, icra tebligatı, komşu ve dijital haklar konusunda sade Türkçe dikey rehberler ve ön araştırma ajanı. Avukat yerine geçmez; hak kaybı yaşamadan uzmanla görüşmeye hazırlanmanı sağlar.",
    monogram: "HK",
    accent: "#d4a853",
    bgStart: "#1c160f",
    bgEnd: "#0b0906",
    avatarBg: "#2c2113",
    verifiedLabel: "Üretir AI Profili",
    planetId: "uretim",
    legalShield: {
      badge: "Hukuki Tavsiye Değildir",
      shortBanner:
        "1136 sayılı Avukatlık Kanunu m. 35 uyarınca HukukAI bir avukat veya hukuk bürosu değildir; içerikler genel ön bilgilendirmedir. Somut olay ve hak düşürücü süreler için mutlaka baroya kayıtlı bir avukata veya il barosu Adli Yardım Bürosuna başvurun.",
      fullNotice:
        "1136 sayılı Avukatlık Kanunu m. 35 uyarınca hukuki danışmanlık ve dava vekilliği yalnızca baroya kayıtlı avukatlar tarafından yürütülür. HukukAI üzerinden sunulan dikey kartlar, kısa videolar ve araştırma yanıtları hukuki mütalaa, dilekçe veya dava tavsiyesi yerine geçmez. Hak kaybı yaşamamak için mutlaka yetkili bir avukata, maddi imkânınız kısıtlıysa bulunduğunuz ilin Baro Adli Yardım Bürosuna başvurun.",
      consentLabel:
        "HukukAI yanıtlarının yalnızca genel ön bilgilendirme olduğunu, avukat tavsiyesi veya hukuki mütalaa yerine geçmediğini ve somut işlemler için yetkili avukata / resmî mercilere başvurmam gerektiğini okudum ve kabul ediyorum.",
      authorityBasis:
        "1136 Sayılı Avukatlık Kanunu m. 35 kapsamında yalnızca genel mevzuat okuryazarlığı ve uzman görüşmesi hazırlığı sunulur.",
      officialInstitutions: [
        {
          name: "Türkiye Barolar Birliği",
          role: "Baro & Adli Yardım Rehberi",
          contact: "barobirlik.org.tr",
          url: "https://www.barobirlik.org.tr",
        },
        {
          name: "UYAP Vatandaş Portalı",
          role: "Dava & İcra Dosyası Sorgu",
          contact: "vatandas.uyap.gov.tr",
          url: "https://vatandas.uyap.gov.tr",
        },
        {
          name: "e-Devlet Kapısı",
          role: "Resmî Belge & Başvuru",
          contact: "turkiye.gov.tr",
          url: "https://www.turkiye.gov.tr",
        },
        {
          name: "CİMER",
          role: "Resmî İdari Başvuru",
          contact: "cimer.gov.tr",
          url: "https://www.cimer.gov.tr",
        },
      ],
    },
    emergencyGuardrails: [
      {
        id: "hukuk-critical-safety",
        severity: "critical",
        triggers: ["şiddet", "darp", "tehdit", "taciz", "istismar", "kades", "öldürmek", "saldırı", "koruma kararı"],
        title: "ACİL GÜVENLİK UYARISI — ÖNCE YETKİLİ MERCİLERE ULAŞIN",
        message:
          "Fiziksel tehlike, şiddet, tehdit veya taciz durumunda internetten araştırma yapmak yerine derhal kolluk kuvvetlerine ve acil destek hatlarına başvurun.",
        hotlines: [
          { label: "Acil Çağrı", value: "112" },
          { label: "Aile & Sosyal Destek", value: "ALO 183" },
          { label: "KADES Bilgilendirme", value: "egm.gov.tr", url: "https://www.egm.gov.tr" },
        ],
      },
      {
        id: "hukuk-deadline-alert",
        severity: "deadline",
        triggers: ["icra", "tebligat", "ödeme emri", "ihtarname", "gözaltı", "savcılık", "dava dilekçesi", "haciz", "mahkeme celbi"],
        title: "HAK DÜŞÜRÜCÜ SÜRE UYARISI (7 GÜN / 2 HAFTA / 1 AY)",
        message:
          "Tebligat, icra ödeme emri veya mahkeme yazılarında kesin yasal itiraz süreleri (ör. ilamsız icrada 7 gün, işe iadede 1 ay) tebliğ gününden itibaren işler. Süre kaçırmamak için aynı gün baroya kayıtlı bir avukatla görüşün.",
        hotlines: [
          { label: "UYAP Dosya Kontrol", value: "vatandas.uyap.gov.tr", url: "https://vatandas.uyap.gov.tr" },
          { label: "Baro Adli Yardım", value: "barobirlik.org.tr", url: "https://www.barobirlik.org.tr" },
        ],
      },
    ],
    quickQuestions: [
      "Ev sahibim yenileme döneminde yasal oranın çok üzerinde kira zammı istiyor, çıkmazsan atarım diyor",
      "İşten çıkarıldım ve benden istifa dilekçesi imzalamamı istiyorlar, haklarım neler?",
      "E-Devlette adıma icra ödeme emri veya tebligat gördüm, ilk ne yapmalıyım?",
      "Sosyal medyada bana hakaret edildi veya dolandırıldım, delilleri nasıl saklamalıyım?",
      "Apartman yöneticisi fahiş aidat istiyor veya üst komşu sürekli gürültü yapıyor",
      "Trafik kazasında kusursuzum, aracımın değer kaybı için ne hazırlamalıyım?",
    ],
    carousels: [
      {
        id: "kira-zam-tahliye-5-gercek",
        title: "Ev Sahibi Aşırı Zam veya Tahliye Baskısı Yaparsa 5 Hukuki Gerçek",
        topicTag: "Kira Hukuku",
        publishedLabel: "Güncel Rehber",
        savesHint: "Kira yenileme ayında kaydet",
        suggestedAgentPrompt:
          "Ev sahibim yenileme döneminde yasal oranın çok üzerinde kira zammı istiyor, çıkmazsan atarım diyor",
        caption:
          "Kira yenileme döneminde sözlü baskı yerine Türk Borçlar Kanunu çerçevesini bilmek hak kaybını önler. 5 kartta temel sınırları kaydet, somut dosyan için avukatla teyit et.",
        hashtags: ["#HukukAI", "#KiraHakları", "#KiracıHakları", "#ÜretirAI"],
        slides: [
          {
            kind: "cover",
            eyebrow: "Kira Ön Bilgilendirme",
            headline: "Ev sahibi aşırı zam istiyor ve çık diyor: 5 temel gerçek",
            body: "Sözlü baskıyla hemen imza atmadan önce Türk Borçlar Kanunu'nun genel çerçevesini 60 saniyede gör.",
            highlight: "Kaydır → Ödemeni nasıl yapacağın ve neyi imzalamayacağın çok kritik.",
          },
          {
            kind: "fact",
            eyebrow: "01 · Artış Sınırı",
            headline: "Üst sınır 12 aylık TÜFE ortalamasıdır",
            body: "Konut kira sözleşmelerinde yenileme artış oranı, TBK m. 344 kapsamında bir önceki kira yılındaki 12 aylık TÜFE ortalamasını aşamaz.",
            bullets: [
              "Sözleşmede daha düşük oran yazıyorsa kiracı lehine o oran uygulanır.",
              "5 yıl dolmadan keyfi kira tespit davası şartları farklı değerlendirilir.",
            ],
          },
          {
            kind: "example",
            eyebrow: "02 · Ödeme İspatı",
            headline: "Kiranı mutlaka banka üzerinden açıklama yazarak öde",
            body: "Elden ödeme veya açıklamasız transfer, ileride 'kira ödenmedi' iddiasına karşı seni savunmasız bırakabilir.",
            bullets: [
              "Açıklama örneği: 'Aralık 2026 Kira Bedeli — [Adres]'",
              "Ev sahibi hesabı kapatırsa avukat aracılığıyla tevdi mahalli (ödeme yeri tayini) yolu vardır.",
            ],
          },
          {
            kind: "mistake",
            eyebrow: "03 · Kritik Hata",
            headline: "Boş veya tarih kısmı eksik tahliye taahhütnamesi imzalama",
            body: "Sözleşmeyle aynı gün veya tarihsiz imzalanan taahhütnameler uygulamada ciddi uyuşmazlıklara yol açar.",
            bullets: [
              "Telefondan 'çıkacağım' şeklinde kesin taahhüt mesajı atmadan önce düşün.",
              "İhtarname gelirse tarihini not et ve ivedilikle avukata göster.",
            ],
          },
          {
            kind: "legal",
            eyebrow: "Yasal Uyarı & Resmî Kapı",
            headline: "Bu kartlar ön bilgidir; somut dosyan için avukata danış",
            body: "Her kira sözleşmesinin süresi, 5 yıllık dönem hesabı ve ihtiyaç iddiası dosyaya göre değişir.",
            bullets: [
              "Baro Adli Yardım: barobirlik.org.tr",
              "UYAP Vatandaş dosya kontrolü: vatandas.uyap.gov.tr",
              "TÜFE kira hesabı aracı: uretir.com/emlak-ai",
            ],
            footnote: "1136 s. Kanun m.35 uyarınca hukuki tavsiye değildir.",
          },
        ],
      },
      {
        id: "isten-cikis-imza-kontrolu",
        title: "İşten Çıkarıldığında İmza Atmadan Önce 5 Kritik Kontrol",
        topicTag: "İş Hukuku",
        publishedLabel: "Güncel Rehber",
        savesHint: "İş değişikliğinde kaydet",
        suggestedAgentPrompt:
          "İşten çıkarıldım ve benden istifa dilekçesi imzalamamı istiyorlar, haklarım neler?",
        caption:
          "İşten çıkış görüşmesinde aceleyle imzalanan istifa veya ibra metinleri kıdem, ihbar ve işsizlik ödeneğini doğrudan etkileyebilir.",
        hashtags: ["#HukukAI", "#İşHukuku", "#KıdemTazminatı", "#ÜretirAI"],
        slides: [
          {
            kind: "cover",
            eyebrow: "İş Yaşamı Ön Bilgi",
            headline: "İşten çıkarılırken önüne belge kondu: İmza atmadan 5 kontrol",
            body: "Aynı dakika içinde imzalanan tek bir kâğıt, yılların emeğini riske atabilir.",
            highlight: "Unutma: Belgeyi incelemek için süre istemek en doğal hakkındır.",
          },
          {
            kind: "fact",
            eyebrow: "01 · İstifa Baskısı",
            headline: "İşveren çıkarıyorsa 'kendi isteğimle ayrılıyorum' yazma",
            body: "İşveren feshi yerine istifa dilekçesi imzalamak; kıdem tazminatı, ihbar tazminatı ve İŞKUR işsizlik ödeneği açısından aleyhine sonuç doğurabilir.",
          },
          {
            kind: "checklist",
            eyebrow: "02 · SGK Çıkış Kodu",
            headline: "e-Devletten SGK işten ayrılış kodunu mutlaka kontrol et",
            body: "İşten ayrılış bildirgesi genellikle 10 gün içinde SGK'ya bildirilir.",
            bullets: [
              "Kod 04 (İşveren haklı neden olmadan fesih) ile Kod 03 (İstifa) sonuçları tamamen farklıdır.",
              "Bordro, banka maaş dekontu ve yazışmalarını yedekle.",
            ],
          },
          {
            kind: "mistake",
            eyebrow: "03 · Kritik Süre",
            headline: "İşe iade davasında 1 aylık zorunlu arabuluculuk süresi vardır",
            body: "Fesih bildiriminin tebliğinden itibaren 1 ay içinde arabulucuya başvurulmazsa işe iade hakkı düşebilir.",
            bullets: [
              "Almadan 'tüm alacaklarımı eksiksiz aldım' yazılı ibra imzalama.",
              "İmzalaman gerekiyorsa avukatına danışmadan 'fazlaya ilişkin haklarım saklıdır' şerhi dahil hiçbir adımı ezbere atma.",
            ],
          },
          {
            kind: "legal",
            eyebrow: "Yasal Uyarı & Resmî Kapı",
            headline: "Somut hesabın ve arabuluculuk için avukata başvur",
            body: "Kıdem, fazla mesai, yıllık izin ve işe iade şartları işyerindeki çalışan sayısı ve sözleşmeye göre değişir.",
            bullets: [
              "Çalışma Hayatı Bilgi Hattı: ALO 170",
              "SGK Hizmet Dökümü: turkiye.gov.tr",
              "Kıdem ön hesap aracı: uretir.com/memur-ai",
            ],
            footnote: "HukukAI avukat değildir; bağlayıcı hukuki görüş sunmaz.",
          },
        ],
      },
      {
        id: "dijital-delil-hakaret-dolandiricilik",
        title: "Sosyal Medya Hakaret & Dolandırıcılıkta Delil Kaybetmeden 5 Adım",
        topicTag: "Bilişim & Delil",
        publishedLabel: "Güncel Rehber",
        savesHint: "Dijital güvenlik için kaydet",
        suggestedAgentPrompt:
          "Sosyal medyada bana hakaret edildi veya dolandırıldım, delilleri nasıl saklamalıyım?",
        caption:
          "Karşı taraf paylaşımı sildiğinde yalnızca kırpılmış ekran görüntüsü yetersiz kalabilir. Delil tespitinde temel ilkeleri bilmek önemlidir.",
        hashtags: ["#HukukAI", "#DijitalGüvenlik", "#DelilTespiti", "#ÜretirAI"],
        slides: [
          {
            kind: "cover",
            eyebrow: "Bilişim Ön Bilgi",
            headline: "İnternette hakaret veya dolandırıcılık: Delil nasıl korunur?",
            body: "Karşılık verip tartışmaya girmek yerine doğru kanıt sırasını bilmek seni korur.",
          },
          {
            kind: "checklist",
            eyebrow: "01 · Ham Kayıt",
            headline: "Sadece mesajı değil, URL ve profil kimliğini de kaydet",
            body: "Kırpılmış görüntü yerine tarih-saat görünen tam ekran kaydı, profil bağlantısı ve kullanıcı adını birlikte sakla.",
            bullets: [
              "Ödeme yaptıysan banka dekontu ve IBAN bilgisini indir.",
              "Noter e-Tespit (e-tespit.tnb.org.tr) ile resmî zaman damgalı kayıt alınabilir.",
            ],
          },
          {
            kind: "mistake",
            eyebrow: "02 · Karşılık Verme Tuzağı",
            headline: "Öfkeyle karşılıklı hakaret yazma",
            body: "Karşılıklı hakaret, haklı konumunu hukuken zayıflatabilir ve hakkında karşı şikâyet doğurabilir.",
          },
          {
            kind: "fact",
            eyebrow: "03 · Şikâyet Süresi",
            headline: "Şikâyete bağlı suçlarda 6 aylık süre kritik olabilir",
            body: "Fiili ve faili öğrendiğin tarihten itibaren yasal şikâyet süreleri işler; dolandırıcılıkta ise banka bloke ve savcılık hızı hayati önem taşır.",
          },
          {
            kind: "legal",
            eyebrow: "Yasal Uyarı & Resmî Kapı",
            headline: "Suç duyurusu ve hukuki süreç için avukat & savcılığa başvur",
            body: "Ceza ve tazminat süreçleri uzmanlık gerektirir; acil hesap ele geçirmede önce bankanı ara.",
            bullets: [
              "Acil durum: 112 · En yakın Cumhuriyet Başsavcılığı / Polis",
              "Türkiye Noterler Birliği e-Tespit: tnb.org.tr",
              "AI Dolandırıcılık Kalkanı: uretir.com/ai-guvenligi",
            ],
            footnote: "Genel bilgilendirmedir; hukuki danışmanlık değildir.",
          },
        ],
      },
    ],
    reels: [
      {
        id: "reel-kiraci-3-hak",
        title: "Kiracının Bilmesi Gereken 3 Temel Hak & 1 Kritik Süre",
        topicTag: "Kira Hukuku",
        durationLabel: "0:28",
        hookLine: "Ev sahibi 'yarın çık' dediğinde gerçekten çıkman mı gerekir? 28 saniyede temel çerçeve.",
        suggestedAgentPrompt:
          "Ev sahibim yenileme döneminde yasal oranın çok üzerinde kira zammı istiyor, çıkmazsan atarım diyor",
        caption: "Kira yenileme döneminde panik yapmadan temel TBK kurallarını bil, somut dosyan için mutlaka avukata danış.",
        hashtags: ["#HukukAI", "#Kira", "#Kiracı", "#ReelsTR"],
        scenes: [
          {
            durationSec: 5,
            badge: "KANCA",
            headline: "Ev sahibi 'çık' deyince hemen çıkmak zorunda mısın?",
            subline: "Sözlü uyarı tek başına tahliye kararı değildir.",
            captionText: "Ev sahibi telefonla 'evden çık' dediğinde süreç nasıl işler?",
            callout: "Tahliye ancak kanundaki sebepler ve hukuki süreçle mümkündür.",
            emphasis: "hook",
          },
          {
            durationSec: 6,
            badge: "01 · ARTIŞ",
            headline: "Kira artışı 12 aylık TÜFE ortalamasını aşamaz",
            subline: "TBK m. 344 genel üst sınırı belirler; bankadan açıklamalı ödeme yap.",
            captionText: "1. Hak: Konut kirasında yenileme zammı 12 aylık TÜFE tavanıyla sınırlıdır.",
            emphasis: "fact",
          },
          {
            durationSec: 6,
            badge: "02 · TAHLİYE",
            headline: "Yeni malik veya ihtiyaç iddiasında yazılı bildirim şarttır",
            subline: "Yeni ev sahibi tapudan sonra 1 ay içinde ihtar göndermelidir.",
            captionText: "2. Hak: İhtiyaç veya yeni malik durumunda kanuni bildirim ve süre şartı aranır.",
            emphasis: "step",
          },
          {
            durationSec: 6,
            badge: "03 · HATA",
            headline: "Boş tahliye taahhütnamesi asla imzalama",
            subline: "İhtarname veya dava tebligatı gelirse süreyi kaçırma.",
            captionText: "3. Uyarı: Tarihsiz belge imzalama, elden kira ödeme.",
            callout: "Tebligat geldiyse aynı gün avukata göster.",
            emphasis: "warning",
          },
          {
            durationSec: 5,
            badge: "YASAL UYARI",
            headline: "Hukuki tavsiye değildir; avukata danış",
            subline: "Her sözleşme farklıdır. Baro Adli Yardım ve UYAP resmî kanallardır.",
            captionText: "Bu video genel bilgilendirmedir; somut olayın için baroya kayıtlı bir avukata başvur.",
            emphasis: "legal",
          },
        ],
      },
      {
        id: "reel-kidem-cikis-kodu",
        title: "İşten Ayrılırken e-Devlette Bakman Gereken Tek Kod",
        topicTag: "İş Hukuku",
        durationLabel: "0:26",
        hookLine: "Kıdem tazminatı ve işsizlik maaşını belirleyen o 2 haneli SGK kodu nerede yazar?",
        suggestedAgentPrompt:
          "İşten çıkarıldım ve benden istifa dilekçesi imzalamamı istiyorlar, haklarım neler?",
        caption: "SGK işten ayrılış kodunu e-Devletten kontrol etmek hak kaybını erken fark etmeni sağlar.",
        hashtags: ["#HukukAI", "#SGK", "#İşHukuku", "#ReelsTR"],
        scenes: [
          {
            durationSec: 5,
            badge: "KANCA",
            headline: "İşten ayrıldın: e-Devletteki o 2 haneli koda baktın mı?",
            subline: "SGK çıkış kodu, işsizlik maaşı ve tazminat sürecinin ilk göstergesidir.",
            captionText: "İşten çıkarıldığında ilk 10 günde e-Devletten çıkış kodunu mutlaka kontrol et.",
            emphasis: "hook",
          },
          {
            durationSec: 5,
            badge: "NEREDEN?",
            headline: "e-Devlet → SGK Tescil ve Hizmet Dökümü",
            subline: "İşten ayrılış bildirgesinde çıkış nedeni kodu açıkça görünür.",
            captionText: "SGK Tescil ve Hizmet Dökümü ekranında işten ayrılış kodunu görebilirsin.",
            emphasis: "step",
          },
          {
            durationSec: 6,
            badge: "DİKKAT",
            headline: "İşveren çıkardığı halde 'İstifa' girildiyse bekleme",
            subline: "Hatalı kod işsizlik ödeneğini engelleyebilir; düzeltme ve arabuluculuk yolları vardır.",
            captionText: "Hatalı çıkış kodu girildiyse ALO 170 ve bir iş hukuku avukatından destek al.",
            callout: "İşe iade arabuluculuk süresi: Tebliğden itibaren 1 ay.",
            emphasis: "warning",
          },
          {
            durationSec: 5,
            badge: "BELGE",
            headline: "Bordro, dekont ve yazışmalarını kaydet",
            subline: "Hak arayışında en güçlü dayanak düzenli belgelerdir.",
            captionText: "Maaş dekontları, bordrolar ve fesih yazışmalarını tek klasörde topla.",
            emphasis: "fact",
          },
          {
            durationSec: 5,
            badge: "YASAL UYARI",
            headline: "Genel ön bilgidir; avukata ve ALO 170'e başvur",
            subline: "HukukAI hukuki mütalaa vermez.",
            captionText: "Kesin hak ve süre değerlendirmesi için baroya kayıtlı bir avukata başvurun.",
            emphasis: "legal",
          },
        ],
      },
      {
        id: "reel-icra-7-gun",
        title: "Adına İcra Tebligatı Gelirse 7 Gün Kuralı",
        topicTag: "İcra Ön Bilgi",
        durationLabel: "0:27",
        hookLine: "Muhtara bırakılan zarfı fark etmezsen borç kesinleşebilir! 27 saniyede 7 gün kuralı.",
        suggestedAgentPrompt:
          "E-Devlette adıma icra ödeme emri veya tebligat gördüm, ilk ne yapmalıyım?",
        caption: "İlamsız icra takibinde 7 günlük itiraz süresi hayati önem taşır. e-Devlet ve UYAP kontrolünü ihmal etme.",
        hashtags: ["#HukukAI", "#İcra", "#UYAP", "#ReelsTR"],
        scenes: [
          {
            durationSec: 5,
            badge: "ACİL SÜRE",
            headline: "Adına icra ödeme emri geldi: Neden 7 gün kritik?",
            subline: "İlamsız icra takiplerinde itiraz süresi tebliğden itibaren kural olarak 7 gündür.",
            captionText: "İlamsız icra ödeme emrinde 7 gün içinde itiraz edilmezse takip kesinleşebilir.",
            emphasis: "warning",
          },
          {
            durationSec: 6,
            badge: "01 · KONTROL",
            headline: "Hemen UYAP Vatandaş ve e-Devletten dosyayı aç",
            subline: "Alacaklı kim, dayanak belge ne, tebliğ tarihi hangi gün? İlk bunu gör.",
            captionText: "UYAP Vatandaş Portalı üzerinden dosya evraklarını ve tebliğ tarihini kontrol et.",
            emphasis: "step",
          },
          {
            durationSec: 5,
            badge: "02 · MUHTAR",
            headline: "Evde yoksan tebligat muhtara bırakılmış olabilir",
            subline: "Kapındaki ihbarnameyi veya PTT barkodunu asla görmezden gelme.",
            captionText: "Muhtara teslim edilen tebligatta da yasal süre işlemeye başlar.",
            emphasis: "fact",
          },
          {
            durationSec: 6,
            badge: "03 · SAHTE SMS",
            headline: "Bilinmeyen linkten 'icra ödemesi' yapma",
            subline: "Sahte hukuk bürosu SMS'lerine tıklama; yalnızca UYAP'tan doğrula.",
            captionText: "Gelen SMS linkine değil, doğrudan UYAP Vatandaş ekranına bak.",
            callout: "Doğrulama adresi: vatandas.uyap.gov.tr",
            emphasis: "warning",
          },
          {
            durationSec: 5,
            badge: "YASAL UYARI",
            headline: "Vakit kaybetmeden baroya kayıtlı bir avukata başvur",
            subline: "İcra itiraz usulü dosya türüne (ilamlı/ilamsız/kambiyo) göre değişir.",
            captionText: "HukukAI avukat değildir; icra tebligatı için derhal yetkili bir avukata danışın.",
            emphasis: "legal",
          },
        ],
      },
    ],
    playbooks: [
      {
        id: "kira-zam-tahliye",
        title: "Kira Artışı, Yenileme ve Tahliye Baskısı Ön Araştırması",
        shortChip: "Kira zammı & tahliye",
        keywords: ["kira", "ev sahibi", "zam", "tahliye", "kiracı", "tüfe", "taahhütname", "ihtarname", "çık diyor"],
        situationSummary:
          "Konut kira sözleşmelerinde yenileme döneminde yasal tavanın üzerinde artış istenmesi veya sözlü tahliye baskısı yapılması sık yaşanan bir uyuşmazlıktır.",
        rightsCheck:
          "Genel kural olarak konut kira artış oranı TBK m. 344 gereği 12 aylık TÜFE ortalamasını aşamaz ve ev sahibi yalnızca sözlü istekle kiracıyı çıkaramaz. Ancak 5 yıl dolumu, geçerli tahliye taahhütnamesi veya gerçek ihtiyaç iddiası gibi özel haller dosyanıza göre avukat tarafından değerlendirilmelidir.",
        legalOrOfficialBasis: [
          "6098 sayılı Türk Borçlar Kanunu (TBK) m. 344 — Kira bedelinin belirlenmesi (12 aylık TÜFE tavanı).",
          "TBK m. 347 & m. 350–352 — Konut kiralarında sözleşme uzaması ve sınırlı tahliye sebepleri.",
          "Kira uyuşmazlıklarında dava öncesi zorunlu arabuluculuk süreci uygulanmaktadır.",
        ],
        safeSteps: [
          "Kira sözleşmenizin başlangıç tarihini, 5 yıllık dönem durumunu ve varsa ek protokolleri bir dosyada toplayın.",
          "Yasal TÜFE tavanına göre hesaplanan kirayı mutlaka banka üzerinden, ay/yıl ve adres açıklamasıyla ödeyin.",
          "Ev sahibinin tehdit, aşırı zam veya baskı içeren mesajlarını silmeden tarihli ekran görüntüsüyle saklayın.",
          "Noterden ihtarname, arabuluculuk çağrısı veya mahkeme tebligatı gelirse süreyi kaçırmadan baroya kayıtlı bir avukata gösterin.",
        ],
        commonMistakes: [
          "Kira bedelini elden veya açıklamasız göndermek.",
          "Baskı altında yeni tarihli/boş tahliye taahhütnamesi veya 'çıkacağım' şeklinde yazılı mesaj göndermek.",
          "Gelen noter ihtarnamesini veya arabuluculuk davetini cevapsız bırakmak.",
        ],
        expertPrepChecklist: [
          "Kira sözleşmesinin tam fotoğrafı / PDF'i",
          "Son 12 aya ait banka kira ödeme dekontları",
          "Varsa imzalanmış tahliye taahhütnamesi veya noter ihtarnamesi",
          "Ev sahibi ile yapılan zam/tahliye yazışmalarının ekran görüntüleri",
        ],
        draftTemplateTitle: "Avukat Görüşmesi İçin Kira Dosyası Ön Özet Taslağı",
        draftTemplateBody:
          "KİRA UYUŞMAZLIĞI ÖN ÖZETİ (Avukat Görüşmesi Hazırlığı)\n\n- Sözleşme Başlangıç Tarihi: [GÜN.AY.YIL]\n- Mevcut Aylık Kira: [TUTAR] TL\n- Ev Sahibinin Talep Ettiği Tutar / İstek: [TUTAR / TAHLİYE TALEBİ]\n- Tahliye Taahhütnamesi Var mı?: [Evet / Hayır — Varsa imzalanma tarihi]\n- Gelen Resmî Tebligat / İhtarname Tarihi: [Yok / Tarih]\n- Ödemeler Bankadan Açıklamalı Yapılıyor mu?: [Evet / Hayır]\n\nAvukata Sorularım:\n1. Yasal TÜFE artışlı ödemeyi mevcut IBAN'a sürdürmem yeterli mi?\n2. Ev sahibinin öne sürdüğü gerekçe hukuken tahliye sebebi oluşturur mu?\n3. Arabuluculuk veya ihtarnameye karşı atmam gereken bir süre var mı?",
        relatedPostId: "kira-zam-tahliye-5-gercek",
        relatedReelId: "reel-kiraci-3-hak",
        urgencyNote: "Noterden ihtarname veya arabuluculuk çağrısı aldıysanız aynı hafta içinde bir avukata danışın.",
      },
      {
        id: "isten-cikis-kidem",
        title: "İşten Çıkarılma, İstifa Baskısı ve Kıdem/İhbar Ön Araştırması",
        shortChip: "İşten çıkış & kıdem",
        keywords: ["işten çıkarıldım", "istifa", "kıdem", "ihbar", "tazminat", "mobbing", "sgk çıkış", "işveren", "işe iade", "maaş ödenmiyor"],
        situationSummary:
          "İşveren feshinde çalışandan istifa dilekçesi veya ibra imzalamasının istenmesi, kıdem/ihbar tazminatı ve işsizlik ödeneği açısından en kritik hak kaybı risklerindendir.",
        rightsCheck:
          "İşverenin haklı bir nedeni olmadan iş sözleşmesini sonlandırması hâlinde en az 1 yıl kıdemi olan çalışanlar için kıdem tazminatı, bildirim süresine uyulmamışsa ihbar tazminatı ve şartlar sağlanıyorsa işe iade/işsizlik ödeneği gündeme gelebilir. Somut durum ve fesih kodu mutlaka bir avukatla incelenmelidir.",
        legalOrOfficialBasis: [
          "4857 sayılı İş Kanunu — Fesih bildirimi, ihbar süreleri, yıllık izin ve işe iade şartları.",
          "1475 sayılı Kanun m. 14 — Kıdem tazminatına ilişkin temel düzenleme.",
          "7036 sayılı İş Mahkemeleri Kanunu — İşe iade (1 ay) ve işçilik alacaklarında zorunlu arabuluculuk.",
        ],
        safeSteps: [
          "Kendi iradenizle ayrılmıyorsanız istifa dilekçesi veya 'tüm haklarımı eksiksiz aldım' yazılı ibra belgesini incelemeden imzalamayın.",
          "e-Devlet üzerinden SGK Tescil ve Hizmet Dökümünüzü ve İşten Ayrılış Bildirgesi çıkış kodunu kontrol edin.",
          "Maaş banka dekontlarını, bordroları, vardiya/fazla mesai kayıtlarını ve fesih bildirimini arşivleyin.",
          "İşe iade hakkınız varsa fesih tebliğinden itibaren 1 aylık hak düşürücü süreyi kaçırmadan avukata ve İŞKUR'a (30 gün) başvurun.",
        ],
        commonMistakes: [
          "'Tazminatını sonra öderiz, önce istifa yaz' sözüne güvenip imza atmak.",
          "1 aylık işe iade arabuluculuk süresini veya 30 günlük İŞKUR işsizlik başvurusu süresini geçirmek.",
          "İşe gelmedi tutanağı tutulmasına zemin bırakacak şekilde yazılı belge almadan işyerini terk etmek.",
        ],
        expertPrepChecklist: [
          "e-Devlet SGK hizmet dökümü ve işten ayrılış bildirgesi (çıkış kodu)",
          "Son 6 aya ait maaş banka dekontları ve varsa imzalı bordrolar",
          "İş sözleşmesi, fesih yazısı veya e-posta/mesaj kayıtları",
          "Kullanılmamış yıllık izin ve fazla mesai tarih notları",
        ],
        draftTemplateTitle: "İş Hukuku Avukatı Ön Görüşme Dosya Özeti",
        draftTemplateBody:
          "İŞTEN AYRILMA ÖN ÖZETİ (Avukat Görüşmesi Hazırlığı)\n\n- İşe Giriş / Çıkış Tarihi: [GÜN.AY.YIL] — [GÜN.AY.YIL]\n- SGK Çıkış Kodu (e-Devlet): [KOD]\n- Son Brüt / Net Ücret: [TUTAR] TL\n- İşyerindeki Toplam Çalışan Sayısı (yaklaşık): [SAYI]\n- İmzalanan Belgeler: [Yok / Fesih tebliği / İbra]\n- Ödenmeyen Alacak İddiaları: [Kıdem / İhbar / Yıllık İzin / Fazla Mesai]\n\nAvukata Sorularım:\n1. İşe iade için 1 aylık arabuluculuk şartlarım oluşuyor mu?\n2. Çıkış kodumun düzeltilmesi ve işsizlik ödeneği için hangi adımı atmalıyım?",
        relatedPostId: "isten-cikis-imza-kontrolu",
        relatedReelId: "reel-kidem-cikis-kodu",
        urgencyNote: "İşe iade arabuluculuk başvurusu için fesih tebliğinden itibaren 1 AY, İŞKUR işsizlik ödeneği için 30 GÜN kritiktir.",
      },
      {
        id: "icra-tebligat-itiraz",
        title: "İcra Ödeme Emri ve Tebligat Ön Kontrol Rehberi",
        shortChip: "İcra & tebligat (7 gün)",
        keywords: ["icra", "tebligat", "ödeme emri", "haciz", "borç", "uyap", "muhtar", "itiraz", "senet"],
        situationSummary:
          "Adınıza icra takibi açıldığında veya evinize/muhtara tebligat geldiğinde borcun gerçekliğini ve kesin itiraz süresini ilk gün doğrulamak gerekir.",
        rightsCheck:
          "Borcunuz olmadığını düşünüyorsanız veya tutar/faiz hatalıysa kanuni itiraz hakkınız vardır. Ancak takip türüne göre süre çok kısadır (ilamsız icrada kural olarak 7 gün, kambiyo senetlerinde 5 gün); süresinde yapılmayan itiraz takibin kesinleşmesine yol açabilir.",
        legalOrOfficialBasis: [
          "2004 sayılı İcra ve İflas Kanunu (İİK) m. 62 — İlamsız icrada ödeme emrine itiraz (7 gün).",
          "İİK m. 168 — Kambiyo senetlerine (çek/bono) mahsus haciz yolunda 5 günlük şikâyet/itiraz süreleri.",
          "7201 sayılı Tebligat Kanunu m. 21 — Adreste bulunmama halinde muhtara tebliğ esasları.",
        ],
        safeSteps: [
          "Gelen SMS linklerine tıklamadan doğrudan e-Devlet veya UYAP Vatandaş (vatandas.uyap.gov.tr) üzerinden dosya numarasını doğrulayın.",
          "Tebliğ zarfı üzerindeki tarihi ve takip türünü (Örnek No: 7, Örnek No: 10 vb.) not edin.",
          "Borç daha önce ödendi ise banka dekontunu ve varsa sözleşme/iptal belgelerini hemen hazırlayın.",
          "Hak düşürücü süre dolmadan aynı gün baroya kayıtlı bir avukatla itiraz yolunu netleştirin.",
        ],
        commonMistakes: [
          "'Benim öyle borcum yok, nasıl olsa yanlışlıktır' deyip 7 günlük itiraz süresini geçirmek.",
          "Dolandırıcıların gönderdiği sahte 'icra dosyanız var, buradan ödeyin' SMS linklerine kart bilgisi girmek.",
          "Takip türünü (ilamlı/ilamsız/kambiyo) kontrol etmeden yanlış merciye başvurmak.",
        ],
        expertPrepChecklist: [
          "UYAP Vatandaş dosya kapak bilgisi ve Örnek No (7, 10, 4-5 vb.)",
          "Tebligat zarfı fotoğrafı ve PTT barkod/tebliğ tarihi",
          "Alacaklı kurum veya kişiye ait önceki ödeme dekontları",
          "Varsa sözleşme fesih veya abonelik iptal belgesi",
        ],
        draftTemplateTitle: "Avukat Görüşmesi İçin İcra Dosyası Bilgi Fişi",
        draftTemplateBody:
          "İCRA DOSYASI ÖN BİLGİ FİŞİ\n\n- İcra Dairesi ve Dosya No: [DAİRE / 2026/... E.]\n- Örnek No (Tebligat Türü): [Örn. 7 / 10]\n- Tebliğ Tarihi: [GÜN.AY.YIL]\n- Alacaklı ve Talep Edilen Tutar: [ALACAKLI — TUTAR TL]\n- Borç Durumu: [Hiç ilişkim yok / Ödedim / Tutara itirazım var]\n\nAvukata Acil Sorularım:\n1. İtiraz için son günüm hangi tarih?\n2. İcra dairesine mi, icra hukuk mahkemesine mi başvurulmalı?",
        relatedPostId: "dijital-delil-hakaret-dolandiricilik",
        relatedReelId: "reel-icra-7-gun",
        urgencyNote: "ACİL: İcra itiraz süreleri (5 gün / 7 gün) kesin sürelerdir; bugün içinde avukata başvurun.",
      },
      {
        id: "komsu-apartman-aidat",
        title: "Apartman Aidatı, Ortak Alan ve Komşu Gürültüsü Ön Araştırması",
        shortChip: "Apartman & gürültü",
        keywords: ["apartman", "aidat", "site yönetimi", "komşu", "gürültü", "kat mülkiyeti", "yönetici", "ortak alan", "toplantı"],
        situationSummary:
          "Site/apartman aidat artışları, ortak alan kullanımı ve komşu gürültüsü Türkiye'de en sık yaşanan günlük hukuk başlıkları arasındadır.",
        rightsCheck:
          "Kat Mülkiyeti Kanunu'na göre aidat ve bütçe (işletme projesi) usulüne uygun kat malikleri kurulu kararıyla belirlenir; yönetici tek başına keyfi harcama yapamaz. Sürekli gürültü ve rahatsızlıkta ise zabıta/kolluk tutanağı ve hukuki önleme yolları bulunur.",
        legalOrOfficialBasis: [
          "634 sayılı Kat Mülkiyeti Kanunu (KMK) m. 18 — Komşuların birbirini rahatsız etmeme borcu.",
          "KMK m. 20 & m. 37 — Ortak giderlere katılım, işletme projesi ve 7 günlük itiraz usulü.",
          "KMK m. 33 — Kat malikleri kurulu kararlarına karşı iptal/hâkimin müdahalesi süreleri.",
        ],
        safeSteps: [
          "Yönetimden son kat malikleri kurulu karar defteri fotokopisini ve onaylı işletme projesini yazılı olarak isteyin.",
          "Toplantıya katılmadıysanız veya karşı oy kullandıysanız karar iptali sürelerini (1 ay / 6 ay) kaçırmayın.",
          "Sürekli gece gürültüsünde tartışmaya girmeden belediye zabıtası veya kolluk aracılığıyla objektif tespit yaptırın.",
          "Büyük tutarlı veya usulsüz yönetim kararlarında belgelerle birlikte bir avukata danışın.",
        ],
        commonMistakes: [
          "Aidatı tamamen ödemeyi kesip aylık %5 gecikme tazminatı ve icra takibi riskiyle karşılaşmak.",
          "Apartman toplantılarına katılmayıp itiraz şerhi düşmeden kararlara sonradan sözlü itiraz etmek.",
          "Komşuyla fiziksel veya sözlü tartışmaya girerek haklıyken haksız duruma düşmek.",
        ],
        expertPrepChecklist: [
          "Yönetim planı ve son genel kurul karar tutanağı",
          "İşletme projesi ve tarafınıza tebliğ tarihi",
          "Aidat ödeme dekontları ve yönetim duyuruları",
          "Gürültü/hasar varsa tarihli tutanak veya görsel kayıtlar",
        ],
        draftTemplateTitle: "Apartman Yönetimine Bilgi & İşletme Projesi Talep Notu",
        draftTemplateBody:
          "APARTMAN / SİTE YÖNETİMİNE BİLGİ TALEBİ (Ön Taslak)\n\nKonu: İşletme Projesi ve Genel Kurul Karar Örneği Talebi\n\n[Blok / Daire No] kat maliki/sakini olarak, aidat ve ortak gider kalemlerini inceleyebilmek adına son Kat Malikleri Kurulu toplantı tutanağının, onaylı işletme projesinin ve gelir-gider dökümünün tarafıma yazılı/dijital olarak paylaşılmasını rica ederim.\n\nTarih: [GÜN.AY.YIL]\nAd Soyad / Daire No: [BİLGİ]",
        relatedPostId: "kira-zam-tahliye-5-gercek",
        relatedReelId: "reel-kiraci-3-hak",
      },
      {
        id: "trafik-kazasi-deger-kaybi",
        title: "Trafik Kazası, Kusur İtirazı ve Araç Değer Kaybı Ön Araştırması",
        shortChip: "Trafik kazası & değer kaybı",
        keywords: ["trafik kazası", "değer kaybı", "sigorta", "kaza tutanağı", "tramer", "kusur", "eksper", "kasko"],
        situationSummary:
          "Maddi hasarlı trafik kazalarında tutanak düzeni, kusur oranı itirazı ve kusursuz tarafın araç değer kaybı talebi düzenli belge akışı gerektirir.",
        rightsCheck:
          "Kazada %100 kusurlu değilseniz, onarım giderinin yanında aracın ikinci el piyasa değerinde oluşan azalma (değer kaybı) için karşı tarafın Zorunlu Trafik Sigortasına başvuru imkânı doğabilir. Yaralanma varsa süreç farklılaşır ve avukat desteği önem kazanır.",
        legalOrOfficialBasis: [
          "2918 sayılı Karayolları Trafik Kanunu — Sigorta başvurusu ve 2 yıllık zamanaşımı genel çerçevesi.",
          "SBM (Sigorta Bilgi ve Gözetim Merkezi) — Kaza tespit tutanağı ve 5 iş günü kusur itiraz süreci.",
          "Sigorta Tahkim Komisyonu — Sigorta şirketine yazılı başvuru sonrası (15 gün) uyuşmazlık çözüm yolu.",
        ],
        safeSteps: [
          "Kaza anında araçları hareket ettirmeden geniş açı ve yakın plan fotoğraflar çekin; tutanağı eksiksiz imzalayın.",
          "SBM (sbm.org.tr / e-Devlet) üzerinden kusur oranı açıklandığında hatalıysa 5 iş günü içinde itiraz hakkınızı kontrol edin.",
          "Servis faturalarını, parça değişim listesini ve ekspertiz raporunu tek dosyada saklayın.",
          "Sigorta şirketine yazılı başvuru veya Sigorta Tahkim süreci için avukat/yetkili danışmanla ilerleyin; tanımadığınız aracılara vekâlet vermeyin.",
        ],
        commonMistakes: [
          "Kaza sonrası telefonla arayan yetkisiz hasar takipçilerine ne imzaladığını bilmeden genel vekâletname vermek.",
          "Kusur oranına itiraz süresini kaçırmak veya onarım faturalarını saklamamak.",
          "Yaralanmalı kazada sağlık raporu almadan tutanakla yetinmek.",
        ],
        expertPrepChecklist: [
          "Kaza Tespit Tutanağı ve SBM kusur oranı çıktısı",
          "Kaza yeri ve hasar fotoğrafları",
          "Yetkili/özel servis onarım faturası ve parça listesi",
          "Ruhsat ve trafik sigortası poliçe bilgileri",
        ],
        draftTemplateTitle: "Değer Kaybı & Sigorta Başvurusu Belge Kontrol Listesi",
        draftTemplateBody:
          "TRAFİK KAZASI & DEĞER KAYBI HAZIRLIK ÖZETİ\n\n- Kaza Tarihi: [GÜN.AY.YIL]\n- Plaka ve Araç Model / Km: [PLAKA — MODEL — KM]\n- SBM Kusur Dağılımı: [Örn. Karşı Taraf %100]\n- Karşı Taraf Trafik Sigortası & Poliçe No: [ŞİRKET / NO]\n- Onarım Tutarı ve Değişen Parçalar: [TUTAR / PARÇALAR]\n\nNot: Sigorta şirketine yazılı başvuru ve gerekiyorsa Sigorta Tahkim/dava adımı için baroya kayıtlı bir avukatla ilerleyiniz.",
        relatedPostId: "dijital-delil-hakaret-dolandiricilik",
        relatedReelId: "reel-icra-7-gun",
      },
      {
        id: "dijital-hakaret-dolandiricilik",
        title: "Sosyal Medya Hakaret, Tehdit ve İnternet Dolandırıcılığı Ön Araştırması",
        shortChip: "Hakaret & dolandırıcılık",
        keywords: ["hakaret", "sosyal medya", "dolandırıldım", "sahte site", "iban", "savcılık", "şikayet", "ekran görüntüsü", "hesabım çalındı"],
        situationSummary:
          "İnternette hakaret, tehdit, kişisel veri ifşası veya sahte ilan/IBAN dolandırıcılığında ilk saatlerde delillerin doğru biçimde tespit edilmesi belirleyicidir.",
        rightsCheck:
          "Hakaret, tehdit ve bilişim yoluyla dolandırıcılık Türk Ceza Kanunu kapsamında suç teşkil edebilir. Özellikle maddi dolandırıcılıkta bankaya anında bildirim ve savcılık/kolluk başvurusu zamanla yarışır.",
        legalOrOfficialBasis: [
          "5237 sayılı Türk Ceza Kanunu (TCK) m. 125 (Hakaret), m. 106 (Tehdit), m. 158/1-f (Bilişim sistemleriyle dolandırıcılık).",
          "TCK m. 73 — Şikâyete bağlı suçlarda fiil ve failin öğrenilmesinden itibaren 6 aylık şikâyet süresi.",
          "Türkiye Noterler Birliği e-Tespit — Dijital içeriklerin silinmeden zaman damgalı tespiti.",
        ],
        safeSteps: [
          "Para transferi veya kart çekimi olduysa saniyeler içinde bankanızın dolandırıcılık/kayıp hattını arayıp bloke ve ters ibraz talep edin.",
          "Paylaşımın tam URL'sini, kullanıcı adını, tarih-saatini gösteren ekran görüntüleri ve video kaydı alın; mümkünse Noter e-Tespit kullanın.",
          "Karşı tarafa hakaret veya tehdit içeren karşılık vermeden iletişimi kesin.",
          "Dekontlar ve tespit kayıtlarıyla en yakın Cumhuriyet Başsavcılığına/kolluğa ve bir avukata başvurun.",
        ],
        commonMistakes: [
          "Öfkeyle karşılıklı hakaret ederek kendi hukuki durumunu zora sokmak.",
          "Sadece kırpılmış, kullanıcı adı ve URL'si görünmeyen ekran görüntüsü almak.",
          "'Paranı kurtarırız' diyen sahte sosyal medya hesaplarına tekrar ödeme yapmak.",
        ],
        expertPrepChecklist: [
          "Profil bağlantısı (URL), kullanıcı adı ve tarih-saat içeren ham ekran kayıtları",
          "Varsa banka havale/EFT dekontu, alıcı IBAN ve isim bilgisi",
          "Varsa Noter e-Tespit başvuru numarası",
          "Olayın tarih ve saat sırasıyla kısa özeti",
        ],
        draftTemplateTitle: "Savcılık / Avukat Görüşmesi İçin Dijital Olay Kronolojisi",
        draftTemplateBody:
          "DİJİTAL HAK İHLALİ / DOLANDIRICILIK ÖN KRONOLOJİSİ\n\n- Platform ve İlgili Hesap/URL: [PLATFORM — @KULLANICI — URL]\n- Olay Tarih ve Saati: [GÜN.AY.YIL SAAT]\n- Olay Özeti: [Kısa ve net anlatım]\n- Maddi Kayıp / Dekont Bilgisi (varsa): [TUTAR TL — BANKA — IBAN]\n- Alınan Deliller: [Tam ekran görüntüsü / Ekran kaydı / e-Tespit / Dekont]\n\nNot: Resmî suç duyurusu dilekçesi ve süreç takibi için avukatınıza veya Cumhuriyet Başsavcılığına başvurunuz.",
        relatedPostId: "dijital-delil-hakaret-dolandiricilik",
        relatedReelId: "reel-icra-7-gun",
        urgencyNote: "Maddi dolandırıcılıkta ilk 15 dakikada bankanıza bildirim yapmanız kritik önem taşır.",
      },
    ],
    relatedExistingTools: [
      {
        name: "EmlakAI",
        href: "/emlak-ai",
        reason: "TÜFE kira artış oranı, tapu harcı ve konut hesaplamalarını anında kontrol et.",
      },
      {
        name: "MemurAI",
        href: "/memur-ai",
        reason: "Kıdem tazminatı ve kamu/çalışan hakları ön hesaplamalarını gör.",
      },
      {
        name: "AI Güvenliği Kalkanı",
        href: "/ai-guvenligi",
        reason: "Ses klonlama ve dijital dolandırıcılık tuzaklarını 6 gerçek senaryoda test et.",
      },
    ],
    seo: {
      title: "HukukAI — Dikey Hak Rehberleri, Reels ve Hukuki Ön Araştırma Ajanı",
      description:
        "Kira zammı, işten çıkış, icra tebligatı, apartman aidatı ve dijital delil konularında dikey 4:5 postlar, 9:16 kısa videolar ve yasal sınırlı ön araştırma ajanı. Avukat yerine geçmez.",
      keywords: ["hukuk ai", "kiracı hakları", "işten çıkarılma hakları", "icra itiraz süresi", "hukuki ön araştırma"],
    },
    updatedAt: "2026-12-21",
  },
  {
    slug: "saglik-ai",
    name: "SağlıkAI",
    handle: "@saglik.ai",
    category: "Sağlık Okuryazarlığı & Poliklinik Rehberi",
    shortTagline: "Tahlil okuryazarlığı, MHRS yönlendirme & sağlıklı yaşam",
    bio: "Kan tahlili terimlerini sade Türkçe anlama, doğru polikliniği bulma, doktora hazırlıklı gitme ve sağlıklı yaşam alışkanlıkları için dikey postlar, Reels ve ön araştırma ajanı. Teşhis veya tedavi yerine geçmez.",
    monogram: "SG",
    accent: "#38bdf8",
    bgStart: "#0c1f2b",
    bgEnd: "#061018",
    avatarBg: "#112b3d",
    verifiedLabel: "Üretir AI Profili",
    planetId: "eglence",
    legalShield: {
      badge: "Tıbbi Teşhis & Tedavi Değildir",
      shortBanner:
        "SağlıkAI bir hekim veya hastane değildir; sunulan bilgiler tıbbi teşhis, reçete veya tedavi önerisi değildir. Acil durumlarda derhal 112 Acil'i arayın; tüm sağlık kararları için yetkili hekime (MHRS / ALO 182) başvurun.",
      fullNotice:
        "1219 sayılı Tababet ve Şuabatı San'atlarının Tarzı İcrasına Dair Kanun kapsamında tıbbi tanı, tedavi ve reçete yalnızca yetkili hekimler tarafından yürütülür. SağlıkAI içerikleri ve ajan yanıtları yalnızca sağlık okuryazarlığı ve muayeneye hazırlık amacı taşır; hiçbir hastalık tanısı koymaz, ilaç başlatmaz veya kesmez. Acil belirtilerde hemen 112 Acil hattını arayın.",
      consentLabel:
        "SağlıkAI yanıtlarının yalnızca genel sağlık okuryazarlığı amaçlı olduğunu; tıbbi teşhis, tedavi veya ilaç önerisi yerine geçmediğini ve acil durumlarda 112'yi arayıp tüm sağlık kararları için yetkili hekime başvurmam gerektiğini okudum ve kabul ediyorum.",
      authorityBasis:
        "1219 sayılı Kanun ve Sağlık Bakanlığı bilgilendirme ilkeleri doğrultusunda tanı/reçete dışı sağlık okuryazarlığı sunulur.",
      officialInstitutions: [
        {
          name: "112 Acil Sağlık",
          role: "Acil Tıbbi Müdahale",
          contact: "112 (7/24)",
          url: "https://www.saglik.gov.tr",
        },
        {
          name: "MHRS Randevu",
          role: "Resmî Hastane & Poliklinik",
          contact: "ALO 182 · mhrs.gov.tr",
          url: "https://www.mhrs.gov.tr",
        },
        {
          name: "e-Nabız",
          role: "Kişisel Tahlil & Rapor Sistemi",
          contact: "enabiz.gov.tr",
          url: "https://enabiz.gov.tr",
        },
        {
          name: "T.C. Sağlık Bakanlığı",
          role: "Resmî Sağlık Duyuruları",
          contact: "ALO 184 · saglik.gov.tr",
          url: "https://www.saglik.gov.tr",
        },
      ],
    },
    emergencyGuardrails: [
      {
        id: "saglik-critical-112",
        severity: "critical",
        triggers: [
          "göğüs ağrısı",
          "nefes darlığı",
          "bayılma",
          "felç",
          "konuşma bozukluğu",
          "şiddetli kanama",
          "zehirlenme",
          "intihar",
          "kendine zarar",
          "havale",
          "bilinç kaybı",
          "kalp krizi",
          "boğulma",
          "dudak morarması",
        ],
        title: "ACİL TIBBİ DURUM OLABİLİR — HEMEN 112 ACİL'İ ARAYIN",
        message:
          "Yazdığınız belirtiler acil tıbbi değerlendirme gerektirebilir. Lütfen internetten araştırma yaparak vakit kaybetmeyin; derhal 112 Acil Çağrı Merkezini arayın veya en yakın Acil Servise başvurun.",
        hotlines: [
          { label: "Acil Ambulans", value: "112" },
          { label: "Ulusal Zehir Danışma", value: "114" },
          { label: "MHRS", value: "ALO 182", url: "https://www.mhrs.gov.tr" },
        ],
      },
    ],
    quickQuestions: [
      "Kan tahlilimde Ferritin, B12, D Vitamini ve CRP yazıyor; bunlar genel olarak neyi gösterir?",
      "Şikayetime göre MHRS'den hangi polikliniğe randevu almalıyım?",
      "Çocuğumun ateşi çıktığında hekime gitmeden önce neleri not almalıyım?",
      "Kullandığım ilacın prospektüsünü okurken hangi bölümlere özellikle bakmalıyım?",
      "Sürekli yorgun uyanıyorum ve uykum bölünüyor, doktora hangi sorularla gitmeliyim?",
      "Kronik hastalığım veya gebelik takibim için muayene öncesi nasıl hazırlanmalıyım?",
    ],
    carousels: [
      {
        id: "kan-tahlili-4-terim",
        title: "Kan Tahlili Okuryazarlığı: Ferritin, CRP, TSH ve HbA1c Ne Anlatır?",
        topicTag: "Tahlil Okuryazarlığı",
        publishedLabel: "Güncel Rehber",
        savesHint: "e-Nabız kontrolünde kaydet",
        suggestedAgentPrompt:
          "Kan tahlilimde Ferritin, B12, D Vitamini ve CRP yazıyor; bunlar genel olarak neyi gösterir?",
        caption:
          "e-Nabız sonuçlarına bakarken panik yapmak yerine temel terimlerin ne anlama geldiğini bil, yorumunu mutlaka kendi hekiminden al.",
        hashtags: ["#SağlıkAI", "#KanTahlili", "#eNabız", "#SağlıkOkuryazarlığı"],
        slides: [
          {
            kind: "cover",
            eyebrow: "Tahlil Sözlüğü",
            headline: "e-Nabız'da sık gördüğün 4 tahlil terimi ne anlatır?",
            body: "Sayıları tek başına yorumlamak yanıltıcıdır; bu kartlar yalnızca terimleri sade Türkçe tanıman içindir.",
            highlight: "Tek bir kırmızı ok teşhis değildir — kararı her zaman hekim verir.",
          },
          {
            kind: "fact",
            eyebrow: "01 · Ferritin & B12",
            headline: "Ferritin: Vücudun demir deposu göstergesi",
            body: "Demir depoları hakkında fikir verir. B12 ve D vitamini ile birlikte halsizlik şikâyetlerinde hekimlerce sık istenir.",
            bullets: [
              "Laboratuvar referans aralığı yaşa, cinsiyete ve cihaza göre değişir.",
              "Hekim önermeden yüksek doz takviye başlamak zararlı olabilir.",
            ],
          },
          {
            kind: "fact",
            eyebrow: "02 · CRP & TSH",
            headline: "CRP iltihap sinyali, TSH tiroid dengesi göstergesidir",
            body: "CRP basit bir enfeksiyonda bile yükselebilir; TSH ise tiroid bezinin çalışma hızını değerlendirmede ilk bakılan değerlerdendir.",
          },
          {
            kind: "example",
            eyebrow: "03 · HbA1c",
            headline: "HbA1c: Son 2–3 aylık kan şekeri ortalaması",
            body: "Sadece o sabahki açlık şekerini değil, son aylardaki genel kan şekeri seyrini yansıtır.",
          },
          {
            kind: "legal",
            eyebrow: "Tıbbi Sorumluluk Sınırı",
            headline: "Tahlil yorumunu mutlaka hekimine bırak",
            body: "Aynı değer iki farklı kişide bambaşka klinik anlam taşıyabilir.",
            bullets: [
              "Randevu: MHRS (mhrs.gov.tr) · ALO 182",
              "Sonuç takibi: enabiz.gov.tr · Aile Hekiminiz",
              "Acil durumlarda: 112 Acil",
            ],
            footnote: "1219 s. Kanun uyarınca tıbbi tanı/tedavi önerisi değildir.",
          },
        ],
      },
      {
        id: "mhrs-poliklinik-rehberi",
        title: "Hangi Şikayette Hangi Polikliniğe (MHRS) Randevu Alınır?",
        topicTag: "MHRS Rehberi",
        publishedLabel: "Güncel Rehber",
        savesHint: "Randevu almadan kaydet",
        suggestedAgentPrompt: "Şikayetime göre MHRS'den hangi polikliniğe randevu almalıyım?",
        caption:
          "Doğru bölümden randevu almak zaman kazandırır; kararsız kaldığında ilk ve en doğru kapı her zaman Aile Hekimindir.",
        hashtags: ["#SağlıkAI", "#MHRS", "#AileHekimi", "#ÜretirAI"],
        slides: [
          {
            kind: "cover",
            eyebrow: "Randevu Pratiği",
            headline: "MHRS'de hangi bölüme randevu almalıyım? Hızlı harita",
            body: "Yanlış poliklinik seçimi günler kaybettirir. İlk yönlendirme için temel haritaya göz at.",
          },
          {
            kind: "checklist",
            eyebrow: "01 · İlk Kapı",
            headline: "Emin değilsen önce Aile Hekimi veya Dahiliye",
            body: "Halsizlik, genel tahlil, tansiyon, mide/sindirim ve ilk yönlendirme için Aile Sağlığı Merkezi en hızlı başlangıçtır.",
          },
          {
            kind: "fact",
            eyebrow: "02 · Sık Karıştırılanlar",
            headline: "Baş ağrısı, bel ağrısı ve cilt için doğru bölümler",
            body: "Genel yönlendirme fikirleri (kesin yönlendirmeyi hekim yapar):",
            bullets: [
              "Migren, baş dönmesi, uyuşma → Nöroloji",
              "Eklem, kırık, diz/omuz → Ortopedi · Kas/duruş → Fizik Tedavi (FTR)",
              "Döküntü, alerji, saç/tırnak → Dermatoloji (Cildiye)",
            ],
          },
          {
            kind: "mistake",
            eyebrow: "03 · Acil vs Poliklinik",
            headline: "Acil belirtileri randevu bekleyerek erteleme",
            body: "Ani göğüs ağrısı, nefes darlığı, konuşma/yüz kayması, bayılma veya yüksek travmada randevu beklenmez; 112 aranır.",
          },
          {
            kind: "legal",
            eyebrow: "Tıbbi Uyarı & Resmî Kapı",
            headline: "SağlıkAI poliklinik yönlendirmesi genel bilgidir",
            body: "Kesin tıbbi değerlendirme için Aile Hekiminize veya MHRS üzerinden ilgili uzmana başvurun.",
            bullets: [
              "MHRS Randevu: mhrs.gov.tr · ALO 182",
              "Acil Sağlık Hizmeti: 112",
            ],
            footnote: "Tıbbi teşhis veya acil triyaj sistemi değildir.",
          },
        ],
      },
      {
        id: "ilac-prospektusu-5-kural",
        title: "İlaç Prospektüsünü Güvenli Okumanın 5 Altın Kuralı",
        topicTag: "Güvenli İlaç Okuryazarlığı",
        publishedLabel: "Güncel Rehber",
        savesHint: "Ev ecza dolabı için kaydet",
        suggestedAgentPrompt:
          "Kullandığım ilacın prospektüsünü okurken hangi bölümlere özellikle bakmalıyım?",
        caption:
          "Kullanma talimatını okumak, ilaç etkileşimlerini ve saklama hatalarını önler. Hiçbir ilacı hekim veya eczacıya danışmadan değiştirme.",
        hashtags: ["#SağlıkAI", "#Eczacı", "#İlaçGüvenliği", "#ÜretirAI"],
        slides: [
          {
            kind: "cover",
            eyebrow: "İlaç Okuryazarlığı",
            headline: "İlaç kullanma talimatında mutlaka bakman gereken 5 yer",
            body: "Küçük yazıları atlamak yerine hangi 5 başlığın seni koruduğunu bil.",
          },
          {
            kind: "checklist",
            eyebrow: "01 · Etken Madde",
            headline: "Farklı kutular aynı etken maddeyi içerebilir",
            body: "İki farklı markalı ağrı kesici/soğuk algınlığı ilacı aynı etken maddeyi taşıyabilir; çift doz riskini önlemek için eczacına sor.",
          },
          {
            kind: "fact",
            eyebrow: "02 · Aç / Tok & Etkileşim",
            headline: "Diğer ilaçlar ve bitkisel takviyelerle etkileşim bölümü",
            body: "'Diğer ilaçlar ile birlikte kullanımı' başlığı, düzenli kullandığın ilaçlar veya takviyelerle çakışma riskini hatırlatır.",
          },
          {
            kind: "mistake",
            eyebrow: "03 · Saklama & Bırakma",
            headline: "Kendini iyi hissedince reçeteli ilacı kendi başına kesme",
            body: "Özellikle antibiyotik, tansiyon ve tiroid ilaçlarını hekime sormadan bırakmak veya dozu değiştirmek risklidir.",
          },
          {
            kind: "legal",
            eyebrow: "Tıbbi Uyarı",
            headline: "İlaç sorularında ilk yetkili: Hekimin ve Eczacın",
            body: "Beklenmeyen şiddetli yan etki, döküntü veya nefes darlığında derhal acil sağlık desteği al.",
            bullets: [
              "Acil: 112 · Zehir Danışma: 114",
              "En yakın nöbetçi eczane ve aile hekiminiz",
            ],
            footnote: "SağlıkAI ilaç veya doz önerisi yapmaz.",
          },
        ],
      },
    ],
    reels: [
      {
        id: "reel-doktora-4-bilgi",
        title: "Doktora Gitmeden Önce Hazırlaman Gereken 4 Bilgi",
        topicTag: "Muayene Hazırlığı",
        durationLabel: "0:26",
        hookLine: "Muayene odasında heyecandan söylemeyi unuttuğun 4 şey teşhis kalitesini doğrudan etkiler!",
        suggestedAgentPrompt:
          "Kronik hastalığım veya gebelik takibim için muayene öncesi nasıl hazırlanmalıyım?",
        caption: "Kısa muayene süresini en verimli kullanmak için bu 4 notu telefonuna yazıp git.",
        hashtags: ["#SağlıkAI", "#Muayene", "#MHRS", "#ReelsTR"],
        scenes: [
          {
            durationSec: 5,
            badge: "KANCA",
            headline: "Muayeneden çıkınca 'keşke şunu da söyleseydim' diyor musun?",
            subline: "Bu 4 maddelik notla hekiminle çok daha net iletişim kurarsın.",
            captionText: "Doktora gitmeden telefonuna not alman gereken 4 temel bilgi:",
            emphasis: "hook",
          },
          {
            durationSec: 5,
            badge: "01 · ZAMAN",
            headline: "Şikayet ne zaman başladı, ne artırıyor / ne azaltıyor?",
            subline: "Kesin başlangıç günü ve tetikleyiciler en değerli ipucudur.",
            captionText: "1. Şikayetin tam başlangıç zamanını ve gün içindeki seyrini yaz.",
            emphasis: "step",
          },
          {
            durationSec: 5,
            badge: "02 · İLAÇLAR",
            headline: "Kullandığın tüm ilaçların ve takviyelerin fotoğrafı",
            subline: "Bitkisel çay ve vitamin takviyeleri de etkileşim yapabilir.",
            captionText: "2. Düzenli ilaçlarının ve takviyelerinin kutu fotoğraflarını yanında götür.",
            emphasis: "fact",
          },
          {
            durationSec: 6,
            badge: "03 · GEÇMİŞ",
            headline: "Alerjilerin ve önceki e-Nabız tahlillerin",
            subline: "Eski sonuçlarla kıyaslama hekimin işini kolaylaştırır.",
            captionText: "3. İlaç alerjilerini ve son tahlillerini hazır tut; 4. En önemli 2 sorunu yaz.",
            callout: "e-Nabız paylaşım iznini muayene öncesi kontrol edebilirsin.",
            emphasis: "step",
          },
          {
            durationSec: 5,
            badge: "TIBBİ UYARI",
            headline: "SağlıkAI teşhis koymaz; yetkili hekime başvur",
            subline: "Acil belirtilerde vakit kaybetmeden 112 Acil'i ara.",
            captionText: "Bu içerik bilgilendirme amaçlıdır; tanı ve tedavi için hekiminize başvurun.",
            emphasis: "legal",
          },
        ],
      },
      {
        id: "reel-acil-5-alarm",
        title: "Beklenmemesi Gereken 5 Acil Alarm Belirtisi",
        topicTag: "Acil Farkındalık",
        durationLabel: "0:27",
        hookLine: "Hangi belirtide 'sabah aile hekimine giderim' denmez? Bu 5 alarmı herkes bilmeli.",
        suggestedAgentPrompt: "Şikayetime göre MHRS'den hangi polikliniğe randevu almalıyım?",
        caption: "Acil servis farkındalığı hayat kurtarır. Şüpheli acil durumlarda 112 Acil hattından profesyonel destek al.",
        hashtags: ["#SağlıkAI", "#112Acil", "#İlkYardım", "#ReelsTR"],
        scenes: [
          {
            durationSec: 5,
            badge: "FARKINDALIK",
            headline: "Hangi belirtide randevu beklenmez?",
            subline: "Dakikaların önemli olduğu temel acil uyarı işaretlerini bil.",
            captionText: "Evde beklemek yerine derhal 112'yi gerektirebilen temel acil belirtiler:",
            emphasis: "warning",
          },
          {
            durationSec: 6,
            badge: "01 · KALP & NEFES",
            headline: "Baskı tarzı göğüs ağrısı veya ani nefes darlığı",
            subline: "Çeneye, sırta veya kola yayılan sıkışma hissi acil değerlendirme gerektirir.",
            captionText: "Ani göğüs sıkışması, soğuk terleme veya nefes darlığında asla bekleme.",
            emphasis: "warning",
          },
          {
            durationSec: 6,
            badge: "02 · İNME ŞÜPHESİ",
            headline: "Yüzde kayma, kolda güçsüzlük, konuşmada bozulma",
            subline: "Bu üçlüden biri bile aniden başlarsa her dakika kritiktir.",
            captionText: "Ani yüz asimetrisi, kol düşmesi veya peltek konuşmada hemen 112'yi ara.",
            emphasis: "warning",
          },
          {
            durationSec: 5,
            badge: "03 · BİLİNÇ & KANAMA",
            headline: "Bayılma, bilinç bulanıklığı, durmayan kanama veya şok",
            subline: "Çocuklarda havale veya dudak morarması da acildir.",
            captionText: "Bilinç kaybı, şiddetli alerjik şişme veya zehirlenme şüphesinde hemen 112.",
            emphasis: "fact",
          },
          {
            durationSec: 5,
            badge: "RESMÎ HAT",
            headline: "Acilde tek doğru adres: 112 Acil",
            subline: "SağlıkAI tıbbi tanı aracı değildir; acil durumda 112'yi arayın.",
            captionText: "Acil durumlarda 112'yi, zehirlenme şüphesinde 114'ü arayın.",
            emphasis: "legal",
          },
        ],
      },
      {
        id: "reel-internetten-belirti-3-hata",
        title: "İnternetten Belirti Aratırken Yapılan 3 Tehlikeli Hata",
        topicTag: "Dijital Sağlık",
        durationLabel: "0:25",
        hookLine: "Basit bir baş ağrısı aratıp panikle kapanan sekmeler… İşte 3 kritik hata.",
        suggestedAgentPrompt:
          "Sürekli yorgun uyanıyorum ve uykum bölünüyor, doktora hangi sorularla gitmeliyim?",
        caption: "İnternet ve yapay zekâ doktora hazırlanmak için harika bir yardımcıdır, ama asla muayenenin yerini tutmaz.",
        hashtags: ["#SağlıkAI", "#DijitalSağlık", "#ÜretirAI", "#ReelsTR"],
        scenes: [
          {
            durationSec: 5,
            badge: "KANCA",
            headline: "Belirti aratıp 5 dakikada panik yaşayanlardan mısın?",
            subline: "Doğru soru sorma yöntemi kaygıyı azaltır, güvenliği artırır.",
            captionText: "İnternetten sağlık araştırması yaparken kaçınman gereken 3 hata:",
            emphasis: "hook",
          },
          {
            durationSec: 5,
            badge: "HATA 1",
            headline: "En nadir ve ağır senaryoyu kendi tanın sanmak",
            subline: "Aynı belirti onlarca basit sebepten kaynaklanabilir.",
            captionText: "1. Arama sonuçları muayene yapamaz; en kötü ihtimali kesin tanı sanma.",
            emphasis: "warning",
          },
          {
            durationSec: 5,
            badge: "HATA 2",
            headline: "Başkasına yazılan reçeteyi veya sosyal medya kürünü uygulamak",
            subline: "Komşuya iyi gelen ilaç senin böbreğine veya tansiyonuna zarar verebilir.",
            captionText: "2. Başkasının ilacını veya doğrulanmamış kürü asla kullanma.",
            emphasis: "warning",
          },
          {
            durationSec: 5,
            badge: "DOĞRU YOL",
            headline: "Yapay zekâyı 'hekime soracağım soruları hazırlamak' için kullan",
            subline: "En güvenli ve akıllı köprü budur.",
            captionText: "3. Yapay zekâyla tanı koyma; doktor randevuna düzenli soru listesi hazırla.",
            emphasis: "step",
          },
          {
            durationSec: 5,
            badge: "TIBBİ UYARI",
            headline: "Her zaman yetkili hekime ve sağlık birimine başvur",
            subline: "MHRS (ALO 182) · Acil: 112",
            captionText: "SağlıkAI bilgilendirme amaçlıdır; tanı ve tedavi için hekiminize başvurun.",
            emphasis: "legal",
          },
        ],
      },
    ],
    playbooks: [
      {
        id: "tahlil-okuryazarligi",
        title: "Kan Tahlili Terimleri Okuryazarlığı (Tanı Koymadan)",
        shortChip: "Kan tahlili terimleri",
        keywords: ["tahlil", "kan", "ferritin", "b12", "d vitamini", "crp", "tsh", "hba1c", "hemogram", "demir", "kolesterol", "enabız"],
        situationSummary:
          "e-Nabız üzerinden görülen kan tahlillerindeki kısaltmaların ne ölçtüğünü bilmek muayene görüşmesini kolaylaştırır; ancak tek başına sayısal değerlerle teşhis konulamaz.",
        rightsCheck:
          "Her laboratuvarın referans aralığı farklıdır ve bir değerin anlamı yaş, cinsiyet, şikâyet, kullanılan ilaçlar ve diğer sonuçlarla birlikte yalnızca hekim tarafından yorumlanabilir.",
        legalOrOfficialBasis: [
          "1219 sayılı Kanun — Tıbbi değerlendirme ve tedavi yetkisi yalnızca hekimlere aittir.",
          "e-Nabız (enabiz.gov.tr) — Resmî tahlil geçmişi ve referans aralıkları ekranı.",
          "Aile Sağlığı Merkezleri ve MHRS Dahiliye poliklinikleri — İlk tahlil değerlendirme kapısı.",
        ],
        safeSteps: [
          "e-Nabız çıktınızda yalnızca kırmızı/mavi işaretli satıra değil, önceki tahlillerinizle olan eğilime bakın.",
          "Sonuçları yorumlatmak için tahlili isteyen hekime veya Aile Hekiminize kontrol randevusu alın.",
          "Hekim görmeden kendi kendinize yüksek doz vitamin, demir veya bitkisel takviye başlamayın.",
          "Kullandığınız mevcut ilaçları ve son 2 haftadaki şikâyetlerinizi not edip muayeneye götürün.",
        ],
        commonMistakes: [
          "Tek bir hafif sapmaya bakarak panik yapmak veya internetten kendine hastalık tanısı koymak.",
          "Referans aralığında bile olsa devam eden ciddi şikâyetleri hekime anlatmaktan vazgeçmek.",
          "Hekim önerisi olmadan yüksek doz takviye/ilaç satın almak.",
        ],
        expertPrepChecklist: [
          "e-Nabız son tahlil PDF'i ve varsa 6–12 ay önceki sonuçlar",
          "Tahlil günü açlık/tokluk ve mevcut enfeksiyon (grip vb.) bilgisi",
          "Düzenli kullanılan ilaçlar ve vitamin takviyeleri listesi",
          "Halsizlik, çarpıntı, kilo değişimi gibi eşlik eden belirtiler",
        ],
        draftTemplateTitle: "Hekime Tahlil Soruları Hazırlık Listesi",
        draftTemplateBody:
          "HEKİME TAHLİL DEĞERLENDİRME SORULARIM\n\n1. Sonuçlarımda öncelikli takip gerektiren değer hangisi?\n2. Bu sonuç için ek bir tahlil veya ileri branş değerlendirmesi gerekir mi?\n3. Beslenme veya yaşam tarzı düzenlemesi yeterli mi, tıbbi tedavi gerekir mi?\n4. Kontrol tahlilini ne kadar süre sonra yaptırmalıyım?\n\nNot: Bu liste SağlıkAI üzerinden muayeneye hazırlık için oluşturulmuştur; tıbbi değerlendirmeyi yalnızca hekiminiz yapar.",
        relatedPostId: "kan-tahlili-4-terim",
        relatedReelId: "reel-doktora-4-bilgi",
      },
      {
        id: "mhrs-poliklinik-secimi",
        title: "Şikayete Göre Doğru Poliklinik & MHRS Ön Hazırlığı",
        shortChip: "Hangi poliklinik (MHRS)?",
        keywords: ["poliklinik", "mhrs", "randevu", "hangi bölüm", "hangi doktor", "dahiliye", "nöroloji", "ortopedi", "cildiye", "kbb"],
        situationSummary:
          "Birçok kişi şikâyeti için hangi branştan randevu alacağını bilemediği için gereksiz zaman kaybedebilir. İlk ve en güvenli yönlendirme noktası Aile Hekimidir.",
        rightsCheck:
          "Acil olmayan durumlarda Aile Hekimi veya İç Hastalıkları (Dahiliye) ilk değerlendirmeyi yapıp gerektiğinde üst branşa yönlendirir. Acil belirtiler varsa MHRS beklenmez, 112/Acil Servis esastır.",
        legalOrOfficialBasis: [
          "MHRS (mhrs.gov.tr / ALO 182) — Sağlık Bakanlığı resmî randevu ve yönlendirme sistemi.",
          "Aile Hekimliği Birimleri — Birinci basamak ön muayene ve sevk/yönlendirme noktası.",
        ],
        safeSteps: [
          "Önce acil alarm belirtisi (ani göğüs ağrısı, nefes darlığı, bayılma, felç bulgusu) olmadığından emin olun; varsa hemen 112'yi arayın.",
          "Şikâyetiniz genel veya birden fazla sistemi ilgilendiriyorsa önce Aile Hekiminize başvurun.",
          "MHRS uygulamasında 'Neyim Var?' resmî Sağlık Bakanlığı yönlendirme modülünden de yararlanabilirsiniz.",
          "Randevuya giderken şikâyet başlangıç tarihi ve ilaç listenizi hazır bulundurun.",
        ],
        commonMistakes: [
          "Acil belirtileri günler sonrasına alınan poliklinik randevusuna ertelemek.",
          "Birden fazla branştan gereksiz randevu alıp gitmemek.",
          "Önceki tetkikleri ve ilaç bilgilerini yanına almadan muayeneye gitmek.",
        ],
        expertPrepChecklist: [
          "Şikâyetin tam yeri, süresi ve şiddeti",
          "Varsa ateş, tansiyon veya şeker ölçüm günlüğü",
          "Düzenli kullanılan ilaçlar ve kronik hastalık geçmişi",
          "e-Nabız geçmiş görüntüleme/tahlil kayıtları",
        ],
        draftTemplateTitle: "MHRS Muayene Öncesi Kısa Şikâyet Özeti",
        draftTemplateBody:
          "MUAYENE ÖNCESİ KISA ÖZETİM\n\n- Ana şikâyetim: [Kısa tarif]\n- Ne zaman başladı: [Tarih / Süre]\n- Ne zaman artıyor / azalıyor: [Hareket, yemek, gece vb.]\n- Kullandığım ilaçlar & alerjilerim: [Liste]\n- Hekimime sormak istediğim ana soru: [Soru]",
        relatedPostId: "mhrs-poliklinik-rehberi",
        relatedReelId: "reel-acil-5-alarm",
      },
      {
        id: "cocuk-ates-hazirlik",
        title: "Çocuklarda Ateş & Çocuk Sağlığı Muayene Ön Hazırlığı",
        shortChip: "Çocuk ateşi & hekim notu",
        keywords: ["çocuk", "bebek", "ateş", "ateşi çıktı", "çocuk doktoru", "pediatri", "öksürük", "ishal", "kusma"],
        situationSummary:
          "Çocuklarda ateş aileleri en çok kaygılandıran durumlardandır. Ateşin derecesi kadar çocuğun genel görünümü, sıvı alımı ve yaşı değerlendirmede kritiktir.",
        rightsCheck:
          "SağlıkAI çocuklara ilaç veya doz önerisi yapamaz. Özellikle 3 aydan küçük bebeklerde ateş, havale, nefes güçlüğü, morarma, uyanmada zorluk veya hiç sıvı alamama durumlarında vakit kaybetmeden Acil Servise / 112'ye başvurulmalıdır.",
        legalOrOfficialBasis: [
          "Sağlık Bakanlığı Çocuk Sağlığı Bilgilendirme İlkeleri — Bebek ve çocuklarda acil başvuru kriterleri.",
          "112 Acil & Çocuk Sağlığı ve Hastalıkları (Pediatri) Poliklinikleri.",
        ],
        safeSteps: [
          "Ateşi güvenilir bir derece ile ölçün; ölçüm saatini ve değerini bir kâğıda not edin.",
          "Çocuğun sıvı alımını, idrar çıkışını, nefes hızını ve genel canlılığını gözlemleyip kaydedin.",
          "Odayı aşırı ısıtmayın, kalın örtülerle örtmeyin; sirke/alkol gibi riskli ev uygulamalarından kaçının.",
          "İlaç dozu ve tedavi için mutlaka çocuğun hekimine veya sağlık kuruluşuna başvurun; acil bulguda 112'yi arayın.",
        ],
        commonMistakes: [
          "Yaşına ve kilosuna uygun olmayan veya başka çocuğun ilacını hekime sormadan vermek.",
          "Buzlu su, kolonya veya sirke ile ateş düşürmeye çalışmak.",
          "3 aydan küçük bebekteki ateşi evde bekleyerek takip etmek.",
        ],
        expertPrepChecklist: [
          "Çocuğun tam yaşı ve güncel kilosu",
          "Saat saat ateş ölçümleri",
          "Eşlik eden belirtiler (döküntü, kusma, kulak ağrısı, öksürük, sıvı reddi)",
          "Son 24 saatte hekim önerisiyle verilen ilaçlar ve saatleri",
        ],
        draftTemplateTitle: "Çocuk Hekimi Muayene Takip Çizelgesi",
        draftTemplateBody:
          "ÇOCUK MUAYENE TAKİP NOTU\n\n- Yaş / Kilo: [YAŞ] / [KG]\n- Ateş Başlangıç Zamanı ve Ölçümler: [Saat: Derece]\n- Genel Durum / Sıvı Alımı / İdrar: [Normal / Azalmış]\n- Eşlik Eden Bulgular: [Öksürük / Kusma / Döküntü / Yok]\n- Bilinen Alerji / Kronik Durum: [Bilgi]",
        relatedPostId: "mhrs-poliklinik-rehberi",
        relatedReelId: "reel-acil-5-alarm",
        urgencyNote: "3 aydan küçük bebekte ateş, havale, nefes zorluğu veya bilinç değişikliğinde hemen 112 / Acil Servise başvurun.",
      },
      {
        id: "ilac-prospektus-etkilesim",
        title: "İlaç Prospektüsü ve Etkileşim Kontrol Hazırlığı",
        shortChip: "İlaç & prospektüs",
        keywords: ["ilaç", "prospektüs", "yan etki", "etkileşim", "antibiyotik", "ağrı kesici", "vitamin", "takviye", "eczacı"],
        situationSummary:
          "Birden fazla ilaç veya takviye kullanırken prospektüs okumak ve olası etkileşimleri eczacı/hekime sormak güvenli kullanımın temelidir.",
        rightsCheck:
          "SağlıkAI ilaç başlatma, doz değiştirme veya kesme tavsiyesi veremez. Tüm ilaç kararları reçeteyi yazan hekim ve eczacı kontrolünde alınmalıdır.",
        legalOrOfficialBasis: [
          "TİTCK (Türkiye İlaç ve Tıbbi Cihaz Kurumu) — Resmî Kullanma Talimatı (KT) kayıtları.",
          "Eczacılar ve Aile Hekimleri — İlaç etkileşimi ve kullanım sırası danışma mercileri.",
        ],
        safeSteps: [
          "Kutunun üzerindeki etken madde adını kontrol ederek aynı etken maddeyi iki farklı ilaçla almaktan kaçının.",
          "Kullanma talimatındaki 'Nasıl kullanılır' (aç/tok) ve 'Diğer ilaçlarla birlikte kullanımı' kısımlarını okuyun.",
          "Şiddetli döküntü, yüz/dudak şişmesi veya nefes darlığı gibi alerjik belirtilerde hemen 112'ye başvurun.",
          "İlaç yan etkisi şüphesinde ilacı tek başınıza kesmeden önce hekiminize veya eczacınıza danışın.",
        ],
        commonMistakes: [
          "Reçeteli ilacı 2 günde iyi hissedip hekime sormadan yarım bırakmak.",
          "Bitkisel ürünleri 'doğaldır, zararsızdır' diyerek düzenli ilaçlarla birlikte doktora bildirmeden içmek.",
          "İlaçları nemli banyo dolabında veya yüksek sıcakta saklamak.",
        ],
        expertPrepChecklist: [
          "Kullandığınız tüm reçeteli ilaçların adları ve dozları",
          "Aldığınız vitamin, mineral ve bitkisel takviyeler",
          "Varsa geçmiş ilaç alerjileri",
          "Yaşadığınız yan etkinin ilacı aldıktan kaç saat sonra başladığı",
        ],
        draftTemplateTitle: "Eczacı / Hekim İlaç Danışma Listesi",
        draftTemplateBody:
          "İLAÇ & ETKİLEŞİM DANIŞMA LİSTESİ\n\n- Yeni başlanan ilaç: [AD]\n- Düzenli kullandığım diğer ilaç/takviyeler: [LİSTE]\n- Sormak istediklerim:\n  1. Bu ilaçlar arasında zaman aralığı bırakmam gerekir mi?\n  2. Aç mı tok mu alınmalı, hangi yiyecek/içeceklerden kaçınılmalı?\n  3. Hangi yan etkide size veya acile hemen başvurmalıyım?",
        relatedPostId: "ilac-prospektusu-5-kural",
        relatedReelId: "reel-internetten-belirti-3-hata",
      },
      {
        id: "uyku-yorgunluk-hazirlik",
        title: "Uyku Hijyeni ve Sürekli Yorgunluk İçin Muayene Hazırlığı",
        shortChip: "Uyku & yorgunluk",
        keywords: ["uyku", "uykusuzluk", "yorgun", "halsizlik", "stres", "baş ağrısı", "horlama", "uyuyamıyorum"],
        situationSummary:
          "Uzun süren uyku düzensizliği ve sabah yorgunluğu; uyku alışkanlıklarından demir/tiroid dengesine veya uyku apnesine kadar farklı nedenlerden kaynaklanabilir.",
        rightsCheck:
          "Kalıcı halsizlik ve uyku bozukluğunda altta yatan fiziksel veya psikolojik nedenlerin ayrımı ancak hekim muayenesiyle yapılabilir; temel uyku hijyeni adımları ise günlük yaşamı destekler.",
        legalOrOfficialBasis: [
          "Aile Hekimliği ve Dahiliye — Halsizlik/yorgunluk için ilk değerlendirme basamağı.",
          "Göğüs Hastalıkları / Nöroloji Uyku Poliklinikleri — Şiddetli horlama ve nefes durması şüphesinde yetkili birimler.",
        ],
        safeSteps: [
          "7 gün boyunca yatış-kalkış saatlerinizi, kafein zamanını ve gece uyanma sayınızı kısa bir günlüğe yazın.",
          "Yatmadan 60 dakika önce parlak ekranı azaltın, odayı serin ve karanlık tutun, akşam geç kafeini sınırlayın.",
          "2 haftadan uzun süren yorgunluk, horlama veya gündüz uyuklaması için Aile Hekiminizden randevu alın.",
          "Hekim önermeden uyku ilacı veya rastgele takviye kullanmayın.",
        ],
        commonMistakes: [
          "Hafta sonu uyku saatini 4–5 saat kaydırarak biyolojik ritmi bozmak.",
          "Altta yatan olası tıbbi nedeni araştırmadan sadece enerji içeceği/kafeinle günü kurtarmak.",
          "Eş/yakın tarafından fark edilen uykuda nefes durmasını (apne şüphesi) önemsememek.",
        ],
        expertPrepChecklist: [
          "Son 1 haftalık uyku saatleri ve uyanma notları",
          "Günlük kafein/çay tüketim saati",
          "Horlama, ağız kuruluğu veya sabah baş ağrısı olup olmadığı",
          "Son 1 yılda yapılmış kan tahlilleri",
        ],
        draftTemplateTitle: "7 Günlük Uyku & Yorgunluk Hekim Özeti",
        draftTemplateBody:
          "UYKU & YORGUNLUK ÖN GÜNLÜĞÜ (Muayene Hazırlığı)\n\n- Ortalama yatış / kalkış saati: [SAAT] — [SAAT]\n- Gece uyanma sıklığı: [SAYI]\n- Sabah dinlenmiş uyanıyor muyum?: [Evet / Hayır]\n- Ne zamandır sürüyor?: [HAFTA / AY]\n- Hekimime sorum: Temel kan değerlendirmesi veya uyku polikliniği gerekir mi?",
        relatedPostId: "kan-tahlili-4-terim",
        relatedReelId: "reel-doktora-4-bilgi",
      },
      {
        id: "kronik-gebelik-takip",
        title: "Kronik Hastalık & Gebelik Takibi Muayene Organizasyonu",
        shortChip: "Kronik & gebelik takibi",
        keywords: ["kronik", "tansiyon", "şeker", "diyabet", "gebelik", "hamile", "takip", "rapor", "kontrol"],
        situationSummary:
          "Tansiyon, diyabet, tiroid veya gebelik gibi düzenli izlem gerektiren süreçlerde ölçüm günlüğü ve periyodik kontrol takvimi hekim kararını güçlendirir.",
        rightsCheck:
          "Kronik hastalık ilaç dozları ve gebelik takibi kesinlikle bireysel tıbbi takip gerektirir; hiçbir genel içerik kendi hekiminizin planının önüne geçemez.",
        legalOrOfficialBasis: [
          "T.C. Sağlık Bakanlığı Aile Hekimliği Gebe & Kronik Hastalık İzlem Programları.",
          "e-Nabız & MHRS — İlaç raporu, reçete ve düzenli kontrol takibi.",
        ],
        safeSteps: [
          "Evde tansiyon veya kan şekeri ölçüyorsanız tarih-saat-açlık durumuyla düzenli kayıt tutun.",
          "İlaç raporunuzun bitiş tarihini e-Nabız üzerinden en az 2 hafta önceden kontrol edin.",
          "Gebelikte yeni bir ilaç, bitki çayı veya takviye kullanmadan önce mutlaka kadın doğum hekiminize sorun.",
          "Olağandışı şişlik, şiddetli baş ağrısı, görme bulanıklığı veya kanamada beklemeden sağlık kuruluşuna başvurun.",
        ],
        commonMistakes: [
          "Tansiyon veya şeker birkaç gün normal çıkınca düzenli ilacı kendi başına kesmek.",
          "İlaç bittikten sonra son gün rapor yenilemeye çalışmak.",
          "Ölçüm kayıtlarını ezbere söyleyip saat/koşul bilgisini unutmak.",
        ],
        expertPrepChecklist: [
          "Son 2 haftalık ev ölçüm çizelgesi (tansiyon / şeker)",
          "e-Nabız ilaç raporu bitiş tarihi",
          "Mevcut tüm ilaç ve takviyeler",
          "Kontrol döneminde ortaya çıkan yeni belirtiler",
        ],
        draftTemplateTitle: "Düzenli Kontrol & İzlem Randevu Dosyası",
        draftTemplateBody:
          "KRONİK / GEBELİK KONTROL ÖZETİ\n\n- Takip Edilen Durum: [Tansiyon / Diyabet / Tiroid / Gebelik Haftası]\n- Son Ölçüm Aralığı: [Örn. Tansiyon 125/80]\n- İlaç Raporu Bitiş Tarihi: [TARİH]\n- Kontrol Sorularım:\n  1. Bir sonraki kontrol ve tahlil tarihim ne zaman?\n  2. Acil başvurmam gereken kırmızı bayrak belirtileri nelerdir?",
        relatedPostId: "ilac-prospektusu-5-kural",
        relatedReelId: "reel-doktora-4-bilgi",
      },
    ],
    relatedExistingTools: [
      {
        name: "FitnessAI",
        href: "/fitness-ai",
        reason: "Spora yeni başlayanlar için dengeli haftalık hareket düzenini incele.",
      },
      {
        name: "BeslenmeAI",
        href: "/beslenme-ai",
        reason: "Günlük pratik öğün planı fikirlerini gör (diyetisyen yerine geçmez).",
      },
      {
        name: "AI Sözlüğü",
        href: "/ai-sozlugu",
        reason: "Yapay zekâ araçlarının sınırlarını ve halüsinasyon riskini sade Türkçe öğren.",
      },
    ],
    seo: {
      title: "SağlıkAI — Tahlil Okuryazarlığı, MHRS Rehberi ve Sağlık Ön Araştırma Ajanı",
      description:
        "Kan tahlili terimleri, MHRS poliklinik seçimi, ilaç prospektüsü okuryazarlığı ve muayene hazırlığı için dikey 4:5 postlar, 9:16 Reels ve ön araştırma ajanı. Teşhis/tedavi yerine geçmez.",
      keywords: ["sağlık ai", "kan tahlili okuryazarlığı", "mhrs hangi bölüm", "sağlık ön araştırma", "112 acil"],
    },
    updatedAt: "2026-12-21",
  },
];
