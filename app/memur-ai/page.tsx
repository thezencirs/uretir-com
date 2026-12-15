import type { Metadata } from "next";
import { MemurAIHub } from "@/components/memur-ai-hub";

export const metadata: Metadata = {
  title: "Memur alımı ve KPSS alımları | MemurAI",
  description:
    "Memur alımı ve KPSS başvuru kanallarını puanına göre incele. Resmî ilanlara ulaş, son başvuru tarihlerini kişisel takvimine ekle.",
  alternates: { canonical: "/memur-ai" },
  openGraph: {
    title: "MemurAI — Kamu Personeli Alımı, KPSS Robotu ve Maaş / Promosyon Merkezi",
    description:
      "Kamu alım kanallarını incele, başvuru tarihlerini kaydet.",
    url: "/memur-ai",
    type: "website",
  },
};

export default function MemurAIPage() {
  return <MemurAIHub />;
}
