import type { Metadata } from "next";
import { JsonLd } from "@/components/json-ld";
import { SocialChannelProfile } from "@/components/social-channels/social-channel-profile";
import { getSiblingChannelSummaries, getSocialChannelBySlug } from "@/lib/social-channels";
import type { SocialChannelSlug } from "@/lib/social-channels/types";
import { SITE_URL } from "@/lib/seo";

export function buildSocialChannelMetadata(slug: SocialChannelSlug): Metadata {
  const channel = getSocialChannelBySlug(slug)!;
  return {
    title: channel.seo.title,
    description: channel.seo.description,
    keywords: channel.seo.keywords,
    alternates: { canonical: `/${channel.slug}` },
    openGraph: {
      title: `${channel.seo.title} — Üretir`,
      description: channel.seo.description,
      url: `${SITE_URL}/${channel.slug}`,
      type: "profile",
      images: [
        {
          url: `${SITE_URL}/api/social-card?channel=${channel.slug}&post=0&slide=0&ratio=4x5`,
          width: 1080,
          height: 1350,
          alt: `${channel.name} — ${channel.shortTagline}`,
        },
      ],
    },
  };
}

export function SocialChannelPageShell({ slug }: { slug: SocialChannelSlug }) {
  const channel = getSocialChannelBySlug(slug)!;
  const siblings = getSiblingChannelSummaries(slug);

  const profileSchema = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    dateModified: channel.updatedAt,
    mainEntity: {
      "@type": "Organization",
      name: `${channel.name} — Üretir`,
      alternateName: channel.handle,
      description: channel.bio,
      url: `${SITE_URL}/${channel.slug}`,
    },
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: channel.playbooks.slice(0, 5).map((pb) => ({
      "@type": "Question",
      name: pb.title,
      acceptedAnswer: {
        "@type": "Answer",
        text: `${pb.situationSummary} ${pb.rightsCheck} (${channel.legalShield.shortBanner})`,
      },
    })),
  };

  return (
    <>
      <JsonLd data={profileSchema} />
      <JsonLd data={faqSchema} />
      <SocialChannelProfile channel={channel} siblingChannels={siblings} />
    </>
  );
}
