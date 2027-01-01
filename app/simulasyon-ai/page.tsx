import {
  buildSocialChannelMetadata,
  SocialChannelPageShell,
} from "@/components/social-channels/social-channel-page-shell";
import { SimulasyonPhysicsLab } from "@/components/simulasyon-physics-lab";

export const metadata = buildSocialChannelMetadata("simulasyon-ai");

export default function SimulasyonAiPage() {
  return (
    <>
      <SocialChannelPageShell slug="simulasyon-ai" />
      <SimulasyonPhysicsLab />
    </>
  );
}
