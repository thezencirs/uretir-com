import type { SocialAiChannel } from "./types";

export const KARIYER_AND_AILE_CHANNELS: SocialAiChannel[] = [
  {
    slug: "kariyer-ai",
    name: "KariyerAI",
    handle: "@kariyer.ai",
    category: "İş Yaşamı, CV & Kariyer Rehberi",
    shortTagline: "ATS uyumlu CV, mülakat provası, zam & İŞKUR bilgisi",
    bio: "Filtrelere takılmayan sade özgeçmiş, zor mülakat sorularına akıllı hazırlık, maaş/zam görüşmesi, işsizlik ödeneği temel şartları ve kariyer geçişi için dikey postlar, Reels ve kariyer ajanı.",
    monogram: "KR",
    accent: "#34d399",
    bgStart: "#0c221b",
    bgEnd: "#06110d",
    avatarBg: "#113328",
    verifiedLabel: "Üretir AI Profili",
    planetId: "uretim",
    legalShield: {
      badge: "Bağlayıcı İş Hukuku Görüşü Değildir",
      shortBanner:
        "KariyerAI genel kariyer gelişimi ve çalışma hayatı ön bilgilendirmesi sunar; bağlayıcı iş hukuku veya İK danışmanlığı değildir. Resmî istihdam, sigorta ve işsizlik ödeneği şartlarını İŞKUR, SGK ve ALO 170'ten doğrulayın.",
      fullNotice:
        "KariyerAI içerikleri ve araştırma ajanı çıktıları özgeçmiş, mülakat ve iş hayatı planlamasına yönelik genel bilgilendirmedir. İşsizlik ödeneği, SGK prim günleri, kıdem/ihbar ve iş uyuşmazlıkları resmî mevzuata tabidir; kesin bilgi için İŞKUR, SGK, ALO 170 ve hukuki ihtilaflarda baroya kayıtlı bir avukata başvurun.",
      consentLabel:
        "KariyerAI yanıtlarının genel kariyer ve çalışma hayatı bilgilendirmesi olduğunu; bağlayıcı iş hukuku danışmanlığı yerine geçmediğini ve resmî haklar için İŞKUR / SGK / ALO 170 veya avukata başvurmam gerektiğini okudum ve kabul ediyorum.",
      authorityBasis:
        "Genel kariyer gelişimi ve resmî kurumlara ön hazırlık rehberliği sunulur; resmî istihdam kararları ilgili kamu kurumlarına aittir.",
      officialInstitutions: [
        {
          name: "İŞKUR",
          role: "İş İlanları & İşsizlik Ödeneği",
          contact: "iskur.gov.tr",
          url: "https://www.iskur.gov.tr",
        },
        {
          name: "SGK",
          role: "Hizmet Dökümü & Çıkış Kodu",
          contact: "sgk.gov.tr",
          url: "https://www.sgk.gov.tr",
        },
        {
          name: "ALO 170",
          role: "Çalışma Hayatı İletişim Merkezi",
          contact: "ALO 170",
          url: "https://www.alo170.gov.tr",
        },
        {
          name: "e-Devlet Kapısı",
          role: "SGK & İŞKUR Online Başvuru",
          contact: "turkiye.gov.tr",
          url: "https://www.turkiye.gov.tr",
        },
      ],
    },
    emergencyGuardrails: [
      {
        id: "kariyer-30-day-deadline",
        severity: "deadline",
        triggers: ["işten çıkarıldım", "işsizlik maaşı", "işsizlik ödeneği", "30 gün", "işe iade", "arabulucu", "istifa baskısı"],
        title: "30 GÜNLÜK BAŞVURU SÜRESİ HATIRLATMASI",
        message:
          "İŞKUR işsizlik ödeneği başvurusu için işten ayrılış tarihinden itibaren 30 gün (geç kalınırsa kalan süreden düşülür), işe iade arabuluculuğu için fesih tebliğinden itibaren 1 ay kritiktir.",
        hotlines: [
          { label: "İŞKUR Online", value: "iskur.gov.tr", url: "https://www.iskur.gov.tr" },
          { label: "ALO 170", value: "170" },
        ],
      },
    ],
    quickQuestions: [
      "Özgeçmişim (CV) başvurduğum şirketlerden hiç dönüş almıyor, ATS uyumlu nasıl yenilerim?",
      "Yarın iş görüşmem var, en zor mülakat sorularına nasıl güçlü cevap hazırlayabilirim?",
      "Yöneticimle maaş artışı veya terfi görüşmesi yapacağım, nasıl hazırlanmalıyım?",
      "İşsizlik maaşı (İŞKUR) alabilmek için genel şartlar ve 30 gün kuralı nelerdir?",
      "Yeni mezunum veya alan değiştirmek istiyorum, deneyimsizken nasıl öne çıkarım?",
      "Freelance veya uzaktan çalışma işine başlarken sözleşme ve teklif düzenim nasıl olmalı?",
    ],
    carousels: [
      {
        id: "ats-uyumlu-cv-5-kural",
        title: "6 Saniyede Elenmeyen ATS Uyumlu CV'nin 5 Temel Kuralı",
        topicTag: "CV & Başvuru",
        publishedLabel: "Güncel Rehber",
        savesHint: "İş başvurusu öncesi kaydet",
        suggestedAgentPrompt:
          "Özgeçmişim (CV) başvurduğum şirketlerden hiç dönüş almıyor, ATS uyumlu nasıl yenilerim?",
        caption:
          "Süslü grafikler ve çift sütunlu karmaşık şablonlar aday takip sistemlerinde (ATS) bozulabilir. Temiz ve ölçülebilir CV'nin 5 kuralını kaydet.",
        hashtags: ["#KariyerAI", "#CVHazırlama", "#İşBaşvurusu", "#ÜretirAI"],
        slides: [
          {
            kind: "cover",
            eyebrow: "CV Okuryazarlığı",
            headline: "Neden onlarca başvuruya dönüş gelmiyor? 5 ATS CV kuralı",
            body: "İlk elemeden geçmek için süslü tasarım değil, okunaklı yapı ve somut sonuç gerekir.",
          },
          {
            kind: "fact",
            eyebrow: "01 · Tek Sütun",
            headline: "Tek sütun, sade yazı tipi ve temiz metin PDF kullan",
            body: "İkonlar, yıldızlı seviye çubukları ve karmaşık tablolar otomatik CV okuyucularında metni bölebilir.",
          },
          {
            kind: "example",
            eyebrow: "02 · Görev Değil Sonuç",
            headline: "'Sosyal medya yönettim' yerine ölçülebilir etki yaz",
            body: "Örnek: 'Haftalık 4 içerik düzeniyle 3 ayda organik geri dönüşleri %32 artırdım.'",
          },
          {
            kind: "checklist",
            eyebrow: "03 · İlan Dili",
            headline: "Her ilandaki 3–5 anahtar beceriyi dürüstçe eşleştir",
            body: "Aynı genel CV'yi 50 yere yollamak yerine üstteki 3 satırlık 'Özet' alanını ilana göre uyarla.",
            bullets: [
              "Dosya adı: Ad_Soyad_Pozisyon_CV.pdf",
              "1–2 sayfayı aşma; güncel ve ilgili deneyimi en üste al.",
            ],
          },
          {
            kind: "legal",
            eyebrow: "Bilgilendirme",
            headline: "Resmî iş ve meslek danışmanlığı için İŞKUR'dan yararlan",
            body: "Kişisel verilerini (T.C. kimlik, tam ev adresi) genel ilan CV'lerine yazmaktan kaçın.",
            bullets: ["İŞKUR: iskur.gov.tr", "İnsanAI Mülakat: uretir.com/insan-ai"],
            footnote: "Genel kariyer rehberidir.",
          },
        ],
      },
      {
        id: "mulakat-en-zor-5-soru",
        title: "İş Görüşmesinde En Zor 5 Soruya STAR Yöntemiyle Hazırlık",
        topicTag: "Mülakat Provası",
        publishedLabel: "Güncel Rehber",
        savesHint: "Mülakat öncesi kaydet",
        suggestedAgentPrompt:
          "Yarın iş görüşmem var, en zor mülakat sorularına nasıl güçlü cevap hazırlayabilirim?",
        caption:
          "'Bize biraz kendinden bahset', 'Zayıf yönün nedir?' ve 'Maaş beklentin?' sorularına sakin, dürüst ve net cevap kurgusu.",
        hashtags: ["#KariyerAI", "#Mülakat", "#İşGörüşmesi", "#ÜretirAI"],
        slides: [
          {
            kind: "cover",
            eyebrow: "Mülakat Kalkanı",
            headline: "Mülakatta en çok zorlayan 5 soruya sakin cevap çerçevesi",
            body: "Ezber cümleler yerine kendi hikâyeni net yapılandıran STAR yöntemini kullan.",
          },
          {
            kind: "checklist",
            eyebrow: "01 · STAR Formülü",
            headline: "Durum → Görev → Eylem → Sonuç (60–90 saniye)",
            body: "Deneyimini anlatırken dağılmadan 4 kısa adımda somut örnek ver:",
            bullets: [
              "Durum: Karşılaştığın gerçek sorun neydi?",
              "Eylem: Sen bizzat hangi adımı attın?",
              "Sonuç: İşe veya ekibe somut katkısı ne oldu?",
            ],
          },
          {
            kind: "example",
            eyebrow: "02 · Zayıf Yön Sorusu",
            headline: "'Çok mükemmeliyetçiyim' klişesini bırak",
            body: "Gerçek ama geliştirmekte olduğun bir alanı ve nasıl çözdüğünü anlat (ör. 'Sunum öncesi zamanı uzun tutuyordum, artık 3 maddelik prova zamanlayıcısı kullanıyorum').",
          },
          {
            kind: "fact",
            eyebrow: "03 · Maaş Sorusu",
            headline: "Tek rakam yerine piyasa araştırmasına dayalı aralık ver",
            body: "Yan haklar, yemek/yol, prim ve net-brüt farkını sorarak paketin tamamını değerlendir.",
          },
          {
            kind: "legal",
            eyebrow: "Bilgilendirme",
            headline: "İş sözleşmesi imzalamadan önce tüm maddeleri yazılı oku",
            body: "Deneme süresi, fazla mesai ve ücret maddelerini mutlaka yazılı teyit et.",
            bullets: ["ALO 170", "HukukAI İş Hakları: uretir.com/hukuk-ai"],
            footnote: "Genel mülakat hazırlık rehberidir.",
          },
        ],
      },
      {
        id: "issizlik-maasi-iskur-sartlari",
        title: "İşsizlik Maaşı (İŞKUR) Temel Şartları ve 30 Gün Kuralı",
        topicTag: "İŞKUR & SGK",
        publishedLabel: "Güncel Rehber",
        savesHint: "İş değişikliğinde kaydet",
        suggestedAgentPrompt:
          "İşsizlik maaşı (İŞKUR) alabilmek için genel şartlar ve 30 gün kuralı nelerdir?",
        caption:
          "İşsizlik ödeneğinde son 120 gün hizmet akdi, son 3 yılda en az 600 prim günü ve kendi istek/kusuru dışında ayrılış şartlarını bil.",
        hashtags: ["#KariyerAI", "#İŞKUR", "#İşsizlikMaaşı", "#ÜretirAI"],
        slides: [
          {
            kind: "cover",
            eyebrow: "İŞKUR Ön Bilgi",
            headline: "İşsizlik maaşı temel şartları: 120 gün · 600 gün · 30 gün",
            body: "İşten ayrıldıktan sonra hak kaybı yaşamamak için 3 temel sayıyı kontrol et.",
          },
          {
            kind: "fact",
            eyebrow: "01 · Temel Şartlar",
            headline: "Kendi istek ve kusuru dışında ayrılış + 120 gün + 600 prim",
            body: "4447 sayılı Kanun genel çerçevesi:",
            bullets: [
              "Son 120 gün hizmet akdine tabi çalışma",
              "Son 3 yılda en az 600 gün işsizlik sigortası primi",
              "SGK çıkış kodunun ödenek kapsamına uygun olması",
            ],
          },
          {
            kind: "mistake",
            eyebrow: "02 · 30 Gün Kuralı",
            headline: "30 günü geçirirsen geciken süre hak ettiğin aydan düşer",
            body: "Mücbir sebep olmadan geç başvurmak toplam ödeme süresini kısaltır; başvuruyu e-Devlet veya İŞKUR'dan hızla yap.",
          },
          {
            kind: "checklist",
            eyebrow: "03 · Ödeme Süresi",
            headline: "600 gün → 6 ay · 900 gün → 8 ay · 1080 gün → 10 ay",
            body: "Kesin hak kazanma ve güncel tutar tablosu İŞKUR tarafından hesaplanır.",
          },
          {
            kind: "legal",
            eyebrow: "Resmî Doğrulama",
            headline: "Kesin hesaplama ve başvuru: e-Devlet & İŞKUR",
            body: "Çıkış kodunuz hatalıysa ALO 170 ve bir iş hukuku avukatından destek alın.",
            bullets: ["İŞKUR: iskur.gov.tr", "ALO 170", "HukukAI: uretir.com/hukuk-ai"],
            footnote: "Genel bilgilendirmedir; bağlayıcı hukuki görüş değildir.",
          },
        ],
      },
    ],
    reels: [
      {
        id: "reel-cv-6-saniye",
        title: "İşe Alımcının İlk 6 Saniyede CV'de Baktığı 3 Yer",
        topicTag: "CV Stratejisi",
        durationLabel: "0:25",
        hookLine: "İşe alım uzmanı CV'ne ilk 6 saniyede nereye bakıyor? Bu 3 satırı düzelt!",
        suggestedAgentPrompt:
          "Özgeçmişim (CV) başvurduğum şirketlerden hiç dönüş almıyor, ATS uyumlu nasıl yenilerim?",
        caption: "CV'nin ilk 3'te 1'lik alanı (üst kısım) dönüş oranını belirler.",
        hashtags: ["#KariyerAI", "#CV", "#İşArama", "#ReelsTR"],
        scenes: [
          {
            durationSec: 5,
            badge: "KANCA",
            headline: "CV'ne ilk 6 saniyede bakılan 3 yer!",
            subline: "Uzun paragraflar değil, taranabilir net yapı öne çıkar.",
            captionText: "İşe alım uzmanı CV'yi açtığında gözü ilk olarak şu 3 noktaya gider:",
            emphasis: "hook",
          },
          {
            durationSec: 5,
            badge: "01 · BAŞLIK",
            headline: "Adının hemen altında net uzmanlık başlığın var mı?",
            subline: "Örnek: 'Üretim Planlama Mühendisi · 4 Yıl Deneyim'",
            captionText: "1. Üst başlıkta hangi rolü yaptığın 1 satırda okunmalı.",
            emphasis: "step",
          },
          {
            durationSec: 5,
            badge: "02 · SON İŞ",
            headline: "En son deneyiminde rakam ve somut çıktı görünüyor mu?",
            subline: "Görev tanımı listesi yerine çözdüğün problemleri yaz.",
            captionText: "2. Son işinde yalnızca görev değil, somut etki ve rakam göster.",
            emphasis: "fact",
          },
          {
            durationSec: 5,
            badge: "03 · TEMİZLİK",
            headline: "Yazım hatası, kırık hizalama ve gereksiz fotoğraf yok",
            subline: "Sade PDF her cihazda aynı temizlikte açılır.",
            captionText: "3. Tek sütunlu, yazım hatasız ve sade bir PDF oluştur.",
            emphasis: "step",
          },
          {
            durationSec: 5,
            badge: "BİLGİLENDİRME",
            headline: "CV ön kontrolü için KariyerAI Ajanına sor",
            subline: "Resmî iş danışmanlığı: İŞKUR (iskur.gov.tr)",
            captionText: "KariyerAI genel rehberlik sunar; resmî istihdam hizmetleri için İŞKUR'a başvurun.",
            emphasis: "legal",
          },
        ],
      },
      {
        id: "reel-zam-gorusmesi",
        title: "Maaş / Zam Görüşmesine Çıkmadan 4 Adımlı Hazırlık",
        topicTag: "Maaş & Terfi",
        durationLabel: "0:26",
        hookLine: "'Masraflarım arttı' demek yerine yöneticini ikna eden 4 profesyonel argüman.",
        suggestedAgentPrompt:
          "Yöneticimle maaş artışı veya terfi görüşmesi yapacağım, nasıl hazırlanmalıyım?",
        caption: "Kişisel harcamalardan değil, şirkete ürettiğin ölçülebilir değer ve piyasa verisinden konuş.",
        hashtags: ["#KariyerAI", "#MaaşGörüşmesi", "#Kariyer", "#ReelsTR"],
        scenes: [
          {
            durationSec: 5,
            badge: "KANCA",
            headline: "Zam görüşmesinde yapılan en büyük hata ne?",
            subline: "Sadece kişisel giderlerden bahsetmek yerine ürettiğin değeri masaya koy.",
            captionText: "Maaş görüşmesinde elini güçlendiren 4 profesyonel adım:",
            emphasis: "hook",
          },
          {
            durationSec: 6,
            badge: "01 · DEĞER LİSTESİ",
            headline: "Son 6–12 ayda çözdüğün 3 somut işi yaz",
            subline: "Zaman tasarrufu, gelir katkısı veya yeni sorumluluklarını listele.",
            captionText: "1. Üstlendiğin ek sorumlulukları ve somut başarılarını 3 maddede topla.",
            emphasis: "step",
          },
          {
            durationSec: 5,
            badge: "02 · PİYASA",
            headline: "Aynı rol ve şehirdeki güncel ücret bandını araştır",
            subline: "Gerçekçi ve veriye dayalı bir aralık belirle.",
            captionText: "2. Benzer kıdem ve sektördeki güncel maaş bandını araştırıp git.",
            emphasis: "fact",
          },
          {
            durationSec: 5,
            badge: "03 · ZAMANLAMA",
            headline: "Görüşme için önceden 20 dakikalık sakin toplantı iste",
            subline: "Koridorda ayaküstü değil, hazırlıklı masada konuş.",
            captionText: "3. Önceden randevu al, gelecek 6 aylık hedeflerini de sun.",
            emphasis: "step",
          },
          {
            durationSec: 5,
            badge: "BİLGİLENDİRME",
            headline: "KariyerAI genel rehberliktir; yasal haklar için ALO 170",
            subline: "Zam hesaplama aracı: uretir.com/zam-ai",
            captionText: "Bu içerik genel kariyer rehberidir; ücret anlaşmazlıklarında ALO 170 ve avukata danışın.",
            emphasis: "legal",
          },
        ],
      },
      {
        id: "reel-sgk-cikis-kodu-iskur",
        title: "İşsizlik Maaşı İçin İlk 30 Günde Yapılacak 3 İş",
        topicTag: "İŞKUR Rehberi",
        durationLabel: "0:25",
        hookLine: "İşten ayrıldın — ilk 30 gün geçmeden şu 3 e-Devlet kontrolünü yap!",
        suggestedAgentPrompt:
          "İşsizlik maaşı (İŞKUR) alabilmek için genel şartlar ve 30 gün kuralı nelerdir?",
        caption: "SGK çıkış kodu kontrolü, 30 günlük İŞKUR başvurusu ve banka IBAN doğrulaması.",
        hashtags: ["#KariyerAI", "#İŞKUR", "#SGK", "#ReelsTR"],
        scenes: [
          {
            durationSec: 5,
            badge: "KANCA",
            headline: "İşten ayrıldıysan 30 gün içinde bu 3 kontrolü yap",
            subline: "Gecikme doğrudan ödeme sürenden düşebilir.",
            captionText: "İşten ayrılış sonrası ilk 30 günde yapılacak 3 temel kontrol:",
            emphasis: "hook",
          },
          {
            durationSec: 5,
            badge: "01 · SGK KODU",
            headline: "e-Devletten SGK çıkış kodunun doğru girildiğini gör",
            subline: "İşveren feshi yerine yanlışlıkla istifa yazılmadığından emin ol.",
            captionText: "1. SGK İşten Ayrılış Bildirgesindeki çıkış kodunu kontrol et.",
            emphasis: "step",
          },
          {
            durationSec: 5,
            badge: "02 · e-DEVLET İŞKUR",
            headline: "30 gün dolmadan İŞKUR işsizlik ödeneğine online başvur",
            subline: "Şubeye gitmeden e-Devletten 3 dakikada başvuru yapılır.",
            captionText: "2. e-Devlet üzerinden İŞKUR işsizlik ödeneği başvurunu oluştur.",
            emphasis: "fact",
          },
          {
            durationSec: 5,
            badge: "03 · SAĞLIK",
            headline: "GSS (Genel Sağlık Sigortası) durumunu kontrol et",
            subline: "Ödenek süresince sağlık güvencesi kapsamını e-Devletten izle.",
            captionText: "3. Genel Sağlık Sigortası tescil durumunu e-Devletten kontrol et.",
            emphasis: "step",
          },
          {
            durationSec: 5,
            badge: "RESMÎ KAYNAK",
            headline: "Kesin bilgi ve başvuru: İŞKUR · SGK · ALO 170",
            subline: "KariyerAI hukuki veya resmî kurum kararı vermez.",
            captionText: "Resmî şartlar için İŞKUR, SGK ve ALO 170 kaynaklarını doğrulayın.",
            emphasis: "legal",
          },
        ],
      },
    ],
    playbooks: [
      {
        id: "ats-cv-yenileme",
        title: "ATS Uyumlu Özgeçmiş (CV) Yenileme Rehberi",
        shortChip: "ATS uyumlu CV",
        keywords: ["cv", "özgeçmiş", "ats", "dönüş almıyorum", "iş başvurusu", "linkedin", "portföy"],
        situationSummary:
          "Birçok yetkin aday, süslü çok sütunlu şablonlar veya genel görev cümleleri yüzünden otomatik aday takip sistemlerinde (ATS) ilk saniyelerde elenir.",
        rightsCheck:
          "Özgeçmişte dürüstlük ve ölçülebilir etki esastır; kişisel veri güvenliği için T.C. kimlik no veya tam açık ev adresi yazılmamalıdır.",
        legalOrOfficialBasis: [
          "6698 sayılı KVKK — Özgeçmişte gereksiz özel nitelikli kişisel verileri paylaşmama ilkesi.",
          "İŞKUR İş ve Meslek Danışmanlığı — Ücretsiz resmî CV ve kariyer danışmanlığı hizmeti.",
        ],
        safeSteps: [
          "Tek sütunlu, sade başlıklı ve metni seçilebilir (görsel değil) PDF formatına geçin.",
          "Üst kısma hedef pozisyona özel 3 satırlık profesyonel özet yazın.",
          "Her iş deneyiminde 'görev tanımı' yerine 3 maddelik 'ne yaptım + hangi sonucu aldım' formatı kullanın.",
          "Başvurduğunuz ilandaki temel beceri kelimelerini (gerçekten bildiklerinizi) CV'nizle eşleştirin.",
        ],
        commonMistakes: [
          "Kendini 5 üzerinden yıldız veya yüzde çubuğuyla puanlamak.",
          "Tüm farklı sektör ilanlarına tek bir genel CV göndermek.",
          "4–5 sayfa boyunca lise/ilkokul ve ilgisiz hobilerle sayfayı doldurmak.",
        ],
        expertPrepChecklist: [
          "Hedeflenen 2–3 güncel iş ilanı metni",
          "Son 2–3 rolde yapılan 5 ölçülebilir çıktı",
          "Kullanılan programlar, diller ve geçerli sertifikalar",
          "Güncel iletişim bilgileri (yalnızca il/ilçe, e-posta, telefon)",
        ],
        draftTemplateTitle: "ATS Uyumlu 1 Sayfa CV İskeleti",
        draftTemplateBody:
          "AD SOYAD — [HEDEF POZİSYON]\nİl/İlçe · E-posta · Telefon · Portföy Linki\n\nPROFESYONEL ÖZET (3 Satır)\n[X] yıllık deneyime sahip [Uzmanlık]. [Ana beceri 1] ve [Ana beceri 2] alanlarında ölçülebilir sonuçlar ürettim.\n\nDENEYİM\n[Rol] — [Şirket] (Ay/Yıl – Ay/Yıl)\n• [Eylem fiili] + [Kapsam] + [Ölçülebilir sonuç]\n• [Süreç iyileştirmesi veya proje çıktısı]\n\nBECERİLER & ARAÇLAR | EĞİTİM | DİLLER",
        relatedPostId: "ats-uyumlu-cv-5-kural",
        relatedReelId: "reel-cv-6-saniye",
      },
      {
        id: "mulakat-hazirlik",
        title: "İş Görüşmesi (Mülakat) ve STAR Cevap Provası",
        shortChip: "Mülakat provası",
        keywords: ["mülakat", "iş görüşmesi", "kendinden bahset", "zayıf yön", "star", "ik görüşmesi", "sorular"],
        situationSummary:
          "Mülakatta en yaygın stres kaynağı, ne anlatacağını bildiği halde sorunun ortasında dağılmak veya şirket hakkında hazırlıksız yakalanmaktır.",
        rightsCheck:
          "Mülakat karşılıklı bir değerlendirmedir; çalışma saatleri, rol kapsamı ve ücret/yan hak şeffaflığı sormak her adayın hakkıdır.",
        legalOrOfficialBasis: [
          "4857 sayılı İş Kanunu m. 5 — İşe alım ve çalışma hayatında eşit davranma ilkesi.",
          "İŞKUR Mülakat Teknikleri ücretsiz danışmanlığı.",
        ],
        safeSteps: [
          "Görüşmeden 1 gün önce şirketin son 6 aydaki 2 projesini veya ürününü not alın.",
          "En kritik 5 soru için STAR (Durum–Görev–Eylem–Sonuç) formatında 60–90 saniyelik 5 gerçek hikâye hazırlayın.",
          "Cevaplarınızı yüksek sesle en az bir kez prova edin.",
          "Görüşme sonunda işverene soracağınız 2 akıllı soru hazırlayın ('Bu rolde ilk 90 günde başarı nasıl ölçülür?').",
        ],
        commonMistakes: [
          "Eski işyerini veya yöneticisini uzun uzun kötülemek.",
          "Görüşme sonunda 'Sizin bir sorunuz var mı?' dendiğinde 'Hayır yok' demek.",
          "Şirketin ne iş yaptığını incelemeden görüşmeye girmek.",
        ],
        expertPrepChecklist: [
          "Şirketin temel ürünleri ve hedef pozisyonun 3 ana beklentisi",
          "STAR formatında 3 başarı + 1 çözülen kriz hikâyesi",
          "Piyasa araştırmasına dayalı net/brüt ücret beklenti aralığı",
          "Görüşme sonunda sorulacak 2 güçlü soru",
        ],
        draftTemplateTitle: "STAR Mülakat Cevap Kartı (Kopyala & Doldur)",
        draftTemplateBody:
          "MÜLAKAT STAR HİKÂYE KARTI\n\n- Soru: [Örn. Zor bir krizi nasıl yönettin?]\n- Durum (S): [Kısa bağlam — 1 cümle]\n- Görev (T): [Senden beklenen sorumluluk — 1 cümle]\n- Eylem (A): [Senin bizzat yaptığın 2 adım]\n- Sonuç (R): [Ölçülebilir kazanım veya öğrenim]",
        relatedPostId: "mulakat-en-zor-5-soru",
        relatedReelId: "reel-cv-6-saniye",
      },
      {
        id: "maas-zam-gorusmesi",
        title: "Maaş Artışı ve Terfi Görüşmesi Hazırlığı",
        shortChip: "Maaş & zam görüşmesi",
        keywords: ["maaş", "zam", "terfi", "ücret", "zam istemek", "pazarlık", "yan hak"],
        situationSummary:
          "Zam görüşmesi duygusal talep yerine son dönemdeki somut katkılar, genişleyen sorumluluklar ve piyasa verileri üzerine kurulduğunda çok daha sağlıklı ilerler.",
        rightsCheck:
          "Ücret artışı sözleşme ve şirket politikasına bağlıdır; ancak yasal asgari ücretin altında çalıştırma veya sözleşmede yazılı ücretin ödenmemesi durumunda ALO 170 ve hukuki haklar devreye girer.",
        legalOrOfficialBasis: [
          "4857 sayılı İş Kanunu m. 32 — Ücretin tam ve zamanında ödenmesi.",
          "Üretir ZamAI (uretir.com/zam-ai) — Gerçek zam oranı ve alım gücü kıyaslayıcı.",
        ],
        safeSteps: [
          "Son 6–12 ayda tamamladığınız 3–5 somut projeyi ve ek sorumluluğu tek sayfada özetleyin.",
          "Aynı pozisyon ve kıdem için güncel piyasa ücret bandını 2–3 kaynaktan teyit edin.",
          "Yöneticinizden önceden gündemli 20 dakikalık bir toplantı talep edin.",
          "Taban maaş mümkün değilse kademeli tarih hedefi, prim, eğitim veya esnek çalışma gibi alternatif paketleri değerlendirin.",
        ],
        commonMistakes: [
          "Görüşmeyi istifa tehdidiyle veya öfkeyle başlatmak.",
          "Somut çıktı listesi olmadan yalnızca 'arkadaşlarım daha çok alıyor' demek.",
          "Sözlü zam vaadini takip takvimine bağlamamak.",
        ],
        expertPrepChecklist: [
          "Son 12 ayın 3 somut başarı metriği",
          "Güncel sektör ücret bandı notu",
          "Gelecek 6 ay için önerilen 2 yeni katkı hedefi",
          "Kabul edilebilir net ücret ve yan hak aralığı",
        ],
        draftTemplateTitle: "Zam / Değerlendirme Toplantısı Açılış Çerçevesi",
        draftTemplateBody:
          "MAAŞ & PERFORMANS GÖRÜŞMESİ ÖN NOTU\n\n1. Son dönemdeki katkılarım:\n- [Proje / Sorumluluk 1 ve etkisi]\n- [Proje / Sorumluluk 2 ve etkisi]\n\n2. Önümüzdeki 6 ayda üstleneceğim hedefler:\n- [Hedef 1]\n\n3. Piyasa ve sorumluluk kapsamım doğrultusunda ücret paketimin [X–Y TL] bandında güncellenmesini değerlendirmenizi rica ediyorum.",
        relatedPostId: "mulakat-en-zor-5-soru",
        relatedReelId: "reel-zam-gorusmesi",
      },
      {
        id: "issizlik-odenegi-iskur",
        title: "İŞKUR İşsizlik Ödeneği Şartları ve Başvuru Hazırlığı",
        shortChip: "İŞKUR işsizlik maaşı",
        keywords: ["işsizlik", "işkur", "600 gün", "120 gün", "çıkış kodu", "ödenek", "işsizlik maaşı"],
        situationSummary:
          "İşten ayrılan birçok çalışan, SGK çıkış kodunu veya 30 günlük başvuru penceresini gözden kaçırdığı için işsizlik ödeneğinde hak kaybı yaşar.",
        rightsCheck:
          "4447 sayılı Kanun uyarınca kendi istek ve kusuru dışında işsiz kalan, son 120 gün hizmet akdine tabi ve son 3 yılda en az 600 gün primi bulunan sigortalılar İŞKUR üzerinden değerlendirilir.",
        legalOrOfficialBasis: [
          "4447 sayılı İşsizlik Sigortası Kanunu — 120 gün, 600/900/1080 prim günü ve 30 gün başvuru süresi.",
          "İŞKUR (iskur.gov.tr) & e-Devlet İşsizlik Ödeneği Başvurusu.",
        ],
        safeSteps: [
          "e-Devletten SGK İşten Ayrılış Bildirgesini açıp çıkış kodunu doğrulayın.",
          "İşten ayrılıştan itibaren 30 gün geçmeden e-Devlet üzerinden İŞKUR işsizlik ödeneğine başvurun.",
          "Son 3 yıldaki prim gün sayınızı (600 / 900 / 1080) SGK hizmet dökümünden kontrol edin.",
          "Çıkış kodunuz gerçeğe aykırı girildiyse ALO 170'e bildirin ve iş hukuku avukatına danışın.",
        ],
        commonMistakes: [
          "30 günlük başvuru süresini geçirmek.",
          "İşveren çıkardığı halde istifa dilekçesi imzalayıp hakkını kaybetmek.",
          "Ödenek alırken kayıt dışı çalışmak (tespitte yasal faiziyle geri alınır).",
        ],
        expertPrepChecklist: [
          "e-Devlet SGK Hizmet Dökümü (son 3 yıl prim toplamı)",
          "SGK İşten Ayrılış Bildirgesi (çıkış kodu)",
          "Aktif banka IBAN / PTT ödeme tercihi",
          "İŞKUR iş arayan profil kaydı",
        ],
        draftTemplateTitle: "İŞKUR İşsizlik Başvurusu Ön Kontrol Listesi",
        draftTemplateBody:
          "İŞSİZLİK ÖDENEĞİ ÖN KONTROLÜ\n\n[ ] İşten ayrılış tarihi: [TARİH] (30 gün son tarih: [TARİH])\n[ ] SGK çıkış kodu e-Devletten doğrulandı: [KOD]\n[ ] Son 120 gün kesintisiz hizmet akdi kontrol edildi\n[ ] Son 3 yıl prim günü: [GÜN] (600 / 900 / 1080)\n[ ] e-Devlet İŞKUR başvurusu oluşturuldu",
        relatedPostId: "issizlik-maasi-iskur-sartlari",
        relatedReelId: "reel-sgk-cikis-kodu-iskur",
        urgencyNote: "İşten ayrılış tarihinden itibaren 30 gün içinde e-Devletten İŞKUR başvurusu yapılmalıdır.",
      },
      {
        id: "yeni-mezun-alan-degisimi",
        title: "Yeni Mezun veya Alan Değişimi İçin İlk 30 Gün Rotası",
        shortChip: "Yeni mezun / alan değişimi",
        keywords: ["yeni mezun", "deneyimsiz", "staj", "alan değiştirme", "kariyer değişimi", "ilk iş"],
        situationSummary:
          "Deneyimsiz adayların en büyük engeli 'deneyim istiyorlar ama kimse fırsat vermiyor' döngüsüdür; bunu kırmanın en hızlı yolu 2–3 somut mini proje/portföy üretmektir.",
        rightsCheck:
          "Staj ve ilk iş süreçlerinde de SGK sigorta bildirimi ve ücret hakları mevzuata tabidir; kayıt dışı çalışma kabul edilmemelidir.",
        legalOrOfficialBasis: [
          "İŞKUR İşbaşı Eğitim Programları (İEP) — Gençler ve yeni mezunlar için resmî deneyim kapısı.",
          "Üretir Meslekler İçin AI (uretir.com/meslekler) — 20 meslek için hazır pratik uygulama örnekleri.",
        ],
        safeSteps: [
          "Hedeflediğiniz alanda 10 güncel iş ilanını inceleyip en çok istenen 3 ortak aracı listeleyin.",
          "Bu 3 araçla gerçek bir problemi çözen 2 adet mini örnek çalışma (portföy) hazırlayın.",
          "İŞKUR İşbaşı Eğitim Programlarını ve genç istihdam desteklerini kontrol edin.",
          "Başvurularınıza 3 cümlelik kısa, kuruma özel niyet notu ve örnek çalışma bağlantısı ekleyin.",
        ],
        commonMistakes: [
          "Hiç somut örnek üretmeden sadece diploma adı yazıp beklemek.",
          "10 farklı alana odaklanıp hiçbirinde temel yetkinlik göstermemek.",
          "Sigortasız 'deneme süresi' adı altında kayıt dışı çalışmayı kabul etmek.",
        ],
        expertPrepChecklist: [
          "Seçilmiş tek net hedef rol",
          "2 adet gösterilebilir mini proje / örnek dosya",
          "1 sayfalık temiz ATS CV",
          "İŞKUR İşbaşı Eğitim uygunluk kontrolü",
        ],
        draftTemplateTitle: "Deneyimsiz Aday Kısa Başvuru Niyet Notu",
        draftTemplateBody:
          "KISA BAŞVURU MESAJI (3 Cümle)\n\nMerhaba [Yetkili / Ekip], [Pozisyon] ilanınız için başvurumu iletiyorum. Bu alanda hazırladığım [1–2 örnek çalışma/proje] bağlantısını özgeçmişime ekledim. Ekibinize hızlı öğrenme disiplinimi ve somut çalışma örneklerimi sunmak üzere kısa bir görüşme yapmayı çok isterim.",
        relatedPostId: "ats-uyumlu-cv-5-kural",
        relatedReelId: "reel-cv-6-saniye",
      },
      {
        id: "freelance-uzaktan-baslangic",
        title: "Freelance ve Uzaktan Çalışma Başlangıç Kontrol Listesi",
        shortChip: "Freelance & uzaktan iş",
        keywords: ["freelance", "serbest", "uzaktan", "remote", "teklif", "müşteri", "sözleşme", "fatura"],
        situationSummary:
          "Serbest çalışırken kapsamı net olmayan işler, revize sınırının yazılmaması ve ödeme takviminin sözlü bırakılması en sık yaşanan gelir kaybı sebepleridir.",
        rightsCheck:
          "Düzenli serbest ticari gelir elde edildiğinde vergi mükellefiyeti ve fatura yükümlülüğü doğar; bu konuda mutlaka bir Mali Müşavire (SMMM) danışılmalıdır.",
        legalOrOfficialBasis: [
          "TBK Hizmet / Eser Sözleşmesi temel ilkeleri — Kapsam, teslim ve ücret netliği.",
          "VergiAI (uretir.com/vergi-ai) & Mali Müşavir (SMMM) — Şahıs şirketi ve fatura yükümlülüğü.",
        ],
        safeSteps: [
          "İşe başlamadan önce teslim edilecekleri, revize sayısını (ör. en fazla 2 tur) ve teslim tarihini yazılı onaylatın.",
          "Ödemeyi aşamalı planlayın (ör. başlangıç avansı + ara onay + final teslim).",
          "Düzenli gelir öncesi bir Mali Müşavirle (SMMM) şirket/fatura ve genç girişimci şartlarını görüşün.",
          "Müşteri dosyalarını ve onay mesajlarını proje bazlı düzenli arşivleyin.",
        ],
        commonMistakes: [
          "Kapsam ve revize sınırı yazmadan 'bakarız, hallederiz' diyerek işe başlamak.",
          "Vergi/fatura yükümlülüğünü sonraya bırakıp yüksek ceza riski almak.",
          "Tüm işi teslim edip ödeme tarihini hiç konuşmamış olmak.",
        ],
        expertPrepChecklist: [
          "Tek sayfalık net teklif ve kapsam özeti",
          "Revize limiti ve teslim takvimi",
          "Ödeme aşamaları (avans / teslim)",
          "Mali Müşavir (SMMM) fatura planı",
        ],
        draftTemplateTitle: "Freelance İş Kapsamı & Onay Özeti (Ön Taslak)",
        draftTemplateBody:
          "PROJE KAPSAM & TEKLİF ÖZETİ\n\n- Teslim Edilecekler: [Net liste]\n- Teslim Tarihi: [TARİH]\n- Dahil Revize Hakkı: [Örn. 2 revize turu; kapsam dışı ek istekler ayrıca ücretlendirilir]\n- Ücret ve Ödeme Planı: [TUTAR + KDV — %50 başlangıç, %50 teslim]\n\nNot: Resmî sözleşme ve vergi/fatura işlemleri için avukat ve mali müşavir desteği alın.",
        relatedPostId: "ats-uyumlu-cv-5-kural",
        relatedReelId: "reel-zam-gorusmesi",
      },
    ],
    relatedExistingTools: [
      {
        name: "İnsanAI",
        href: "/insan-ai",
        reason: "Zor iş konuşmaları ve mülakat diyaloglarını adım adım prova et.",
      },
      {
        name: "MemurAI",
        href: "/memur-ai",
        reason: "KPSS, kamu alımları ve kıdem tazminatı ön hesaplamalarını gör.",
      },
      {
        name: "Meslekler İçin AI",
        href: "/meslekler",
        reason: "20 meslekte yapay zekâyla hız kazanmanın 100 hazır Türkçe yolunu keşfet.",
      },
    ],
    seo: {
      title: "KariyerAI — ATS CV, Mülakat Provası, Zam ve İŞKUR Araştırma Ajanı",
      description:
        "ATS uyumlu CV hazırlama, STAR mülakat provası, maaş görüşmesi, İŞKUR işsizlik ödeneği şartları ve freelance rehberi için dikey 4:5 postlar, 9:16 Reels ve kariyer ajanı.",
      keywords: ["kariyer ai", "ats cv hazırlama", "mülakat soruları", "işsizlik maaşı şartları", "maaş görüşmesi"],
    },
    updatedAt: "2026-12-21",
  },
  {
    slug: "aile-ai",
    name: "AileAI",
    handle: "@aile.ai",
    category: "Özel Aile Müzesi, Dijital Güvenlik & Ev Düzeni",
    shortTagline: "Her ailenin özel müzesi, ilk araba & yadigâr, bütçe & afet planı",
    bio: "Sadece büyük ailelerin değil, her ailenin kendi özel müzesi olsun. Büyüklerin gerçek sesi, eski fotoğraflar, ilk aile arabası, dedenin aletleri ve eski ev hatıraları 100 yıllık çevrimdışı 3B aile müzesinde yaşar. Çocuk güvenliği, sade ev bütçesi ve deprem planı da tek yerde.",
    monogram: "AL",
    accent: "#f472b6",
    bgStart: "#26121e",
    bgEnd: "#11070d",
    avatarBg: "#38182c",
    verifiedLabel: "Üretir AI Profili",
    planetId: "gundem",
    legalShield: {
      badge: "Terapi, Pedagojik Tanı veya Hukuki Danışmanlık Değildir",
      shortBanner:
        "AileAI genel aile düzeni ve dijital güvenlik bilgilendirmesi sunar; psikolojik terapi, pedagojik tanı veya aile hukuku danışmanlığı değildir. Uzman destek için yetkili psikolog/psikiyatriste, sosyal destek için ALO 183'e, acil durumda 112'ye başvurun.",
      fullNotice:
        "AileAI içerikleri ve araştırma ajanı çıktıları ev içi organizasyon, çocuk dijital okuryazarlığı ve resmî sosyal destek kapılarına yönelik genel rehberliktir. Psikolojik terapi, tıbbi/pedagojik tanı, sosyal hizmet kararı veya aile hukuku görüşü yerine geçmez. Aile içi şiddet, ihmal veya acil kriz durumlarında derhal 112 Acil, KADES ve Aile ve Sosyal Hizmetler Bakanlığı ALO 183 hattına başvurun.",
      consentLabel:
        "AileAI yanıtlarının yalnızca genel aile düzeni ve dijital güvenlik bilgilendirmesi olduğunu; psikolojik terapi, pedagojik tanı veya aile hukuku danışmanlığı yerine geçmediğini okudum ve kabul ediyorum.",
      authorityBasis:
        "Genel aile içi dijital güvenlik ve organizasyon bilgilendirmesi sunulur; uzman/resmî destek yetkili kurum ve profesyonellere aittir.",
      officialInstitutions: [
        {
          name: "ALO 183 Sosyal Destek",
          role: "Aile, Kadın, Çocuk & Engelli Destek Hattı",
          contact: "ALO 183 (7/24)",
          url: "https://www.aile.gov.tr",
        },
        {
          name: "AFAD",
          role: "Afet Çantası & Toplanma Alanı",
          contact: "afad.gov.tr",
          url: "https://www.afad.gov.tr",
        },
        {
          name: "Güvenli İnternet Merkezi",
          role: "Çocuklar İçin Güvenli İnternet",
          contact: "guvenliweb.org.tr",
          url: "https://www.guvenliweb.org.tr",
        },
        {
          name: "112 Acil Çağrı",
          role: "Acil Güvenlik & Sağlık",
          contact: "112",
          url: "https://www.icisleri.gov.tr",
        },
      ],
    },
    emergencyGuardrails: [
      {
        id: "aile-critical-safety",
        severity: "critical",
        triggers: ["şiddet", "istismar", "ihmal", "darp", "tehdit", "kades", "kendine zarar", "intihar", "kriz", "çocuk kaçırma"],
        title: "ACİL AİLE & GÜVENLİK DESTEĞİ — DERHAL YETKİLİ HATLARI ARAYIN",
        message:
          "Şiddet, ihmal, istismar veya acil güvenlik riskinde vakit kaybetmeden 7/24 ücretsiz resmî acil destek hatlarına ulaşın.",
        hotlines: [
          { label: "Acil Çağrı", value: "112" },
          { label: "Sosyal Destek", value: "ALO 183" },
          { label: "Aile Bakanlığı", value: "aile.gov.tr", url: "https://www.aile.gov.tr" },
        ],
      },
    ],
    quickQuestions: [
      "Çocuğumun ekran süresini kavga etmeden nasıl sağlıklı bir düzene koyabilirim?",
      "Çocuğum yapay zekâ ve internet kullanırken hangi dijital güvenlik kurallarını koymalıyım?",
      "Aylık ev bütçemizi ve faturalarımızı sade bir sistemle nasıl kontrol altına alırız?",
      "Yaşlı veya hasta yakınım için evde bakım ve resmî sosyal destek yolları nelerdir?",
      "Ailemiz için eksiksiz deprem/afet acil çantası ve toplanma planı nasıl hazırlanır?",
      "Aile büyüklerimizi sahte arama, ses klonlama ve dolandırıcılık linklerinden nasıl koruruz?",
      "Aile büyüklerimizin gerçek sesini, eski fotoğraflarını ve soy ağacımızı 100 yıl bozulmadan nasıl saklarız?",
      "İlk arabamızı, dedemin aletlerini, eski evimizi ve aile yadigârlarını 100 yıllık 3B aile müzemizde nasıl saklarız?",
    ],
    carousels: [
      {
        id: "cocuk-ekran-suresi-sozlesme",
        title: "Çocuklarda Kavga Etmeden Ekran Süresi & Aile Dijital Sözleşmesi",
        topicTag: "Dijital Ebeveynlik",
        publishedLabel: "Güncel Rehber",
        savesHint: "Anne-babalar için kaydet",
        suggestedAgentPrompt:
          "Çocuğumun ekran süresini kavga etmeden nasıl sağlıklı bir düzene koyabilirim?",
        caption:
          "Aniden tableti elinden almak yerine önceden konuşulmuş net kurallar, ekran-dışı alanlar ve ebeveyn rol modelliği çok daha kalıcı çalışır.",
        hashtags: ["#AileAI", "#DijitalGüvenlik", "#EkranSüresi", "#ÜretirAI"],
        slides: [
          {
            kind: "cover",
            eyebrow: "Aile Dijital Düzeni",
            headline: "Ekran süresini kavga etmeden yönetmenin 5 sakin adımı",
            body: "Yasak koymak yerine çocukla birlikte net sınırlar ve rutinler kur.",
          },
          {
            kind: "checklist",
            eyebrow: "01 · Ekransız Bölgeler",
            headline: "Yemek masası ve uyku öncesi 60 dakika tüm aileye ekransız",
            body: "Kural sadece çocuğa değil, ebeveynin telefonuna da uygulandığında güven oluşur.",
          },
          {
            kind: "fact",
            eyebrow: "02 · 5 Dakika Uyarısı",
            headline: "Ekranı aniden kapatma; bitişi önceden haber ver",
            body: "'5 dakika sonra bu bölüm/oyun bitince bırakıyoruz' hatırlatması öfke krizlerini belirgin biçimde azaltır.",
          },
          {
            kind: "example",
            eyebrow: "03 · İçerik Kalitesi",
            headline: "Sadece dakika değil, ne izlendiği de önemli",
            body: "Hızlı kaydırılan sonsuz kısa video akışları yerine birlikte seçilmiş üretken/eğitici içeriklere ve ortak ekrana yönel.",
          },
          {
            kind: "legal",
            eyebrow: "Bilgilendirme Sınırı",
            headline: "Davranışsal zorlanmada çocuk gelişimi uzmanına danış",
            body: "AileAI pedagojik tanı veya terapi hizmeti sunmaz.",
            bullets: ["Güvenli İnternet: guvenliweb.org.tr", "ALO 183"],
            footnote: "Genel bilgilendirmedir; uzman psikolojik/pedagojik danışmanlık değildir.",
          },
        ],
      },
      {
        id: "cocuk-dijital-guvenlik-ai",
        title: "Sosyal Medyada Çocuk Güvenliği ve Yapay Zekâ Kullanım Kuralları",
        topicTag: "Çocuk Güvenliği",
        publishedLabel: "Güncel Rehber",
        savesHint: "Tüm veliler kaydetmeli",
        suggestedAgentPrompt:
          "Çocuğum yapay zekâ ve internet kullanırken hangi dijital güvenlik kurallarını koymalıyım?",
        caption:
          "Okul adı, konum ve yüz fotoğrafı paylaşımının risklerini bilmek ve çocuklara 'kişisel bilgi kalkanı' öğretmek bugünün temel okuryazarlığıdır.",
        hashtags: ["#AileAI", "#ÇocukGüvenliği", "#Güvenliİnternet", "#ÜretirAI"],
        slides: [
          {
            kind: "cover",
            eyebrow: "Dijital Kalkan",
            headline: "Çocuğun internette ve AI araçlarında güvende mi? 5 kural",
            body: "Dijital ayak izini korumak çocuk yaşta basit aile kurallarıyla başlar.",
          },
          {
            kind: "mistake",
            eyebrow: "01 · 4 Yasak Bilgi",
            headline: "Hiçbir sohbet kutusuna veya oyuna bu 4 bilgiyi yazma",
            body: "Çocuğuna oyun gibi öğret:",
            bullets: [
              "Tam ad-soyad ve okul adı / sınıfı",
              "Ev adresi ve canlı konum",
              "Aile telefon numaraları ve şifreler",
              "Özel fotoğraf ve ses kayıtları",
            ],
          },
          {
            kind: "fact",
            eyebrow: "02 · Ortak Alan",
            headline: "Bilgisayar ve tablet kapalı oda yerine ortak odada olsun",
            body: "Kontrol baskısı yerine 'merak ettiğini birlikte bakalım' yaklaşımı çocuğun sorun yaşadığında sana gelmesini sağlar.",
          },
          {
            kind: "checklist",
            eyebrow: "03 · Operatör Filtresi",
            headline: "Ücretsiz 'Güvenli İnternet — Çocuk Profili'ni aç",
            body: "İnternet sağlayıcın üzerinden ücretsiz çocuk profili etkinleştirilebilir.",
          },
          {
            kind: "legal",
            eyebrow: "Resmî Destek Kapıları",
            headline: "Dijital tehdit veya istismar şüphesinde hemen ihbar et",
            body: "Çevrimiçi tehditlerde ekran görüntüsünü sakla ve resmî hatlara başvur.",
            bullets: ["Acil: 112 · ALO 183", "Güvenli Web: guvenliweb.org.tr", "AI Güvenliği: uretir.com/ai-guvenligi"],
            footnote: "Genel dijital güvenlik bilgilendirmesidir.",
          },
        ],
      },
      {
        id: "afet-deprem-aile-plani",
        title: "Deprem & Afet Aile Acil Çantası ve Toplanma Planı (5 Kontrol)",
        topicTag: "Afet Hazırlığı",
        publishedLabel: "Güncel Rehber",
        savesHint: "Her ev için kaydet",
        suggestedAgentPrompt:
          "Ailemiz için eksiksiz deprem/afet acil çantası ve toplanma planı nasıl hazırlanır?",
        caption:
          "Afet anında telefon hatları kilitlenebilir; e-Devlet toplanma alanını ve şehir dışı 1 ortak iletişim kişisini önceden belirle.",
        hashtags: ["#AileAI", "#AFAD", "#AfetPlanı", "#ÜretirAI"],
        slides: [
          {
            kind: "cover",
            eyebrow: "AFAD Uyumlu Hazırlık",
            headline: "Her ailenin 15 dakikada tamamlaması gereken 5 afet adımı",
            body: "Hazırlık korku değil, sakin kalabilme gücüdür.",
          },
          {
            kind: "checklist",
            eyebrow: "01 · 72 Saat Çantası",
            headline: "Kişi başı su, kuru gıda, fener, düdük, ilk yardım & düzenli ilaç",
            body: "Çantadaki su, pil ve ilaç son kullanma tarihlerini her 6 ayda bir yenile.",
          },
          {
            kind: "fact",
            eyebrow: "02 · Toplanma Alanı",
            headline: "e-Devletten ev ve iş/okul toplanma alanını öğren",
            body: "Aile bireyleri gündüz ayrı yerlerdeyken nerede buluşacağını kâğıda yazıp çantaya koy.",
          },
          {
            kind: "example",
            eyebrow: "03 · Şehir Dışı İrtibat",
            headline: "Başka şehirde yaşayan 1 ortak yakın belirle",
            body: "Şehir içi hatlar yoğunlaştığında herkes aynı şehir dışı yakına tek kısa SMS atarak haberleşebilir.",
          },
          {
            kind: "legal",
            eyebrow: "Resmî Kaynak",
            headline: "Güncel afet eğitimleri ve toplanma alanları için AFAD",
            body: "AFAD'ın ücretsiz çevrimiçi afet farkındalık eğitimine e-Devletle katılabilirsin.",
            bullets: ["AFAD: afad.gov.tr", "Acil Çağrı: 112"],
            footnote: "Genel hazırlık rehberidir; resmî AFAD talimatlarını esas alın.",
          },
        ],
      },
    ],
    reels: [
      {
        id: "reel-cocukla-ai-3-adim",
        title: "Çocuğunla Yapay Zekâyı Güvenli Keşfetmenin 3 Adımı",
        topicTag: "Dijital Ebeveynlik",
        durationLabel: "0:25",
        hookLine: "Yapay zekâyı yasaklamak yerine çocuğuna doğru kullanmayı öğreten 3 aile kuralı!",
        suggestedAgentPrompt:
          "Çocuğum yapay zekâ ve internet kullanırken hangi dijital güvenlik kurallarını koymalıyım?",
        caption: "Yapay zekâ okuryazarlığı çocuk yaşta birlikte keşfederek kazanılır.",
        hashtags: ["#AileAI", "#Ebeveyn", "#YapayZekâ", "#ReelsTR"],
        scenes: [
          {
            durationSec: 5,
            badge: "KANCA",
            headline: "Çocuğun yapay zekâyı gizlice değil, seninle güvenli keşfetsin",
            subline: "3 basit aile kuralıyla hem merakı koru hem güvenliği sağla.",
            captionText: "Çocukla birlikte güvenli yapay zekâ kullanımının 3 temel kuralı:",
            emphasis: "hook",
          },
          {
            durationSec: 5,
            badge: "01 · BİRLİKTE",
            headline: "İlk denemeleri ortak ekranda birlikte yap",
            subline: "Masal kurgulama, deney fikri veya dil oyunuyla üretken yönünü göster.",
            captionText: "1. İlk adımları birlikte at; tüketen değil üreten kullanım alışkanlığı ver.",
            emphasis: "step",
          },
          {
            durationSec: 5,
            badge: "02 · KİŞİSEL VERİ YOK",
            headline: "Ad, okul, adres ve fotoğraf asla paylaşılmaz",
            subline: "Bunu tüm aile için değişmez güvenlik kuralı yap.",
            captionText: "2. Hiçbir araca kimlik, okul adı, konum veya özel fotoğraf girilmez.",
            emphasis: "warning",
          },
          {
            durationSec: 5,
            badge: "03 · DOĞRULA",
            headline: "'Yapay zekâ da yanılabilir' alışkanlığını öğret",
            subline: "Her bilgiyi ders kitabı veya güvenilir kaynakla teyit etme oyunu kur.",
            captionText: "3. Her yanıtı mutlaka kitaptan veya güvenilir kaynaktan doğrulayın.",
            emphasis: "fact",
          },
          {
            durationSec: 5,
            badge: "BİLGİLENDİRME",
            headline: "Güvenli İnternet: guvenliweb.org.tr · Destek: ALO 183",
            subline: "AileAI pedagojik tanı veya terapi yerine geçmez.",
            captionText: "Bu video genel bilgilendirmedir; uzman destek için yetkili kurumlara başvurun.",
            emphasis: "legal",
          },
        ],
      },
      {
        id: "reel-ev-butcesi-10-dk",
        title: "Ev Bütçesini 10 Dakikada Toparlayan 3 Kova Kuralı",
        topicTag: "Aile Bütçesi",
        durationLabel: "0:26",
        hookLine: "Ay sonu 'para nereye gitti?' sorusunu bitiren en sade 3 kova yöntemi.",
        suggestedAgentPrompt:
          "Aylık ev bütçemizi ve faturalarımızı sade bir sistemle nasıl kontrol altına alırız?",
        caption: "Karmaşık tablolar yerine Zorunlu · Esnek · Acil Yedek ayrımıyla bütçeyi görünür kıl.",
        hashtags: ["#AileAI", "#EvBütçesi", "#Tasarruf", "#ReelsTR"],
        scenes: [
          {
            durationSec: 5,
            badge: "KANCA",
            headline: "Ay ortasında para nereye gittiğini bulamıyor musun?",
            subline: "10 dakikada kurulan en sade aile bütçesi kuralı.",
            captionText: "Ev bütçesini karmaşık Excel olmadan kontrol etmenin 3 adımı:",
            emphasis: "hook",
          },
          {
            durationSec: 5,
            badge: "01 · SABİTLER",
            headline: "Kira, fatura, market, okul sabitlerini ilk gün ayır",
            subline: "Gerçekte harcanabilir tutar sabitler çıktıktan sonra kalandır.",
            captionText: "1. Maaş günü tüm sabit giderleri toplayıp gerçek kalan tutarı gör.",
            emphasis: "step",
          },
          {
            durationSec: 6,
            badge: "02 · GİZLİ KAÇAK",
            headline: "Son 30 gün kart ekstresindeki küçük abonelikleri tara",
            subline: "Kullanılmayan üyelikler ve plansız küçük siparişler yılda 1 maaş eder.",
            captionText: "2. Kart ekstrende kullanmadığın abonelikleri ve tekrarlı küçük kaçakları temizle.",
            emphasis: "fact",
          },
          {
            durationSec: 5,
            badge: "03 · ACİL YEDEK",
            headline: "Küçük de olsa ilk gün ayrı bir acil durum payı ayır",
            subline: "Ay sonunda kalanı değil, ay başında belirlediğini kenara koy.",
            captionText: "3. Acil durum yedek payını ay başında otomatik ayır; fiyatları FiyatAI'da kıyasla.",
            emphasis: "step",
          },
          {
            durationSec: 5,
            badge: "YASAL UYARI",
            headline: "Finansal/yatırım tavsiyesi değildir; genel bütçe düzenidir",
            subline: "Birim fiyat kıyaslama: uretir.com/fiyat-ai",
            captionText: "Bu içerik genel bütçe okuryazarlığıdır; yatırım tavsiyesi içermez.",
            emphasis: "legal",
          },
        ],
      },
      {
        id: "reel-yasli-bakim-destek",
        title: "Yaşlı / Hasta Yakını İçin Bilinmesi Gereken 3 Resmî Kapı",
        topicTag: "Sosyal Destek",
        durationLabel: "0:26",
        hookLine: "Evde yaşlı veya hasta yakınına bakan ailelerin çoğu bu 3 resmî destek kapısını bilmiyor.",
        suggestedAgentPrompt:
          "Yaşlı veya hasta yakınım için evde bakım ve resmî sosyal destek yolları nelerdir?",
        caption: "Evde Sağlık Hizmetleri, ALO 183 ve e-Devlet sosyal yardım başvurularını resmî kanallardan kontrol et.",
        hashtags: ["#AileAI", "#EvdeSağlık", "#ALO183", "#ReelsTR"],
        scenes: [
          {
            durationSec: 5,
            badge: "KANCA",
            headline: "Evde hasta veya yaşlı yakınına bakıyorsan bu 3 kapıyı bil",
            subline: "Yalnız değilsin; resmî sağlık ve sosyal destek mekanizmaları mevcut.",
            captionText: "Evde yaşlı/hasta bakımında bilinmesi gereken 3 resmî kamu hizmeti:",
            emphasis: "hook",
          },
          {
            durationSec: 5,
            badge: "01 · EVDE SAĞLIK",
            headline: "Sağlık Bakanlığı Evde Sağlık Hizmeti: 444 38 33",
            subline: "Yatağa bağımlı hastalar için evde muayene ve pansuman desteği.",
            captionText: "1. Evde Sağlık Hizmetleri (444 38 33) ile evde tıbbi takip talep edilebilir.",
            emphasis: "fact",
          },
          {
            durationSec: 6,
            badge: "02 · EVDE BAKIM",
            headline: "Aile Bakanlığı Evde Bakım Yardımı & ALO 183",
            subline: "Sağlık kurulu raporu ve gelir kriteri şartları e-Devletten sorgulanır.",
            captionText: "2. Şartlar sağlanıyorsa Evde Bakım Yardımı ve sosyal destekler e-Devletten incelenir.",
            emphasis: "step",
          },
          {
            durationSec: 5,
            badge: "03 · BELEDİYE",
            headline: "İlçe belediyelerinin evde bakım ve ulaşım hizmetleri",
            subline: "Birçok belediye ambulans dışı hasta nakil ve yaşlı destek hattı sunar.",
            captionText: "3. Bulunduğunuz belediyenin yaşlı/engelli destek birimine de danışabilirsiniz.",
            emphasis: "step",
          },
          {
            durationSec: 5,
            badge: "RESMÎ KAYNAK",
            headline: "Kesin şartlar için ALO 183 · e-Devlet · TeşvikAI",
            subline: "AileAI resmî karar mercii değildir.",
            captionText: "Güncel kriterler için Aile ve Sosyal Hizmetler Bakanlığı (ALO 183) ile teyit edin.",
            emphasis: "legal",
          },
        ],
      },
    ],
    playbooks: [
      {
        id: "cocuk-ekran-suresi",
        title: "Çocuklarda Ekran Süresi ve Aile Dijital Sözleşmesi",
        shortChip: "Çocuk ekran süresi",
        keywords: ["ekran süresi", "tablet", "telefon", "çocuk ekran", "oyun bağımlılığı", "ergen", "aile kuralı"],
        situationSummary:
          "Ekran kullanımı konusunda aile içi çatışmalar çoğunlukla kuralların belirsiz olmasından ve aniden yasak koyulmasından kaynaklanır.",
        rightsCheck:
          "Bu rehber genel aile düzeni önerileridir; ağır öfke nöbetleri, okul başarısında sert düşüş veya uyku bozukluğunda çocuk gelişimi uzmanı veya çocuk-ergen psikiyatristinden destek alınmalıdır.",
        legalOrOfficialBasis: [
          "Güvenli İnternet Merkezi (guvenliweb.org.tr) — Yaş gruplarına göre dijital rehberler.",
          "Sağlık Bakanlığı & Yeşilay (YEDAM 115) — Teknoloji bağımlılığı ücretsiz uzman danışmanlığı.",
        ],
        safeSteps: [
          "Çocuğunuzla sakin bir anda oturup ekran saatlerini ve ekransız zamanları (yemek, uyku öncesi 1 saat) birlikte kâğıda yazın.",
          "Ebeveyn olarak aynı ekransız kurallara kendiniz de uyun.",
          "Ekran kapanmadan 5 dakika önce hatırlatma yapın ve yerine keyifli alternatif bir aktivite koyun.",
          "Kontrol edilemeyen yoğun çatışmalarda YEDAM (115) veya uzman desteği alın.",
        ],
        commonMistakes: [
          "Ekranı ceza veya ödül silahına dönüştürmek.",
          "Ebeveyn sürekli telefona bakarken çocuğa 'bırak' demek.",
          "Yatakta veya karanlık odada kontrolsüz video akışına izin vermek.",
        ],
        expertPrepChecklist: [
          "Çocuğun yaşı ve mevcut günlük ekran süresi",
          "En çok kullanılan 3 uygulama/oyun",
          "Ailece kabul edilen ekransız alan ve saatler",
          "Ekransız 3 alternatif aile aktivitesi",
        ],
        draftTemplateTitle: "Aile Dijital Sözleşmesi (Buzdolabına Asılabilir Taslak)",
        draftTemplateBody:
          "AİLEMİZİN DİJİTAL SÖZLEŞMESİ\n\n1. Yemek masasında ve uykudan 60 dakika önce telefon/tablet kullanmıyoruz (anne-baba dahil).\n2. Günlük ekran saatimiz: [SAAT ARALIĞI]. Süre bitiminden 5 dakika önce haber verilir.\n3. İnternette adımızı, okulumuzu, adresimizi ve şifremizi kimseyle paylaşmıyoruz.\n4. Rahatsız edici bir şey görürsek kızılma korkusu olmadan hemen anne/babaya söylüyoruz.",
        relatedPostId: "cocuk-ekran-suresi-sozlesme",
        relatedReelId: "reel-cocukla-ai-3-adim",
      },
      {
        id: "cocuk-dijital-guvenlik",
        title: "Çocuklar İçin Güvenli İnternet ve AI Kullanım Kalkanı",
        shortChip: "Çocuk dijital güvenliği",
        keywords: ["dijital güvenlik", "güvenli internet", "çocuk yapay zeka", "sosyal medya", "siber zorbalık", "oyun sohbet"],
        situationSummary:
          "Çevrimiçi oyun sohbetleri, sosyal medya ve yapay zekâ araçlarında çocukların kişisel verilerini paylaşması veya zorbalığa maruz kalması önlenebilir risklerdir.",
        rightsCheck:
          "Çevrimiçi tehdit, şantaj veya istismar şüphesi varsa kanıtları silmeden derhal 112 / kolluk ve ALO 183 ile iletişime geçilmelidir.",
        legalOrOfficialBasis: [
          "BTK Güvenli İnternet Hizmeti (Çocuk / Aile Profili).",
          "ALO 183 & 112 Acil — Çevrimiçi tehdit ve çocuk koruma ihbar hatları.",
        ],
        safeSteps: [
          "İnternet operatörünüzden ücretsiz Güvenli İnternet Çocuk/Aile profilini etkinleştirin.",
          "Oyun içi yabancılarla sesli/yazılı sohbet ve uygulama içi satın alma ayarlarını kilitleyin.",
          "Çocuğunuza 'bir sorun yaşarsan sana kızmayacağız, hemen birlikte çözeceğiz' güvencesini verin.",
          "Yapay zekâ araçlarını ödev kopyalamak için değil, ortak ekranda merak soruları için kullanın.",
        ],
        commonMistakes: [
          "Çocuğun fotoğrafını okul logosu veya konum etiketiyle herkese açık paylaşmak.",
          "Ebeveyn kartını oyun mağazasında şifresiz kayıtlı bırakmak.",
          "Çocuğu korkutarak gizli kullanım yapmaya itmek.",
        ],
        expertPrepChecklist: [
          "Ev internetinde Güvenli İnternet profili durumu",
          "Cihazlarda ekran süresi ve satın alma şifresi",
          "Kullanılan oyun/uygulamaların yaş sınırı kontrolü",
          "Çocukla konuşulmuş 4 yasak kişisel bilgi listesi",
        ],
        draftTemplateTitle: "Ebeveyn 5 Dakikalık Cihaz Güvenlik Kontrolü",
        draftTemplateBody:
          "CİHAZ GÜVENLİK KONTROLÜ\n\n[ ] Operatör Güvenli İnternet Çocuk/Aile profili açık\n[ ] Uygulama mağazası satın alma şifresi aktif\n[ ] Oyun içi yabancı sohbet ve konum izni kapalı\n[ ] Sosyal medya hesapları (varsa) gizli ve konumsuz\n[ ] Çocukla 'rahatsız olursan hemen gel' konuşması yapıldı",
        relatedPostId: "cocuk-dijital-guvenlik-ai",
        relatedReelId: "reel-cocukla-ai-3-adim",
      },
      {
        id: "ev-butcesi-duzeni",
        title: "Sade Ev Bütçesi ve Ortak Harcama Planlaması",
        shortChip: "Ev bütçesi planı",
        keywords: ["bütçe", "ev bütçesi", "fatura", "tasarruf", "harcama", "borç", "geçim", "market"],
        situationSummary:
          "Gelir ve gider görünür olmadığında küçük tekrarlı harcamalar ay sonunda beklenmedik açıklar yaratır.",
        rightsCheck:
          "Buradaki şablon genel ev ekonomisi organizasyonudur; yatırım tavsiyesi veya kredi danışmanlığı değildir.",
        legalOrOfficialBasis: [
          "Üretir FiyatAI (/fiyat-ai) & İndirimAI (/indirim-ai) — Gerçek birim fiyat ve 360 gün fiyat geçmişi.",
          "e-Devlet Sosyal Yardım Başvurusu & TeşvikAI (/tesvik-ai) — Haneye uygun resmî destek kontrolü.",
        ],
        safeSteps: [
          "Ayın ilk günü tüm sabit giderleri (kira, fatura, temel gıda, okul/ulaşım) tek listede toplayın.",
          "Son 30 gün banka/kart dökümünde unutulan abonelikleri ve tekrarlı küçük kaçakları işaretleyin.",
          "Market alışverişine tok ve haftalık menü listesiyle çıkın; gramaj oyunlarını FiyatAI ile kıyaslayın.",
          "Aile içi ortak haftalık harcama limitini belirleyip ay başında küçük de olsa acil durum payı ayırın.",
        ],
        commonMistakes: [
          "Asgari kart ödemesiyle yüksek kredi kartı faiz sarmalına girmek.",
          "Birim fiyata (₺/kg, ₺/L) bakmadan büyük/kampanyalı görünen paketi almak.",
          "Aile bireyleriyle bütçeyi konuşmadan tek taraflı stres yüklenmek.",
        ],
        expertPrepChecklist: [
          "Aylık net hane geliri",
          "Sabit aylık zorunlu ödemeler listesi",
          "Aktif kredi/kart taksit takvimi",
          "Aylık esnek harcama tavanı",
        ],
        draftTemplateTitle: "3 Kovalı Aylık Aile Bütçesi Taslağı",
        draftTemplateBody:
          "AYLIK AİLE BÜTÇESİ (3 KOVA)\n\n- Toplam Net Gelir: [TUTAR] TL\n1. Zorunlu Sabitler (Kira, Fatura, Temel Market, Ulaşım): [TUTAR] TL\n2. Esnek & Sosyal Harcama (Haftalık Limit = Toplam / 4): [TUTAR] TL\n3. Acil Yedek / Borç Azaltma Payı: [TUTAR] TL\n\nKural: Her pazar 5 dakika harcama toplamına bak.",
        relatedPostId: "cocuk-ekran-suresi-sozlesme",
        relatedReelId: "reel-ev-butcesi-10-dk",
      },
      {
        id: "yasli-hasta-bakim-destek",
        title: "Yaşlı ve Hasta Yakını İçin Evde Bakım & Sosyal Destek Yolları",
        shortChip: "Yaşlı & bakım desteği",
        keywords: ["yaşlı", "hasta bakımı", "evde bakım", "engelli", "bakım maaşı", "evde sağlık", "anne", "baba", "alo 183"],
        situationSummary:
          "Evde yaşlı veya yatağa bağımlı yakınına bakan aileler hem fiziksel hem maddi yükü tek başına taşımak zorunda değildir; resmî sağlık ve sosyal destek kapıları bulunur.",
        rightsCheck:
          "Sosyal destek ve evde bakım yardımı gelir ve sağlık kurulu raporu kriterlerine tabidir; kesin uygunluk yalnızca Aile ve Sosyal Hizmetler Bakanlığı / Sosyal Yardımlaşma Vakıfları tarafından belirlenir.",
        legalOrOfficialBasis: [
          "Sağlık Bakanlığı Evde Sağlık Hizmetleri — 444 38 33.",
          "Aile ve Sosyal Hizmetler Bakanlığı Evde Bakım Yardımı — ALO 183 & e-Devlet.",
          "TeşvikAI (uretir.com/tesvik-ai) — Aile ve sosyal yardım gelir kriteri ön hesaplayıcısı.",
        ],
        safeSteps: [
          "Tıbbi takip ihtiyacı için 444 38 33 (Evde Sağlık Hizmetleri) veya Aile Hekiminiz üzerinden kayıt açtırın.",
          "Engelli/tam bağımlı sağlık kurulu raporu varsa e-Devletten Evde Bakım Yardımı şartlarını inceleyin.",
          "İkamet ettiğiniz ilçe belediyesinin hasta nakil, evde temizlik ve yaşlı destek hizmetlerini sorun.",
          "İlaç saatlerini ve acil hekim numaralarını evin görünür bir yerine büyük puntolu yazın.",
        ],
        commonMistakes: [
          "Resmî başvuru yerine ücretli aracılara veya sahte yardım linklerine para vermek.",
          "Bakım veren aile bireyinin kendi sağlığını ve dinlenme ihtiyacını tamamen ihmal etmek.",
          "Sağlık raporu ve ilaç raporu bitiş tarihlerini son güne bırakmak.",
        ],
        expertPrepChecklist: [
          "Hasta/yaşlı yakınının güncel sağlık kurulu / engelli raporu",
          "Hane kişi sayısı ve gelir belgeleri",
          "Kullandığı tüm ilaçların saat çizelgesi",
          "Aile Hekimi ve Evde Sağlık başvuru kayıt numarası",
        ],
        draftTemplateTitle: "Evde Bakım & Resmî Destek Başvuru Kontrolü",
        draftTemplateBody:
          "EVDE BAKIM & SOSYAL DESTEK KONTROLÜ\n\n[ ] Sağlık Bakanlığı Evde Sağlık (444 38 33) başvuruldu\n[ ] e-Devlet / ALO 183 üzerinden Evde Bakım Yardımı şartları soruldu\n[ ] İlçe belediyesi yaşlı/engelli destek hattı arandı\n[ ] İlaç saatleri ve acil numaralar (112) buzdolabına asıldı",
        relatedPostId: "afet-deprem-aile-plani",
        relatedReelId: "reel-yasli-bakim-destek",
      },
      {
        id: "afet-deprem-aile-hazirligi",
        title: "Deprem ve Afet İçin Aile Acil Durum Planı",
        shortChip: "Afet & deprem planı",
        keywords: ["deprem", "afet", "çanta", "toplanma alanı", "afad", "acil durum", "yangın"],
        situationSummary:
          "Afet anında ilk 72 saat için önceden hazırlanmış çanta, sabitlenmiş eşyalar ve bilinen toplanma alanı aile güvenliğinde en somut farkı yaratır.",
        rightsCheck:
          "Afet öncesi ve sırası davranış kuralları için daima AFAD resmî yönergeleri esas alınmalıdır.",
        legalOrOfficialBasis: [
          "AFAD (afad.gov.tr) — Resmî Afet ve Acil Durum Çantası ve Toplanma Alanı Rehberi.",
          "e-Devlet 'Afet ve Acil Durum Toplanma Alanı Sorgulama' hizmeti.",
        ],
        safeSteps: [
          "e-Devletten evinizin ve çocukların okulunun resmî toplanma alanını kaydedin.",
          "Şehir dışında yaşayan 1 ortak iletişim kişisi belirleyin ve numarasını kâğıda yazıp cüzdan/çantaya koyun.",
          "Su, kuru gıda, el feneri, düdük, powerbank, ilk yardım, düzenli ilaçlar ve kimlik fotokopilerini çıkışa yakın çantada tutun.",
          "Yatak başındaki ağır dolap ve rafları duvara sabitleyin.",
        ],
        commonMistakes: [
          "Acil çantayı hazırlayıp 3 yıl boyunca su/ilaç/pil tarihini hiç yenilememek.",
          "Afet anında telefonla uzun sesli arama yapıp şebekeyi kilitlemek (kısa SMS veya internet mesajı tercih edilir).",
          "Toplanma alanını yalnızca 1 kişinin bilip diğer aile üyelerine göstermemek.",
        ],
        expertPrepChecklist: [
          "e-Devlet toplanma alanı adresi",
          "Şehir dışı ortak irtibat kişisi telefon numarası",
          "Düzenli kullanılan kronik ilaç yedekleri",
          "6 ayda bir çanta yenileme takvim hatırlatıcısı",
        ],
        draftTemplateTitle: "Aile Afet İletişim & Toplanma Kartı (Yazdır / Kaydet)",
        draftTemplateBody:
          "AİLE AFET PLANI KARTI\n\n- Ev Toplanma Alanı (e-Devlet): [ADRES]\n- Yedek Buluşma Noktası: [ADRES]\n- Şehir Dışı Ortak İrtibat Kişisi: [AD — TELEFON]\n- Acil Numara: 112\n- Çanta Yenileme Tarihi (6 ay): [TARİH]",
        relatedPostId: "afet-deprem-aile-plani",
        relatedReelId: "reel-yasli-bakim-destek",
      },
      {
        id: "aile-dolandiricilik-kalkani",
        title: "Aile Büyüklerini Telefon, SMS ve Ses Klonlama Tuzaklarından Koruma",
        shortChip: "Aile dolandırıcılık kalkanı",
        keywords: ["aile büyüğü", "anne baba dolandırıcılık", "sahte polis", "sahte savcı", "ses klonlama", "aile parolası", "sms linki"],
        situationSummary:
          "Sahte polis/savcı aramaları, 'kargonuz teslim edilemedi' SMS linkleri ve yapay zekâ destekli ses klonlama aramaları özellikle aile büyüklerini hedef alır.",
        rightsCheck:
          "Hiçbir polis, savcı, hâkim veya banka çalışanı telefonda sizden para, altın, IBAN transferi veya SMS şifresi istemez. Şüpheli durumda telefonu kapatıp doğrudan 112'yi arayın.",
        legalOrOfficialBasis: [
          "Emniyet Genel Müdürlüğü Siber Suçlarla Mücadele uyarıları.",
          "Üretir AI Güvenliği Kalkanı (uretir.com/ai-guvenligi) — 6 gerçekçi senaryo ve test.",
        ],
        safeSteps: [
          "Ailece yalnızca sizin bildiğiniz tek kelimelik gizli bir 'Aile Güvenlik Parolası' belirleyin.",
          "Acil para isteyen bir ses aradığında telefonu kapatıp o yakını kendi kayıtlı numarasından geri arama kuralı koyun.",
          "Aile büyüklerinin telefonuna 'bilinmeyen SMS linkine asla tıklama, e-Devlet dışına şifre girme' notunu hatırlatın.",
          "Para gönderildi veya bilgi paylaşıldıysa saniyeler içinde bankayı ve 112'yi arayın.",
        ],
        commonMistakes: [
          "'Benim annem/babam kanmaz' deyip ses klonlama ve sahte savcı senaryosunu hiç konuşmamak.",
          "Arayan kişinin ekranda tanıdık veya resmî görünen numarasına körü körüne güvenmek.",
          "Panik anında kimseye danışmadan havale/EFT yapmak.",
        ],
        expertPrepChecklist: [
          "Belirlenmiş 1 gizli aile güvenlik parolası",
          "Telefon rehberinde kayıtlı banka resmî kayıp-çalıntı hattı",
          "112 Acil hızlı arama kaydı",
          "Ailece birlikte çözülen uretir.com/ai-guvenligi senaryoları",
        ],
        draftTemplateTitle: "Aile Büyükleri İçin 4 Maddelik Telefon Güvenlik Notu",
        draftTemplateBody:
          "TELEFON GÜVENLİK KURALLARIMIZ\n\n1. Polis, savcı veya banka asla para, altın veya SMS şifresi istemez → Hemen telefonu kapat!\n2. Tanıdık bir ses acil para isterse kapat, kendi rehberinden o kişiyi ara ve aile parolamızı sor.\n3. 'Kargonuz kaldı / icra / hediye' SMS linklerine tıklama.\n4. Şüpheli her durumda önce aile bireyini veya 112'yi ara.",
        relatedPostId: "cocuk-dijital-guvenlik-ai",
        relatedReelId: "reel-cocukla-ai-3-adim",
      },
      {
        id: "aile-hafizasi-sesli-ani-kasasi",
        title: "Her Ailenin Kendi Özel Müzesi: Gerçek Ses, İlk Araba ve Yadigârları 100 Yıl Saklama Rehberi",
        shortChip: "Özel aile müzesi & yadigâr",
        keywords: [
          "aile hafızası",
          "soy ağacı",
          "sesli anı",
          "dede",
          "nine",
          "aile kitabı",
          "eski fotoğraf",
          "anı müzesi",
          "aile müzesi",
          "özel müze",
          "yadigâr",
          "ilk araba",
          "eski ev",
          "alet",
          "eşya",
          "metaverse",
          "aile kasası",
        ],
        situationSummary:
          "Sadece büyük ailelerin değil, her ailenin kendi özel müzesi olabilir. Telefon değiştiğinde, hesap kapandığında ya da bir büyüğümüz aramızdan ayrıldığında en çok özlenen şey onların gerçek sesi, ilk aile arabasının hikâyesi, dedenin marangoz aletleri ve eski evin odaları olur. Bu hazineyi tek bir bulut uygulamasına hapsetmek yerine açık dosyalarda yerel olarak saklamak 100 yıl dayanır.",
        rightsCheck:
          "Aile büyüklerinin ses, fotoğraf ve yadigâr arşivini tutarken rızalarını alın; kişisel verileri ve sağlık/tapu notlarını internete açık klasörlerde değil kendi şifreli yerel diskinizde saklayın.",
        legalOrOfficialBasis: [
          "6698 sayılı KVKK: Aile bireylerinin kişisel ses ve görüntü kayıtlarını rıza ve mahremiyet içinde koruma ilkesi.",
          "e-Devlet Alt-Üst Soy Bilgisi Sorgulama: Resmî nüfus kayıtlarına dayalı temel soy ağacı kaynağı.",
        ],
        safeSteps: [
          "Bir akşam çay eşliğinde 10 dakika ayırıp büyüklerinize çocukluk kokuları, ilk aile arabası ve eski evin odalarıyla ilgili 3 sıcak soru sorun.",
          "Ses kayıtlarını sıkıştırılmış sohbet mesajları yerine kayıpsız WAV dosyası olarak tarih ve kişi adıyla kaydedin.",
          "İlk arabanın fotoğrafını, dedenin el aletlerini veya eski mektupları yıl ve kısa hikâyesiyle aynı yadigâr klasörüne ekleyin.",
          "Arşivi en az iki ayrı yerde (bilgisayar diski + harici USB disk) açık HTML 3B aile müzesiyle birlikte yedekleyin. Böylece ileride gezilebilir 3B/VR aile evine geçişte hiçbir kayıt boşa gitmez.",
        ],
        commonMistakes: [
          "Tüm aile fotoğraflarını, yadigâr kayıtlarını ve sesleri yalnızca tek bir telefon hafızasında yedeksiz bırakmak.",
          "'Nasıl olsa sonra sorarım' diyerek büyüklerle sesli sohbeti yıllarca ertelemek.",
          "Özel aile anılarını herkesin görebileceği sosyal medya hesaplarına izinsiz yüklemek.",
        ],
        expertPrepChecklist: [
          "e-Devlet alt-üst soy belgesi çıktısı",
          "Aile büyükleriyle sorulacak 5–10 sıcak anı sorusu",
          "İlk araba, eski ev ve yadigâr eşyaların net fotoğrafları",
          "Harici USB yedek disk (3-2-1 yedek kuralı)",
        ],
        draftTemplateTitle: "Özel Aile Müzesi İlk 10 Dakikalık Sesli Anı & Yadigâr Kartı",
        draftTemplateBody:
          "AİLE MÜZESİ KAYIT KARTI\n\n- Konuşan Büyüğümüz: [AD SOYAD · YAKINLIK]\n- Kayıt Tarihi & Şehir: [TARİH · ŞEHİR]\n- Yadigâr / İlk Araba Notu: [Örn. İlk Arabamız: 1986 Sedan · Dedenin marangoz rendesi]\n- Soru 1: Çocukluğunuzda gözünüzü kapatınca burnunuza gelen ilk koku hangisi?\n- Soru 2: İlk aile arabamızı ya da eski evimizi bir kelimeyle nasıl anlatırsınız?\n- Soru 3: 50 yıl sonra bu sesi dinleyecek torunlarınıza tek cümle ne bırakmak istersiniz?\n\nNot: Kaydı telefon yerine yerel diske .wav olarak saklayın ve ikinci bir diske yedekleyin.",
        relatedPostId: "cocuk-ekran-suresi-sozlesme",
        relatedReelId: "reel-yasli-bakim-destek",
      },
    ],
    relatedExistingTools: [
      {
        name: "AI Güvenliği Kalkanı",
        href: "/ai-guvenligi",
        reason: "Ses klonlama ve sahte link tuzaklarını ailenle birlikte 6 senaryoda test et.",
      },
      {
        name: "TeşvikAI",
        href: "/tesvik-ai",
        reason: "Aile yardımları, doğum parası ve SED gelir kriterini anında kontrol et.",
      },
      {
        name: "FiyatAI",
        href: "/fiyat-ai",
        reason: "Market paketlerinin gerçek birim fiyatını kıyaslayarak ev bütçeni koru.",
      },
    ],
    seo: {
      title: "AileAI · Her Ailenin Kendi Özel Müzesi, Dijital Güvenlik ve Afet Planı",
      description:
        "Sadece büyük ailelerin değil, her ailenin kendi özel 3B aile müzesi: gerçek ses kayıtları, ilk araba ve dede yadigârları, soy ağacı, çocuk güvenliği, ev bütçesi ve deprem aile planı.",
      keywords: [
        "aile ai",
        "özel aile müzesi",
        "aile hafıza kasası",
        "yadigâr vitrini",
        "ilk araba hatırası",
        "soy ağacı",
        "sesli anı kaydı",
        "çocuk ekran süresi",
        "dijital güvenlik",
        "ev bütçesi",
        "deprem aile planı",
      ],
    },
    updatedAt: "2027-01-02",
  },
];
