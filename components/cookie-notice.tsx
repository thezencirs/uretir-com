"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Cookie, X } from "lucide-react";

const STORAGE_KEY = "uretir-cookie-notice-v2";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

function applyGoogleConsent(granted: boolean) {
  try {
    if (typeof window !== "undefined" && typeof window.gtag === "function") {
      const state = granted ? "granted" : "denied";
      window.gtag("consent", "update", {
        ad_storage: state,
        analytics_storage: state,
        ad_user_data: state,
        ad_personalization: state,
      });
    }
  } catch {
    /* Ignore if gtag is absent. */
  }
}

export function CookieNotice() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (!saved) {
        setVisible(true);
      } else {
        applyGoogleConsent(saved.startsWith("accepted:"));
      }
    } catch {
      /* Ignore storage access issues in strict privacy contexts. */
    }
    const handleOpenPrefs = () => setVisible(true);
    window.addEventListener("uretir-open-cookie-prefs", handleOpenPrefs);
    return () => window.removeEventListener("uretir-open-cookie-prefs", handleOpenPrefs);
  }, []);

  if (!visible) return null;

  const dismiss = (choice: "accepted" | "essential") => {
    try {
      window.localStorage.setItem(STORAGE_KEY, `${choice}:${new Date().toISOString().slice(0, 10)}`);
    } catch {
      /* Ignore storage write failures. */
    }
    applyGoogleConsent(choice === "accepted");
    setVisible(false);
  };

  return (
    <aside
      role="region"
      aria-label="Çerez ve KVKK Tercihleri"
      className="fixed bottom-4 left-4 right-4 z-40 sm:left-auto sm:max-w-md"
    >
      <div className="rounded-2xl border border-black/15 bg-[var(--surface)]/95 p-4 shadow-2xl backdrop-blur-md dark:border-white/15">
        <div className="flex items-start justify-between gap-3">
          <p className="inline-flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase tracking-[.14em] text-[#769d32]">
            <Cookie size={12} aria-hidden="true" /> ÇEREZ &amp; KVKK TERCİHLERİ
          </p>
          <button
            type="button"
            onClick={() => dismiss("essential")}
            aria-label="Yalnızca zorunlu çerezlerle kapat"
            className="rounded-md p-1 text-muted transition hover:text-[var(--foreground)]"
          >
            <X size={14} aria-hidden="true" />
          </button>
        </div>
        <p className="mt-2 text-xs leading-5 text-muted">
          Zorunlu teknik çerezler dışındaki analiz/reklam çerezleri (GA4 &amp; AdSense) yalnızca onayınızla etkinleşir.
          Prompt araçlarında girdiğiniz veriler sunucuya gönderilmez.
        </p>
        <div className="mt-3 flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => dismiss("accepted")}
            className="rounded-full bg-[#c8f560] px-4 py-1.5 text-xs font-extrabold text-[#172013] transition hover:bg-[#d8fa88]"
          >
            Tümünü Kabul Et
          </button>
          <button
            type="button"
            onClick={() => dismiss("essential")}
            className="rounded-full border border-black/20 px-3.5 py-1.5 text-xs font-bold text-[var(--foreground)] transition hover:border-[#769d32] dark:border-white/25"
          >
            Yalnızca Zorunlu
          </button>
          <Link
            href="/gizlilik-politikasi"
            className="text-[11px] font-semibold text-muted underline underline-offset-4 hover:text-[var(--foreground)]"
          >
            KVKK Aydınlatma
          </Link>
        </div>
      </div>
    </aside>
  );
}
