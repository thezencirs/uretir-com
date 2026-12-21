export type QuizOption = { id: string; label: string; score: number };
export type QuizQuestion = { id: string; question: string; hint: string; options: QuizOption[] };
export type QuizLevelId = "baslangic" | "gunluk" | "pratik" | "sistem";
export type QuizResult = {
  levelId: QuizLevelId;
  title: string;
  badge: string;
  score: number;
  maxScore: number;
  summary: string;
  threeSteps: Array<{ title: string; detail: string; href: string; cta: string }>;
  shareText: string;
};

function question(id: string, question: string, hint: string, labels: [string, string, string]): QuizQuestion {
  return { id, question, hint, options: labels.map((label, i) => ({ id: id + "-" + (i + 1), label, score: i + 1 })) };
}

export const AI_QUIZ_QUESTIONS: QuizQuestion[] = [
  question("menu", "Akşama yemek önerisi isterken ne yazarsın?", "Evdeki malzemeleri düşün.", [
    "Yemek öner.", "Patatesli bir yemek öner.", "İki kişilik, fırınsız, yarım saatte hazır patates yemeği öner."
  ]),
  question("duyuru", "Asistan bir burs tarihi verdi. Ne yaparsın?", "Eski duyurular hâlâ bulunabilir.", [
    "Hemen paylaşırım.", "Aynı soruyu bir daha sorarım.", "Kurumun duyurusunda yılı ve son günü kontrol ederim."
  ]),
  question("belge", "Faturadaki kalemleri nasıl karşılaştırırsın?", "Hangi alanlar gerçekten gerekli?", [
    "Faturanın tamamını yüklerim.", "Sadece adımı kapatırım.", "Yalnızca kalem adlarını ve tutarları yazarım."
  ]),
  question("taslak", "Davet metni fazla uzun oldu. Ne dersin?", "Korunması gereken bilgileri düşün.", [
    "Baştan yaz.", "Biraz kısalt.", "Tarih ve yer aynı kalsın, iki cümleye indir."
  ]),
  question("tekrar", "Her hafta aynı alışveriş listesini nasıl hazırlarsın?", "Değişen bilgileri ayır.", [
    "Her defasında baştan yazarım.", "Önceki listeyi kopyalarım.", "Kişi sayısı ve stok alanları olan bir şablon kullanıp listeyi denetlerim."
  ]),
  question("gonderim", "Hazırlanan toplantı davetini nasıl kullanırsın?", "Yanlış kişiye gitme ihtimalini düşün.", [
    "Hemen gönderilmesini isterim.", "Yazımına bakarım.", "Alıcıları, saati ve metni kontrol edip kendim onaylarım."
  ])
];

const steps: QuizResult["threeSteps"] = [
  { title: "İlk sözcükler", detail: "İstek metninin günlük örneğini oku.", href: "/ai-sozlugu/istek-metni", cta: "Örneği gör" },
  { title: "Bir deneme", detail: "Eldeki üç malzemeyle iki tarif iste.", href: "/uretir-ai", cta: "İlk isteğini yaz" },
  { title: "Güvenli paylaşım", detail: "Tanıdık bir sesin neden yanıltabileceğini öğren.", href: "/ai-guvenligi", cta: "Senaryoyu çöz" },
  { title: "Kendi işin", detail: "Mesleğinden bir görevi seç ve kendi koşullarını ekle.", href: "/meslekler", cta: "Rehber bul" },
  { title: "Tekrarı azalt", detail: "Sık yazdığın bir mesajın değişen alanlarını boş bırak.", href: "/ai-sozlugu/sablon-gorev", cta: "Şablon kur" },
  { title: "Kontrol noktası", detail: "Düzenli yaptığın bir işte insan onayı gereken adımları belirle.", href: "/ai-sozlugu/is-akisi", cta: "Sırayı planla" }
];

