/**
 * Espejo tipado de tokens.css, pensado para canvas, motion y
 * futuros autodocs en Storybook. La fuente de verdad es el CSS.
 */

export const rfColors = {
  bg: "#0b0812",
  surface: "#130e1e",
  primary300: "#c4b5fd",
  primary400: "#a78bfa",
  primary500: "#8b5cf6",
  primary600: "#7c3aed",
  accent: "#e879f9",
  text: "#f4f2fa",
  textMuted: "#a9a3b8"
} as const;

export type UniverseTone = "fit" | "dev" | "music" | "games";

export interface UniverseToken {
  tone: UniverseTone;
  color: string;
  label: string;
}

export const rfUniverses: Record<UniverseTone, UniverseToken> = {
  fit: { tone: "fit", color: "#2dd4bf", label: "RF-fit" },
  dev: { tone: "dev", color: "#a78bfa", label: "RF-dev" },
  music: { tone: "music", color: "#f472b6", label: "RF-music" },
  games: { tone: "games", color: "#22d3ee", label: "RF-games" }
} as const;

export const rfMotion = {
  fast: 0.12,
  base: 0.24,
  slow: 0.42,
  /** cubic-bezier(0.22, 1, 0.36, 1) */
  easeOut: [0.22, 1, 0.36, 1] as const
} as const;
