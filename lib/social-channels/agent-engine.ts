import { normalizeTr } from "@/lib/ai-bridge/engine";
import type {
  AgentResearchPlaybook,
  ChannelAgentResponse,
  EmergencyGuardrail,
  SocialAiChannel,
} from "./types";

function detectEmergencyGuardrail(
  channel: SocialAiChannel,
  normalizedQuery: string
): EmergencyGuardrail | null {
  const padded = ` ${normalizedQuery} `;
  let deadlineMatch: EmergencyGuardrail | null = null;

  for (const guardrail of channel.emergencyGuardrails) {
    const hit = guardrail.triggers.some((trigger) => {
      const key = normalizeTr(trigger);
      if (!key) return false;
      return padded.includes(` ${key} `) || normalizedQuery.includes(key);
    });
    if (!hit) continue;
    if (guardrail.severity === "critical") return guardrail;
    if (!deadlineMatch) deadlineMatch = guardrail;
  }

  return deadlineMatch;
}

function scorePlaybook(playbook: AgentResearchPlaybook, normalizedQuery: string): number {
  const padded = ` ${normalizedQuery} `;
  const tokens = normalizedQuery.split(" ").filter((t) => t.length >= 3);
  let score = 0;

  for (const rawKey of playbook.keywords) {
    const key = normalizeTr(rawKey);
    if (!key) continue;
    if (padded.includes(` ${key} `)) {
      score += 22 + key.length * 1.4 + (key.includes(" ") ? 24 : 0);
    } else if (key.length >= 4 && normalizedQuery.includes(key)) {
      score += 14 + key.length;
    } else {
      const keyWords = key.split(" ").filter((w) => w.length >= 4);
      for (const kw of keyWords) {
        if (tokens.some((tok) => tok.startsWith(kw.slice(0, 5)) || kw.startsWith(tok.slice(0, 5)))) {
          score += 6;
        }
      }
    }
  }

  const titleNorm = normalizeTr(playbook.title);
  for (const tok of tokens) {
    if (tok.length >= 4 && titleNorm.includes(tok)) {
      score += 5;
    }
  }

  return score;
}