export function evaluateAiQuiz(answers: Record<string, string>): QuizResult {
  const score = AI_QUIZ_QUESTIONS.reduce((total, q) =>
    total + (q.options.find(o => o.id === answers[q.id])?.score ?? 1), 0);
  const index = score <= 9 ? 0 : score <= 12 ? 1 : score <= 15 ? 2 : 3;
  const levels: [QuizLevelId, string, string, string][] = [
    ["baslangic", "İlk adımlar", "Meraklı", "Bildiğin bir işle başla. Sonucu kontrol etmek böylece kolaylaşır."],
    ["gunluk", "Günlük kullanım", "Deneyici", "İhtiyacını anlatabiliyorsun. Şimdi her isteğe bir koşul eklemeyi dene."],
    ["pratik", "Pratik kullanım", "Uygulayıcı", "Taslakları yönlendirebiliyorsun. Tekrarlanan işlerini şablona dönüştür."],
    ["sistem", "Düzenli ve bilinçli kullanım", "Planlayıcı", "Kontrol alışkanlığını koruyarak işlerini başkasının da izleyebileceği adımlara ayır."]
  ];
  const [levelId, title, badge, summary] = levels[index];
  return { levelId, title, badge, score, maxScore: 18, summary,
    threeSteps: steps.slice(index, index + 3).map(step => ({ ...step })),
    shareText: `Üretir yapay zekâ testinde 18 üzerinden ${score} aldım. Rozetim “${badge}”. Sen de dene! uretir.com/ai-testi` };
}

export type SafetyScenario = {
  id: string;
  category: string;
  title: string;
  situation: string;
  question: string;
  riskLevel: "Yüksek Risk" | "Dikkat" | "Doğrulama Gerekli";
  correctAction: string;
  redFlags: string[];
  safeRule: string;
};

export const AI_SAFETY_SCENARIOS: SafetyScenario[] = [
  {
    id: "ses", category: "Telefon", title: "Ses yeğenime benziyor",
    situation: "Yeni bir numaradan yeğeninin sesi geliyor. Yolda kaldığını söyleyip arkadaşına para göndermeni istiyor.",
    question: "Tanıdık ses yeterli mi?", riskLevel: "Yüksek Risk",
    correctAction: "Aramayı bitir. Yeğenini kayıtlı numarasından ara, ulaşamazsan başka bir yakınına sor.",
    redFlags: ["Yeni numara", "Başkasına ödeme", "Acele baskısı"], safeRule: "Sesi tanısan da isteği ayrı bir yoldan doğrula."
  },
  {
    id: "indirim", category: "Alışveriş", title: "Son iki dakika",
    situation: "Bir reklamda bisiklet onda bir fiyatına satılıyor. Sayaç her açılışta başa dönüyor ve satıcı yalnız havale istiyor.",
    question: "İndirimi kaçırmamak için ödeme yapar mısın?", riskLevel: "Yüksek Risk",
    correctAction: "Ödemeyi durdur. Mağazaya bildiğin adresten girip kampanyayı ve satıcıyı kontrol et.",
    redFlags: ["Yenilenen sayaç", "Aşırı fiyat farkı", "Kişisel hesaba ödeme"], safeRule: "Fiyat baskısı kontrolün önüne geçmesin."
  },
  {
    id: "alinti", category: "Bilgi", title: "Kanunda böyle mi yazıyor?",
    situation: "Sohbet aracı kira konusunda bir madde aktarıyor. Verdiği bağlantı yalnızca bir ana sayfa açıyor.",
    question: "Bu alıntıyı dilekçeye koyar mısın?", riskLevel: "Doğrulama Gerekli",
    correctAction: "Güncel resmî metinde maddeyi bul ve sözcükleri karşılaştır. Uyuşmazlıkta uzmana danış.",
    redFlags: ["Metne ulaşılmıyor", "Tarih belirsiz"], safeRule: "Kaynağında bulamadığın sözü alıntı olarak kullanma."
  },
  {
    id: "kimlik", category: "Gizlilik", title: "İade için kimlik fotoğrafı",
    situation: "Kendini mağaza çalışanı diye tanıtan biri iade için kimlik fotoğrafını, IBAN bilgisini ve telefonuna gelen kodu istiyor.",
    question: "Bu sohbette hangi bilgileri verirsin?", riskLevel: "Yüksek Risk",
    correctAction: "Hiçbirini gönderme. Sipariş ekranından destek birimine kendin ulaş. Kod verdiysen bankanı hemen ara.",
    redFlags: ["Beklenmedik mesaj", "Kimlik ve hesap bilgileri birlikte isteniyor", "Onay kodu talebi"], safeRule: "Tek kullanımlık kodu başka birine söyleme."
  },
  {
    id: "gorsel", category: "Haber", title: "Köprü kapandı mı?",
    situation: "Sosyal medyada ilçendeki köprünün yıkıldığını gösteren bir görsel var. Tabelalar tutarsız, çekim tarihi yok.",
    question: "Mahalle grubuna iletir misin?", riskLevel: "Dikkat",
    correctAction: "Paylaşmayı beklet. İlk yayını, yerel duyuruları ve aynı yerden bağımsız görüntüleri karşılaştır.",
    redFlags: ["Kaynak yok", "Yer ve tarih belirsiz"], safeRule: "Görüntüdeki tuhaflık bir ipucudur. Tek başına sahteliği kanıtlamaz."
  },
  {
    id: "hibe", category: "Destek", title: "Hibeniz hazır",
    situation: "Başvurmadığın bir devlet desteğine hak kazandığını söyleyen mesaj, bugün dosya ücreti yatırmanı istiyor.",
    question: "Başvuru bağlantısına girer misin?", riskLevel: "Yüksek Risk",
    correctAction: "Mesajdaki bağlantıyı açma. Kurumun resmî duyurularına kendin ulaş ve bilinen numarasından sor.",
    redFlags: ["Başvuru yok", "Peşin ücret", "Bugün son gün baskısı"], safeRule: "Resmî görünen amblem tek başına güvence sağlamaz."
  }
];

