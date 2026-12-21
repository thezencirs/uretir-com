import {
  buildSocialChannelMetadata,
  SocialChannelPageShell,
} from "@/components/social-channels/social-channel-page-shell";

export const metadata = buildSocialChannelMetadata("kariyer-ai");

export default function KariyerAiPage() {
  return <SocialChannelPageShell slug="kariyer-ai" />;
}
