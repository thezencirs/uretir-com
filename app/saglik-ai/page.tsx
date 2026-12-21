import {
  buildSocialChannelMetadata,
  SocialChannelPageShell,
} from "@/components/social-channels/social-channel-page-shell";

export const metadata = buildSocialChannelMetadata("saglik-ai");

export default function SaglikAiPage() {
  return <SocialChannelPageShell slug="saglik-ai" />;
}
