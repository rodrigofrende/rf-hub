import type { HubContent } from "./types";

/**
 * Copy ES — borrador propuesto. Se repasa sección por sección con Rodrigo
 * antes de traducir a en.ts. Voz: rioplatense, cercana, sin solemnidad.
 */
export const es: HubContent = {
  meta: {
    skipLink: "Saltar al contenido",
    navLabel: "Navegación principal"
  },
  topbar: {
    github: "GitHub",
    paletteButton: "Abrir la paleta de comandos (Ctrl+K)"
  },
  hero: {
    kicker: "Marca paraguas, cero solemnidad",
    titleLead: "RF es un ",
    titleGradient: "multiverso",
    titleTail: " de cosas que hago, pruebo y sostengo.",
    lede: "Una app de fitness, un portfolio vivo, música y juegos web bajo la misma identidad. Cada universo tiene su clima, pero todos salen del mismo estudio.",
    cta: "Pasar al estudio",
    terminalTitle: "rf@void:~",
    command: "rf list --universes",
    tip: "tip: apretá Ctrl+K para navegar con el teclado"
  },
  universes: [
    {
      name: "RF-fit",
      command: "fit",
      href: "https://rf-fit.netlify.app/",
      tone: "fit",
      terminalDesc: "producto de verdad",
      status: "live",
      statusLabel: "beta",
      nowBody: "En producción, con rutinas y alumnos que existen. El proyecto que le enseñó al estudio a mantener software en serio.",
      tags: ["React", "PWA", "rutinas reales"]
    },
    {
      name: "RF-dev",
      command: "dev",
      href: "https://rf-dev.vercel.app/",
      tone: "dev",
      terminalDesc: "portfolio vivo",
      status: "building",
      statusLabel: "en obra",
      nowBody: "Reescribiendo el recorrido en dos velocidades: relato para curiosos, señal directa para recruiters.",
      tags: ["React 19", "TypeScript", "storytelling"]
    },
    {
      name: "RF-music",
      command: "music",
      href: "https://rf-music.vercel.app/",
      tone: "music",
      terminalDesc: "pistas de audio",
      status: "paused",
      statusLabel: "próximamente",
      nowBody: "Un repo para subir pistas de audio propias. Por ahora la idea vive en un whitepaper: nada grabado, nada deployado.",
      tags: ["audio", "whitepaper"]
    },
    {
      name: "RF-games",
      command: "games",
      href: "https://rf-games.vercel.app/",
      tone: "games",
      terminalDesc: "arcade curado",
      status: "building",
      statusLabel: "prototipos",
      nowBody: "Prototipos jugables esperando su ficha. Perder también cuenta como testeo.",
      tags: ["React 19", "Canvas", "arcade web"]
    }
  ],
  now: {
    kicker: "$ rf status",
    title: "Ahora mismo en el estudio.",
    whoTitle: "¿Quién está atrás?",
    whoBody: "Rodrigo. Frontend de día, estudio RF a deshora. Me importa que las cosas tengan alma, carguen rápido y no se caigan cuando nadie mira.",
    statsTitle: "Números honestos",
    stats: [
      { value: 7, suffix: "+", label: "años de oficio" },
      { value: 4, label: "universos" },
      { value: 3, label: "productos en producción" }
    ]
  },
  projects: {
    kicker: "$ ls ~/estudio",
    title: "También sale del estudio.",
    items: [
      {
        name: "RF-fit",
        href: "https://rf-fit.netlify.app/",
        tone: "fit",
        image: "/previews/rf-fit.jpg",
        version: "0.1.5",
        status: "live",
        statusLabel: "beta",
        body: "Rutinas, alumnos y seguimiento para personal trainers. El producto insignia del estudio, andando todos los días.",
        tags: ["React", "PWA", "rutinas reales"]
      },
      {
        name: "Furia FC",
        href: "https://furiafutbolclub.netlify.app/",
        image: "/previews/furia-fc.jpg",
        version: "1.0.0",
        status: "live",
        statusLabel: "release",
        body: "La agenda de un equipo de fútbol amateur: entrenamientos, partidos, asistencia y quién lleva el auto. Andando en producción con un plantel real.",
        tags: ["React 19", "Firebase", "fútbol real"]
      },
      {
        name: "RF Lottery",
        href: "https://rf-lottery.vercel.app/",
        image: "/previews/rf-lottery.jpg",
        version: "0.8.0",
        status: "live",
        statusLabel: "beta",
        body: "Sorteos en vivo para comunidades y streamers: participantes, chances ponderadas y ganadores que caen con confetti.",
        tags: ["React 19", "Tailwind 4", "sorteos en vivo"]
      },
      {
        name: "RF3D Shop",
        href: "https://rf3d.netlify.app/",
        image: "/previews/rf3d-shop.jpg",
        version: "0.3.0",
        status: "building",
        statusLabel: "alfa",
        body: "Tienda de impresiones 3D con retiro local: catálogo, login con Firebase y productos que existen de verdad.",
        tags: ["Vue 3", "Firebase", "impresión 3D"]
      }
    ]
  },
  footer: {
    note: "RF es un multiverso de cosas que hago, pruebo y sostengo.",
    universesLabel: "Universos",
    signalsLabel: "Señales",
    fineprint: "Hecho en el mismo estudio — React 19 · Vite · pnpm · TypeScript"
  },
  palette: {
    label: "Navegación rápida",
    placeholder: "Ir a...",
    empty: "Nada por acá. Probá con otra cosa.",
    groupUniverses: "Universos",
    groupSignals: "Señales",
    github: "GitHub",
    contact: "Escribime",
    footerHint: "↑↓ navegar · ↵ abrir · esc cerrar"
  }
};
