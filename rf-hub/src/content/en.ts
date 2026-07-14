import type { HubContent } from "./types";

/**
 * Copy EN — borrador. Se retraducirá con cuidado cuando el ES quede
 * cerrado en las sesiones de wording (traducción de voz, no literal).
 */
export const en: HubContent = {
  meta: {
    skipLink: "Skip to content",
    navLabel: "Main navigation"
  },
  topbar: {
    github: "GitHub",
    paletteButton: "Open the command palette (Ctrl+K)"
  },
  hero: {
    kicker: "An umbrella brand, minus the solemnity",
    titleLead: "RF is a ",
    titleGradient: "multiverse",
    titleTail: " of things I build, try and keep alive.",
    lede: "Fitness software, a dev portfolio, music and web games under one identity. Every universe has its own weather, but they all come out of the same studio.",
    cta: "See what's happening",
    terminalTitle: "rf@void:~",
    command: "rf list --universes",
    tip: "tip: hit Ctrl+K to navigate with your keyboard"
  },
  universes: [
    {
      name: "RF-fit",
      command: "fit",
      href: "https://rf-fit.netlify.app/",
      tone: "fit",
      terminalDesc: "active product",
      status: "live",
      statusLabel: "in production",
      nowBody: "Running in production, with real routines and real students. The closest thing to a serious product this studio has.",
      tags: ["React", "PWA", "real routines"]
    },
    {
      name: "RF-dev",
      command: "dev",
      href: "https://rf-dev.vercel.app/",
      tone: "dev",
      terminalDesc: "living portfolio",
      status: "building",
      statusLabel: "under construction",
      nowBody: "Rewriting the journey at two speeds: a story for the curious, a straight signal for recruiters.",
      tags: ["React 19", "TypeScript", "storytelling"]
    },
    {
      name: "RF-music",
      command: "music",
      href: "https://rf-music.vercel.app/",
      tone: "music",
      terminalDesc: "artistic side",
      status: "building",
      statusLabel: "in process",
      nowBody: "Raw ideas building up the courage to become tracks. No rush, no storefront.",
      tags: ["React 19", "Motion", "raw tracks"]
    },
    {
      name: "RF-games",
      command: "games",
      href: "https://rf-games.vercel.app/",
      tone: "games",
      terminalDesc: "curated arcade",
      status: "building",
      statusLabel: "prototypes",
      nowBody: "Playable prototypes waiting for their card. Losing counts as testing too.",
      tags: ["React 19", "Canvas", "web arcade"]
    }
  ],
  now: {
    kicker: "$ rf status",
    title: "What's happening in the studio.",
    whoTitle: "Who's behind this?",
    whoBody: "Rodrigo. Frontend by day, RF studio after hours. I like things with soul that run fast and survive maintenance.",
    statsTitle: "Honest numbers",
    stats: [
      { value: 7, suffix: "+", label: "years in the craft" },
      { value: 4, label: "universes" },
      { value: 1, label: "product in production" }
    ],
    extras: [
      {
        name: "Furia FC",
        href: "https://furiafutbolclub.netlify.app/",
        status: "live",
        statusLabel: "on the pitch",
        body: "The schedule app for an amateur football team: trainings, matches, attendance and who's driving. Running in production with a real squad.",
        tags: ["React 19", "Firebase", "real football"]
      }
    ]
  },
  footer: {
    note: "RF is a multiverse of things I build, try and keep alive.",
    universesLabel: "Universes",
    signalsLabel: "Signals",
    fineprint: "Made in the same studio — React 19 · Vite · pnpm · TypeScript"
  },
  palette: {
    label: "Quick navigation",
    placeholder: "Jump to...",
    empty: "Nothing here. Try something else.",
    groupUniverses: "Universes",
    groupSignals: "Signals",
    github: "GitHub",
    contact: "Say hi",
    footerHint: "↑↓ navigate · ↵ open · esc close"
  }
};
