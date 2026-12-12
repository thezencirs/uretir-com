"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

export function TrafficTracker() {
  const pathname = usePathname();
  const lastTrackedRef = useRef<string>("");

  useEffect(() => {
    if (!pathname || lastTrackedRef.current === pathname) return;
    if (
      pathname.startsWith("/yonetim") ||
      pathname.startsWith("/yonetici") ||
      pathname.startsWith("/puan-ai/admin")
    ) {
      return;
    }
    lastTrackedRef.current = pathname;
    const payload = JSON.stringify({
      path: pathname,
      referrer: typeof document !== "undefined" ? document.referrer : "",
    });
    try {
      if (typeof navigator !== "undefined" && typeof navigator.sendBeacon === "function") {
        const blob = new Blob([payload], { type: "application/json" });
        if (navigator.sendBeacon("/api/traffic", blob)) return;
      }
      void fetch("/api/traffic", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: payload,
        keepalive: true,
      });
    } catch {
      // Never disrupt visitor navigation if analytics fails.
    }
  }, [pathname]);

  return null;
}
