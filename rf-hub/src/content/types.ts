import type { UniverseTone } from "@rf/brand";

export type Lang = "es" | "en";

export type UniverseStatus = "live" | "building" | "paused";

export interface UniverseContent {
  name: string;
  /** Slug que lista el terminal (ej. "fit"). */
  command: string;
  href: string;
  tone: UniverseTone;
  /** Descripción corta en la línea del terminal. */
  terminalDesc: string;
  status: UniverseStatus;
  /** Label del LiveBadge en la celda del bento. */
  statusLabel: string;
  /** Qué está pasando hoy en este universo (celda "ahora mismo"). */
  nowBody: string;
  /** Chips tech + dominio de la celda "ahora mismo". */
  tags: string[];
}

export interface HubStat {
  value: number;
  suffix?: string;
  label: string;
}

/** Proyecto real fuera de los universos RF (celda extra, clickeable, del bento "ahora mismo"). */
export interface ExtraProjectContent {
  name: string;
  href: string;
  status: UniverseStatus;
  statusLabel: string;
  body: string;
  tags: string[];
}

export interface HubContent {
  meta: {
    skipLink: string;
    navLabel: string;
  };
  topbar: {
    github: string;
    /** aria-label del botón que abre la paleta. */
    paletteButton: string;
  };
  hero: {
    kicker: string;
    titleLead: string;
    titleGradient: string;
    titleTail: string;
    lede: string;
    cta: string;
    terminalTitle: string;
    command: string;
    /** Línea final del terminal, clickeable, abre la paleta. */
    tip: string;
  };
  universes: UniverseContent[];
  now: {
    kicker: string;
    title: string;
    whoTitle: string;
    whoBody: string;
    statsTitle: string;
    stats: HubStat[];
    extras: ExtraProjectContent[];
  };
  footer: {
    note: string;
    universesLabel: string;
    signalsLabel: string;
    fineprint: string;
  };
  palette: {
    label: string;
    placeholder: string;
    empty: string;
    groupUniverses: string;
    groupSignals: string;
    github: string;
    contact: string;
    footerHint: string;
  };
}
