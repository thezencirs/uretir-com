"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  Check,
  CheckCircle2,
  ChevronDown,
  Copy,
  Film,
  Layers,
  ShieldCheck,
  Sparkles,
  Wand2,
  XCircle,
} from "lucide-react";

type PromptTab = "karakter" | "ilk" | "son" | "video";

const AI_COMPARISON = [
  {
    name: "Google Gemini + Google Flow (Veo 3.1)",
    verdict: "Tek Çatıda Tam Çözüm",
    status: "best" as const,
    step1: "Evet · Profil ekran görüntüsü + karakterinle 100% piksel kilitli kareleri üretir.",
    step2: "Evet · Flow Kareler (Başlat → Bitir) moduyla Türkçe yazılar erimeden 1080p canlandırır.",
    note: "En temiz ve en hızlı yol: Tüm kareler ve 3 perde video tek Google çatısında biter.",
  },
  {
    name: "ChatGPT (+ Sora / Kling)",
    verdict: "Fotoğraf Evet · Video Ek Araç",
    status: "partial" as const,
    step1: "Evet · 3B karakteri, İlk Kareyi ve Son Kareyi yüksek doğrulukla çizer.",
    step2: "Tek başına değil · Ürettiğin 2 kareyi Sora, Kling AI veya Hailuo İlk→Son Kare moduna atman gerekir.",
    note: "Görsel kalitesi çok güçlü; ancak video adımında ikinci bir araca geçiş ister.",
  },
  {
    name: "Claude",
    verdict: "Yalnızca Prompt & Kurgu",
    status: "no" as const,
    step1: "Hayır · Doğrudan fotoğraf veya 3B görsel üretmez.",
    step2: "Hayır · Doğrudan video oluşturmaz; sadece İngilizce prompt ve kurgu senaryosu yazar.",
    note: "Söylentilere kanma: Claude tek başına bu videoyu üretmez, sadece prompt yazar.",
  },
];

const PROMPT_SECTIONS: Record<
  PromptTab,
  {
    badge: string;
    title: string;
    subtitle: string;
    howToUse: string;
    items: { label: string; tag: string; text: string }[];
  }
