import type { HubContent, Lang } from "./types";
import { es } from "./es";
import { en } from "./en";

export const content: Record<Lang, HubContent> = { es, en };

export const GITHUB_URL = "https://github.com/rodrigofrende";
export const CONTACT_EMAIL = "hola@rf.dev";

/** Stack del taller (agnóstico de idioma, va al marquee). */
export const STACK = ["React 19", "Vite 7", "pnpm", "TypeScript", "Motion", "CSS moderno"] as const;

export * from "./types";
