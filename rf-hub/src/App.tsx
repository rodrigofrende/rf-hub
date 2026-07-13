import { Footer, TopBar } from "@rf/brand";
import { Hero } from "./components/Hero";
import { UniverseGrid } from "./components/UniverseGrid";
import { WorkshopBand } from "./components/WorkshopBand";
import { CONTACT_EMAIL, GITHUB_URL, universes } from "./content";

export function App() {
  return (
    <>
      <a className="rf-skip-link" href="#universos">
        Saltar a los universos
      </a>
      <TopBar
        links={universes.map((universe) => ({
          label: universe.name,
          href: universe.href,
          tone: universe.tone
        }))}
        cta={{ label: "GitHub", href: GITHUB_URL }}
      />
      <main>
        <Hero />
        <UniverseGrid />
        <WorkshopBand />
      </main>
      <Footer
        universes={universes.map((universe) => ({
          label: universe.name,
          href: universe.href,
          tone: universe.tone
        }))}
        github={GITHUB_URL}
        email={CONTACT_EMAIL}
        note="RF es una constelacion de cosas que hago, pruebo y sostengo. Cada universo tiene su clima, pero todos salen del mismo taller."
      />
    </>
  );
}
