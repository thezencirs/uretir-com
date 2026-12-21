import {
  buildSocialChannelMetadata,
  SocialChannelPageShell,
} from "@/components/social-channels/social-channel-page-shell";

export const metadata = buildSocialChannelMetadata("tuketici-ai");

export default function TuketiciAiPage() {
  return <SocialChannelPageShell slug="tuketici-ai" />;
}