export function runChannelResearchAgent(
  channel: SocialAiChannel,
  rawQuery: string
): ChannelAgentResponse {
  const query = rawQuery.trim().replace(/\s+/g, " ").slice(0, 600);
  const normalizedQuery = normalizeTr(query);
  const emergencyAlert = detectEmergencyGuardrail(channel, normalizedQuery);

  let bestPlaybook: AgentResearchPlaybook | null = null;
  let bestScore = 0;

  for (const playbook of channel.playbooks) {
    const score = scorePlaybook(playbook, normalizedQuery);
    if (score > bestScore) {
      bestScore = score;
      bestPlaybook = playbook;
    }
  }

  const answeredAt = new Date().toISOString();
  const legalTermsHref = "/kullanim-kosullari#ai-kanallari-yasal-uyari";

  if (bestPlaybook && bestScore >= 12) {
    return {
      channelSlug: channel.slug,
      channelName: channel.name,
      query,
      matchedPlaybookId: bestPlaybook.id,
      matchedTitle: bestPlaybook.title,
      matchMode: "playbook",
      emergencyAlert,
      situationSummary: bestPlaybook.situationSummary,
      rightsCheck: bestPlaybook.rightsCheck,
      legalOrOfficialBasis: bestPlaybook.legalOrOfficialBasis,
      safeSteps: bestPlaybook.safeSteps,
      commonMistakes: bestPlaybook.commonMistakes,
      expertPrepChecklist: bestPlaybook.expertPrepChecklist,
      draftTemplateTitle: bestPlaybook.draftTemplateTitle,
      draftTemplateBody: bestPlaybook.draftTemplateBody,
      urgencyNote: bestPlaybook.urgencyNote ?? null,
      relatedPostId: bestPlaybook.relatedPostId ?? channel.carousels[0]?.id ?? null,
      relatedReelId: bestPlaybook.relatedReelId ?? channel.reels[0]?.id ?? null,
      officialInstitutions: channel.legalShield.officialInstitutions,
      mandatoryDisclaimer: channel.legalShield.fullNotice,
      legalTermsHref,
      answeredAt,
    };
  }

  const firstInstitution = channel.legalShield.officialInstitutions[0];
  return {
    channelSlug: channel.slug,
    channelName: channel.name,
    query,
    matchedPlaybookId: null,
    matchedTitle: `${channel.name} Genel Ön Araştırma Çerçevesi`,
    matchMode: "general",
    emergencyAlert,
    situationSummary:
      `"${query}" konulu sorunuzu doğrudan tek bir hazır vaka kalıbına sıkıştırmadan, ${channel.name} güvenli ön araştırma sistematiğiyle yapılandırdık. Aşağıdaki 4 adım, somut belgelerinizi toplayıp yetkili uzman veya resmî kuruma eksiksiz hazırlanmanız içindir.`,
    rightsCheck:
      `Bu konuda hak, süre veya prosedür değerlendirmesi somut belgelere, tarihlere ve güncel resmî şartlara göre değişir. Kesin karar veya tek başına bağlayıcı işlem yapmadan önce ilgili belgeleri kronolojik sıralayıp ${firstInstitution?.name ?? "yetkili kuruma"} ya da alanın yetkili uzmanına teyit ettirmeniz en güvenli yoldur.`,
    legalOrOfficialBasis: [
      channel.legalShield.authorityBasis,
      ...channel.legalShield.officialInstitutions
        .slice(0, 3)
        .map((inst) => `${inst.name}: ${inst.role} (${inst.contact})`),
    ],
    safeSteps: [
      "Olayla ilgili tüm yazılı kayıtları (sözleşme, fatura, mesaj, tarihli fotoğraf, dekont veya resmî tebligat) tek bir klasörde tarih sırasıyla toplayın.",
      "Varsa hak düşürücü veya başvuru son tarihlerini (ör. 7 gün, 14 gün, 30 gün) aynı gün not edin ve gecikmeden resmî portaldan doğrulayın.",
      "Sözlü beyanlara güvenerek yeni bir belge imzalamayın veya geri dönülemez bir işlem başlatmayın.",
      `Aşağıdaki hazırlık listesiyle ${firstInstitution?.name ?? "ilgili resmî kurum"} veya alanın yetkili uzmanıyla görüşün.`,
    ],
    commonMistakes: [
      "Sosyal medyadaki kulaktan dolma yorumlara göre resmî işlem yapmak veya süre kaçırmak.",
      "Belgeleri, tarihleri ve yazılı yazışmaları yedeklemeden sözlü tartışmaya girmek.",
      "Genel yapay zekâ bilgilendirmesini kişiye özel kesin uzman görüşü sanmak.",
    ],
    expertPrepChecklist: [
      "Olayın başlangıç tarihi ve kronolojik özeti (en fazla 10 satır)",
      "İlgili belge, fotoğraf, dekont veya referans numaraları",
      "Karşı tarafın veya kurumun son yazılı yanıtı (varsa ekran görüntüsü)",
      "Net hedefiniz: Bilgi teyidi mi, düzeltme mi, yoksa resmî başvuru mu?",
    ],
    draftTemplateTitle: `${channel.name} — Uzman / Resmî Kurum Görüşme Özet Taslağı`,
    draftTemplateBody: `KONU ÖZETİ (${channel.name} Ön Hazırlık)\n\n1. Olay / Soru Özeti:\n${query}\n\n2. Önemli Tarihler:\n- Başlangıç tarihi: [GÜN.AY.YIL]\n- Son bildirim / belge tarihi: [GÜN.AY.YIL]\n\n3. Elimdeki Belgeler:\n- [Sözleşme / Fatura / Rapor / Yazışma ekran görüntüsü]\n\n4. Yetkili Uzmana / Kuruma Sorularım:\n- Bu durumda kaçırmamam gereken resmî bir süre var mı?\n- İzlemem gereken en doğru resmî başvuru sırası nedir?\n- Hangi ek belge veya kanıtı temin etmeliyim?\n\nNot: Bu metin ${channel.name} üzerinden hazırlanmış kişisel ön hazırlık taslağıdır; resmî danışmanlık yerine geçmez.`,
    urgencyNote:
      "Somut bir tebligat, son başvuru tarihi veya acil durum söz konusuysa beklemeyin; doğrudan yetkili kuruma veya uzmana başvurun.",
    relatedPostId: channel.carousels[0]?.id ?? null,
    relatedReelId: channel.reels[0]?.id ?? null,
    officialInstitutions: channel.legalShield.officialInstitutions,
    mandatoryDisclaimer: channel.legalShield.fullNotice,
    legalTermsHref,
    answeredAt,
  };
}
