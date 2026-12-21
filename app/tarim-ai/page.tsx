import {
  buildSocialChannelMetadata,
  SocialChannelPageShell,
} from "@/components/social-channels/social-channel-page-shell";

export const metadata = buildSocialChannelMetadata("tarim-ai");

export default function TarimAiPage() {
  return <SocialChannelPageShell slug="tarim-ai" />;
}
