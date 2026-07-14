import type { HubContent, Lang } from "./types";
import { es } from "./es";
import { en } from "./en";

export const content: Record<Lang, HubContent> = { es, en };

export const GITHUB_URL = "https://github.com/rodrigofrende";
export const CONTACT_EMAIL = "hola@rf.dev";

export * from "./types";