> = {
  karakter: {
    badge: "ADIM 0 · 3B DİJİTAL KARAKTER",
    title: "Profil Fotoğrafını 3B Dijital Karaktere Çevir",
    subtitle:
      "Herkes kendi düz fotoğrafını koyuyor; sen profil avatarını veya yüzünü Pixar kalitesinde tam boy 3B karaktere dönüştürerek akımda anında ayrış.",
    howToUse: "Gemini veya ChatGPT'ye yalnızca mevcut profil fotoğrafını (veya net yüz fotoğrafını) yükle ve yapıştır:",
    items: [
      {
        label: "3B Tam Boy Karakter Promptu (9:16)",
        tag: "Gemini / ChatGPT",
        text: `Transform the person/avatar from the uploaded image into a premium AAA stylized 3D animated full-body digital character (modern Pixar-grade PBR shading, tactile matte fabric, expressive eyes, sculpted hair). Keep 100% of their exact facial features, hair, and signature outfit style; standing head-to-toe in a confident three-quarter pose with empty hands against a clean dark obsidian studio backdrop with subtle rim lighting. Zero text, zero watermarks, 8K 3D render, 9:16 vertical.`,
      },
    ],
  },
  ilk: {
    badge: "ADIM 1 · BAŞLANGIÇ & GİRİŞ KARELERİ",
    title: "Piksel Kilitli Giriş + İlk Kareleri Üret",
    subtitle:
      "Instagram yazılarının videoda erimemesi için her şey 2 sabit anahtar kareye kilitlenir. Avatar dairesini boşaltarak 'karakter profilden atladı' hissini yarat.",
    howToUse:
      "Gemini veya ChatGPT'ye 1) 9:16 mobil Instagram profil ekran görüntünü, 2) Adım 0'da ürettiğin 3B karakterini (veya kendi tam boy fotoğrafını) yükle:",
    items: [
      {
        label: "1A · Süsleme Başlangıç Karesi (Boş Avatar + Elinde Işıklar)",
        tag: "Zorunlu Kare 1",
        text: `Use the first uploaded image as the 100% pixel-locked vertical 9:16 Instagram mobile profile background (keep every Turkish word, number, icon, bio line, buttons, 3-column Reels covers, and bottom nav bar completely sharp and unaltered). Make the inside of the top-left circular profile avatar ring an empty glowing dark backdrop (as if the character jumped out of their profile picture). Place the exact full-body character from the second image (~34% height) standing solidly on top of the horizontal divider line above the 3-column Reels grid as if the UI border is a real floor, cleanly below the bio buttons. They hold a glowing coiled bundle of warm golden New Year fairy lights in both hands, smiling upward ready to decorate. Subtle realistic contact shadows under their shoes on the divider bar, warm golden light on hands and face. NO hung lights, NO wreath, NO tree yet. Crisp 8K quality, 9:16 vertical.`,
      },
      {
        label: "0 · Bonus Giriş Karesi (Normal Profil · Avatar Dairenin İçinde)",
        tag: "Profilden Atlama İçin",
        text: `Use the previous image at 100% pixel lock (9:16). Completely remove the standing character and fairy lights from the middle open space so it is clean empty Instagram UI background. Inside the top-left circular avatar ring (without any wreath), place the cheerful smiling bust portrait of the exact 3D character looking playfully forward as if about to jump out. NO lights, NO wreath, NO Christmas tree anywhere.`,
      },
    ],
  },
  son: {
    badge: "ADIM 2 · SÜSLENMİŞ FİNAL KARELERİ",
    title: "Aynı Sohbette Bitiş + Geri Dönüş Karelerini Üret",
    subtitle:
      "Yeni sohbet açma — İlk Kare ile aynı sohbette devam edersen tüm metinler ve karakter boyu %100 piksel hizasında kalır.",
    howToUse: "Aynı Gemini veya ChatGPT sohbetinde hemen altına yapıştır:",
    items: [
      {
        label: "1B · Süsleme Bitiş Karesi (Işıklar + Çelenk + Çam Ağacı)",
        tag: "Zorunlu Kare 2",
        text: `Keep the exact same Instagram profile background and the exact same character scale and outfit from the previous image (100% pixel-locked UI text, numbers, bio, and 3-column Reels covers). Now the New Year decoration is complete: glowing warm golden fairy lights are neatly draped along the top profile header and softly down both side edges, a lush green pine wreath with a crimson velvet bow frames the top-left circular profile avatar (with the character's smiling portrait now revealed inside the circle), and a realistic potted Christmas tree decorated with warm lights, gold and red ornaments, and a glowing star topper stands on the right side of the Reels grid divider bar. The character stands beside the tree, gently reaching out to adjust a glowing gold ornament with a proud smile. Natural warm glow cast onto the Instagram interface, 9:16 vertical, crisp 8K quality.`,
      },
      {
        label: "2 · Bonus Kapanış Karesi (Avatar Çelenkli Daireye Geri Döndü)",
        tag: "Sonsuz Döngü Finali",
        text: `Keep 100% of this decorated Instagram mobile profile pixel-locked (all Turkish text, top golden fairy lights, pine wreath with crimson bow, decorated potted Christmas tree on the right, 3 bottom Reels covers, bottom nav bar). Completely remove the full-body standing character beside the Christmas tree so only the clean interface and sparkling tree remain below. Inside the top-left pine-wreath circular avatar, show the exact same 3D character smiling wide and raising one hand in a cheerful friendly wave inside the circle.`,
      },
    ],
  },
  video: {
    badge: "ADIM 3 · 3 PERDELİ VİDEO CANLANDIRMA",
    title: "Google Flow (Veo 3.1) / Kling İlk Kare → Son Kare Promptları",
    subtitle:
      "Her perdeyi Video → Kareler (Başlat / Bitir · 9:16) modunda üret. Pro İpucu: Kareleri videoya vermeden önce 1080×1920 keskin PNG/JPG yaparsan tek bir harf bile bozulmaz.",
    howToUse: "Google Flow (Veo 3.1 - Lite · 5 kredi) veya Kling AI First-to-Last Frame modunda sırayla uygula:",
    items: [
      {
        label: "Perde 1 (4 sn) · Profilden Dışarı Atlama (Başlat: Kare 0 → Bitir: Kare 1A)",
        tag: "Kanca Girişi",
        text: `Full-bleed vertical 9:16 continuous 4-second Pixar-grade 3D animation smoothly transitioning from the first frame to the last frame. Keep every Instagram mobile UI text, number, icon, button, 3 bottom Reels covers, and background 100% static and sharp with zero warping. Inside the top-left circular avatar ring, the 3D character comes alive with a playful wink and smile, grabs the bottom edge of the ring, and leaps gracefully OUT of the profile picture down across the screen (leaving the circle empty), landing smoothly on both feet on the horizontal Reels divider bar as glowing warm golden fairy lights sparkle into their hands. Fluid natural animation, crisp face and hands, zero morphing, no borders.`,
      },
      {
        label: "Perde 2 (8 sn) · Profili Süsleme (Başlat: Kare 1A → Bitir: Kare 1B)",
        tag: "Ana Aksiyon",
        text: `Full-bleed vertical 9:16 continuous 8-second Pixar-grade 3D animation smoothly transitioning from the first frame to the last frame. Keep every Instagram mobile UI text, number, icon, button, 3 bottom Reels covers, and background 100% static, sharp, and completely unchanged with zero warping. The stylized 3D character cheerfully moves smoothly to drape the glowing warm golden fairy lights neatly along the top header bar and side edges, hangs the pine wreath with a crimson bow around the top-left circular avatar so their smiling portrait appears inside, and steps playfully to the right beside the sparkling New Year Christmas tree, gently adjusting a glowing gold ornament with a proud smile. Fluid natural 3D animation, soft warm golden glow on the UI, crisp hands and face, zero morphing, no borders.`,
      },
      {
        label: "Perde 3 (4 sn) · Çelenkli Profile Geri Atlama (Başlat: Kare 1B → Bitir: Kare 2)",
        tag: "Kusursuz Final",
        text: `Full-bleed vertical 9:16 continuous 4-second Pixar-grade 3D animation smoothly transitioning from the first frame to the last frame. Keep every Instagram mobile UI text, number, icon, button, draped top fairy lights, decorated Christmas tree, 3 bottom Reels covers, and background 100% static and sharp with zero warping. The 3D character finishes touching the golden ornament on the Christmas tree, turns with a proud grin, crouches slightly and springs gracefully UPWARD in a playful arc with a soft swirl of sparkles directly into the top-left pine-wreath circular avatar frame, landing smoothly inside the circle and raising one hand in a cheerful friendly wave at the viewer. Below, only the clean interface and sparkling Christmas tree remain. Fluid Pixar 3D motion, zero morphing, no borders.`,
      },
    ],
  },
};

