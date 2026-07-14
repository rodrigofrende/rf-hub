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
    kicker: "Marca paraguas, sin ponerse solemne",
    titleLead: "RF es un ",
    titleGradient: "multiverso",
    titleTail: " de cosas que hago, pruebo y sostengo.",
    lede: "Software fitness, portfolio dev, música y juegos web bajo una misma identidad. Cada universo tiene su clima, pero todos salen del mismo estudio.",
    cta: "Ver qué está pasando",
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
      terminalDesc: "producto activo",
      status: "live",
      statusLabel: "en producción",
      nowBody: "Andando en producción, con rutinas y alumnos reales. Lo más parecido a un producto serio que tiene el estudio.",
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
      terminalDesc: "persona artística",
      status: "building",
      statusLabel: "en proceso",
      nowBody: "Ideas crudas juntando coraje para convertirse en tracks. Sin apuro y sin vidriera.",
      tags: ["React 19", "Motion", "tracks en crudo"]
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
    whoBody: "Rodrigo. Frontend de día, estudio RF a deshora. Me gusta que las cosas tengan alma, anden rápido y aguanten el mantenimiento.",
    statsTitle: "Números honestos",
    stats: [
      { value: 7, suffix: "+", label: "años de oficio" },
      { value: 4, label: "universos" },
      { value: 1, label: "producto en producción" }
    ],
    extras: [
      {
        name: "Furia FC",
        href: "https://furiafutbolclub.netlify.app/",
        status: "live",
        statusLabel: "en cancha",
        body: "La agenda de un equipo de fútbol amateur: entrenamientos, partidos, asistencia y quién lleva el auto. Andando en producción con un plantel real.",
        tags: ["React 19", "Firebase", "fútbol real"]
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