export const AI_SAFETY_CHECKLIST: Array<{ id: string; title: string; detail: string }> = [
  { id: "dur", title: "Bir dakika bekle", detail: "Acele karar vermeni isteyen mesajı ikinci kez oku." },
  { id: "ara", title: "Kendin ara", detail: "Mesajdaki numara yerine önceden bildiğin numarayı kullan." },
  { id: "azalt", title: "Bilgiyi azalt", detail: "Gerçek belge yerine gerekli alanları örnek değerlerle yaz." },
  { id: "kod", title: "Kodu sakla", detail: "Şifreyi veya onay kodunu sohbete yazma." },
  { id: "kaynak", title: "Aslını bul", detail: "Yayın tarihi, yer ve alıntıyı ilk kaynakla eşleştir." },
  { id: "onay", title: "Son onayı sen ver", detail: "Gönderimden önce alıcıyı, tutarı ve ekleri denetle." },
  { id: "yardim", title: "Hızlı yardım al", detail: "Şüpheli ödeme yaptıysan bankanı bilinen numarasından hemen ara ve kayıtları sakla." }
];

export type StarterBooklet = {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  audience: string;
  readMinutes: number;
  summary: string;
  chapters: Array<{ heading: string; bullets: string[]; tip: string }>;
  quickChecklist: string[];
  relatedHref: string;
  relatedLabel: string;
};

