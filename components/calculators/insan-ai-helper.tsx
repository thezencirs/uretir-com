"use client";

import { useMemo, useState } from "react";
import { Check, Copy, MessageSquareText } from "lucide-react";

const SCENARIOS = [
  {
    id: "mulakat",
    label: "İş Görüşmesi Provası",
    placeholder: "Örn. Lojistik operasyon sorumlusu pozisyonu, 3 yıl deneyimim var",
    build: (ctx: string, tone: string) =>
      `Bir iş görüşmesine hazırlanıyorum. Konu ve deneyimim: ${ctx || "kendi mesleki deneyimim"}.\n\nLütfen ${tone} bir yaklaşımla:\n1) Bana bu rol için en olası 5 görüşme sorusunu tek tek sor.\n2) Ben cevapladıktan sonra eksiklerimi ve daha net nasıl anlatabileceğimi somut örneklerle söyle.\n3) Uydurma başarı hikâyesi yazma; yalnızca benim verdiğim gerçek deneyimlere dayan.`,
  },
  {
    id: "zor-konusma",
    label: "Zor Konuşma Hazırlığı",
    placeholder: "Örn. Yöneticimle iş yükü ve maaş düzenlemesi hakkında konuşmak istiyorum",
    build: (ctx: string, tone: string) =>
      `Önemli ve hassas bir konuşmaya hazırlanıyorum. Durumum: ${ctx || "iş yerinde sınır ve beklenti konuşması"}.\n\nLütfen ${tone} bir üslupla:\n1) Konuşmaya sakin ve net bir açılış cümlesi öner.\n2) Karşı tarafın sorabileceği 3 zor soruyu ve soğukkanlı yanıt çerçevesini çıkar.\n3) Suçlayıcı ifadeler yerine somut olgu ve çözüm önerisi kullanan kısa bir özet hazırla.`,
  },
  {
    id: "ozgecmis",
    label: "Özgeçmiş Sadeleştirme",
    placeholder: "Örn. 5 yıllık muhasebe ve raporlama tecrübemi 4 maddeye indirmek istiyorum",
    build: (ctx: string, tone: string) =>
      `Özgeçmişimi daha okunaklı ve dürüst hâle getirmek istiyorum. Kısa özetim: ${ctx || "mevcut iş geçmişim"}.\n\nLütfen ${tone} bir dille:\n1) Abartı ve klişe sözcükleri temizle.\n2) Her sorumluluğu sade ve ölçülebilir sonuç cümlesine çevirmem için bana eksik soruları sor.\n3) Benim vermediğim hiçbir sayı veya unvan ekleme.`,
  },
];

export function InsanAiHelper() {
  const [scenarioId, setScenarioId] = useState(SCENARIOS[0].id);
  const [tone, setTone] = useState("sakin, net ve saygılı");
  const [context, setContext] = useState("");
  const [copied, setCopied] = useState(false);

  const scenario = SCENARIOS.find((s) => s.id === scenarioId) ?? SCENARIOS[0];
  const taskText = useMemo(() => scenario.build(context.trim(), tone), [scenario, context, tone]);

  async function copyTask() {
    try {
      await navigator.clipboard.writeText(taskText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // ignore
    }
  }

  return (
    <section id="iletisim-provasi" className="section-wrap scroll-mt-24 py-8 md:py-12">
      <div className="border hairline bg-[color:var(--surface)] p-6 md:p-9">
        <div className="border-b hairline pb-6">
          <p className="rule-label">İnsanAI · Mülakat ve İletişim Provası</p>
          <h2 className="mt-4 font-display text-3xl md:text-5xl">
            Önemli konuşmaya <span className="italic text-[#78a5b6]">hazırlıklı çık.</span>
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-muted">
            Durumunu kısaca yaz; yapay zekâ asistanınla güvenli bir prova yapman için abartısız, dürüst ve net bir
            Türkçe hazırlık görevini saniyede oluştur.
          </p>
        </div>

        <div className="mt-6 flex flex-wrap gap-2">
          {SCENARIOS.map((item) => {
            const active = item.id === scenarioId;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setScenarioId(item.id)}
                className={`min-h-10 rounded-full border px-4 text-xs font-bold transition ${
                  active
                    ? "border-[color:var(--foreground)] bg-[color:var(--foreground)] text-[color:var(--background)]"
                    : "hairline bg-[color:var(--background)] text-[color:var(--foreground)] hover:border-[color:var(--foreground)]"
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-2">
          <div className="space-y-4">
            <label className="grid gap-1.5 text-xs font-semibold">
              Kısa Durum / Bağlam (Cihazında kalır)
              <textarea
                rows={4}
                maxLength={500}
                value={context}
                onChange={(e) => setContext(e.target.value)}
                placeholder={scenario.placeholder}
                className="border hairline bg-[color:var(--background)] p-3.5 text-sm font-normal leading-6"
              />
            </label>
            <label className="grid gap-1.5 text-xs font-semibold">
              Konuşma Üslubu
              <select
                value={tone}
                onChange={(e) => setTone(e.target.value)}
                className="min-h-11 border hairline bg-[color:var(--background)] px-3 text-sm font-normal"
              >
                <option value="sakin, net ve saygılı">Sakin, net ve saygılı</option>
                <option value="kısa, resmi ve profesyonel">Kısa, resmî ve profesyonel</option>
                <option value="samimi ama sınırları belli">Samimi ama sınırları belli</option>
              </select>
            </label>
          </div>

          <div className="flex flex-col justify-between border hairline bg-[color:var(--background)] p-5">
            <div>
              <p className="eyebrow flex items-center gap-1.5 text-[#78a5b6]">
                <MessageSquareText size={13} aria-hidden="true" />
                Hazır Prova Görevi
              </p>
              <pre className="mt-3 whitespace-pre-wrap font-sans text-xs leading-6 text-[color:var(--foreground)]/90">
                {taskText}
              </pre>
            </div>
            <button
              type="button"
              onClick={() => void copyTask()}
              className="mt-5 inline-flex min-h-10 items-center justify-center gap-2 bg-[color:var(--foreground)] px-4 text-xs font-bold uppercase tracking-[.08em] text-[color:var(--background)] transition hover:opacity-90"
            >
              {copied ? <Check size={14} aria-hidden="true" /> : <Copy size={14} aria-hidden="true" />}
              {copied ? "Kopyalandı" : "Prova Görevini Kopyala"}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
