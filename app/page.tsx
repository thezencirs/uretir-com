import { GalaxyIntro } from "@/components/galaxy-intro";
import { HomeCommandHub } from "@/components/home-command-hub";
import { defaultSiteContent } from "@/lib/site-content-defaults";
import { getPublishedContent } from "@/lib/site-content-store";

export const revalidate = 60;

export default async function HomePage() {
  const content = await getPublishedContent();
  const isCustomHome =
    content.home.title !== defaultSiteContent.home.title ||
    content.home.description !== defaultSiteContent.home.description ||
    content.home.eyebrow !== defaultSiteContent.home.eyebrow;

  return (
    <div className="home-galaxy-shell">
      <GalaxyIntro />
      <HomeCommandHub customHome={isCustomHome ? content.home : undefined} />
    </div>
  );
}
