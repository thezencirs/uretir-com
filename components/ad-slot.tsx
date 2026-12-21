import { AdSlot as GoogleAdSlot } from "@/components/google-monetization";

export type AdSlotFormat = "leaderboard" | "infeed" | "sidebar";

const slotByFormat: Record<AdSlotFormat, string | undefined> = {
  leaderboard: process.env.NEXT_PUBLIC_ADSENSE_SLOT_LEADERBOARD,
  infeed: process.env.NEXT_PUBLIC_ADSENSE_SLOT_INFEED,
  sidebar: process.env.NEXT_PUBLIC_ADSENSE_SLOT_SIDEBAR,
};

export function AdSlot({ format = "infeed" }: { format?: AdSlotFormat; label?: string }) {
  const slot = slotByFormat[format]?.trim();
  if (slot && /^\d{6,}$/.test(slot) && process.env.NEXT_PUBLIC_ADSENSE_CLIENT?.trim()) {
    return <div className={`ad-slot ad-slot--${format}`} aria-label="Reklam">
      <GoogleAdSlot slot={slot} format={format === "infeed" ? "fluid" : "auto"} />
    </div>;
  }
  return null;
}