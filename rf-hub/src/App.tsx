import { Command } from "lucide-react";
import { CommandPalette, Footer, TopBar, useCommandPalette } from "@rf/brand";
import type { CommandItem } from "@rf/brand";
import { Hero } from "./components/Hero";
import { NowSection } from "./components/NowSection";
import { ProjectsSection } from "./components/ProjectsSection";
import { LangToggle } from "./components/LangToggle";
import { LanguageProvider, useContent } from "./i18n/LanguageProvider";
import { CONTACT_EMAIL, GITHUB_URL } from "./content";

export function App() {
  return (
    <LanguageProvider>
      <HubShell />
    </LanguageProvider>
  );
}

function HubShell() {
  const content = useContent();
  const { open, setOpen } = useCommandPalette();

  const paletteItems: CommandItem[] = [
    ...content.universes.map((universe) => ({
      id: universe.command,
      label: universe.name,
      href: universe.href,
      tone: universe.tone,
      group: content.palette.groupUniverses,
      keywords: [universe.command, universe.terminalDesc]
    })),
    {
      id: "github",
      label: content.palette.github,
      href: GITHUB_URL,
      group: content.palette.groupSignals
    },
    {
      id: "contact",
      label: content.palette.contact,
      href: `mailto:${CONTACT_EMAIL}`,
      group: content.palette.groupSignals
    }
  ];

  return (
    <>
      <a className="rf-skip-link" href="#contenido">
        {content.meta.skipLink}
      </a>
      <TopBar
        ariaLabel={content.meta.navLabel}
        actions={
          <>
            <LangToggle />
            <button
              type="button"
              className="hub-palette-button"
              onClick={() => setOpen(true)}
              aria-label={content.topbar.paletteButton}
            >
              <Command size={13} aria-hidden="true" />K
            </button>
          </>
        }
        cta={{ label: content.topbar.github, href: GITHUB_URL }}
      />
      <main id="contenido">
        <Hero onOpenPalette={() => setOpen(true)} />
        <NowSection />
        <ProjectsSection />
      </main>
      <Footer
        universes={content.universes.map((universe) => ({
          label: universe.name,
          href: universe.href,
          tone: universe.tone
        }))}
        github={GITHUB_URL}
        email={CONTACT_EMAIL}
        note={content.footer.note}
        universesLabel={content.footer.universesLabel}
        signalsLabel={content.footer.signalsLabel}
        fineprint={content.footer.fineprint}
      />
      <CommandPalette
        open={open}
        onOpenChange={setOpen}
        items={paletteItems}
        label={content.palette.label}
        placeholder={content.palette.placeholder}
        emptyLabel={content.palette.empty}
        footerHint={content.palette.footerHint}
      />
    </>
  );
}
