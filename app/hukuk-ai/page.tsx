import {
  buildSocialChannelMetadata,
  SocialChannelPageShell,
} from "@/components/social-channels/social-channel-page-shell";

export const metadata = buildSocialChannelMetadata("hukuk-ai");

export default function HukukAiPage() {
  return <SocialChannelPageShell slug="hukuk-ai" />;
}
