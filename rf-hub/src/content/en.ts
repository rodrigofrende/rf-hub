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
    kicker: "An umbrella brand, zero solemnity",
    titleLead: "RF is a ",
    titleGradient: "multiverse",
    titleTail: " of things I build, try and keep alive.",
    lede: "A fitness app, a living portfolio, music and web games under one identity. Every universe has its own weather, but they all come out of the same studio.",
    cta: "Step into the studio",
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
      terminalDesc: "a real product",
      status: "live",
      statusLabel: "beta",
      nowBody: "In production, with routines and students that exist. The project that taught this studio to maintain software for real.",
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
      terminalDesc: "audio tracks",
      status: "paused",
      statusLabel: "coming soon",
      nowBody: "A repo for uploading my own audio tracks. For now the idea lives in a whitepaper: nothing recorded, nothing deployed.",
      tags: ["audio", "whitepaper"]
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
    whoBody: "Rodrigo. Frontend by day, RF studio after hours. I care that things have soul, load fast and don't fall over when nobody's watching.",
    statsTitle: "Honest numbers",
    stats: [
      { value: 7, suffix: "+", label: "years in the craft" },
      { value: 4, label: "universes" },
      { value: 3, label: "products in production" }
    ]
  },
  projects: {
    kicker: "$ ls ~/studio",
    title: "Also out of the studio.",
    items: [
      {
        name: "RF-fit",
        href: "https://rf-fit.netlify.app/",
        tone: "fit",
        image: "/previews/rf-fit.jpg",
        version: "0.1.5",
        status: "live",
        statusLabel: "beta",
        body: "Routines, students and tracking for personal trainers. The studio's flagship product, in daily use.",
        tags: ["React", "PWA", "real routines"]
      },
      {
        name: "Furia FC",
        href: "https://furiafutbolclub.netlify.app/",
        image: "/previews/furia-fc.jpg",
        version: "1.0.0",
        status: "live",
        statusLabel: "release",
        body: "The schedule app for an amateur football team: trainings, matches, attendance and who's driving. Running in production with a real squad.",
        tags: ["React 19", "Firebase", "real football"]
      },
      {
        name: "RF Lottery",
        href: "https://rf-lottery.vercel.app/",
        image: "/previews/rf-lottery.jpg",
        version: "0.8.0",
        status: "live",
        statusLabel: "beta",
        body: "Live giveaways for communities and streamers: participants, weighted odds and winners landing in confetti.",
        tags: ["React 19", "Tailwind 4", "live giveaways"]
      },
      {
        name: "RF3D Shop",
        href: "https://rf3d.netlify.app/",
        image: "/previews/rf3d-shop.jpg",
        version: "0.3.0",
        status: "building",
        statusLabel: "alpha",
        body: "A 3D-print shop with local pickup: catalog, Firebase login and products that physically exist.",
        tags: ["Vue 3", "Firebase", "3D printing"]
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
