import type { SocialAiChannel } from "./types";

export const SIMULASYON_CHANNELS: SocialAiChannel[] = [
  {
    slug: "simulasyon-ai",
    name: "SimülasyonAI",
    handle: "@simulasyon.ai",
    category: "3B Fizik, Kaza & Mühendislik",
    shortTagline: "Deprem, araç kazası, hidrolik pres ve sel fiziğini gözle gör",
    bio: "Sokakta her gün gördüğümüz ama 'bu nasıl oldu?' diye sorduğumuz olayları 3B fizikle masaya yatırıyoruz. Depremde bir apartman çökerken yanındaki neden ayakta kalır, 30 santim sel suyu arabayı nasıl sürükler, 500 tonluk pres taşı kaç saniyede kırar? Lafı dolandırmadan, gözle görülür şekilde anlatıyoruz.",
    monogram: "SM",
    accent: "#ef5f18",
    bgStart: "#1a1140",
    bgEnd: "#0c0822",
    avatarBg: "#261a66",
    verifiedLabel: "Üretir 3B Fizik Profili",
    planetId: "uretim",
    legalShield: {
      badge: "Eğitim & Fizik Anlatımı",
      shortBanner:
        "Buradaki 3B sahneler ve hesaplar, bir olayın fiziğini çıplak gözle görebilmek için hazırlandı; resmî bilirkişi, kaza tespit veya yapı denetim raporu değildir. Kendi eviniz ya da gerçek bir kaza dosyası için mutlaka lisanslı mühendislere ve yetkili kurumlara başvurun.",
      fullNotice:
        "SimülasyonAI'daki 3B görseller, kısa videolar ve fizik hesapları işin mekaniğini herkesin anlayacağı dilde göstermek için hazırlanır. Gerçek bir binanın depreme dayanıp dayanmayacağına ya da bir trafik kazasında kimin kusurlu olduğuna buradan karar verilmez; resmî bilirkişi raporu yerine geçmez. Somut durumlar için TMMOB'a kayıtlı inşaat ve makine mühendislerine, lisanslı yapı denetim kuruluşlarına ve yetkili resmî kurumlara başvurun.",
      consentLabel:
        "Buradaki yanıtların ve hesapların eğitim amaçlı fizik anlatımı olduğunu, resmî bilirkişi ya da yapı denetim raporu yerine geçmediğini okudum ve anladım.",
      authorityBasis:
        "Hesaplamalar klasik mekanik yasaları, TS 500 betonarme prensipleri ve TBDY-2018 deprem yönetmeliğinin temel kurallarına dayanır.",
      officialInstitutions: [
        {
          name: "AFAD",
          role: "Afet ve Deprem Bilgi Merkezi",
          contact: "afad.gov.tr",
          url: "https://www.afad.gov.tr",
        },
        {
          name: "TMMOB İnşaat Mühendisleri Odası",
          role: "Yapı Güvenliği ve Mühendislik",
          contact: "imo.org.tr",
          url: "https://www.imo.org.tr",
        },
        {
          name: "EGM Trafik Başkanlığı",
          role: "Trafik Güvenliği ve Kurallar",
          contact: "trafik.gov.tr",
          url: "https://www.trafik.gov.tr",
        },
        {
          name: "Çevre, Şehircilik ve İklim Değişikliği Bakanlığı",
          role: "Riskli Yapı ve Hasar Tespiti",
          contact: "csb.gov.tr",
          url: "https://csb.gov.tr",
        },
      ],
    },
    emergencyGuardrails: [
      {
        id: "sim-active-collapse-alert",
        severity: "critical",
        triggers: ["binam sallanıyor", "kolon çatladı", "çatırdama", "çökecek", "enkaz", "deprem oluyor", "sel bastı", "mahsur kaldım"],
        title: "ACİL DURUM: ÖNCE CAN GÜVENLİĞİ, HEMEN 112'Yİ ARAYIN",
        message:
          "Taşıyıcı kolonda yeni bir yarık gördüyseniz, binadan çatırdama geliyorsa ya da aktif bir deprem/sel içindeyseniz ekrandan yanıt aramayın. Hemen güvenli şekilde dışarı çıkıp 112'ye ve AFAD'a haber verin.",
        hotlines: [
          { label: "Acil Çağrı", value: "112" },
          { label: "AFAD", value: "afad.gov.tr", url: "https://www.afad.gov.tr" },
        ],
      },
      {
        id: "sim-forensic-deadline",
        severity: "deadline",
        triggers: ["bilirkişi", "kaza raporu", "sigorta itiraz", "değer kaybı", "karot testi", "riskli yapı"],
        title: "RESMÎ RAPOR HATIRLATMASI",
        message:
          "Sigorta itirazı, adli kaza kusur oranı veya binanızın karot raporu sadece lisanslı kuruluşlar ve resmî bilirkişiler tarafından verilir. Buradaki bilgiler sadece işin fizik tarafını anlamanıza yardım eder.",
        hotlines: [
          { label: "e-Devlet", value: "turkiye.gov.tr", url: "https://www.turkiye.gov.tr" },
          { label: "HukukAI", value: "uretir.com/hukuk-ai", url: "https://www.uretir.com/hukuk-ai" },
        ],
      },
    ],
    quickQuestions: [
      "Altı dükkan olan apartmanlar depremde neden 4 saniyede çöküyor?",
      "100 km/s ile 140 km/s arasında çarpışma şiddeti neden iki katına çıkıyor?",
      "Diz boyu bile olmayan 30 cm sel suyu arabayı gerçekten sürükler mi?",
      "500 tonluk hidrolik pres betonu, tuğlayı ve camı nasıl kırıyor?",
      "2027 model elektrikli araçlar kasis ve rampa testinde neden daha sert iniyor?",
      "1998 yönetmeliği ile yeni binalar arasındaki en büyük fark ne?",
    ],
    carousels: [
      {
        id: "deprem-yumusak-kat-5-fizik-gercegi",
        title: "Aynı Sokakta İki Bina: Biri 4 Saniyede Çökerken Öteki Neden Ayakta Kalır?",
        topicTag: "Deprem Fiziği",
        publishedLabel: "3B Mühendislik Notu",
        savesHint: "Ev bakarken aklında olsun",
        suggestedAgentPrompt: "Altı dükkan olan apartmanlar depremde neden 4 saniyede çöküyor?",
        caption:
          "Aynı sokakta, aynı zeminde duran iki apartmandan biri saniyeler içinde inerken yanındaki neredeyse çiziksiz çıkabiliyor. İşin aslı betonun renginde değil, alt kattaki kolonların yükü nasıl taşıdığında.",
        hashtags: ["#SimülasyonAI", "#DepremFiziği", "#YapıGüvenliği", "#ÜretirAI"],
        slides: [
          {
            kind: "cover",
            eyebrow: "3B Deprem Kıyası",
            headline: "Aynı depremde yan yana iki bina: Biri çökerken öteki neden ayakta kalır?",
            body: "Çoğu kişi suçun sadece depremin büyüklüğünde olduğunu sanır. Oysa asıl kırılma, alt katın yükü tek başına sırtlamaya çalışmasıyla başlar.",
            highlight: "Kaydır, 4 saniyede içeride tam olarak ne olduğunu gör.",
          },
          {
            kind: "fact",
            eyebrow: "01 · Altı Dükkan Tuzağı",
            headline: "Üst katlar duvarla doluyken zemin kat boşsa tüm sallantı alta biner",
            body: "Dükkan geniş görünsün diye zemin katın tavanı yüksek yapılır ve iç duvarlar konmaz. Deprem vurduğunda üstteki dört kat tek bir ağır blok gibi yana kayar; bütün yük alt kattaki birkaç ince kolona yığılır.",
            bullets: [
              "Kolon boyu 3 metreden 4.5 metreye çıktığında eğilmeye direnci yarıdan fazla düşer.",
              "Kırılma hep üst katta değil, zemin kolonlarının tam birleşim uçlarında patlar.",
            ],
          },
          {
            kind: "example",
            eyebrow: "02 · Perde Duvar Ne Yapar?",
            headline: "Betonarme perde duvar binayı yana yatmaktan kurtaran omurgadır",
            body: "Yeni yönetmeliğe göre iki yöne dengeli konan perde duvarlar, yatay deprem kuvvetinin büyük kısmını sırtlar. Bina esner ama yana devrilmez.",
            bullets: [
              "Kolon içindeki demir halkalar (etriye) uçlarda sık bağlanınca beton dışarı fırlamaz.",
            ],
          },
          {
            kind: "mistake",
            eyebrow: "03 · En Büyük Yanlış",
            headline: "Tadilatta 'şu duvarı ya da kolonu biraz tıraşlayalım' demek",
            body: "Zemin katta zayıflatılan tek bir taşıyıcı kolon, binanın dengesini bir tarafa kaydırır. Deprem geldiğinde bina düz sallanmaz, kendi ekseninde burkularak iner.",
          },
          {
            kind: "legal",
            eyebrow: "Gerçek Ölçüm Şart",
            headline: "Göz kararıyla bina sağlamlığı anlaşılmaz",
            body: "Buradaki anlatım işin mantığını görmeniz içindir. Oturduğunuz binanın gerçek durumunu sadece lisanslı kuruluşların alacağı karot ve statik rapor gösterir.",
          },
        ],
      },
      {
        id: "100-vs-140-kmh-carpisma-fizigi",
        title: "100 Yerine 140'la Gitmek: Hız %40 Artınca Çarpma Neden 2 Katına Çıkar?",
        topicTag: "Araç & Kaza Fiziği",
        publishedLabel: "3B Çarpışma Testi",
        savesHint: "Uzun yoldan önce göz at",
        suggestedAgentPrompt: "100 km/s ile 140 km/s arasında çarpışma şiddeti neden iki katına çıkıyor?",
        caption:
          "Otoyolda ibre 100'den 140'a çıkınca insan 'altı üstü biraz hızlandım' der. Ama fizik öyle işlemiyor: hız %40 arttığında arabadaki çarpışma enerjisi neredeyse iki katına fırlıyor.",
        hashtags: ["#SimülasyonAI", "#TrafikFiziği", "#ArabaAI", "#ÜretirAI"],
        slides: [
          {
            kind: "cover",
            eyebrow: "3B Kaza Fiziği",
            headline: "100 yerine 140'la giderken çarpışma %40 değil, %96 daha sert olur",
            body: "İnsan beyni hızı düz çizgi gibi hisseder ama hareket enerjisi hızın karesiyle büyür.",
            highlight: "Kaydır, 140 km/s'nin kaçıncı kattan düşmeye denk geldiğini gör.",
          },
          {
            kind: "fact",
            eyebrow: "01 · 25. Kattan Düşmek",
            headline: "140 km/s ile duvara vurmak, 25 katlı binadan düşmekle aynı enerji",
            body: "1.6 tonluk bir otomobil 100 km/s hızda 617 kilojul enerji taşır. Hız 140'a çıktığı an bu yük 1.210 kilojule fırlar.",
            bullets: [
              "100 km/s: Yaklaşık 13. kattan (39 metre) serbest düşüş",
              "140 km/s: Yaklaşık 25. kattan (77 metre) serbest düşüş",
            ],
          },
          {
            kind: "example",
            eyebrow: "02 · Göz Kırpma Mesafesi",
            headline: "Frene basana kadar geçen 1 saniyede 8 araba boyu yol gidersin",
            body: "Önünde bir tehlike görüp ayağını frene götürmen ortalama bir saniye sürer. 140'la giderken sadece o bir saniyede 39 metre kayarsın; asfalt ıslaksa tam durman 150 metreyi geçer.",
          },
          {
            kind: "checklist",
            eyebrow: "03 · Kaput Neden Hemen Katlanır?",
            headline: "Arabanın önü bilerek ezilir ki darbeyi sen değil metal yesin",
            body: "Eski sert arabalar daha güvenli sanılır ama tam tersi. Yeni araçların ön şasisi akordeon gibi katlanıp durma süresini uzatır; böylece içerdeki yolcuya binen G kuvveti beş kat azalır.",
          },
          {
            kind: "legal",
            eyebrow: "Yol Güvenliği Notu",
            headline: "Sayılar işin ciddiyetini görmek içindir",
            body: "Hız sınırları ve takip mesafesi kağıt üstünde kural değil, fiziksel durma mesafesidir. Gerçek kaza dosyalarında yetkili merci EGM Trafik ve adli bilirkişilerdir.",
          },
        ],
      },
      {
        id: "30-cm-sel-suyu-arac-surukleme",
        title: "Diz Boyu Bile Değil: 30 cm Sel Suyu 1.6 Tonluk Arabayı Nasıl Yüzdürür?",
        topicTag: "Sel & Su Fiziği",
        publishedLabel: "Sıvı Fiziği Notu",
        savesHint: "Sağanak günlerde hatırla",
        suggestedAgentPrompt: "Diz boyu bile olmayan 30 cm sel suyu arabayı gerçekten sürükler mi?",
        caption:
          "Sağanakta alt geçitteki su tekerin yarısına bile gelmiyor diye gaza basıp giren çok oluyor. Oysa araba suyun içinde tekerlekli bir tekne gibi davranır.",
        hashtags: ["#SimülasyonAI", "#SelGüvenliği", "#SuFiziği", "#ÜretirAI"],
        slides: [
          {
            kind: "cover",
            eyebrow: "3B Sıvı Fiziği",
            headline: "30 santim akan su, 1.6 tonluk otomobili kaldırıp yan çevirebilir",
            body: "Dışarıdan bakınca 'su daha tampona bile gelmemiş' dersin. Ama lastik asfalttan milim koptuğu an oyunun kuralları değişir.",
          },
          {
            kind: "fact",
            eyebrow: "01 · Hava Dolu Tekne Etkisi",
            headline: "Otomobilin içi hava doludur; su altına girdiği an ağırlığı hafifler",
            body: "Kabin contaları bir süre suyu içeri almaz. Bu da aracın suyun içinde dev bir şamandıra gibi yüzmesine yol açar; lastiklerin yere basan ağırlığı saniyeler içinde erir.",
          },
          {
            kind: "mistake",
            eyebrow: "02 · 'Benim Araba Ağır / 4x4' Hatası",
            headline: "Lastik yere basmıyorsa 4x4 çekişin de hiçbir anlamı kalmaz",
            body: "Ağır SUV'ların alt yüzeyi daha geniştir, bu yüzden su onlara da çok güçlü kaldırma uygular. 60 santim hızlı akan suda çoğu arazi aracı bile akıntıyla sürüklenir.",
          },
          {
            kind: "checklist",
            eyebrow: "03 · Aklında Tutacağın 3 Rakam",
            headline: "15 cm insanı, 30 cm otomobili, 60 cm SUV'u sürükler",
            body: "Yol çizgileri ve kaldırım taşları su altında kaybolduysa orada açık rögar ya da gizli çukur olabilir.",
            bullets: [
              "Araç suda stop ederse tekrar marşa basma; motor suyu çekip kilitlenir.",
              "Su yükselmeye devam ediyorsa eşyayı bırakıp yüksek yere çık.",
            ],
          },
          {
            kind: "legal",
            eyebrow: "AFAD Altın Kuralı",
            headline: "Dibini görmediğin akan suya asla girme",
            body: "Sel sırasında tehlike altındaysanız beklemeden 112'yi arayın ve AFAD yönlendirmelerine uyun.",
          },
        ],
      },
    ],
    reels: [
      {
        id: "reel-1000-ton-hidrolik-pres",
        title: "500 Tonluk Hidrolik Pres vs Beton ve Temperli Cam: Neden Patlayarak Kırılır?",
        topicTag: "Hidrolik Pres",
        durationLabel: "24 sn · 9:16 Dikey",
        hookLine: "Presin üzerinde '500 ton' yazması yetmez; betonu kıran asıl şey yüzey alanıdır.",
        suggestedAgentPrompt: "500 tonluk hidrolik pres betonu, tuğlayı ve camı nasıl kırıyor?",
        caption: "Aynı hidrolik pres altında tuğla, beton ve temperli camın kırılma anı. Aşağıdaki hesaplayıcıda kendi tonajını ve temas alanını deneyebilirsin.",
        hashtags: ["#SimülasyonAI", "#HidrolikPres", "#MalzemeFiziği", "#3BFizik"],
        scenes: [
          {
            durationSec: 4,
            badge: "01 · TEMAS ANI",
            headline: "500 Tonluk Piston Beton Bloğa İniyor",
            subline: "Yüzeydeki basınç 25 MPa'ı geçtiği an iç çatlaklar başlıyor.",
            captionText: "Hidrolik pres altında beton neden yavaşça ezilmez de birden patlar?",
            callout: "P = F / A",
            emphasis: "hook",
          },
          {
            durationSec: 5,
            badge: "02 · 3× AĞIR ÇEKİM",
            headline: "Beton Yukarıdan Basınca Dayanır Ama Yana Açılmaya Dayanamaz",
            subline: "Piston yukarıdan sıkıştırdıkça blok yanlara şişmek ister ve 45 derecelik kırık hattı açılır.",
            captionText: "İçindeki agregalar yerinden koptuğu an bütün blok bir anda dağılır.",
            callout: "30 MPa Sınır",
            emphasis: "fact",
          },
          {
            durationSec: 5,
            badge: "03 · CAM VE ÇELİK FARKI",
            headline: "Cam Bin Parçaya Dağılır, Çelik Önce Eğilir",
            subline: "Temperli camda iç gerilim biriktiği için tek çatlak tüm bloğu kuma çevirir; çelik ise enerjiyi bükülerek yutar.",
            captionText: "Sert olmak her zaman kırılmaz olmak demek değildir.",
            emphasis: "step",
          },
          {
            durationSec: 5,
            badge: "04 · ASIL PÜF NOKTASI",
            headline: "Aynı Kuvvet, Küçük Uçta 5 Kat Daha Yıkıcıdır",
            subline: "500 tonu geniş tablaya yaymakla küçük bir bloğa toplamak arasında dağlar kadar basınç farkı vardır.",
            captionText: "Mühendislikte tonajdan çok santimetrekareye binen gerilme konuşur.",
            emphasis: "fact",
          },
          {
            durationSec: 5,
            badge: "05 · KENDİN DENE",
            headline: "Aşağıdaki Laboratuvarda Tonajı ve Alanı Değiştir",
            subline: "Tuğla, beton, cam ve çeliğin nerede kırıldığını anında gör.",
            captionText: "Eğitim amaçlı 3B malzeme fiziği deneyi.",
            emphasis: "legal",
          },
        ],
      },
      {
        id: "reel-deprem-yonetmeligi-duellosu",
        title: "7.8 Deprem Testi: Altı Dükkan Eski Bina vs Perde Duvarlı Yeni Bina",
        topicTag: "Deprem Kıyası",
        durationLabel: "28 sn · 9:16 Dikey",
        hookLine: "Aynı 7.8 sallantıda yan yana iki bina: Soldaki 4 saniyede iniyor, sağdaki neden duruyor?",
        suggestedAgentPrompt: "1998 yönetmeliği ile yeni binalar arasındaki en büyük fark ne?",
        caption: "Aynı zeminde biri yumuşak katlı eski yapı, diğeri perde duvarlı yeni yapı. Farkı gözünle gör.",
        hashtags: ["#SimülasyonAI", "#DepremTesti", "#İnşaatAI", "#ÜretirAI"],
        scenes: [
          {
            durationSec: 5,
            badge: "01 · İLK SARSINTI",
            headline: "İki Bina da Aynı Zemin İvmesiyle Sallanıyor",
            subline: "Önce dikey P dalgası, hemen ardından yatay S dalgası vuruyor.",
            captionText: "Aynı mahallede bir bina yıkılırken yanındaki neden ayakta kalır?",
            callout: "0.65g İvme",
            emphasis: "hook",
          },
          {
            durationSec: 6,
            badge: "02 · 4. SANİYE",
            headline: "Soldaki Bina: Zemin Kolonları Yana Dayanamayıp Kırılıyor",
            subline: "Alt kat boş ve yüksek olduğu için üstteki üç kat aşağı oturuyor.",
            captionText: "Yumuşak kat denilen şey tam olarak bu: tüm yük ince zemin kolonlarında birikir.",
            emphasis: "warning",
          },
          {
            durationSec: 6,
            badge: "03 · SAĞDAKİ BİNA",
            headline: "Perde Duvarlar Yana Kaymayı Tutuyor",
            subline: "Bina sallanıyor ama kolon başları kesilmeden yükü zemine aktarıyor.",
            captionText: "Perde duvar ve sık etriye, yapının omurgası gibi çalışır.",
            emphasis: "fact",
          },
          {
            durationSec: 5,
            badge: "04 · EV BAKARKEN SOR",
            headline: "Yapım Yılı, Perde Duvar ve Zemin Katı Kontrol Et",
            subline: "Dış cephe boyasına değil, taşıyıcı sisteme ve resmî statik projeye bak.",
            captionText: "Sağlam bina dışarıdan değil, taşıyıcı iskeletinden anlaşılır.",
            emphasis: "step",
          },
          {
            durationSec: 6,
            badge: "05 · HATIRLATMA",
            headline: "Kesin Karar Sadece Lisanslı Karot Raporuyla Verilir",
            subline: "Buradaki 3B sahne eğitim içindir; binanız için yetkili kuruluşlara başvurun.",
            captionText: "Aklınızdaki soruyu sayfadaki SimülasyonAI ajanına yazabilirsiniz.",
            emphasis: "legal",
          },
        ],
      },
      {
        id: "reel-2027-arac-mega-rampa",
        title: "2027 Elektrikli Sedan 135 km/s Rampa & Bariyer Testi",
        topicTag: "2027 Araç Testi",
        durationLabel: "22 sn · 9:16 Dikey",
        hookLine: "Tabanında yarım ton batarya taşıyan 2027 bir sedan 135'le rampadan inerse ne olur?",
        suggestedAgentPrompt: "2027 model elektrikli araçlar kasis ve rampa testinde neden daha sert iniyor?",
        caption: "Yeni nesil elektrikli araçlar yere çok iyi tutunur ama ekstra batarya ağırlığı sert inişlerde ve bariyer çarpışmasında şasiye çok daha büyük yük bindirir.",
        hashtags: ["#SimülasyonAI", "#2027Araçlar", "#RampaTesti", "#ArabaAI"],
        scenes: [
          {
            durationSec: 4,
            badge: "01 · KALKIŞ",
            headline: "135 km/s Hızla 16 Derece Çelik Rampadan Çıkış",
            subline: "Tabandaki 450 kg batarya aracı klasik sedanlardan daha ağır yapar.",
            captionText: "Elektrikli araçlar virajda çok dengeli ama iş sert darbeye gelince kütle konuşur.",
            callout: "1.12 MJ",
            emphasis: "hook",
          },
          {
            durationSec: 5,
            badge: "02 · HAVADA",
            headline: "Yerçekimi Her Aracı Aynı Çeker Ama İniş Yükü Kütleyle Büyür",
            subline: "İki tona yaklaşan gövde asfalta indiğinde amortisörlere statik ağırlığın 5 katı yük biner.",
            captionText: "Süspansiyon salıncağı ve lastik yanağı en çok bu saniyede zorlanır.",
            emphasis: "fact",
          },
          {
            durationSec: 5,
            badge: "03 · BARİYER",
            headline: "Aynı Hızda %30 Daha Ağır Araç = %30 Daha Sert Çarpışma",
            subline: "Bariyere aktarılan momentum yükseldiği için yol korkulukları da yeniden test ediliyor.",
            captionText: "Ağırlık arttıkça durdurmak için gereken enerji de aynı oranda artar.",
            emphasis: "warning",
          },
          {
            durationSec: 4,
            badge: "04 · KABİN KORUMASI",
            headline: "Ön Şasi Akordeon Gibi Katlanıp Kabini Korur",
            subline: "Modern 2027 şasiler darbeyi 65 santimlik ön bölgede sönümlemek üzere tasarlanır.",
            captionText: "Dışarısı dağılırken içerdeki yaşam alanı sağlam kalmalıdır.",
            emphasis: "step",
          },
          {
            durationSec: 4,
            badge: "05 · HESAPLA",
            headline: "Kendi Hızını ve Araç Ağırlığını Aşağıda Test Et",
            subline: "Eğitim amaçlı 3B araç fiziği simülasyonudur.",
            captionText: "Trafikte her zaman hız sınırlarına ve takip mesafesine uyun.",
            emphasis: "legal",
          },
        ],
      },
    ],
    playbooks: [
      {
        id: "sim-soft-story-earthquake",
        title: "Depremde Yumuşak Kat (Altı Dükkan Bina) ve Yeni Yönetmelik Farkı",
        shortChip: "Deprem & Yumuşak Kat",
        keywords: ["deprem", "yumuşak kat", "kolon", "yıkım", "bina yıkılması", "1998", "2018", "2026", "perde duvar", "etriye", "çökme", "dükkan"],
        situationSummary:
          "Depremde bir apartmanın saniyeler içinde çökmesinin en sık görülen sebebi yumuşak kat sorunudur. Üst katlarda odaları ayıran tuğla duvarlar binayı diri tutarken, zemin kat dükkan için yüksek ve boş bırakıldığında bütün yatay sarsıntı alt kattaki birkaç ince kolona yüklenir.",
        rightsCheck:
          "6306 sayılı Kanun'a göre bir apartmanda tek bir daire sahibi bile lisanslı kuruluşa başvurup riskli yapı tespiti isteyebilir. Buradaki açıklama işin fiziğini anlamanız içindir; evinizin gerçek dayanımı sadece karot ve statik incelemeyle belli olur.",
        legalOrOfficialBasis: [
          "TBDY-2018 (Türkiye Bina Deprem Yönetmeliği) — B2 Yumuşak Kat ve Perde Duvar Kuralları",
          "6306 Sayılı Afet Riski Altındaki Alanların Dönüştürülmesi Kanunu",
          "TS 500 Betonarme Tasarım Standartları",
        ],
        safeSteps: [
          "Belediye arşivinden binanın ruhsat yılını ve statik projesini kontrol edin (1998 öncesi, 2007 ve 2018 sonrası kurallar çok farklıdır).",
          "Alt kattaki dükkanda duvar kaldırıldığı veya kolona müdahale edildiği şüphesi varsa belediye imar müdürlüğüne yazılı bildirim yapın.",
          "Bakanlık lisanslı bir yapı denetim veya performans analizi firmasından resmî karot ve röntgen incelemesi alın.",
        ],
        commonMistakes: [
          "Yeni boyanmış dış cepheye bakıp binayı yeni ve sağlam sanmak.",
          "Sıva üzerindeki kılcal çiziklerle taşıyıcı kolondaki 45 derecelik derin çatlağı bir tutmak.",
          "Bilimsel rapor yerine kulaktan dolma yorumlarla karar vermek.",
        ],
        expertPrepChecklist: [
          "Binanın ruhsat ve yapım yılı",
          "Zemin kat yüksekliği ve dükkanda kolon düzeni",
          "Bodrum katta su sızıntısı veya demirlerde paslanma olup olmadığı",
          "AFAD haritasında mahallenin zemin ivme değeri",
        ],
        draftTemplateTitle: "Belediye / Lisanslı Kuruluş Yapı İnceleme Dilekçe Taslağı",
        draftTemplateBody:
          "Konu: Yapı Taşıyıcı Sistem Kontrolü Talebi\n\n[İl / İlçe / Mahalle / Ada-Parsel] adresindeki [yapım yılı] tarihli binamızda zemin kat kolonları ve genel deprem dayanımı hakkında teknik inceleme yapılmasını istiyoruz. Statik proje arşiv kaydı ve lisanslı performans analizi süreci konusunda bilgi rica ederim.",
        relatedPostId: "deprem-yumusak-kat-5-fizik-gercegi",
        relatedReelId: "reel-deprem-yonetmeligi-duellosu",
      },
      {
        id: "sim-vehicle-crash-physics",
        title: "Araç Çarpışma Enerjisi, Fren Mesafesi ve 2027 Güvenlik Fiziği",
        shortChip: "Araç Kaza Fiziği",
        keywords: ["kaza", "çarpışma", "hız", "fren", "mesafe", "kinetik enerji", "araba", "bariyer", "abs", "140", "100"],
        situationSummary:
          "Arabanın hızı 100'den 140'a çıktığında sadece %40 hızlanmış gibi hissedersin ama çarpışma enerjisi hızın karesiyle büyüdüğü için neredeyse iki katına çıkar. Üstelik ıslak asfaltta durma mesafen bir buçuk futbol sahasını aşabilir.",
        rightsCheck:
          "Gerçek bir trafik kazasında kusur dağılımı ve araç değer kaybı kaza tespit tutanağı, Tramer kayıtları ve resmî eksper incelemesiyle belirlenir. Fizik hesabı sadece olayın hız ve mesafe boyutunu gözünde canlandırmana yardım eder.",
        legalOrOfficialBasis: [
          "2918 Sayılı Karayolları Trafik Kanunu — Hız Sınırları ve Takip Mesafesi",
          "Euro NCAP Önden ve Yandan Çarpışma Enerji Emilim Testleri",
          "Klasik Mekanik: Kinetik Enerji (E = ½mv²) ve Fren Mesafesi (d = v² / 2μg)",
        ],
        safeSteps: [
          "Yağmurlu havada takip mesafeni en az iki katına çıkar; ıslak asfaltta lastik tutunması yarıya yakın düşer.",
          "Lastik diş derinliğini 3 milimetrenin altına düşürmeden değiştir; eski sert lastik kuru yolda bile freni uzatır.",
          "Kaza sonrası maddi hasar veya değer kaybı sürecin varsa olay yerini geniş açıdan fotoğraflayıp HukukAI ve TrafikAI rehberlerine göz at.",
        ],
        commonMistakes: [
          "ABS fren sisteminin ıslak ya da buzlu yolda arabayı anında zınk diye durduracağını sanmak (ABS tekerin kilitlenmesini önler, kayganlığı yok etmez).",
          "Yüksek hızda önündeki araca tampon mesafesinde yaklaşmak.",
        ],
        expertPrepChecklist: [
          "Araç ağırlığı (kg) ve yolun kuru/ıslak/buzlu olması",
          "Tahmini ilk hız (km/s) ve varsa asfalttaki fren izi uzunluğu",
          "Araç kamerası kaydı veya tutanak krokisi",
        ],
        draftTemplateTitle: "Kişisel Kaza Fizik Notu",
        draftTemplateBody:
          "Ön Fizik Notu:\n- Araç Ağırlığı: [1600] kg | Tahmini Hız: [100] km/s\n- Zemin: [Kuru / Islak Asfalt]\n- Not: Bu hesap sadece olayın enerji ve fren mesafesini görmek içindir; resmî bilirkişi veya sigorta raporu yerine geçmez.",
        relatedPostId: "100-vs-140-kmh-carpisma-fizigi",
        relatedReelId: "reel-2027-arac-mega-rampa",
      },
      {
        id: "sim-hydraulic-press-materials",
        title: "Hidrolik Pres (100–1000 Ton) ve Malzeme Kırılma Basıncı (MPa)",
        shortChip: "Hidrolik Pres & MPa",
        keywords: ["pres", "hidrolik", "ton", "ezme", "mpa", "basınç", "cam", "beton", "çelik", "tuğla", "kırılma", "elmas"],
        situationSummary:
          "Presin üzerinde 500 ton yazması tek başına bir şey anlatmaz. O ağırlığı geniş bir masaya yayarsan beton bile zor kırılır; ama küçük bir alana toplarsan (basınç = kuvvet / alan) beton da temperli cam da saniyeler içinde dağılır.",
        rightsCheck:
          "Gerçek hidrolik pres deneylerinde kırılan taş, cam veya rulman parçaları mermi hızıyla fırlayabilir. Koruyucu kafes ve iş güvenliği önlemleri olmadan evde veya atölyede denenmemelidir.",
        legalOrOfficialBasis: [
          "Pascal Basınç Yasası (σ = F / A) ve Malzeme Mukavemet Tabloları",
          "Ortalama Basınç Dayanımları: Kırmızı Tuğla ~15 MPa, C30 Beton ~30 MPa, Temperli Cam ~140 MPa, Yapısal Çelik ~235 MPa",
        ],
        safeSteps: [
          "Aşağıdaki Hidrolik Pres sekmesinde tonajı ve temas alanını kaydırarak hangi malzemenin nerede kırıldığını canlı gör.",
          "Gevrek malzemelerin (cam, beton, seramik) birden patladığını, sünek metallerin (çelik, alüminyum) ise önce büküldüğünü karşılaştır.",
        ],
        commonMistakes: [
          "Tonaj ile basıncı (MPa) aynı şey sanmak.",
          "Elmasın çok sert olmasını 'hiç kırılmaz' diye yorumlamak; elmas çizilmez ama sert darbede çatlayabilir.",
        ],
        expertPrepChecklist: [
          "Pres kuvveti (1 Ton ≈ 9.81 kN)",
          "Numunenin üst temas alanı (cm²)",
          "Malzemenin gevrek mi sünek mi olduğu",
        ],
        draftTemplateTitle: "Hidrolik Pres Deney Kartı",
        draftTemplateBody:
          "Simülasyon Parametreleri:\n- Kuvvet: [500] Ton (~4.905 kN)\n- Temas Alanı: [250] cm²\n- Basınç: ~196 MPa\n- Beklenen Sonuç: Tuğla, C30 beton ve temperli cam kırılır; yapısal çelik dayanım sınırına yaklaşır.",
        relatedReelId: "reel-1000-ton-hidrolik-pres",
      },
      {
        id: "sim-flood-buoyancy",
        title: "30 cm Sel Suyu ve Otomobilin Sürüklenme Fiziği",
        shortChip: "Sel & Su Fiziği",
        keywords: ["sel", "su", "baraj", "sürüklenme", "arşimed", "yağmur", "taşkın", "dere", "yüzme", "akıntı"],
        situationSummary:
          "Alt geçitteki su tekerin yarısına bile gelmiyor diye giren çok sürücü olur. Oysa otomobilin içi hava dolu kapalı bir tekne gibidir; su 30 santimi geçtiği an araba hafifler, lastik asfalttan kopar ve akıntı aracı yan çevirir.",
        rightsCheck:
          "AFAD ve Meteoroloji sağanak uyarısı yaptığında alt geçitlere ve dere kenarlarına araçla girmemek can güvenliği açısından hayati kuraldır.",
        legalOrOfficialBasis: [
          "Arşimed Kaldırma Kuvveti (F = ρ · g · V) ve Su Akış Sürükleme Hesabı",
          "AFAD Sel Güvenliği Eşikleri: 15 cm yaya, 30 cm binek araç, 60 cm SUV",
        ],
        safeSteps: [
          "Yol çizgileri suyun altında görünmüyorsa o yola hiç girmeden geri dön.",
          "Aracın suda stop ederse tekrar marş basma; su motora dolup pistonları kırar. Hemen yüksek bir noktaya çıkıp 112'yi ara.",
        ],
        commonMistakes: [
          "Üstü durgun görünen suyun altında hızlı akıntı veya açılmış rögar kapağı olmayacağını varsaymak.",
          "4x4 çekişe ya da arabanın ağırlığına güvenip suya girmek.",
        ],
        expertPrepChecklist: [
          "Su yüksekliği (cm) ve akış hızı",
          "Aracın yerden yüksekliği ve ağırlığı",
        ],
        draftTemplateTitle: "Sel Anında Hızlı Güvenlik Notu",
        draftTemplateBody:
          "Akılda Kalacak 3 Eşik:\n- 15 cm akan su: İnsanı dengeden düşürür.\n- 30 cm akan su: Binek otomobili sürükleyebilir.\n- 60 cm akan su: SUV ve kamyoneti bile yüzdürebilir.\n- Acil durumda: 112.",
        relatedPostId: "30-cm-sel-suyu-arac-surukleme",
      },
      {
        id: "sim-industrial-structural",
        title: "İstinat Duvarı, Köprü Rezonansı ve Şantiye Çökme Mekaniği",
        shortChip: "Köprü & İstinat Fiziği",
        keywords: ["köprü", "istinat", "heyelan", "vinç", "çatı", "kar yükü", "patlama", "şok dalgası", "yıkım topu"],
        situationSummary:
          "İstinat duvarlarının çoğu toprağın ağırlığından değil, arkada biriken yağmur suyunun tahliye deliklerinden akamayıp dev bir su basıncı oluşturmasından devrilir. Geniş çelik çatılar ve köprülerde ise aşırı yük veya yorulan tek bir bağlantı noktası zincirleme çökmeyi başlatır.",
        rightsCheck:
          "Şantiye, fabrika çatısı ve istinat duvarları 6331 sayılı İş Sağlığı ve Güvenliği Kanunu gereği yetkili mühendislerin denetimine tabidir.",
        legalOrOfficialBasis: [
          "TS 498 Yapı Yükleri Standardı (Kar, Rüzgar ve Hareketli Yükler)",
          "Geoteknik Drenaj ve Yanal Toprak/Su Basıncı Kuralları",
        ],
        safeSteps: [
          "Bahçe veya yol kenarındaki istinat duvarında dışa bombe, yeni çatlak ya da tıkalı su tahliye delikleri görüyorsanız belediyeye ve inşaat mühendisine bildirin.",
          "Geniş fabrika/depo çatılarında yoğun yağmur ve kar öncesi gider süzgeçlerini mutlaka temizletin.",
        ],
        commonMistakes: [
          "İstinat duvarının arkasına çakıl drenaj ve tahliye borusu koymadan doğrudan killi toprak doldurmak.",
        ],
        expertPrepChecklist: [
          "Yapı tipi (istinat duvarı, çelik çatı, köprü, depo rafı)",
          "Gözlenen eğilme, çatlak veya su birikmesi",
        ],
        draftTemplateTitle: "Yapısal Gözlem Bilgi Notu",
        draftTemplateBody:
          "Gözlem Özeti:\n- Yapı: [İstinat Duvarı / Çelik Çatı / Raf Sistemi]\n- Durum: [Eğilme / Tıkalı Drenaj / Aşırı Yük]\n- Yapılacak: Yetkili inşaat veya geoteknik mühendisi tarafından yerinde kontrol.",
      },
      {
        id: "sim-ramp-suspension-ev",
        title: "2027 Elektrikli Araçlar: Mega Rampa, Kasis Darbesi ve Süspansiyon Fiziği",
        shortChip: "2027 Rampa & Kasis",
        keywords: ["rampa", "kasis", "çukur", "süspansiyon", "salıncak", "batarya", "elektrikli", "2027", "yay", "amortisör", "atlayış"],
        situationSummary:
          "2027 model elektrikli araçların tabanında 400–550 kiloluk batarya paketi bulunur. Bu ağırlık aracı virajda yere yapıştırır ama yüksek hızla bir kasise ya da çukura girdiğinde amortisör ve salıncaklara normal ağırlığın 4–6 katı sert darbe bindirir.",
        rightsCheck:
          "Yol kusuru veya işaretsiz kasis yüzünden araçta hasar oluşursa olay yerinin fotoğrafı ve trafik tutanağı olmadan hukuki süreç yürütmek çok zordur.",
        legalOrOfficialBasis: [
          "Yay ve Amortisör Sönümleme Fiziği (F = -kx - cv)",
          "Karayolları Hız Kesici Kasis İşaretleme Standartları",
        ],
        safeSteps: [
          "Kasise yaklaşırken freni kasisten hemen önce bırak. Fren basılıyken ön amortisörler zaten dibe çökmüş olur, darbe doğrudan şasiye vurur.",
          "Elektrikli araçta alt muhafaza sert bir yere sürttüyse serviste batarya alt koruma kontrolü yaptır.",
        ],
        commonMistakes: [
          "Kasisin tam üzerinden frene basarak geçmek.",
          "Lastik havasını katalog değerinden çok düşük veya yüksek bırakmak.",
        ],
        expertPrepChecklist: [
          "Araç ağırlığı ve lastik yanak ölçüsü",
          "Darbe sonrası direksiyon çekmesi, ses veya alt koruma izi",
        ],
        draftTemplateTitle: "Süspansiyon & Alt Koruma Servis Notu",
        draftTemplateBody:
          "Kontrol Listesi:\n- Olay: Yüksek hızda kasis / çukur darbesi\n- Bakılacak Yerler: Ön salıncak burçları, amortisör kulesi, jant balansı ve batarya alt koruma plakası.",
        relatedReelId: "reel-2027-arac-mega-rampa",
      },
    ],
    relatedExistingTools: [
      {
        name: "ArabaAI",
        href: "/araba-ai",
        reason: "Sıfır araç fiyatları, 2027 modeller ve ikinci el piyasa kıyaslaması.",
      },
      {
        name: "İnşaatAI",
        href: "/insaat-ai",
        reason: "Beton, demir, inşaat maliyeti ve yapı rehberleri.",
      },
      {
        name: "TrafikAI",
        href: "/trafik-ai",
        reason: "Trafik kuralları, takip mesafesi ve sürüş güvenliği.",
      },
      {
        name: "MimarAI",
        href: "/mimar-ai",
        reason: "Mimari yapı kurgusu ve mekân tasarımı rehberleri.",
      },
      {
        name: "HukukAI",
        href: "/hukuk-ai",
        reason: "Kaza sonrası değer kaybı, sigorta ve haklar konusunda ön bilgi.",
      },
    ],
    seo: {
      title: "SimülasyonAI · Deprem, Araç Kazası, Hidrolik Pres ve Sel Fiziği 3B Analizleri",
      description:
        "Depremde yumuşak kat neden çöker, 140 km/s çarpışma kaçıncı kattan düşmeye denktir, 500 ton hidrolik pres betonu nasıl kırar? Sade Türkçe 3B fizik anlatımları ve canlı hesaplayıcılar.",
      keywords: [
        "SimülasyonAI",
        "3B fizik simülasyonu",
        "deprem bina yıkımı fiziği",
        "araç çarpışma enerjisi hesaplama",
        "hidrolik pres MPa hesaplama",
        "30 cm sel suyu araba sürükleme",
        "Üretir AI",
      ],
    },
    updatedAt: "2027-01-01",
  },
];