export const STARTER_BOOKLETS: StarterBooklet[] = [
  {
    id: "ilk-adim", number: "01", title: "10 Dakikada Sıfırdan Yapay Zekâ Başlangıç Kitapçığı",
    subtitle: "Bir mutfak sorusundan kullanışlı bir listeye", audience: "İlk kez deneyenler", readMinutes: 10,
    summary: "Bir kâğıt ve kalem al. On dakika sonunda elinde akşam yemeği planın ve yarın da kullanabileceğin bir istek kalıbın olacak.",
    chapters: [
      {
        heading: "İlk iki dakika • Elindekileri yaz",
        bullets: ["Dolabında bulunan üç malzemeyi kâğıda yaz.", "Kaç kişi yiyecek ve kaç dakikan var? İki sayıyı yanına ekle.", "Ev adresi, aile isimleri veya alışveriş fişi gerekmez."],
        tip: "İlk denemede sonucu kendin değerlendirebileceğin bir iş seç."
      },
      {
        heading: "Üç dakika • İlk isteğini gönder",
        bullets: ["Şunu dene. “Patates, soğan ve yumurtayla iki kişilik bir yemek öner.”", "Ardından “Fırınım yok, yarım saatim var” diye ekle.", "İki yanıtın farkını bul. İkinci öneride hâlâ fırın kullanılıyor mu?"],
        tip: "Farkı göremediysen iki önerinin araç gereç listesini ayrı iste."
      },
      {
        heading: "Üç dakika • Yanıtı sına",
        bullets: ["Tarifte evde olmayan malzemelerin altını çiz.", "Hazırlama ve pişirme sürelerini topla. Yarım saati aşıyorsa daha kısa bir seçenek iste.", "Porsiyonu kontrol et. Dört kişilik verilmişse iki kişiye uyarlat."],
        tip: "Yanlışı açık söyle. “Fırın adımını çıkar, ocakta nasıl yapacağımı yaz.”"
      },
      {
        heading: "Son iki dakika • Kalıbını sakla",
        bullets: ["Defterine “Elimde […] var. […] kişi için […] dakikada bir tarif öner” yaz.", "Sonuna “Eksikleri ayrı listele” ekle.", "Yarın üç boşluğu yeniden doldur. Dünkü malzemelerin kalmadığını kontrol et."],
        tip: "Kâğıdı buzdolabına as. İşine yarayan ek koşulları kenarına yaz."
      }
    ],
    quickChecklist: ["Amacımı yazdım.", "Gereksiz bilgiyi çıkardım.", "Süreyi belirttim.", "Öneriyi kontrol ettim.", "Kalıbımı sakladım."],
    relatedHref: "/uretir-ai", relatedLabel: "İlk isteğini dene"
  },
  {
    id: "esnaf", number: "02", title: "Esnaf ve KOBİ İçin 25 Günlük İş Senaryosu El Kitabı",
    subtitle: "Kepenk açılışından gün sonuna kadar 25 hazır istek", audience: "Esnaf ve küçük işletme ekipleri", readMinutes: 12,
    summary: "Bugünkü işine uyan bir satırı seç. Örnek sayıları değiştir, sonucu dükkândaki gerçek kayıtla karşılaştır ve yanına kazandığın dakikayı yaz.",
    chapters: [
      {
        heading: "Sabah hazırlığı",
        bullets: [
          "1. Dükkânı açmadan önce temizlik, kasa ve raf işlerini sırala.",
          "2. İki çalışan için 9 ile 12 arasını dönüşümlü tezgâh planına çevir.",
          "3. Vitrindeki üç ürün için uzaktan okunacak fiyat kartı şablonu yap.",
          "4. Bugünkü beş teslimatı benden iste, saatine göre sırala.",
          "5. Sabah toplantısına stok, müşteri ve temizlik için birer soru hazırla.",
          "6. Yağmurlu bir günde girişte kontrol edilecek yerleri listele."
        ],
        tip: "Listeyi çıkarıp her satırın yanına bir sorumlu ve bitiş saati yaz."
      },
      {
        heading: "Stok ve tedarik",
        bullets: [
          "7. Rafta 14 paket var, hedef 30. Sipariş miktarını hesapla.",
          "8. 12 tanesi 240 TL ve 8 tanesi 168 TL olan iki teklifin birim fiyatını bul.",
          "9. 60 kutu için teslim zamanı ve nakliye bedeli soran kısa mesaj yaz.",
          "10. Gelen 25 kasadan 3 tanesi ezik. Tarafsız teslim notu hazırla.",
          "11. Un, yağ ve şeker için son kontrol tarihi olan sayım tablosu yap.",
          "12. Üç gündeki satışım 5, 8 ve 11 adet. Günlük ortalamayı göster."
        ],
        tip: "Teklifleri karşılaştırırken taşıma ve paket adetlerinin aynı hesaba girdiğini kontrol et."
      },
      {
        heading: "Müşteriyle konuşma",
        bullets: [
          "13. Tükenen ürün için yeni tarih vermeden nazik cevap yaz.",
          "14. Perşembe kapalı olacağımızı iki satırlık kapı yazısına dönüştür.",
          "15. Yarım saat gecikecek sipariş için özür mesajı hazırla.",
          "16. El yapımı mavi kâseye ölçü uydurmadan kısa ürün açıklaması yaz.",
          "17. Hediye paketi isteyip istemediğini müşteriye tek cümlede sor.",
          "18. Onarım öncesi müşterinin onayına sunulacak boş fiyat formu yap.",
          "19. Teslim sonrası memnuniyeti anlamak için iki tarafsız soru öner."
        ],
        tip: "Metni sesli oku. Dükkânda söylemeyeceğin bir sözü çıkar ve göndermeden önce alıcıyı kontrol et."
      },
      {
        heading: "Akşam hesabı",
        bullets: [
          "20. Nakit 800 ve kart 1200 TL. Günlük tahsilatı topla.",
          "21. Ambalaj 180 ve taşıma 320 TL. İki giderin paylarını göster.",
          "22. Bekleyen tamirleri teslim tarihi ve eksik parça sütunlarına ayıracak tablo yap.",
          "23. Bugün gelen şikâyetleri benden isimsiz iste, konularına göre grupla.",
          "24. Yarın sayılacak raflar için işaret kutulu liste hazırla.",
          "25. Haftalık değerlendirme için iyi giden, aksayan ve değişecek işler başlıklarını aç."
        ],
        tip: "Tahsilat ile kârı ayrı tut. Toplamları kasa kaydıyla doğrulamadan deftere geçirme."
      }
    ],
    quickChecklist: ["Örnek sayıları değiştirdim.", "Müşteri bilgisini çıkardım.", "Birimleri eşitledim.", "Verilen sözleri kontrol ettim.", "Sonucu kayda göre doğruladım."],
    relatedHref: "/meslekler/esnaf-ve-kobi", relatedLabel: "Esnaf rehberini aç"
  },
  {
    id: "aile", number: "03", title: "Öğrenci ve Aileler İçin Güvenli Yapay Zekâ Rehberi",
    subtitle: "Birlikte öğrenmek için dört ev etkinliği", audience: "Öğrenciler ve aileleri", readMinutes: 8,
    summary: "Bir öğrenci ve bir yetişkin sırayla soruyu hazırlasın ve yanıtı kontrol etsin. Her bölüm sonunda ailenizin bir kuralını kâğıda yazın.",
    chapters: [
      {
        heading: "Özel bilgi avı",
        bullets: ["Bir kâğıda hayalî ad, okul, sınıf ve bir matematik sorusu yazın.", "Soruyu çözmek için gerekmeyen bilgilerin üstünü çizin.", "Fotoğraf göndermek yerine yalnızca soruyu yazmayı deneyin."],
        tip: "Fotoğrafın köşesindeki yaka kartı ve defter etiketi de ipucu verebilir."
      },
      {
        heading: "Cevabı kapat, ipucunu aç",
        bullets: ["Önce soruyu kendi yönteminizle çözün ve takıldığınız yeri işaretleyin.", "“Cevabı söylemeden ilk hatamı bulmam için soru sor” diye yazın.", "Yeni bir örnek seçin ve yardımsız çözerek öğrendiğinizi anlatın."],
        tip: "Öğretmenin yardım kullanımına ilişkin kurallarını okuyun. Aldığınız yardımı dürüstçe belirtin."
      },
      {
        heading: "Bir iddianın izini sür",
        bullets: ["Yanıttan bir tarih ve bir yer adı seçin.", "Ders kitabında ilgili sayfayı bulun, iki bilgiyi ayrı ayrı karşılaştırın.", "Çelişki varsa iki anlatımı da yazıp öğretmene sorun."],
        tip: "Kâğıtta üç sütun açın. İddia, kaynak ve sonuç başlıklarını kullanın."
      },
      {
        heading: "Şüpheli mesaj provası",
        bullets: ["Biriniz yeni numaradan para isteyen bir akraba rolünü üstlensin.", "Diğeri “Şimdi kapatıp seni bildiğim numaradan arayacağım” desin.", "Ulaşılamazsa danışılacak iki güvenilir yetişkini birlikte seçin."],
        tip: "Bir bilgi yanlışlıkla paylaşıldıysa suçlamadan dinleyin. Hemen birlikte yardım isteyin."
      }
    ],
    quickChecklist: ["Kişisel bilgileri ayıkladık.", "Önce kendimiz denedik.", "Kaynağı açtık.", "Aldığımız yardımı belirttik.", "Kime danışacağımızı seçtik."],
    relatedHref: "/ai-guvenligi", relatedLabel: "Ailece güvenlik alıştırması yap"
  }
];
