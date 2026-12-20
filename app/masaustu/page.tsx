import { permanentRedirect } from "next/navigation";

export const dynamic = "force-dynamic";

export default async function MasaustuRedirectPage({
  searchParams,
}: {
  searchParams: Promise<{ hata?: string }>;
}) {
  const params = await searchParams;
  const hata = params?.hata?.trim();
  if (hata) {
    permanentRedirect(`/uretir-ai?hata=${encodeURIComponent(hata)}#hata-bildir`);
  }
  permanentRedirect("/uretir-ai");
}