const PRO_TIPS = [
  {
    num: "01",
    title: "1080×1920 Ön Keskinleştirme Kilidi",
    desc: "Yapay zekânın verdiği ham düşük çözünürlüklü kareleri doğrudan video modeline verirsen kullanıcı adı ve takipçi sayıları bulanıklaşır. Önce 1080×1920 çözünürlüğe keskinleştirip sonra İlk→Son Kareye ver.",
  },
  {
    num: "02",
    title: "0. Saniye 'Normal Profil' Şoku",
    desc: "Videoya dışarıda bekleyen karakterle değil, normal profil fotoğrafı içindeki avatarla başla. İzleyici düz ekran kaydı sanırken 1. saniyede avatarın daireden atlaması kaydırmayı anında durdurur.",
  },
  {
    num: "03",
    title: "Koyu Tema + Sıcak Altın Kontrastı",
    desc: "Instagram koyu mod (#0C1014) üzerinde sıcak altın yılbaşı ışıkları, kırmızı kurdele ve çam yeşili beyaz temaya kıyasla çok daha yüksek sinematik derinlik ve durdurma gücü verir.",
  },
  {
    num: "04",
    title: "Kısa SFX + 2 Ayrı Paylaşım Stratejisi",
    desc: "Profilden atlama anına yumuşak bir 'whoosh', çelenk/avatar parıltısına hafif 'chime/sparkle' efekti ekle. Önce 14 sn saf döngüyü Deneme Reels olarak, ertesi gün yapılış anlatımını paylaş.",
  },
];

