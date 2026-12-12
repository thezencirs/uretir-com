import type { Metadata } from "next";
import { SiteAdmin } from "@/components/site-admin";

export const metadata: Metadata = {
  title: "Üretir Yönetim Paneli",
  openGraph: { url: "/yonetim" },
  description: "Üretir içerik, menü, haber, vitrin ve canlı trafik yönetim merkezi.",
  alternates: { canonical: "/yonetim" },
  robots: { index: false, follow: false },
};

export default function YonetimPage() {
  return <SiteAdmin />;
}
