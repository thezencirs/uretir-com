import { HUKUK_AND_SAGLIK_CHANNELS } from "./data-hukuk-saglik";
import { TUKETICI_AND_EGITIM_CHANNELS } from "./data-tuketici-egitim";
import { KARIYER_AND_AILE_CHANNELS } from "./data-kariyer-aile";
import { VERGI_AND_TARIM_CHANNELS } from "./data-vergi-tarim";
import { SIMULASYON_CHANNELS } from "./data-simulasyon";
import type { SocialAiChannel, SocialChannelSlug } from "./types";

export const SOCIAL_AI_CHANNELS: SocialAiChannel[] = [
  ...HUKUK_AND_SAGLIK_CHANNELS,
  ...TUKETICI_AND_EGITIM_CHANNELS,
  ...KARIYER_AND_AILE_CHANNELS,
  ...VERGI_AND_TARIM_CHANNELS,
  ...SIMULASYON_CHANNELS,
];

export const SOCIAL_CHANNEL_SLUGS: SocialChannelSlug[] = SOCIAL_AI_CHANNELS.map((c) => c.slug);

export function getSocialChannelBySlug(slug: string): SocialAiChannel | undefined {
  return SOCIAL_AI_CHANNELS.find((c) => c.slug === slug);
}

export function getSiblingChannelSummaries(excludeSlug: SocialChannelSlug) {
  return SOCIAL_AI_CHANNELS.filter((c) => c.slug !== excludeSlug).map((c) => ({
    slug: c.slug,
    name: c.name,
    handle: c.handle,
    shortTagline: c.shortTagline,
    monogram: c.monogram,
    accent: c.accent,
    avatarBg: c.avatarBg,
  }));
}

export * from "./types";