const FAQS = [
  {
    q: "Bu videoyu gerçekten 0 TL veya çok düşük maliyetle yapabilir miyim?",
    a: "Evet. İlk Kare ve Son Kareyi ücretsiz Gemini veya ChatGPT ile oluşturabilirsin. Video aşamasında Google Flow (Veo 3.1 - Lite) perde başına sadece 5 kredi (toplam 3 perde = 15 kredi) harcar ve 1080p yükseltmesi 0 kredidir. Alternatif olarak Kling AI ücretsiz günlük kredileriyle de İlk→Son Kare canlandırabilirsin.",
  },
  {
    q: "Sadece tek perde (8 saniye) yapsam olur mu?",
    a: "Elbette! Vaktin kısıtlıysa sadece Kare 1A → Kare 1B (Perde 2 · 8 sn) ile de harika sonuç alırsın. Profilden atlama (Perde 1) ve geri atlayıp el sallama (Perde 3) ise videoyu rakiplerden ayıran Pixar seviyesi hikâye döngüsüdür.",
  },
  {
    q: "Türkçe profil yazılarım videoda bozulursa ne yapmalıyım?",
    a: "İki şeyi kontrol et: 1) Kare 1A ve Kare 1B'yi mutlaka aynı sohbette üret (yeni sohbet açma), 2) İki kareyi videoya vermeden önce 1080×1920 keskin PNG olarak kaydet ve video promptunda '100% static and sharp with zero warping' ifadesini silme.",
  },
];

function CopyButton({ text, label = "Promptu Kopyala" }: { text: string; label?: string }) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    let ok = false;
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
        ok = true;
      }
    } catch {
      ok = false;
    }
    if (!ok) {
      try {
        const ta = document.createElement("textarea");
        ta.value = text;
        ta.setAttribute("readonly", "");
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.focus();
        ta.select();
        ok = document.execCommand("copy");
        document.body.removeChild(ta);
      } catch {
        ok = false;
      }
    }
    if (ok) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-bold text-white transition hover:bg-white/20 active:scale-95"
    >
      {copied ? <Check className="h-3.5 w-3.5 text-[#c8f560]" /> : <Copy className="h-3.5 w-3.5" />}
      <span>{copied ? "Kopyalandı" : label}</span>
    </button>
  );
}

