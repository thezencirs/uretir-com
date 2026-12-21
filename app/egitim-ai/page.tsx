import {
  buildSocialChannelMetadata,
  SocialChannelPageShell,
} from "@/components/social-channels/social-channel-page-shell";

export const metadata = buildSocialChannelMetadata("egitim-ai");

export default function EgitimAiPage() {
  return <SocialChannelPageShell slug="egitim-ai" />;
}
