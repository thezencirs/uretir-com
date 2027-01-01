export type SocialChannelSlug =
  | "hukuk-ai"
  | "saglik-ai"
  | "tuketici-ai"
  | "egitim-ai"
  | "kariyer-ai"
  | "aile-ai"
  | "vergi-ai"
  | "tarim-ai"
  | "simulasyon-ai";

export type OfficialInstitution = {
  name: string;
  role: string;
  contact: string;
  url: string;
};

export type EmergencyGuardrail = {
  id: string;
  severity: "critical" | "deadline";
  triggers: string[];
  title: string;
  message: string;
  hotlines: Array<{ label: string; value: string; url?: string }>;
};

export type VerticalCarouselSlide = {
  kind: "cover" | "fact" | "example" | "mistake" | "checklist" | "legal";
  eyebrow: string;
  headline: string;
  body: string;
  bullets?: string[];
  highlight?: string;
  footnote?: string;
};

export type VerticalCarouselPost = {
  id: string;
  title: string;
  topicTag: string;
  publishedLabel: string;
  savesHint: string;
  suggestedAgentPrompt: string;
  caption: string;
  hashtags: string[];
  slides: VerticalCarouselSlide[];
};

export type VerticalReelScene = {
  durationSec: number;
  badge: string;
  headline: string;
  subline: string;
  captionText: string;
  callout?: string;
  emphasis?: "hook" | "fact" | "warning" | "step" | "legal";
};

export type VerticalReelItem = {
  id: string;
  title: string;
  topicTag: string;
  durationLabel: string;
  hookLine: string;
  suggestedAgentPrompt: string;
  caption: string;
  hashtags: string[];
  scenes: VerticalReelScene[];
};

export type AgentResearchPlaybook = {
  id: string;
  title: string;
  shortChip: string;
  keywords: string[];
  situationSummary: string;
  rightsCheck: string;
  legalOrOfficialBasis: string[];
  safeSteps: string[];
  commonMistakes: string[];
  expertPrepChecklist: string[];
  draftTemplateTitle: string;
  draftTemplateBody: string;
  relatedPostId?: string;
  relatedReelId?: string;
  urgencyNote?: string;
};

export type SocialAiChannel = {
  slug: SocialChannelSlug;
  name: string;
  handle: string;
  category: string;
  shortTagline: string;
  bio: string;
  monogram: string;
  accent: string;
  bgStart: string;
  bgEnd: string;
  avatarBg: string;
  verifiedLabel: string;
  planetId: "gundem" | "yasam" | "finans" | "uretim" | "eglence";
  legalShield: {
    badge: string;
    shortBanner: string;
    fullNotice: string;
    consentLabel: string;
    authorityBasis: string;
    officialInstitutions: OfficialInstitution[];
  };
  emergencyGuardrails: EmergencyGuardrail[];
  quickQuestions: string[];
  carousels: VerticalCarouselPost[];
  reels: VerticalReelItem[];
  playbooks: AgentResearchPlaybook[];
  relatedExistingTools: Array<{ name: string; href: string; reason: string }>;
  seo: {
    title: string;
    description: string;
    keywords: string[];
  };
  updatedAt: string;
};

export type ChannelAgentResponse = {
  channelSlug: SocialChannelSlug;
  channelName: string;
  query: string;
  matchedPlaybookId: string | null;
  matchedTitle: string;
  matchMode: "playbook" | "general";
  emergencyAlert: EmergencyGuardrail | null;
  situationSummary: string;
  rightsCheck: string;
  legalOrOfficialBasis: string[];
  safeSteps: string[];
  commonMistakes: string[];
  expertPrepChecklist: string[];
  draftTemplateTitle: string;
  draftTemplateBody: string;
  urgencyNote: string | null;
  relatedPostId: string | null;
  relatedReelId: string | null;
  officialInstitutions: OfficialInstitution[];
  mandatoryDisclaimer: string;
  legalTermsHref: string;
  answeredAt: string;
};