export function ProfilGuideClient() {
  const [tab, setTab] = useState<PromptTab>("karakter");
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const activeSection = PROMPT_SECTIONS[tab];

  return (
    <div className="min-w-0 max-w-full space-y-12 overflow-x-clip md:space-y-16">
      {/* HERO */}
      <section className="grid min-w-0 gap-8 border-b hairline pb-12 lg:grid-cols-[1.22fr_0.78fr] lg:items-end">
        <div className="min-w-0">
          <div className="inline-flex max-w-full flex-wrap items-center gap-2 rounded-full border hairline bg-surface px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.12em]">
            <span className="h-2 w-2 shrink-0 rounded-full bg-[#7d9f31]" />
            <span>@thezencirsai · ÜCRETSİZ PROMPT &amp; KURGU PAKETİ</span>
          </div>
          <h1 className="font-display mt-5 break-words text-3xl leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">
            Profil Fotoğrafın Canlansın:{" "}
            <span className="underline decoration-[#c8f560] decoration-4 underline-offset-4">
              3 Perdede 3B Profil Süsleme
            </span>
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
            Yorumlarda ücretli Telegram botlarının satıldığı &quot;Instagram Profilini Süsleme&quot; akımının sıfır liralık, 100% piksel kilitli tam rehberi. Kendi avatarını 3B dijital karaktere çevir, profil dairesinden atlat, sayfanı süslet ve çelenkli dairesine geri döndür.
          </p>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            <a
              href="#prompt-paketi"
              className="inline-flex min-h-[50px] w-full items-center justify-center gap-2.5 rounded-xl bg-[#c8f560] px-5 py-3.5 text-center text-sm font-extrabold text-[#12190c] shadow-sm transition hover:brightness-95 active:scale-[0.99] sm:w-auto sm:px-6"
            >
              <Sparkles className="h-4 w-4 shrink-0" />
              <span>Hazır Promptlara Geç (Tek Tık Kopyala)</span>
            </a>
            <Link
              href="/ajan"
              className="inline-flex min-h-[50px] w-full items-center justify-center gap-2 rounded-xl border hairline bg-surface px-5 py-3.5 text-center text-sm font-bold transition hover:bg-[var(--surface-strong)] sm:w-auto"
            >
              <span>2 Gerçek Ajan + 29 Skill Rehberi</span>
              <ArrowUpRight className="h-4 w-4 shrink-0 opacity-70" />
            </Link>
          </div>
        </div>

        {/* METRIC SUMMARY CARD */}
        <div className="min-w-0 rounded-2xl border hairline bg-surface p-6">
          <div className="flex items-center justify-between gap-2 text-xs font-bold uppercase tracking-[0.12em] text-muted">
            <span>3 Perdeli Yapım Özeti</span>
            <span className="rounded-md bg-[#c8f560]/20 px-2 py-0.5 text-[#364d0b] dark:text-[#c8f560]">
              Ücretli Bot Yok
            </span>
          </div>
          <div className="mt-5 space-y-3.5 text-sm">
            <div className="flex items-start gap-3">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#12190c] text-xs font-bold text-[#c8f560]">
                1
              </span>
              <div className="min-w-0">
                <p className="font-bold">Perde 1 · Profilden Dışarı Atlama (4 sn)</p>
                <p className="text-xs text-muted">Normal profilde başlayan 3B avatar çemberden dışarı zıplayıp ışıkları yakalar.</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#12190c] text-xs font-bold text-[#c8f560]">
                2
              </span>
              <div className="min-w-0">
                <p className="font-bold">Perde 2 · Işık, Çelenk &amp; Çam Ağacı (8 sn)</p>
                <p className="text-xs text-muted">Üst kenara ışıkları asar, avatar halkasına çelengi takar, sağda çam ağacını süsler.</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#12190c] text-xs font-bold text-[#c8f560]">
                3
              </span>
              <div className="min-w-0">
                <p className="font-bold">Perde 3 · Çelenkli Profile Geri Atlama (4 sn)</p>
                <p className="text-xs text-muted">Süsleme bitince dairesine geri atlayıp kameraya el sallar; kusursuz final döngüsü.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* HONEST 3-AI COMPARISON */}
      <section className="min-w-0 space-y-6">
        <div className="max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-muted">
            DÜRÜST ARAÇ KARŞILAŞTIRMASI
          </p>
          <h2 className="font-display mt-2 text-2xl tracking-tight sm:text-3xl">
            Gemini, ChatGPT ve Claude — Hangisinde Video Olarak Olur?
          </h2>
        </div>

        <div className="grid min-w-0 gap-4 md:grid-cols-3">
          {AI_COMPARISON.map((tool) => (
            <div
              key={tool.name}
              className={`flex min-w-0 flex-col justify-between rounded-2xl border p-5 ${
                tool.status === "best"
                  ? "border-[#7d9f31]/60 bg-[#c8f560]/10"
                  : "hairline bg-surface"
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-extrabold uppercase tracking-wider">
                    {tool.verdict}
                  </span>
                  {tool.status === "best" ? (
                    <CheckCircle2 className="h-5 w-5 shrink-0 text-[#5c7c16] dark:text-[#c8f560]" />
                  ) : tool.status === "partial" ? (
                    <Layers className="h-5 w-5 shrink-0 text-amber-500" />
                  ) : (
                    <XCircle className="h-5 w-5 shrink-0 text-rose-500" />
                  )}
                </div>
                <h3 className="mt-3 text-lg font-extrabold">{tool.name}</h3>
                <div className="mt-4 space-y-2.5 text-sm">
                  <p className="leading-relaxed">
                    <span className="font-bold">Adım 1 (2 Kare): </span>
                    <span className="text-muted">{tool.step1}</span>
                  </p>
                  <p className="leading-relaxed">
                    <span className="font-bold">Adım 2 (Video): </span>
                    <span className="text-muted">{tool.step2}</span>
                  </p>
                </div>
              </div>
              <p className="mt-4 border-t hairline pt-3 text-xs leading-relaxed text-muted">
                {tool.note}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* INTERACTIVE 1-CLICK COPY PROMPT STUDIO */}
      <section id="prompt-paketi" className="min-w-0 scroll-mt-24 space-y-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-muted">
              ÜCRETSİZ KOPYALA-YAPIŞTIR PAKETİ
            </p>
            <h2 className="font-display mt-2 text-2xl tracking-tight sm:text-3xl">
              4 Adımda Tüm Hazır İngilizce Promptlar
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {(
              [
                { id: "karakter", label: "0 · 3B Karakter", icon: Wand2 },
                { id: "ilk", label: "1 · İlk Kare", icon: Layers },
                { id: "son", label: "2 · Son Kare", icon: Sparkles },
                { id: "video", label: "3 · 3 Perde Video", icon: Film },
              ] as const
            ).map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                type="button"
                onClick={() => setTab(id)}
                className={`inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-extrabold transition ${
                  tab === id
                    ? "border-[#12190c] bg-[#12190c] text-[#c8f560] dark:border-[#c8f560] dark:bg-[#c8f560] dark:text-[#12190c]"
                    : "hairline bg-surface hover:bg-[var(--surface-strong)]"
                }`}
              >
                <Icon className="h-3.5 w-3.5 shrink-0" />
                <span>{label}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="min-w-0 rounded-2xl border hairline bg-[#11151a] p-5 text-white sm:p-7">
          <div className="flex flex-wrap items-center gap-2 text-[11px] font-bold uppercase tracking-[0.14em] text-[#c8f560]">
            <span>{activeSection.badge}</span>
          </div>
          <h3 className="mt-2 text-xl font-extrabold sm:text-2xl">{activeSection.title}</h3>
          <p className="mt-2 max-w-3xl text-sm leading-relaxed text-white/75">
            {activeSection.subtitle}
          </p>
          <p className="mt-4 rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-xs leading-relaxed text-white/90">
            <span className="font-bold text-[#c8f560]">Nasıl Kullanılır: </span>
            {activeSection.howToUse}
          </p>

          <div className="mt-6 space-y-5">
            {activeSection.items.map((item) => (
              <div
                key={item.label}
                className="min-w-0 overflow-hidden rounded-xl border border-white/15 bg-black/40"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 px-4 py-3">
                  <div className="flex min-w-0 flex-wrap items-center gap-2">
                    <span className="text-xs font-extrabold text-white">{item.label}</span>
                    <span className="rounded-md bg-white/10 px-2 py-0.5 text-[10px] font-bold text-[#c8f560]">
                      {item.tag}
                    </span>
                  </div>
                  <CopyButton text={item.text} />
                </div>
                <pre className="overflow-x-auto whitespace-pre-wrap break-words p-4 font-mono text-xs leading-relaxed text-white/85 sm:text-[13px]">
                  {item.text}
                </pre>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PRO TIPS */}
      <section className="min-w-0 space-y-6">
        <div className="max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-muted">
            @THEZENCIRSAI KURGU SIRLARI
          </p>
          <h2 className="font-display mt-2 text-2xl tracking-tight sm:text-3xl">
            Yazıların Bozulmaması &amp; İzlenmenin Patlaması İçin 4 Pro İpucu
          </h2>
        </div>

        <div className="grid min-w-0 gap-4 sm:grid-cols-2">
          {PRO_TIPS.map((tip) => (
            <div key={tip.num} className="min-w-0 rounded-2xl border hairline bg-surface p-5">
              <div className="flex items-center gap-2.5">
                <span className="rounded-lg bg-[#12190c] px-2.5 py-1 text-xs font-extrabold text-[#c8f560]">
                  {tip.num}
                </span>
                <h3 className="text-base font-extrabold">{tip.title}</h3>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-muted">{tip.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className="min-w-0 space-y-5">
        <h2 className="font-display text-2xl tracking-tight sm:text-3xl">
          Sık Sorulan Sorular
        </h2>
        <div className="divide-y divide-[var(--border)] rounded-2xl border hairline bg-surface">
          {FAQS.map((faq, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div key={faq.q} className="p-5">
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  className="flex w-full items-center justify-between gap-4 text-left text-sm font-extrabold sm:text-base"
                >
                  <span>{faq.q}</span>
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 transition-transform ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {isOpen && (
                  <p className="mt-3 text-sm leading-relaxed text-muted">{faq.a}</p>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* FOOTER BRIDGE */}
      <section className="flex flex-col items-start justify-between gap-5 rounded-2xl border hairline bg-[#12190c] p-6 text-white sm:flex-row sm:items-center sm:p-8">
        <div className="min-w-0 max-w-xl">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.14em] text-[#c8f560]">
            <ShieldCheck className="h-4 w-4" />
            <span>Sıfır Lira · Açık Rehberler</span>
          </div>
          <h3 className="mt-2 text-xl font-extrabold sm:text-2xl">
            Yapay Zekâ Ajanlarını da 0 TL&apos;ye Kurmak İster misin?
          </h3>
          <p className="mt-1.5 text-sm text-white/75">
            2 gerçek ajan (KURGU-01 + RADAR-02) ve 29 ücretsiz açık kaynak Instagram skillini tek tıkla kur.
          </p>
        </div>
        <Link
          href="/ajan"
          className="inline-flex min-h-[46px] shrink-0 items-center gap-2 rounded-xl bg-[#c8f560] px-5 py-3 text-sm font-extrabold text-[#12190c] transition hover:brightness-95"
        >
          <span>uretir.com/ajan Rehberine Git</span>
          <ArrowUpRight className="h-4 w-4" />
        </Link>
      </section>
    </div>
  );
}
