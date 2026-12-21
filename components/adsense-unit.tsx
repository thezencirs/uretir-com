"use client";

import { useEffect, useRef } from "react";

type AdSenseUnitProps = {
  clientId: string;
  slot: string;
  format?: string;
  layout?: "in-article";
  minHeight?: number;
};

declare global {
  interface Window {
    adsbygoogle?: Array<Record<string, unknown>>;
  }
}

export function AdSenseUnit({
  clientId,
  slot,
  format = "auto",
  layout,
  minHeight = 100,
}: AdSenseUnitProps) {
  const pushedRef = useRef(false);

  useEffect(() => {
    if (pushedRef.current) return;
    pushedRef.current = true;
    try {
      window.adsbygoogle = window.adsbygoogle || [];
      window.adsbygoogle.push({});
    } catch {
      // AdSense script not ready or blocked by client; fail silently with zero console noise.
    }
  }, [clientId, slot]);

  return (
    <div
      className="my-2 w-full overflow-hidden rounded-2xl border border-[var(--line)]/60 bg-[var(--surface)]/40 p-2"
      style={{ minHeight }}
      aria-label="Sponsorlu reklam alanı"
    >
      <p className="mb-1 text-center font-mono text-[9px] uppercase tracking-[.16em] text-muted">REKLAM</p>
      <ins
        className="adsbygoogle"
        style={{ display: "block", textAlign: layout === "in-article" ? "center" : undefined }}
        data-ad-client={clientId}
        data-ad-slot={slot}
        data-ad-format={layout === "in-article" ? "fluid" : format}
        data-ad-layout={layout}
        data-full-width-responsive="true"
      />
    </div>
  );
}
