import {
  buildSocialChannelMetadata,
  SocialChannelPageShell,
} from "@/components/social-channels/social-channel-page-shell";

export const metadata = buildSocialChannelMetadata("aile-ai");

export default function AileAiPage() {
  return <SocialChannelPageShell slug="aile-ai" />;
}
