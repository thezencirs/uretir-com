import type { SocialAiChannel } from "./types";

export const TUKETICI_AND_EGITIM_CHANNELS: SocialAiChannel[] = [
  {
    slug: "tuketici-ai",
    name: "TüketiciAI",
    handle: "@tuketici.ai",
    category: "Tüketici Hakları & Alışveriş Kalkanı",
    shortTagline: "Cayma hakkı, ayıplı ürün, kargo & TÜBİS rehberi",
    bio: "İnternet alışverişi iadesi, bozuk telefon/beyaz eşya değişimi, hasarlı kargo, taahhüt iptali ve Tüketici Hakem Heyeti (TÜBİS) başvuruları için dikey postlar, Reels ve hak araştırma ajanı.",
    monogram: "TK",
    accent: "#fb923c",
    bgStart: "#26150b",
    bgEnd: "#100904",
    avatarBg: "#361d0e",
    verifiedLabel: "Üretir AI Profili",
    planetId: "finans",
    legalShield: {
      badge: "Bağlayıcı Hukuki Görüş Değildir",
      shortBanner:
        "TüketiciAI, 6502 sayılı Kanun kapsamında genel ön bilgilendirme sunar; bağlayıcı hukuki görüş değildir. Resmî başvuru için e-Devlet TÜBİS ve ALO 175'i kullanın; yüksek tutarlı uyuşmazlıklarda avukata başvurun.",
      fullNotice:
        "TüketiciAI içerikleri ve araştırma ajanı çıktıları 6502 sayılı Tüketicinin Korunması Hakkında Kanun'a ilişkin genel tüketici okuryazarlığı sağlar; avukatlık hizmeti veya hakem heyeti/mahkeme kararı yerine geçmez. Parasal sınırlar her yıl güncellenir; resmî başvuru öncesi e-Devlet TÜBİS ve Ticaret Bakanlığı ALO 175 üzerinden güncel şartları doğrulayın.",
      consentLabel:
        "TüketiciAI yanıtlarının genel bilgilendirme amaçlı olduğunu, bağlayıcı hukuki danışmanlık yerine geçmediğini ve resmî işlemler için TÜBİS / ALO 175 veya bir avukata başvurmam gerektiğini okudum ve kabul ediyorum.",
      authorityBasis:
        "6502 sayılı Tüketicinin Korunması Hakkında Kanun kapsamında genel tüketici bilgilendirmesi ve resmî başvuru hazırlığı sunulur.",
      officialInstitutions: [
        {
          name: "TÜBİS (Hakem Heyeti)",
          role: "Ücretsiz Online Tüketici Başvurusu",
          contact: "tuketicisikayeti.ticaret.gov.tr",
          url: "https://tuketicisikayeti.ticaret.gov.tr",
        },
        {
          name: "ALO 175 Tüketici Hattı",
          role: "Ticaret Bakanlığı Danışma",
          contact: "ALO 175",
          url: "https://tuketici.ticaret.gov.tr",
        },
        {
          name: "e-Devlet Kapısı",
          role: "Abonelik Fesih & Başvuru",
          contact: "turkiye.gov.tr",
          url: "https://www.turkiye.gov.tr",
        },
        {
          name: "BTK Tüketici Şikâyet",
          role: "İnternet & GSM Uyuşmazlıkları",
          contact: "tuketicisikayet.btk.gov.tr",
          url: "https://tuketicisikayet.btk.gov.tr",
        },
      ],
    },
    emergencyGuardrails: [
      {
        id: "tuketici-card-fraud",
        severity: "critical",
        triggers: ["kartım çalındı", "izinsiz çekim", "haberim olmadan", "kartımdan para", "dolandırıldım", "sahte mağaza"],
        title: "İZİNSİZ KART İŞLEMİ — İLK 10 DAKİKADA BANKANIZI ARAYIN",
        message:
          "Kartınızdan izinsiz çekim yapıldıysa hemen bankanızın müşteri hizmetlerinden kartı kapattırın ve harcama itirazı (chargeback) kaydı açtırın; ardından kolluk/savcılığa başvurun.",
        hotlines: [
          { label: "Acil / Siber İhbar", value: "112" },
          { label: "Ticaret Bakanlığı", value: "ALO 175", url: "https://tuketici.ticaret.gov.tr" },
        ],
      },
      {
        id: "tuketici-14-day-deadline",
        severity: "deadline",
        triggers: ["14 gün", "cayma", "iade süresi", "garanti bitiyor", "6 ay", "kargo hasarlı"],
        title: "TÜKETİCİ SÜRE HATIRLATMASI",
        message:
          "Mesafeli satışlarda 14 günlük cayma bildirimi ve hasarlı kargoda teslim anı tespiti zaman açısından kritiktir. Yazılı başvurunuzu (e-posta/platform kaydı) gecikmeden oluşturun.",
        hotlines: [
          { label: "TÜBİS Online Başvuru", value: "e-Devlet TÜBİS", url: "https://tuketicisikayeti.ticaret.gov.tr" },
          { label: "ALO 175", value: "175" },
        ],
      },
    ],
    quickQuestions: [
      "İnternetten aldığım ürünü 14 gün içinde iade etmek istiyorum, mağaza 'kutu açıldı iade yok' diyor",
      "Yeni aldığım telefon veya beyaz eşya bozuk çıktı, sadece tamir teklif ediyorlar; değişim isteyebilir miyim?",
      "Kargom kırık veya eksik geldi, kurye tutanak tutmadan gitti; ne yapmalıyım?",
      "İnternet veya GSM operatörüm yüksek taahhüt cayma bedeli çıkardı",
      "Kredi kartımdan haberim olmadan çekim yapıldı veya iptal edilen alışverişin parası yatmadı",
      "Tüketici Hakem Heyetine (TÜBİS) ücretsiz başvuru nasıl hazırlanır?",
    ],
    carousels: [
      {
        id: "14-gun-cayma-kutu-acildi",
        title: "14 Günlük Cayma Hakkı: 'Kutu Açıldı İade Yok' Ne Zaman Geçersiz?",
        topicTag: "Cayma Hakkı",
        publishedLabel: "Güncel Rehber",
        savesHint: "Online alışverişten önce kaydet",
        suggestedAgentPrompt:
          "İnternetten aldığım ürünü 14 gün içinde iade etmek istiyorum, mağaza 'kutu açıldı iade yok' diyor",
        caption:
          "İnternetten alınan ürünlerde kontrol amaçlı kutu açılması her üründe cayma hakkını bitirmez. İstisnaları ve yazılı bildirim kuralını 5 kartta gör.",
        hashtags: ["#TüketiciAI", "#CaymaHakkı", "#İadeHakları", "#ÜretirAI"],
        slides: [
          {
            kind: "cover",
            eyebrow: "6502 Ön Bilgi",
            headline: "'Kutu açıldı iade yok' sözü her zaman geçerli mi?",
            body: "İnternet alışverişinde tüketiciyi koruyan 14 günlük cayma çerçevesini ve gerçek istisnaları tanı.",
          },
          {
            kind: "fact",
            eyebrow: "01 · Genel Kural",
            headline: "Teslimden itibaren 14 gün içinde gerekçesiz cayma hakkı",
            body: "Mesafeli satışlarda ürünü fiziksel mağazadaki gibi incelemek için dış kargo paketini açmak kural olarak cayma hakkını ortadan kaldırmaz.",
          },
          {
            kind: "mistake",
            eyebrow: "02 · Gerçek İstisnalar",
            headline: "Hijyen, kişiye özel üretim ve hızlı bozulan ürünlere dikkat",
            body: "İç giyim/kulak içi hijyen koruma bandı açılmış ürünler, kişiye özel üretilen eşyalar veya anında ifa edilen dijital kodlar istisna kapsamında olabilir.",
          },
          {
            kind: "checklist",
            eyebrow: "03 · İspat Adımı",
            headline: "Cayma bildirimini 14 gün dolmadan yazılı yap",
            body: "Sözlü çağrı merkezi görüşmesi yerine platform iade talebi veya e-posta kaydını tarihli olarak sakla.",
            bullets: [
              "Fatura, sipariş ekranı ve red cevabının ekran görüntüsünü kaydet.",
              "Satıcı haksız reddederse TÜBİS üzerinden ücretsiz başvuru yolu açıktır.",
            ],
          },
          {
            kind: "legal",
            eyebrow: "Yasal Bilgilendirme",
            headline: "Güncel mevzuat ve resmî başvuru için ALO 175 / TÜBİS",
            body: "İstisna kategorileri yönetmelik güncellemelerine tabidir; kesin karar yetkili heyet veya mahkemeye aittir.",
            bullets: [
              "TÜBİS: tuketicisikayeti.ticaret.gov.tr",
              "Ticaret Bakanlığı: ALO 175",
            ],
            footnote: "Genel bilgilendirmedir; hukuki danışmanlık değildir.",
          },
        ],
      },
      {
        id: "kargo-hasar-4-adim",
        title: "Kargo Hasarlı Geldiğinde Tutanak ve 4 Adımlı İspat Kalkanı",
        topicTag: "Kargo Hakları",
        publishedLabel: "Güncel Rehber",
        savesHint: "Kargo beklerken kaydet",
        suggestedAgentPrompt: "Kargom kırık veya eksik geldi, kurye tutanak tutmadan gitti; ne yapmalıyım?",
        caption:
          "Özellikle elektronik, cam ve beyaz eşya kargolarında kutu açılış videosu ve tutanak alışkanlığı seni büyük zararlardan korur.",
        hashtags: ["#TüketiciAI", "#KargoHakları", "#OnlineAlışveriş", "#ÜretirAI"],
        slides: [
          {
            kind: "cover",
            eyebrow: "Kargo Kalkanı",
            headline: "Kargo kırık geldi, kurye tutanak tutmadı: 4 güvenli adım",
            body: "Teslim anı ve hemen sonrasında doğru delil toplamak iade sürecini belirler.",
          },
          {
            kind: "checklist",
            eyebrow: "01 · Kutuyu Açarken",
            headline: "Yüksek tutarlı paketi kesintisiz videoyla aç",
            body: "Kargo etiketi, barkod ve kapalı bant net görünecek şekilde tek çekim video almak en güçlü görsel kayıttır.",
          },
          {
            kind: "fact",
            eyebrow: "02 · Kurye Tutanak Reddi",
            headline: "Kurye beklemiyorsa aynı gün şubeye ve satıcıya yazılı bildir",
            body: "Kargoda bariz ezik varsa teslim almayıp iade etme seçeneğini değerlendir; sonradan fark edersen aynı gün yazılı kayıt aç.",
          },
          {
            kind: "example",
            eyebrow: "03 · Sorumluluk",
            headline: "Tüketici karşısında asıl muhatap satıcıdır",
            body: "Mesafeli satışta ürünün sağlam tesliminden satıcı sorumludur; 'kargoyla görüşün' yanıtını ekran görüntüsüyle sakla.",
          },
          {
            kind: "legal",
            eyebrow: "Resmî Başvuru & Uyarı",
            headline: "Uyuşmazlıkta TÜBİS ücretsiz başvuru kapısıdır",
            body: "Tüm belgelerle birlikte e-Devlet TÜBİS üzerinden başvuru yapılabilir.",
            bullets: ["TÜBİS: tuketicisikayeti.ticaret.gov.tr", "ALO 175"],
            footnote: "Genel bilgilendirmedir; bağlayıcı hukuki görüş değildir.",
          },
        ],
      },
      {
        id: "tubis-5-dakika-basvuru",
        title: "Tüketici Hakem Heyetine (TÜBİS) Ücretsiz Başvuru Hazırlığı",
        topicTag: "TÜBİS Rehberi",
        publishedLabel: "Güncel Rehber",
        savesHint: "Hakem heyeti için kaydet",
        suggestedAgentPrompt: "Tüketici Hakem Heyetine (TÜBİS) ücretsiz başvuru nasıl hazırlanır?",
        caption:
          "Hakem heyeti başvurusu için aracıya para ödemene gerek yok; e-Devlet üzerinden 5 belgeyle kendin hazırlayabilirsin.",
        hashtags: ["#TüketiciAI", "#TÜBİS", "#HakemHeyeti", "#ÜretirAI"],
        slides: [
          {
            kind: "cover",
            eyebrow: "Ücretsiz Resmî Yol",
            headline: "Tüketici Hakem Heyetine (TÜBİS) başvuru için 5 belge",
            body: "e-Devlet üzerinden tamamen ücretsiz başvuru yapmadan önce eksiksiz dosya hazırla.",
          },
          {
            kind: "checklist",
            eyebrow: "01 · Zorunlu Dosya",
            headline: "Eksik belge başvuruyu uzatır — bu 4 dosyayı PDF yap",
            body: "Başvuru ekranına yükleyeceğin belgeleri net ve okunaklı hazırla:",
            bullets: [
              "Fatura / e-Arşiv PDF (satıcı vergi no/mersis dahil)",
              "Ödeme dekontu veya kart ekstresi satırı",
              "Servis raporu / hasar fotoğrafı / yazışma ekran görüntüleri",
              "Net talep: Bedel iadesi mi, ücretsiz değişim mi?",
            ],
          },
          {
            kind: "fact",
            eyebrow: "02 · Parasal Sınır",
            headline: "Başvuru tutarına göre heyet mi mahkeme mi kontrol et",
            body: "Her yıl yeniden değerleme oranıyla güncellenen parasal sınırın altındaki uyuşmazlıklara Hakem Heyeti, üstüne Tüketici Mahkemesi (arabuluculuk şartıyla) bakar.",
          },
          {
            kind: "mistake",
            eyebrow: "03 · Sık Hata",
            headline: "Yanlış şirket unvanı seçme",
            body: "Pazar yerinin adını değil, faturayı kesen satıcının tam ticari unvanını ve vergi numarasını faturadan aynen gir.",
          },
          {
            kind: "legal",
            eyebrow: "Yasal Uyarı",
            headline: "Yüksek tutarlı ve karmaşık dosyalarda avukata danış",
            body: "Parasal sınırları her zaman Ticaret Bakanlığı resmî duyurusundan teyit et.",
            bullets: ["TÜBİS: tuketicisikayeti.ticaret.gov.tr", "ALO 175"],
            footnote: "Genel ön bilgilendirmedir; avukatlık hizmeti değildir.",
          },
        ],
      },
    ],
    reels: [
      {
        id: "reel-ayipli-4-hak",
        title: "Ayıplı Telefonda 4 Seçimlik Hakkın (Sadece Tamir Zorunlu Değil!)",
        topicTag: "Ayıplı Mal",
        durationLabel: "0:28",
        hookLine: "Yeni aldığın telefon 1 ayda bozuldu ve servis 'tamir ederiz' diyor — peki seçim hakkı kimde?",
        suggestedAgentPrompt:
          "Yeni aldığım telefon veya beyaz eşya bozuk çıktı, sadece tamir teklif ediyorlar; değişim isteyebilir miyim?",
        caption: "6502 sayılı Kanun m. 11 kapsamında ayıplı malda tüketicinin 4 seçimlik hakkı bulunur.",
        hashtags: ["#TüketiciAI", "#AyıplıMal", "#6502", "#ReelsTR"],
        scenes: [
          {
            durationSec: 5,
            badge: "KANCA",
            headline: "Yeni cihaz bozuldu: Sadece tamire razı olmak zorunda mısın?",
            subline: "6502 sayılı Kanun m. 11'deki 4 seçimlik hakkı 28 saniyede tanı.",
            captionText: "Ayıplı çıkan üründe satıcı sadece tamir dayatabilir mi?",
            emphasis: "hook",
          },
          {
            durationSec: 6,
            badge: "4 SEÇİMLİK HAK",
            headline: "1) Bedel iadesi  2) Ayıpsız misliyle değişim",
            subline: "3) Ücretsiz onarım  4) Ayıp oranında bedel indirimi.",
            captionText: "Kanunda 4 seçimlik hak vardır: İade, değişim, ücretsiz onarım veya indirim.",
            callout: "Tercih hakkı kural olarak tüketiciye aittir (orantısız güçlük istisnası hariç).",
            emphasis: "fact",
          },
          {
            durationSec: 6,
            badge: "İLK 6 AY",
            headline: "İlk 6 ayda ortaya çıkan ayıp teslimde var sayılır",
            subline: "İspat yükü bu dönemde genel olarak satıcıdadır.",
            captionText: "Teslimden itibaren ilk 6 ayda çıkan arızada ispat yükü tüketici lehinedir.",
            emphasis: "step",
          },
          {
            durationSec: 6,
            badge: "BELGELE",
            headline: "Servis formuna 'değişim/iade talep ediyorum' diye yazdır",
            subline: "Sadece 'onarım kabul' imzalarsan seçim hakkını onarımdan yana kullanmış olabilirsin.",
            captionText: "Yetkili servise teslim ederken talebini (iade/değişim) formda net yazdır.",
            emphasis: "warning",
          },
          {
            durationSec: 5,
            badge: "YASAL UYARI",
            headline: "Resmî başvuru: TÜBİS & ALO 175 · Yüksek tutarda avukat",
            subline: "TüketiciAI genel ön bilgilendirme sunar.",
            captionText: "Somut dosyanız için TÜBİS, ALO 175 veya bir avukata başvurun.",
            emphasis: "legal",
          },
        ],
      },
      {
        id: "reel-taahhut-cayma",
        title: "İnternet & GSM Taahhüt Cayma Bedeli Nasıl Sorgulanır?",
        topicTag: "Abonelik & BTK",
        durationLabel: "0:26",
        hookLine: "İptal etmek isteyince yüksek cayma bedeli çıktı — 3 adımda kontrol et.",
        suggestedAgentPrompt: "İnternet veya GSM operatörüm yüksek taahhüt cayma bedeli çıkardı",
        caption: "e-Devlet Abonelik Fesih ekranı ve BTK şikâyet kanalı sayesinde operatör iptal süreçlerini şeffaf yürütebilirsin.",
        hashtags: ["#TüketiciAI", "#BTK", "#Taahhüt", "#ReelsTR"],
        scenes: [
          {
            durationSec: 5,
            badge: "KANCA",
            headline: "Operatör yüksek cayma bedeli mi çıkardı?",
            subline: "Hemen ödemeden önce hesabın dayanağını yazılı iste.",
            captionText: "İnternet veya GSM iptalinde cayma bedeli hesabında 3 temel kontrol:",
            emphasis: "hook",
          },
          {
            durationSec: 6,
            badge: "01 · HESAP",
            headline: "Kullanılan indirim mi, kalan ay toplamı mı? Hangisi düşükse!",
            subline: "Tüketici lehine olan tutarın esas alınması temel ilkedir.",
            captionText: "Cayma bedeli, verilen indirimlerle kalan ay toplamından hangisi düşükse ona göre hesaplanır.",
            emphasis: "fact",
          },
          {
            durationSec: 5,
            badge: "02 · e-DEVLET",
            headline: "Fesih talebini e-Devlet Abonelik Fesih ekranından ver",
            subline: "Telefonla 'iptal ettik' sözüne güvenme; yazılı kayıt oluştur.",
            captionText: "e-Devlet Abonelik Fesih Başvurusu ile tarihli resmî kayıt oluşturabilirsin.",
            emphasis: "step",
          },
          {
            durationSec: 5,
            badge: "03 · İTİRAZ",
            headline: "Hizmet hiç verilmiyorsa BTK ve TÜBİS kapısı açıktır",
            subline: "Arıza kayıt numaralarını ve hız testi geçmişini sakla.",
            captionText: "Taahhüt edilen hizmet verilmiyorsa arıza kayıtlarıyla BTK'ya başvurabilirsin.",
            emphasis: "warning",
          },
          {
            durationSec: 5,
            badge: "YASAL UYARI",
            headline: "Resmî doğrulama: BTK Tüketici & ALO 175",
            subline: "Bu video genel bilgilendirme amaçlıdır.",
            captionText: "Kesin hesap ve itiraz için BTK Tüketici Şikâyet, TÜBİS veya avukata danışın.",
            emphasis: "legal",
          },
        ],
      },
      {
        id: "reel-kart-izinsiz-cekim",
        title: "Karttan İzinsiz Çekim Olursa İlk 10 Dakika",
        topicTag: "Kart Güvenliği",
        durationLabel: "0:25",
        hookLine: "Telefonuna hiç yapmadığın bir harcama SMS'i geldi — panik yok, ilk 10 dakikada bu sırayı uygula!",
        suggestedAgentPrompt:
          "Kredi kartımdan haberim olmadan çekim yapıldı veya iptal edilen alışverişin parası yatmadı",
        caption: "Ters ibraz (chargeback) ve anlık kart kapama adımlarını önceden bilmek maddi kaybı önler.",
        hashtags: ["#TüketiciAI", "#Chargeback", "#KartGüvenliği", "#ReelsTR"],
        scenes: [
          {
            durationSec: 5,
            badge: "ACİL SIRALAMA",
            headline: "Bilgin dışında kart çekimi oldu: İlk 10 dakika!",
            subline: "Hız ve yazılı kayıt burada her şeydir.",
            captionText: "Kartından izinsiz işlem yapıldığında hemen uygulaman gereken 3 adım:",
            emphasis: "warning",
          },
          {
            durationSec: 5,
            badge: "01 · KARTI KAPAT",
            headline: "Mobil uygulamadan kartı anında geçici/kalıcı kapat",
            subline: "Ardından bankanın resmî hattını arayıp harcama itirazı aç.",
            captionText: "1. Kartı internet alışverişine kapat ve bankadan harcama itirazı (chargeback) başlat.",
            emphasis: "step",
          },
          {
            durationSec: 5,
            badge: "02 · REFERANS NO",
            headline: "İtiraz takip numarasını ve SMS saatini kaydet",
            subline: "Yazılı başvuru formunu banka üzerinden teslim et.",
            captionText: "2. Banka itiraz kayıt numarasını ve işlem ekran görüntüsünü mutlaka sakla.",
            emphasis: "fact",
          },
          {
            durationSec: 5,
            badge: "03 · RESMÎ İHBAR",
            headline: "Dolandırıcılık şüphesinde kolluğa/savcılığa başvur",
            subline: "3D şifresini kimseyle paylaşma.",
            captionText: "3. Kimlik/kart hırsızlığı varsa kolluk veya Cumhuriyet Başsavcılığına bildir.",
            emphasis: "warning",
          },
          {
            durationSec: 5,
            badge: "YASAL UYARI",
            headline: "Hukuki süreç için bankan, savcılık ve avukata başvur",
            subline: "TüketiciAI genel bilgilendirme sunar.",
            captionText: "Bu içerik bilgilendirme amaçlıdır; resmî başvuru için bankanız ve yetkili mercilere başvurun.",
            emphasis: "legal",
          },
        ],
      },
    ],
    playbooks: [
      {
        id: "cayma-hakki-iade",
        title: "14 Günlük Cayma Hakkı ve Haksız İade Reddi Ön Araştırması",
        shortChip: "14 gün cayma & iade",
        keywords: ["cayma", "iade", "14 gün", "kutu açıldı", "internet alışverişi", "mağaza iade almıyor", "mesafeli satış"],
        situationSummary:
          "İnternetten alınan ürünlerde satıcıların 'ambalaj açıldı' gerekçesiyle iade talebini reddetmesi en sık yaşanan tüketici uyuşmazlığıdır.",
        rightsCheck:
          "6502 sayılı Kanun ve Mesafeli Sözleşmeler Yönetmeliği uyarınca istisna kapsamına girmeyen ürünlerde teslimden itibaren 14 gün içinde gerekçesiz cayma hakkı vardır. İstisna kontrolü ve reddin haklılığı fatura/ürün türüne göre değerlendirilir.",
        legalOrOfficialBasis: [
          "6502 sayılı Kanun m. 48 — Mesafeli sözleşmelerde 14 günlük cayma hakkı.",
          "Mesafeli Sözleşmeler Yönetmeliği m. 15 — Cayma hakkı istisnaları (hijyen, kişiye özel üretim vb.).",
          "e-Devlet TÜBİS — Ücretsiz Tüketici Hakem Heyeti başvuru sistemi.",
        ],
        safeSteps: [
          "Teslim tarihini kontrol edin ve 14 gün dolmadan platform veya e-posta üzerinden yazılı cayma bildirimi yapın.",
          "Ürünün kullanılmamış/hasarsız halini fotoğraflayıp kargo teslim fişini saklayın.",
          "Satıcının 'kutu açıldı' reddi yazılıysa ekran görüntüsünü ve faturanızı PDF yapın.",
          "Çözüm sağlanmazsa e-Devlet TÜBİS üzerinden satıcı vergi numarasıyla ücretsiz başvuru yapın.",
        ],
        commonMistakes: [
          "14 günlük süreyi sadece telefon görüşmesiyle geçirip yazılı kayıt bırakmamak.",
          "Ürünü satıcının belirttiği anlaşmalı kargo kodu dışında onaysız göndermek.",
          "Faturadaki satıcı yerine yalnızca pazar yeri adını yazmak.",
        ],
        expertPrepChecklist: [
          "e-Arşiv fatura PDF'i (satıcı unvanı ve vergi/MERSİS no)",
          "Teslim tarihi ekran görüntüsü",
          "14 gün içinde yapılmış yazılı cayma/iade talebi kaydı",
          "Satıcının iade ret cevabı",
        ],
        draftTemplateTitle: "TÜBİS / Satıcı İtiraz Özet Taslağı (14 Gün Cayma)",
        draftTemplateBody:
          "14 GÜNLÜK CAYMA HAKKI BAŞVURU ÖZETİ\n\n- Sipariş / Fatura No ve Tarih: [NO — TARİH]\n- Ürün Teslim Tarihi: [TARİH]\n- Yazılı Cayma Bildirim Tarihi: [TARİH]\n- Ürün ve Tutar: [ÜRÜN — TUTAR TL]\n\nÖzet: 6502 sayılı Kanun kapsamında yasal 14 günlük süre içinde yazılı cayma bildiriminde bulundum; ürün istisna kapsamında olmadığı halde iade talebim reddedildi. Fatura, teslim kaydı ve yazışmalar ektedir. Ödediğim [TUTAR] TL'nin tarafıma iadesini talep ederim.",
        relatedPostId: "14-gun-cayma-kutu-acildi",
        relatedReelId: "reel-ayipli-4-hak",
        urgencyNote: "Cayma bildiriminizi teslim tarihinden itibaren 14 gün dolmadan yazılı olarak kaydedin.",
      },
      {
        id: "ayipli-urun-degisim",
        title: "Ayıplı Elektronik / Beyaz Eşya ve 4 Seçimlik Hak Araştırması",
        shortChip: "Ayıplı ürün & değişim",
        keywords: ["ayıplı", "bozuk", "arızalı", "telefon", "bilgisayar", "beyaz eşya", "garanti", "servis", "değişim", "tamir"],
        situationSummary:
          "Yeni alınan veya garanti kapsamındaki ürün arızalandığında tüketiciler çoğu zaman yalnızca tamire mecbur bırakıldığını düşünür.",
        rightsCheck:
          "6502 sayılı Kanun m. 11 kapsamında ayıplı malda tüketicinin 4 seçimlik hakkı vardır: bedel iadesi, ayıpsız misliyle değişim, ücretsiz onarım veya bedel indirimi. İlk 6 ayda çıkan ayıplarda teslimde var olduğu karinesi tüketici lehinedir.",
        legalOrOfficialBasis: [
          "6502 sayılı Kanun m. 8–11 — Ayıplı mal tanımı, ispat yükü (6 ay) ve 4 seçimlik hak.",
          "Satış Sonrası Hizmetler Yönetmeliği — Azami tamir süresi (kural olarak 20 iş günü).",
        ],
        safeSteps: [
          "Arızayı gösteren net tarihli video/fotoğraf çekin.",
          "Ürünü yetkili servise teslim ederken servis formuna hangi seçimlik hakkınızı (değişim/iade/onarım) istediğinizi açıkça yazdırın.",
          "Azami tamir süresi aşılırsa veya arıza tekrarlarsa servis formlarını eksiksiz toplayın.",
          "Satıcı/servis seçimlik hakkınızı reddederse servis raporu ve faturayla TÜBİS'e (veya tutar yüksekse avukatla mahkemeye) başvurun.",
        ],
        commonMistakes: [
          "Servis teslim formunu okumadan 'onarım istiyorum' kutusu işaretli imzalamak.",
          "Yetkisiz tamirciye açtırıp garanti kapsamı tartışması doğurmak.",
          "Servis fişlerini ve arıza tarihlerini kaybetmek.",
        ],
        expertPrepChecklist: [
          "Satın alma faturası ve garanti belgesi",
          "Yetkili servis giriş/çıkış formları ve arıza raporu",
          "Arızayı gösteren video/fotoğraf kayıtları",
          "Satıcıya iletilen yazılı değişim/iade talebi",
        ],
        draftTemplateTitle: "Ayıplı Mal Seçimlik Hak Başvuru Özeti",
        draftTemplateBody:
          "AYIPLI MAL SEÇİMLİK HAK TALEBİ (Ön Taslak)\n\n- Fatura Tarihi ve Tutarı: [TARİH — TUTAR TL]\n- Ürün Marka / Model / Seri No: [BİLGİ]\n- Arıza Tarihi ve Servis Kayıt No: [TARİH — NO]\n\nÖzet: Satın aldığım üründe [ARIZA] meydana gelmiştir. 6502 sayılı Kanun m. 11 kapsamındaki seçimlik haklarımdan [ayıpsız misliyle değişim / bedel iadesi] hakkımı kullanmak istiyorum. Gereğini arz ederim.",
        relatedPostId: "tubis-5-dakika-basvuru",
        relatedReelId: "reel-ayipli-4-hak",
      },
      {
        id: "kargo-hasar-eksik",
        title: "Hasarlı veya Eksik Kargo Teslimi Ön Araştırması",
        shortChip: "Hasarlı / eksik kargo",
        keywords: ["kargo", "kırık", "hasarlı", "eksik ürün", "tutanak", "kurye", "paket yırtık", "teslim edilmedi"],
        situationSummary:
          "Kargonun hasarlı veya eksik ulaşması ve kuryenin tutanak tutmadan ayrılması sık yaşanan bir mağduriyet alanıdır.",
        rightsCheck:
          "Mesafeli satışlarda ürün tüketiciye sağlam ulaşana kadar sorumluluk satıcıdadır. Tutanak alınamasa bile aynı gün oluşturulan açılış videosu, fotoğraf ve yazılı bildirimler ispatta önemli rol oynar.",
        legalOrOfficialBasis: [
          "6502 sayılı Kanun & Mesafeli Sözleşmeler Yönetmeliği — Malın teslimine kadar satıcının sorumluluğu.",
          "e-Devlet TÜBİS & ALO 175 — Hasarlı teslim uyuşmazlığı başvuru kanalları.",
        ],
        safeSteps: [
          "Koli dıştan bariz hasarlıysa kurye yanında fotoğraf çekin ve mümkünse hasar tespit tutanağı isteyin veya teslim almayın.",
          "Sonradan fark ettiyseniz aynı gün kargo şubesine, pazar yerine ve satıcıya fotoğraf/video ile yazılı başvurun.",
          "Kargo takip kodunu ve teslim saatini ekran görüntüsüyle kaydedin.",
          "Satıcı zararınızı karşılamazsa fatura ve kayıtlarla TÜBİS başvurusu hazırlayın.",
        ],
        commonMistakes: [
          "Günlerce bekleyip sonradan hasar bildirmek.",
          "Dış ambalajı ve kargo etiketini fotoğraflamadan çöpe atmak.",
          "Yalnızca kargo firmasıyla sözlü görüşüp satıcıya yazılı bildirim yapmamak.",
        ],
        expertPrepChecklist: [
          "Kargo barkodu ve dış kutu hasar fotoğrafları",
          "Varsa kutu açılış videosu",
          "Aynı gün satıcı/kargo firmasına açılan destek kaydı",
          "Sipariş faturası",
        ],
        draftTemplateTitle: "Hasarlı Kargo Aynı Gün Yazılı Bildirim Metni",
        draftTemplateBody:
          "HASARLI / EKSİK TESLİM BİLDİRİMİ\n\n- Sipariş No / Kargo Takip No: [NO]\n- Teslim Tarih ve Saati: [TARİH SAAT]\n\nAçıklama: Tarafıma teslim edilen paket [hasarlı/eksik] çıkmıştır. Ambalaj ve ürün fotoğrafları ektedir. Kurye tutanak düzenlemeden ayrıldığı için aynı gün yazılı bildirimde bulunuyorum. Ürünün ücretsiz değişimini veya bedel iadesini talep ederim.",
        relatedPostId: "kargo-hasar-4-adim",
        relatedReelId: "reel-ayipli-4-hak",
      },
      {
        id: "abonelik-taahhut-iptal",
        title: "İnternet / GSM Taahhüt Cayma Bedeli & Abonelik İptali",
        shortChip: "İnternet & GSM taahhüt",
        keywords: ["taahhüt", "cayma bedeli", "internet", "gsm", "operatör", "fatura", "abonelik iptal", "btk", "hız düşük"],
        situationSummary:
          "Yüksek cayma bedeli çıkarılması, taahhüt edilen internet hızının verilmemesi veya iptal talebinin sürüncemede bırakılması sık karşılaşılan abonelik sorunlarıdır.",
        rightsCheck:
          "Abonelik Sözleşmeleri Yönetmeliği uyarınca cayma bedeli hesaplanırken tüketiciye sağlanan indirimlerle kalan ay bedellerinden hangisi tüketici lehineyse onun esas alınması temel ilkedir; ayıplı hizmette (sürekli kesinti/hız düşüklüğü) haklı fesih gündeme gelebilir.",
        legalOrOfficialBasis: [
          "6502 sayılı Kanun m. 52 — Abonelik sözleşmeleri ve fesih hakkı.",
          "BTK Tüketici Şikâyet Sistemi (tuketicisikayet.btk.gov.tr).",
          "e-Devlet Abonelik Fesih Başvurusu ekranı.",
        ],
        safeSteps: [
          "İptal talebinizi telefon yerine e-Devlet Abonelik Fesih Başvurusu üzerinden resmî olarak iletin.",
          "Çıkarılan cayma bedelinin kalem kalem yazılı hesap dökümünü talep edin.",
          "Sürekli internet kesintisi/düşük hız varsa arıza kayıt numaralarını ve tarihli hız testlerini saklayın.",
          "Haksız fatura veya yüksek cayma bedelinde BTK Tüketici Şikâyet ve TÜBİS üzerinden başvurun.",
        ],
        commonMistakes: [
          "Modem veya ekipmanı iade etmeden/teslim fişi almadan aboneliği kapattığını sanmak.",
          "Yalnızca telefon görüşmesiyle iptal isteyip yazılı kayıt tutmamak.",
          "İtiraz edilen faturayı tamamen unutup yasal takibe düşmesine izin vermek.",
        ],
        expertPrepChecklist: [
          "Abonelik sözleşmesi ve taahhüt özeti",
          "e-Devlet fesih başvuru belgesi",
          "Cayma bedeli fatura dökümü",
          "Arıza kayıt numaraları ve modem teslim fişi (varsa)",
        ],
        draftTemplateTitle: "Operatör Cayma Bedeli Döküm & İtiraz Talebi",
        draftTemplateBody:
          "ABONELİK CAYMA BEDELİ İTİRAZ VE DÖKÜM TALEBİ\n\n- Abone / Hizmet No: [NO]\n- Fatura No ve Tutar: [NO — TUTAR TL]\n\nTalep: Tarafıma yansıtılan cayma bedelinin sağlanan indirimler ve kalan dönem kıyasını içeren kalem kalem yazılı dökümünü talep ediyorum. [Varsa: Hizmet sürekli kesildiği/hız sağlanmadığı için arıza kayıtlarım ektedir.] Haksız tutarın iptalini rica ederim.",
        relatedPostId: "tubis-5-dakika-basvuru",
        relatedReelId: "reel-taahhut-cayma",
      },
      {
        id: "kart-chargeback-itiraz",
        title: "Kredi Kartı İzinsiz Çekim & İptal İadesi (Ters İbraz)",
        shortChip: "Kart izinsiz çekim",
        keywords: ["kredi kartı", "izinsiz", "çekim", "chargeback", "ters ibraz", "iade yatmadı", "aidat", "banka itiraz"],
        situationSummary:
          "İzinsiz kart kullanımı veya iptal edildiği halde karta iadesi yapılmayan alışverişlerde bankaya yapılan harcama itirazı (chargeback) tüketiciyi koruyan güçlü bir mekanizmadır.",
        rightsCheck:
          "Bilginiz dışında gerçekleşen işlem veya teslim edilmeyen/iptal edilen hizmette bankanıza yazılı harcama itirazı yapma hakkınız vardır. Süreler kart kuruluşu kurallarına göre sınırlı olduğundan vakit kaybetmeden başvurmak gerekir.",
        legalOrOfficialBasis: [
          "5464 sayılı Banka Kartları ve Kredi Kartları Kanunu — Kart hamili itiraz ve bildirim esasları.",
          "TBB Bireysel Müşteri Hakem Heyeti ve TÜBİS — Bankacılık uyuşmazlık başvuru yolları.",
        ],
        safeSteps: [
          "İzinsiz işlemde derhal kartı kapattırın ve bankadan harcama itirazı (chargeback) kaydı açın.",
          "İptal edilen alışverişin iadesi yatmadıysa satıcı iptal onayını ekstreyle birlikte bankaya sunun.",
          "Bankanın verdiği başvuru takip numarasını saklayın ve yazılı yanıt isteyin.",
          "Dolandırıcılık unsuru varsa kolluk/savcılık başvurusunu da eşzamanlı yapın.",
        ],
        commonMistakes: [
          "Ekstre kesilene kadar bekleyip itirazı haftalarca geciktirmek.",
          "Satıcıyla yapılan iptal yazışmalarını silmek.",
          "Telefondan arayan sahte 'banka iade birimi' kişilerine SMS şifresi vermek.",
        ],
        expertPrepChecklist: [
          "İşlem tarih, saat ve tutarını gösteren ekstre/ekran görüntüsü",
          "Kart iptal ve harcama itirazı başvuru numarası",
          "Varsa satıcının iptal veya teslimat yapmadığına dair kayıtlar",
          "Varsa kolluk/savcılık müracaat belgesi",
        ],
        draftTemplateTitle: "Banka Harcama İtirazı (Ters İbraz) Ön Metni",
        draftTemplateBody:
          "HARCAMA İTİRAZI (CHARGEBACK) ÖN METNİ\n\n- Kartın Son 4 Hanesi: [XXXX]\n- İşlem Tarihi, Üye İşyeri ve Tutar: [TARİH — İŞYERİ — TUTAR TL]\n- İtiraz Nedeni: [Bilgim dışında işlem / İptal edildiği halde iade yapılmadı / Hizmet teslim edilmedi]\n\nTalep: İlgili işlemin harcama itirazı kapsamında incelenerek tutarın tarafıma iadesini ve sürecin yazılı olarak bildirilmesini arz ederim.",
        relatedPostId: "tubis-5-dakika-basvuru",
        relatedReelId: "reel-kart-izinsiz-cekim",
      },
      {
        id: "tubis-basvuru-hazirligi",
        title: "TÜBİS Tüketici Hakem Heyeti Adım Adım Başvuru Hazırlığı",
        shortChip: "TÜBİS başvurusu",
        keywords: ["tübis", "hakem heyeti", "tüketici şikayeti", "başvuru", "edevlet tüketici", "dilekçe"],
        situationSummary:
          "Parasal sınır dahilindeki tüketici uyuşmazlıklarında e-Devlet TÜBİS üzerinden hiçbir ücret ödemeden online başvuru yapılabilir.",
        rightsCheck:
          "Hakem heyeti başvurusu ücretsizdir ve avukat zorunluluğu bulunmaz; ancak güncel parasal sınırın üzerindeki uyuşmazlıklarda tüketici mahkemesi ve arabuluculuk süreci gerekir.",
        legalOrOfficialBasis: [
          "6502 sayılı Kanun m. 68 — Tüketici Hakem Heyetlerine başvuru ve yıllık parasal sınırlar.",
          "TÜBİS (tuketicisikayeti.ticaret.gov.tr) — Resmî online başvuru kapısı.",
        ],
        safeSteps: [
          "Faturanızı, ödeme dekontunuzu, yazışmalarınızı ve varsa servis raporunu tek tek PDF/JPG hazırlayın.",
          "e-Devlet üzerinden TÜBİS'e girip faturadaki satıcı vergi/MERSİS numarasıyla doğru firmayı seçin.",
          "Olayı kısa, tarih sırasıyla ve duygusal ifadelerden arındırarak yazın; net talebinizi (iade/değişim) belirtin.",
          "Başvuru sonrası karar durumunu yine TÜBİS ekranından takip edin.",
        ],
        commonMistakes: [
          "Faturayı yüklemeden veya satıcı unvanını yanlış girerek başvurunun usulden reddine yol açmak.",
          "Ne talep ettiğini (bedel iadesi mi, değişim mi) açıkça yazmamak.",
          "Güncel parasal sınırı aşan tutar için yanlış mercie başvurmak.",
        ],
        expertPrepChecklist: [
          "Fatura PDF'i (vergi no / MERSİS no okunaklı)",
          "Ödeme belgesi / ekstre",
          "Satıcı yazışmaları veya servis formu",
          "Net talep tutarı ve tarih özeti",
        ],
        draftTemplateTitle: "TÜBİS Başvuru Açıklama Alanı Örnek Yapısı",
        draftTemplateBody:
          "TÜBİS BAŞVURU AÇIKLAMA ÖZETİ\n\n[TARİH] tarihinde [SATICI UNVANI] firmasından [TUTAR] TL bedelle [ÜRÜN/HİZMET] satın aldım (Fatura ektedir). [TARİH] tarihinde [SORUN: cayma bildirimi / arıza / hasarlı teslim] gerçekleşti. Satıcıya yazılı başvurmama rağmen talebim karşılanmadı (yazışmalar ektedir).\n\n6502 sayılı Kanun uyarınca [bedel iadesi / ayıpsız misliyle değişim] talebimin kabulünü arz ederim.",
        relatedPostId: "tubis-5-dakika-basvuru",
        relatedReelId: "reel-ayipli-4-hak",
      },
    ],
    relatedExistingTools: [
      {
        name: "İndirimAI",
        href: "/indirim-ai",
        reason: "Satın almadan önce 30/90/360 günlük dip fiyat geçmişini ve sahte indirimleri kontrol et.",
      },
      {
        name: "FiyatAI",
        href: "/fiyat-ai",
        reason: "Farklı gramaj ve paketlerdeki gerçek birim fiyatı (₺/kg, ₺/L) anında kıyasla.",
      },
      {
        name: "PuanAI",
        href: "/puan-ai",
        reason: "Banka kartı kampanya şartlarını resmî kaynak bağlantılarıyla doğrula.",
      },
    ],
    seo: {
      title: "TüketiciAI — Cayma Hakkı, Ayıplı Ürün, Kargo & TÜBİS Araştırma Ajanı",
      description:
        "14 günlük cayma hakkı, ayıplı ürün değişimi, kargo hasar tutanağı, taahhüt iptali ve ücretsiz TÜBİS başvurusu için dikey 4:5 postlar, 9:16 Reels ve ön araştırma ajanı.",
      keywords: ["tüketici ai", "14 gün cayma hakkı", "ayıplı mal değişim", "tübis başvuru", "kargo hasar tutanağı"],
    },
    updatedAt: "2026-12-21",
  },
  {
    slug: "egitim-ai",
    name: "EğitimAI",
    handle: "@egitim.ai",
    category: "Sınav, Dil & Akıllı Öğrenme Rehberi",
    shortTagline: "YKS/LGS/KPSS planı, dil rutini & etik AI ders yardımcısı",
    bio: "Ödev kopyalamadan yapay zekâyı kişisel öğretmene çevirme, YKS/LGS/KPSS deneme analizi, KYK takvim hazırlığı ve kalıcı yabancı dil rutini için dikey postlar, Reels ve öğrenci/veli ajanı.",
    monogram: "EG",
    accent: "#a78bfa",
    bgStart: "#18122b",
    bgEnd: "#0a0814",
    avatarBg: "#251c42",
    verifiedLabel: "Üretir AI Profili",
    planetId: "gundem",
    legalShield: {
      badge: "Resmî Sınav Kılavuzu Değildir",
      shortBanner:
        "EğitimAI genel öğrenme ve çalışma planı rehberliği sunar; ÖSYM, MEB, YÖK veya GSB resmî duyurularının yerine geçmez. Kesin tarih, puan ve başvuru şartlarını daima resmî kurumlardan doğrulayın.",
      fullNotice:
        "EğitimAI içerikleri ve araştırma ajanı yalnızca verimli ders çalışma, sınav stratejisi ve öğrenme yöntemleri konusunda genel rehberlik sağlar. Resmî sınav tarihleri, taban puanlar, burs/yurt şartları ve okul yönetmelikleri değişebilir; her başvuru öncesi ÖSYM, MEB, YÖK ve GSB KYK resmî kılavuzlarını esas alın.",
      consentLabel:
        "EğitimAI yanıtlarının genel öğrenme ve çalışma rehberliği olduğunu; resmî sınav kılavuzu, psikolojik danışmanlık veya kurum kararı yerine geçmediğini okudum ve kabul ediyorum.",
      authorityBasis:
        "Genel eğitim planlaması ve akademik dürüstlük odaklı rehberlik sunulur; resmî mevzuat duyuruları ilgili bakanlık ve kurumlara aittir.",
      officialInstitutions: [
        {
          name: "ÖSYM",
          role: "YKS, KPSS, ALES & Resmî Kılavuzlar",
          contact: "osym.gov.tr",
          url: "https://www.osym.gov.tr",
        },
        {
          name: "T.C. Millî Eğitim Bakanlığı",
          role: "LGS, e-Okul & Müfredat",
          contact: "meb.gov.tr · 444 0 632",
          url: "https://www.meb.gov.tr",
        },
        {
          name: "YÖK Atlas",
          role: "Üniversite & Bölüm Tercih Verileri",
          contact: "yokatlas.yok.gov.tr",
          url: "https://yokatlas.yok.gov.tr",
        },
        {
          name: "GSB KYK",
          role: "Burs, Kredi ve Yurt Başvuruları",
          contact: "kygm.gsb.gov.tr",
          url: "https://kygm.gsb.gov.tr",
        },
      ],
    },
    emergencyGuardrails: [
      {
        id: "egitim-deadline",
        severity: "deadline",
        triggers: ["tercih son günü", "başvuru son", "kayıt son", "ösym son gün", "kyk son gün", "yatay geçiş son"],
        title: "RESMÎ TAKVİM DOĞRULAMA HATIRLATMASI",
        message:
          "Sınav, tercih, burs ve yatay geçiş tarihleri saat 23:59 sınırına tabidir ve güncellenebilir. İşleminizi son saate bırakmadan ÖSYM / MEB / YÖK / GSB resmî duyurusundan doğrulayın.",
        hotlines: [
          { label: "ÖSYM", value: "osym.gov.tr", url: "https://www.osym.gov.tr" },
          { label: "MEB İletişim", value: "444 0 632", url: "https://www.meb.gov.tr" },
        ],
      },
    ],
    quickQuestions: [
      "YKS, LGS veya KPSS için haftalık gerçekçi çalışma planımı nasıl kurmalıyım?",
      "Deneme sınavı netlerim sabit kaldı, hata analizini nasıl yapmalıyım?",
      "Günde 20 dakika ayırarak yabancı dil konuşma ve kelime pratiği nasıl yapılır?",
      "KYK burs/kredi, yurt veya üniversite yatay geçiş sürecine nasıl hazırlanmalıyım?",
      "Yapay zekâya ödev yaptırmadan ondan özel öğretmen gibi nasıl yararlanabilirim?",
      "Sınav kaygısı ve odak dağınıklığı yaşarken çalışma düzenimi nasıl toparlayabilirim?",
    ],
    carousels: [
      {
        id: "ai-ozel-ogretmen-5-yol",
        title: "Yapay Zekâya Ödev Yaptırmadan Onu Özel Öğretmenin Yapmanın 5 Yolu",
        topicTag: "Etik AI Öğrenme",
        publishedLabel: "Güncel Rehber",
        savesHint: "Öğrenci & veliler için kaydet",
        suggestedAgentPrompt:
          "Yapay zekâya ödev yaptırmadan ondan özel öğretmen gibi nasıl yararlanabilirim?",
        caption:
          "Cevabı doğrudan kopyalamak seni geriletir; doğru 5 komutla yapay zekâyı sabırlı bir özel öğretmene dönüştürebilirsin.",
        hashtags: ["#EğitimAI", "#DersÇalışma", "#YapayZekâEğitim", "#ÜretirAI"],
        slides: [
          {
            kind: "cover",
            eyebrow: "Akıllı Öğrenme",
            headline: "Ödevini yaptırma — yapay zekâyı özel öğretmenin yap: 5 yol",
            body: "Sınavda yanında ekran olmayacak; asıl güç konuyu gerçekten anlamakta.",
          },
          {
            kind: "checklist",
            eyebrow: "01 · İpucu İste",
            headline: "'Çözümü verme, sadece ilk adım ipucunu ver' kuralı",
            body: "Takıldığın soruda cevabı değil yönlendirmeyi iste; beynin zorlandığında kalıcı öğrenir.",
          },
          {
            kind: "example",
            eyebrow: "02 · Kendi Anlatımını Test Et",
            headline: "Konuyu kendi cümlelerinle anlat, eksiklerini buldur",
            body: "'Şu konuyu 12 yaşındaki birine anlatır gibi yazdım; hatalı veya eksik yerlerimi işaretle' yöntemi en hızlı pekiştirme tekniğidir.",
          },
          {
            kind: "checklist",
            eyebrow: "03 · Mini Sınav",
            headline: "Ders notundan 5 adet yeni nesil soru ürettir",
            body: "Hatalı çözdüğün her soruda 'neden yanlış yaptım?' açıklamasını iste.",
            bullets: [
              "Kaynak ve rakamları ders kitabınla mutlaka teyit et.",
              "Ödevi kendi cümlelerinle yaz; kopyala-yapıştır akademik ihlaldir.",
            ],
          },
          {
            kind: "legal",
            eyebrow: "Bilgilendirme Sınırı",
            headline: "Resmî müfredat ve sınav kılavuzları esas alınır",
            body: "Yapay zekâ nadiren de olsa hatalı bilgi üretebilir; ders kitabı ve öğretmeninle teyit et.",
            bullets: ["MEB: meb.gov.tr", "ÖSYM: osym.gov.tr", "AI Sözlüğü: uretir.com/ai-sozlugu"],
            footnote: "Genel eğitim rehberidir; resmî sınav kılavuzu yerine geçmez.",
          },
        ],
      },
      {
        id: "deneme-analizi-sistemi",
        title: "YKS, LGS ve KPSS İçin Net Artıran Deneme Analizi Nasıl Yapılır?",
        topicTag: "Sınav Stratejisi",
        publishedLabel: "Güncel Rehber",
        savesHint: "Her denemeden sonra kaydet",
        suggestedAgentPrompt: "Deneme sınavı netlerim sabit kaldı, hata analizini nasıl yapmalıyım?",
        caption:
          "Deneme çözmek tek başına net artırmaz; asıl sıçrama, yanlışları 4 kategoriye ayırdığın 20 dakikalık analizde gelir.",
        hashtags: ["#EğitimAI", "#YKS", "#LGS", "#KPSS"],
        slides: [
          {
            kind: "cover",
            eyebrow: "Net Artırma Sistemi",
            headline: "Deneme netlerin sabit mi kaldı? 4 kutulu hata analizi",
            body: "Çok deneme değil, doğru analiz edilmiş deneme puan kazandırır.",
          },
          {
            kind: "checklist",
            eyebrow: "01 · 4 Hata Tipi",
            headline: "Her yanlış soruyu bu 4 etiketten biriyle işaretle",
            body: "Sebebi bilmeden aynı konuya tekrar çalışmak zaman kaybettirir:",
            bullets: [
              "Bilgi eksiği (konuyu bilmiyordum)",
              "Dikkat/okuma hatası (kökü yanlış okudum)",
              "Süre baskısı (yetişmedi)",
              "Yorum/tuzak şık (iki şık arasında kaldım)",
            ],
          },
          {
            kind: "fact",
            eyebrow: "02 · Yanlış Defteri",
            headline: "Aynı dersten haftada en çok hata çıkan 2 konuyu seç",
            body: "Bütün müfredatı baştan taramak yerine en çok net kaybettiren 2 konuya odaklan.",
          },
          {
            kind: "example",
            eyebrow: "03 · 7 Gün Tekrarı",
            headline: "Yanlış soruları 7 gün sonra çözümsüz yeniden çöz",
            body: "Aynı soruyu bir hafta sonra tek başına çözebiliyorsan o açık kapanmıştır.",
          },
          {
            kind: "legal",
            eyebrow: "Resmî Kaynak Hatırlatması",
            headline: "Güncel sınav formatı için ÖSYM ve MEB kılavuzunu izle",
            body: "Sınav süreleri ve soru dağılımları resmî kılavuzlarda açıklanır.",
            bullets: ["ÖSYM: osym.gov.tr", "MEB: meb.gov.tr", "YÖK Atlas: yokatlas.yok.gov.tr"],
            footnote: "Genel çalışma rehberliğidir; resmî kurum duyurusu değildir.",
          },
        ],
      },
      {
        id: "gunde-20-dakika-dil",
        title: "Günde 20 Dakikayla Kalıcı Yabancı Dil Öğrenme Rutini",
        topicTag: "Yabancı Dil",
        publishedLabel: "Güncel Rehber",
        savesHint: "Günlük dil rutini için kaydet",
        suggestedAgentPrompt:
          "Günde 20 dakika ayırarak yabancı dil konuşma ve kelime pratiği nasıl yapılır?",
        caption:
          "Haftada bir 3 saat çalışmak yerine her gün 20 dakika 4 bloklu rutin kurmak konuşma ve dinlemeyi hızla açar.",
        hashtags: ["#EğitimAI", "#İngilizce", "#DilÖğrenme", "#ÜretirAI"],
        slides: [
          {
            kind: "cover",
            eyebrow: "20 Dakika Rutini",
            headline: "Her gün 20 dakikayla kalıcı yabancı dil planı",
            body: "Mükemmel gramer beklemek yerine her gün küçük ama canlı temas kur.",
          },
          {
            kind: "checklist",
            eyebrow: "01 · 5+5+5+5 Bölmesi",
            headline: "20 dakikayı 4 kısa bloğa böl",
            body: "Tek düze kelime ezberi yerine dört beceriyi dengeli çalıştır:",
            bullets: [
              "5 dk: Cümle içinde 5 yeni kelime (tekrar kartı)",
              "5 dk: Kısa sesli dinleme (kendi seviyende)",
              "5 dk: Yüksek sesle tekrar (gölgeleme / shadowing)",
              "5 dk: 3 cümlelik günlük özet yazma",
            ],
          },
          {
            kind: "mistake",
            eyebrow: "02 · En Büyük Engel",
            headline: "Hata yapmaktan korkup hiç konuşmamak",
            body: "Dil, sınav kâğıdında değil yüksek sesle kullanıldığında oturur.",
          },
          {
            kind: "example",
            eyebrow: "03 · Ücretsiz Pratik",
            headline: "Üretir OyunAI Memo ile reklamsız kelime hafıza pratiği",
            body: "Günlük 5 dakikalık kelime tekrarını oyuna çevirip kalıcılığı artır.",
          },
          {
            kind: "legal",
            eyebrow: "Bilgilendirme",
            headline: "Sertifika ve dil sınavları için resmî kılavuzları kontrol et",
            body: "YDS, YÖKDİL ve uluslararası sınav şartlarını ilgili kurum sayfasından doğrula.",
            bullets: ["ÖSYM YDS/YÖKDİL: osym.gov.tr", "OyunAI Memo: uretir.com/oyun-ai"],
            footnote: "Genel dil öğrenme rehberidir.",
          },
        ],
      },
    ],
    reels: [
      {
        id: "reel-aktif-hatirlama",
        title: "Neden Saatlerce Çalışıp Unutuyorsun? Aktif Hatırlama Kuralı",
        topicTag: "Öğrenme Bilimi",
        durationLabel: "0:26",
        hookLine: "Altını fosforlu kalemle çizmek neden en düşük verimli çalışma yöntemi?",
        suggestedAgentPrompt:
          "YKS, LGS veya KPSS için haftalık gerçekçi çalışma planımı nasıl kurmalıyım?",
        caption: "Pasif okuma yerine aktif hatırlama + aralıklı tekrar ile çalışma süreni yarıya indirebilirsin.",
        hashtags: ["#EğitimAI", "#DersÇalışma", "#VerimliÇalışma", "#ReelsTR"],
        scenes: [
          {
            durationSec: 5,
            badge: "KANCA",
            headline: "Saatlerce okuyup denemede neden unutuyorsun?",
            subline: "Çünkü tekrar okumak 'tanıdıklık yanılsaması' yaratır.",
            captionText: "Altını çizip tekrar okumak beyni kandırır; işte gerçek yöntem:",
            emphasis: "hook",
          },
          {
            durationSec: 6,
            badge: "01 · KAPAT & ANLAT",
            headline: "Kitabı kapat, 3 dakikada boş kâğıda özetle",
            subline: "Hatırlayamadığın boşluklar tam olarak çalışman gereken yerlerdir.",
            captionText: "Konuyu bitirince kitabı kapatıp aklında kalanları boş kâğıda dök.",
            emphasis: "step",
          },
          {
            durationSec: 5,
            badge: "02 · 1-3-7 GÜN",
            headline: "Aralıklı tekrar: 1. gün, 3. gün ve 7. gün 5'er dakika",
            subline: "Tek gecede 3 saat yerine bölünmüş tekrar uzun süreli belleğe yazar.",
            captionText: "Aynı konuyu 1, 3 ve 7 gün sonra 5 dakika test etmek kalıcılığı katlar.",
            emphasis: "fact",
          },
          {
            durationSec: 5,
            badge: "03 · MİNİ TEST",
            headline: "Her çalışma bloğunu 5 soruyla kapat",
            subline: "Kendini test etmek en güçlü öğrenme motorudur.",
            captionText: "Çalışmayı okumayla değil, kendi kendini 5 soruyla sınayarak bitir.",
            emphasis: "step",
          },
          {
            durationSec: 5,
            badge: "BİLGİLENDİRME",
            headline: "Kişisel ders planı için EğitimAI Ajanına sor",
            subline: "Resmî sınav tarihleri için ÖSYM & MEB'i takip et.",
            captionText: "EğitimAI genel öğrenme rehberidir; resmî takvim için ÖSYM ve MEB'e bakın.",
            emphasis: "legal",
          },
        ],
      },
      {
        id: "reel-kyk-4-detay",
        title: "KYK Burs, Kredi ve Yurt Başvurusunda Dikkat Edilecek 4 Detay",
        topicTag: "Üniversite & Burs",
        durationLabel: "0:27",
        hookLine: "Üniversiteye yeni yerleşenlerin her yıl kaçırdığı 4 başvuru detayı!",
        suggestedAgentPrompt:
          "KYK burs/kredi, yurt veya üniversite yatay geçiş sürecine nasıl hazırlanmalıyım?",
        caption: "e-Devlet üzerinden yapılan KYK yurt ve burs başvurularında yanlış beyan hak kaybı yaratabilir.",
        hashtags: ["#EğitimAI", "#KYK", "#Üniversite", "#ReelsTR"],
        scenes: [
          {
            durationSec: 5,
            badge: "KANCA",
            headline: "KYK başvurusunda tek bir yanlış bilgi elenme sebebi olabilir!",
            subline: "Başvuru ekranını açmadan önce bu 4 noktayı kontrol et.",
            captionText: "KYK yurt ve burs/kredi başvurusunda dikkat edilmesi gereken 4 detay:",
            emphasis: "hook",
          },
          {
            durationSec: 6,
            badge: "01 · e-DEVLET ŞİFRESİ",
            headline: "Başvuru sadece resmî e-Devlet kapısından yapılır",
            subline: "Sahte 'burs veriyoruz' sitelerine T.C. kimlik ve IBAN bilgini verme.",
            captionText: "1. Sahte burs linklerine asla tıklama; sadece e-Devlet üzerinden başvur.",
            emphasis: "warning",
          },
          {
            durationSec: 5,
            badge: "02 · ÖNCELİK BELGESİ",
            headline: "Özel durum/öncelik bilgilerin sistemde güncel mi?",
            subline: "Hane geliri ve okul bilgilerini onaylamadan önce satır satır oku.",
            captionText: "2. Öncelik ve okul/bölüm bilgilerinin e-Devlette doğru göründüğünü teyit et.",
            emphasis: "step",
          },
          {
            durationSec: 6,
            badge: "03 · TAAHHÜTNAME",
            headline: "Sonuç çıkınca e-Devletten taahhütname onayını unutma",
            subline: "Süresi içinde onaylanmayan burs/kredi hakkı iptal olabilir.",
            captionText: "3. Sonuç açıklandığında belirlenen sürede e-Devlet taahhütnamesini onayla.",
            emphasis: "fact",
          },
          {
            durationSec: 5,
            badge: "RESMÎ KAYNAK",
            headline: "Kesin takvim: GSB KYK (kygm.gsb.gov.tr)",
            subline: "EğitimAI genel ön bilgilendirme sunar.",
            captionText: "Resmî başvuru tarih ve şartları için yalnızca GSB ve e-Devlet duyurularını esas alın.",
            emphasis: "legal",
          },
        ],
      },
      {
        id: "reel-sinav-kaygisi-3-adim",
        title: "Sınav Kaygısını Yöneten 3 Pratik Deneme Stratejisi",
        topicTag: "Sınav Psikolojisi",
        durationLabel: "0:25",
        hookLine: "Evde yapabildiğin soruyu sınav salonunda mı kaçırıyorsun? İşte 3 turlu çözüm tekniği.",
        suggestedAgentPrompt:
          "Sınav kaygısı ve odak dağınıklığı yaşarken çalışma düzenimi nasıl toparlayabilirim?",
        caption: "Turlama tekniği ve prova alışkanlığı sınav anı stresini düşürür; yoğun kaygı için okul rehberlik servisi veya uzmandan destek al.",
        hashtags: ["#EğitimAI", "#SınavKaygısı", "#YKS", "#ReelsTR"],
        scenes: [
          {
            durationSec: 5,
            badge: "KANCA",
            headline: "Bildiğin soruda sınav anı kilitleniyor musun?",
            subline: "Çözüm sadece daha fazla konu değil, sınav içi karar sistemidir.",
            captionText: "Sınav anında panik yaşamamak için 3 pratik deneme alışkanlığı:",
            emphasis: "hook",
          },
          {
            durationSec: 5,
            badge: "01 · TURLAMA",
            headline: "Tek soruda 90 saniyeden fazla inatlaşma",
            subline: "Yanına işaret koy, kolay netleri topla, 2. turda geri dön.",
            captionText: "1. Turlama tekniği: Zor soruda takılıp kolay 4 soruyu yakma.",
            emphasis: "step",
          },
          {
            durationSec: 5,
            badge: "02 · GERÇEK SAAT",
            headline: "Denemeleri gerçek sınav saatinde ve sessizlikte çöz",
            subline: "Zihin alışık olduğu ortamda çok daha az stres üretir.",
            captionText: "2. Haftada en az 1 denemeyi gerçek sınav saatinde telefonsuz çöz.",
            emphasis: "fact",
          },
          {
            durationSec: 5,
            badge: "03 · MOLA NEFESİ",
            headline: "4 sn nefes al — 6 sn yavaş ver: 30 saniyede sıfırlan",
            subline: "Ders geçişlerinde gözlerini 10 saniye dinlendir.",
            captionText: "3. Panik yükseldiğinde kalemi 15 saniye bırakıp nefesini yavaşlat.",
            emphasis: "step",
          },
          {
            durationSec: 5,
            badge: "DESTEK HATIRLATMASI",
            headline: "Yoğun kaygıda rehber öğretmen veya uzmana başvur",
            subline: "EğitimAI psikolojik terapi yerine geçmez.",
            captionText: "Bu içerik genel çalışma önerisidir; yoğun sınav kaygısında yetkili uzman desteği alın.",
            emphasis: "legal",
          },
        ],
      },
    ],
    playbooks: [
      {
        id: "sinav-calisma-plani",
        title: "YKS / LGS / KPSS Gerçekçi Haftalık Çalışma Planı",
        shortChip: "Haftalık çalışma planı",
        keywords: ["yks", "lgs", "kpss", "çalışma planı", "program", "ders", "haftalık", "tyt", "ayt", "ders çalışma"],
        situationSummary:
          "Aşırı dolu ve esneklik bırakmayan çalışma programları genellikle ilk haftada bozulur; sürdürülebilir plan, kapasitene uygun bloklar ve 1 telafi yarım günü içerir.",
        rightsCheck:
          "Sınav başarısı tek tip programdan değil, kendi güçlü-zayıf ders dengene göre düzenli tekrar ve soru pratiğinden gelir. Resmî müfredat değişikliklerini MEB/ÖSYM üzerinden teyit etmek gerekir.",
        legalOrOfficialBasis: [
          "ÖSYM (osym.gov.tr) — YKS ve KPSS resmî sınav kılavuzları ve konu kapsamı.",
          "MEB (meb.gov.tr) — LGS kazanım listeleri ve örnek soruları.",
        ],
        safeSteps: [
          "Haftada sabit 6 gün çalışma + 1 yarım gün 'telafi ve genel tekrar' penceresi belirleyin.",
          "Her gün en fazla 2–3 derse odaklanın: Sabah zihin dinçken sayısal/ağırlıklı ders, öğleden sonra soru çözümü ve tekrar.",
          "Her 45–50 dakikalık telefon kapalı bloğun ardından 10 dakika ekransız mola verin.",
          "Pazar akşamı yalnızca 15 dakika ayırarak haftalık hedeflerin gerçekleşme oranını güncelleyin.",
        ],
        commonMistakes: [
          "Günde 12 saatlik gerçek dışı program yazıp 3. günde tamamen bırakmak.",
          "Sadece konu videosu izleyip soru çözme ve yanlış analizini ertelemek.",
          "Sevdiği derse fazla, zayıf derse neredeyse hiç zaman ayırmamak.",
        ],
        expertPrepChecklist: [
          "Hedef sınav ve kalan hafta sayısı",
          "Son 2 denemenin ders bazlı net ortalaması",
          "En çok net kaybedilen 3 ders/konu",
          "Okul/iş sonrası günlük gerçekten boş olan saat aralığı",
        ],
        draftTemplateTitle: "Kişisel Haftalık Ders Programı Şablonu",
        draftTemplateBody:
          "HAFTALIK SÜRDÜRÜLEBİLİR ÇALIŞMA ŞABLONU\n\n- Hedef Sınav: [YKS / LGS / KPSS]\n- Günlük Sabit Blok: [Örn. 3 x 50 dk + 10 dk mola]\n- Pzt–Çar–Cum: [Ana Ders 1 + Soru Çözümü + 20 dk Paragraf/Problem]\n- Sal–Per–Cmt: [Ana Ders 2 + Yanlış Defteri Tekrarı]\n- Pazar: [1 Tam Deneme + 20 dk 4-Kutulu Hata Analizi + Telafi]\n\nKural: Telefon başka odada; her blok sonunda 5 soruyla aktif hatırlama.",
        relatedPostId: "deneme-analizi-sistemi",
        relatedReelId: "reel-aktif-hatirlama",
      },
      {
        id: "deneme-hata-analizi",
        title: "Deneme Sınavı Hata Analizi ve Net Yükseltme Sistemi",
        shortChip: "Deneme hata analizi",
        keywords: ["deneme", "net", "netlerim artmıyor", "yanlış", "hata analizi", "süre yetmiyor", "paragraf"],
        situationSummary:
          "Netlerin belirli bir bantta takılı kalması çoğunlukla bilgi eksikliğinden çok tekrarlayan soru tipleri ve süre yönetiminden kaynaklanır.",
        rightsCheck:
          "Her yanlış sorunun kök sebebini (bilgi, dikkat, süre, yorum) sınıflandırmadan yeni deneme çözmek aynı hataları tekrar etmeye yol açar.",
        legalOrOfficialBasis: [
          "ÖSYM çıkmış soru arşivleri — Gerçek soru dili ve süre dengesi referansı.",
          "MEB OGM Materyal & Örnek Sorular — Resmî ücretsiz soru bankaları.",
        ],
        safeSteps: [
          "Deneme bittikten sonra en geç 24 saat içinde tüm yanlış ve boşları 4 kategoride etiketleyin.",
          "Bilgi eksiği çıkan en fazla 2 konuyu o haftanın çalışma listesine alın.",
          "Dikkat hatalarının hangi sorunun son cümlesinde ('değildir', 'yanlıştır') yoğunlaştığını görün.",
          "Yanlış soruları 7 gün sonra çözümsüz tekrar çözerek kalıcı kapandığını doğrulayın.",
        ],
        commonMistakes: [
          "Sadece toplam nete bakıp kitapçığı rafa kaldırmak.",
          "Çözüm videosunu izleyip 'anladım' diyerek kalem oynatmadan geçmek.",
          "Süre yetmediği halde turlama tekniği uygulamamak.",
        ],
        expertPrepChecklist: [
          "Son 3 denemenin ders ders doğru/yanlış/boş tablosu",
          "En çok süre harcanan 2 ders",
          "En sık tekrarlanan 3 yanlış konu başlığı",
          "Haftalık yanlış tekrar günü",
        ],
        draftTemplateTitle: "4 Kutulu Deneme Hata Analizi Tablosu",
        draftTemplateBody:
          "DENEME ANALİZ KARTI — [TARİH]\n\n1. Bilgi Eksiği (Konuya dönülecek): [Ders — Konu]\n2. Dikkat / Okuma Hatası: [Soru No — Sebep]\n3. Süre Yetmedi (Turlama): [Ders — Kaç soru]\n4. İki Şık Arasında Kaldım: [Ders — Kavram farkı]\n\nBu Haftanın 2 Odak Konusu: [1] ... [2] ...",
        relatedPostId: "deneme-analizi-sistemi",
        relatedReelId: "reel-sinav-kaygisi-3-adim",
      },
      {
        id: "yabanci-dil-rutini",
        title: "Günde 20 Dakika Yabancı Dil Konuşma ve Kelime Rutini",
        shortChip: "Yabancı dil rutini",
        keywords: ["ingilizce", "yabancı dil", "almanca", "kelime", "konuşma", "yds", "yökdil", "ielts", "dil öğrenme"],
        situationSummary:
          "Yabancı dil öğrenirken en sık kopma sebebi ağır gramer kitaplarına gömülüp günlük dinleme ve konuşma pratiğini ertelemektir.",
        rightsCheck:
          "Her gün 20 dakikalık düzenli temas (kelime + dinleme + yüksek sesle tekrar + kısa yazma), aralıklı uzun seanslardan belirgin biçimde daha kalıcı sonuç verir.",
        legalOrOfficialBasis: [
          "CEFR (Avrupa Dilleri Ortak Çerçeve Programı — A1'den C2'ye seviye tanımı).",
          "ÖSYM YDS / YÖKDİL kılavuzları (sınav amaçlı çalışanlar için).",
        ],
        safeSteps: [
          "Kendi seviyenize uygun (yaklaşık %70–80 anladığınız) 5 dakikalık günlük dinleme içeriği seçin.",
          "Yeni kelimeleri tek başına değil, kendinizle ilgili 1 kısa cümle içinde kaydedin.",
          "Her gün 5 dakika duyduğunuz kısa cümleleri yüksek sesle tekrar edin (gölgeleme).",
          "Günün sonunda öğrendiğiniz 3 kelimeyle kısa bir günlük notu yazıp kontrol ettirin.",
        ],
        commonMistakes: [
          "Tek seferde 100 kelime ezberleyip ertesi hafta hiç tekrar etmemek.",
          "Seviyenin çok üzerinde içerik dinleyip motivasyon kaybetmek.",
          "Sadece okuyup hiç sesli konuşma pratiği yapmamak.",
        ],
        expertPrepChecklist: [
          "Mevcut tahmini seviye (A1–B2) ve hedef (konuşma / iş / sınav)",
          "Günlük sabit 20 dakika zaman dilimi",
          "Seçilen 1 dinleme ve 1 kelime tekrar aracı",
          "Haftalık kısa konuşma/yazma kontrol günü",
        ],
        draftTemplateTitle: "20 Dakikalık Günlük Dil Pratiği Planı",
        draftTemplateBody:
          "GÜNLÜK 20 DAKİKA DİL RUTİNİ\n\n- 00–05 dk: 5 kelimeyi cümle içinde tekrar et\n- 05–10 dk: Seviyene uygun kısa ses/video dinle\n- 10–15 dk: 5 cümleyi yüksek sesle taklit et (gölgeleme)\n- 15–20 dk: Bugün yaptığın 3 şeyi hedef dilde yaz\n\nEk Pratik: uretir.com/oyun-ai (Ücretsiz Memo kelime hafıza oyunu)",
        relatedPostId: "gunde-20-dakika-dil",
        relatedReelId: "reel-aktif-hatirlama",
      },
      {
        id: "kyk-burs-yatay-gecis",
        title: "KYK Burs/Kredi, Yurt ve Üniversite Yatay Geçiş Hazırlığı",
        shortChip: "KYK & yatay geçiş",
        keywords: ["kyk", "burs", "kredi", "yurt", "yatay geçiş", "üniversite", "tercih", "erasmus", "yök"],
        situationSummary:
          "Üniversite kayıt, KYK yurt/burs ve yatay geçiş dönemlerinde dar başvuru pencereleri ve resmî belge eksikliği en yaygın sorunlardır.",
        rightsCheck:
          "Tüm başvuru şartları, gelir kriterleri ve tarihleri yalnızca GSB, YÖK ve ilgili üniversite senatolarının resmî duyurularıyla kesinleşir.",
        legalOrOfficialBasis: [
          "GSB Kredi ve Yurtlar Genel Müdürlüğü (kygm.gsb.gov.tr) — Resmî yurt/burs mevzuatı.",
          "YÖK Yatay Geçiş Yönetmeliği — Merkezi yerleştirme puanı (Ek Madde 1) ve not ortalaması yolları.",
        ],
        safeSteps: [
          "Başvuru döneminden 2 hafta önce e-Devlet şifrenizi, öğrenci belgenizi ve transkriptinizi kontrol edin.",
          "Sahte burs sitelerine veya sosyal medya formlarına kesinlikle kimlik/IBAN bilgisi girmeyin.",
          "Yatay geçiş düşünüyorsanız hedef üniversitenin öğrenci işleri akademik takvimini doğrudan .edu.tr sitesinden izleyin.",
          "KYK sonucu açıklandığında belirlenen sürede e-Devlet taahhütnamesini onaylamayı unutmayın.",
        ],
        commonMistakes: [
          "Son başvuru günü akşam saatlerinde sistem yoğunluğunda belge yetiştirmeye çalışmak.",
          "Üniversite içi ve kurumlar arası yatay geçiş şartlarını karıştırmak.",
          "Resmî olmayan sitelerdeki eski yıl takvimlerine göre hareket etmek.",
        ],
        expertPrepChecklist: [
          "Güncel e-Devlet öğrenci belgesi ve transkript (not dökümü)",
          "ÖSYM yerleştirme sonuç belgesi",
          "Hedef üniversite .edu.tr duyuru linki ve son başvuru tarihi",
          "Varsa öncelik/gelir durumuna ilişkin resmî belgeler",
        ],
        draftTemplateTitle: "Üniversite / KYK Başvuru Takip Listesi",
        draftTemplateBody:
          "BAŞVURU TAKİP KONTROL LİSTESİ\n\n- Başvuru Türü: [KYK Yurt / KYK Burs-Kredi / Yatay Geçiş / Erasmus]\n- Resmî Kurum Linki (.gov.tr / .edu.tr): [URL]\n- Son Başvuru Tarih & Saati: [TARİH — SAAT]\n- Gerekli Belgeler: [Öğrenci Belgesi / Transkript / Yerleştirme Belgesi]\n- Sonuç Sonrası Onay/Taahhütname Tarihi: [TARİH]",
        relatedPostId: "deneme-analizi-sistemi",
        relatedReelId: "reel-kyk-4-detay",
      },
      {
        id: "etik-ai-ogrenme",
        title: "Ödev Yaptırmadan Yapay Zekâyı Özel Öğretmen Gibi Kullanma",
        shortChip: "Etik AI ile ders",
        keywords: ["ödev", "yapay zeka ile ders", "sunum", "proje", "tez", "özel öğretmen", "konu anlatımı", "not çıkarma"],
        situationSummary:
          "Yapay zekâdan doğrudan ödev metni yazdırmak hem öğrenmeyi engeller hem akademik disiplin riski yaratır; ancak onu soru soran bir koç gibi kullanmak verimi katlar.",
        rightsCheck:
          "Üniversite ve okulların akademik dürüstlük/intihal kurallarına uymak öğrencinin sorumluluğundadır; her bilimsel bilgi ve kaynak mutlaka birincil ders kitabından doğrulanmalıdır.",
        legalOrOfficialBasis: [
          "YÖK Bilimsel Araştırma ve Yayın Etiği Yönergesi — Özgünlük ve kaynak doğrulama ilkeleri.",
          "MEB Öğrenci Akademik Gelişim İlkeleri.",
        ],
        safeSteps: [
          "Konuyu anlamak için 'bana 10 satırda özetle ve 2 günlük hayat örneği ver' yöntemini kullanın.",
          "Kendi yazdığınız paragrafı gösterip 'yeniden yazma, sadece mantık ve anlatım eksiklerimi maddeler halinde söyle' deyin.",
          "Verilen tarih, formül ve kitap referanslarını ders kitabınızla birebir doğrulayın.",
          "Sınav öncesi notlarınızdan kendi kendinize 5 soruluk mini test oluşturun.",
        ],
        commonMistakes: [
          "Yapay zekânın uydurduğu kitap/makale referanslarını kontrol etmeden ödeve eklemek.",
          "Kendi okumadığı ve savunamayacağı metni ödev diye teslim etmek.",
          "Soru çözümünde hiç denemeden doğrudan cevaba bakmak.",
        ],
        expertPrepChecklist: [
          "Ders kitabı / öğretmen slaytı ana başlıkları",
          "Kendi yazdığınız ilk taslak veya takıldığınız spesifik soru",
          "Doğrulanacak formül/tarih listesi",
          "Okulun kaynakça ve ödev teslim kuralları",
        ],
        draftTemplateTitle: "Etik Özel Öğretmen Görev Kalıbı (Kopyala)",
        draftTemplateBody:
          "Bana bu ödevi yazma; bir öğretmen gibi rehberlik et.\nKonum: [KONU]\nSeviyem: [Lise / Üniversite]\n1) Önce konunun temel mantığını 5 sade maddede anlat.\n2) Anlayıp anlamadığımı ölçmek için bana 3 soru sor, cevaplarımı bekle.\n3) Uydurma kaynak verme; emin olmadığın yeri açıkça belirt.",
        relatedPostId: "ai-ozel-ogretmen-5-yol",
        relatedReelId: "reel-aktif-hatirlama",
      },
      {
        id: "sinav-kaygisi-odak",
        title: "Sınav Kaygısı ve Dikkat Dağınıklığı İçin Çalışma Düzeni",
        shortChip: "Sınav kaygısı & odak",
        keywords: ["kaygı", "stres", "odak", "dikkat", "konsantrasyon", "heyecan", "panik", "çalışamıyorum", "motivasyon"],
        situationSummary:
          "Sınav dönemindeki odak kopması ve heyecan, çoğu zaman aşırı ekran uyaranı, uyku düzensizliği ve gerçekçi olmayan mükemmeliyetçi beklentilerle büyür.",
        rightsCheck:
          "Buradaki öneriler genel çalışma ve rutin düzenleme teknikleridir; günlük yaşamı etkileyen yoğun kaygı, uykusuzluk veya panik durumunda okul rehberlik servisi veya yetkili bir uzman psikolog/psikiyatrist desteği alınmalıdır.",
        legalOrOfficialBasis: [
          "MEB Rehberlik ve Araştırma Merkezleri (RAM) & Okul Rehberlik Servisleri.",
          "Sağlık Bakanlığı Psikososyal Destek ve MHRS Psikiyatri Poliklinikleri.",
        ],
        safeSteps: [
          "Çalışmaya başlarken dev hedef yerine 'sadece ilk 15 dakika masa başında kalacağım' kuralıyla sürtünmeyi azaltın.",
          "Telefonu sessize alıp farklı odaya koyun; bildirimlerin böldüğü dikkat toparlanmak için dakikalar harcar.",
          "Denemelerde tek soruda takılmamak için turlama tekniğini kural haline getirin.",
          "Kaygı uyku ve sağlığınızı bozuyorsa ailenizle konuşup rehberlik servisi veya bir uzmandan destek alın.",
        ],
        commonMistakes: [
          "Kendini başkalarının sosyal medyada paylaştığı abartılı çalışma saatleriyle kıyaslamak.",
          "Uyku süresinden çalıp gece geç saatte verimsiz çalışmak.",
          "Yoğun kaygıyı gizleyip uzman veya rehber öğretmen desteği almaktan çekinmek.",
        ],
        expertPrepChecklist: [
          "Günlük uyku ve ekran süresi ortalaması",
          "En çok kaygı yaşanan an (ders başı mı, deneme anı mı?)",
          "Okul rehberlik servisi veya danışılacak uzman bilgisi",
          "Haftalık küçük ödül ve dinlenme zamanı",
        ],
        draftTemplateTitle: "Sakin Çalışma Başlangıç Rutini (3 Adım)",
        draftTemplateBody:
          "15 DAKİKALIK SAKİN BAŞLANGIÇ RUTİNİ\n\n1. Masada yalnızca 1 kitap, 1 kalem ve 1 bardak su bırak; telefonu başka odaya koy.\n2. Bugün bitireceğin en küçük 1 görevi yaz: [Örn. 15 paragraf sorusu]\n3. 25 dakika bitince 5 dakika ekransız kalkıp esne; panik hissedersen 4 sn al / 6 sn ver nefesi uygula.",
        relatedPostId: "ai-ozel-ogretmen-5-yol",
        relatedReelId: "reel-sinav-kaygisi-3-adim",
      },
    ],
    relatedExistingTools: [
      {
        name: "OyunAI · Memo",
        href: "/oyun-ai",
        reason: "Reklamsız İngilizce kelime hafıza oyunuyla günlük 5 dakika pratik yap.",
      },
      {
        name: "AI Sözlüğü",
        href: "/ai-sozlugu",
        reason: "36 yapay zekâ kavramını sınav ve ödevlerde doğru kullanmak için sade Türkçe öğren.",
      },
      {
        name: "Meslekler İçin AI",
        href: "/meslekler",
        reason: "Öğrenci, öğretmen ve akademisyenler için hazır kopyalanabilir AI görevlerini gör.",
      },
    ],
    seo: {
      title: "EğitimAI — Sınav Planı, Deneme Analizi, Dil Rutini ve Öğrenme Ajanı",
      description:
        "YKS/LGS/KPSS çalışma planı, deneme hata analizi, yabancı dil rutini, KYK hazırlığı ve etik AI kullanımı için dikey 4:5 postlar, 9:16 Reels ve ön araştırma ajanı.",
      keywords: ["eğitim ai", "yks çalışma planı", "deneme analizi", "kyk hazırlık", "yapay zeka öğrenme"],
    },
    updatedAt: "2026-12-21",
  },
];
