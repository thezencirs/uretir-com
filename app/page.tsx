import Link from "next/link";
import { GalaxyIntro } from "@/components/galaxy-intro";
import { galaxyPlanets } from "@/components/galaxy/galaxy-data";

export default function HomePage() {
  return (
    <div className="home-galaxy-only">
      <div className="sr-only">
        <h1>Üretir — Türkiye üretir, gençler yetişir.</h1>
        <p>
          Üretir Evreni; yapay zekâ ile günlük hayat arasındaki köprü — gündem, finans, tasarruf, emlak, otomobil,
          teşvik, ihracat, spor, oyun AI kanallarını ve 6 ücretsiz UretirAI ürününü tek bir 3B galaksi deneyiminde
          gruplar.
        </p>
        <nav aria-label="Üretir Gezegen Grupları ve Araçları">
          {galaxyPlanets.map((group) => (
            <section key={group.id}>
              <h2>{group.title}</h2>
              <ul>
                {group.tools.map((tool) => (
                  <li key={tool.id}>
                    <Link href={tool.href}>
                      {tool.name} — {tool.tagline}
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </nav>
      </div>
      <GalaxyIntro />
    </div>
  );
}
