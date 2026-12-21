import {
  buildSocialChannelMetadata,
  SocialChannelPageShell,
} from "@/components/social-channels/social-channel-page-shell";

export const metadata = buildSocialChannelMetadata("vergi-ai");

export default function VergiAiPage() {
  return <SocialChannelPageShell slug="vergi-ai" />;
}
