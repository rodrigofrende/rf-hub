import type { LucideIcon } from "lucide-react";
import { Dumbbell, Gamepad2, Guitar, Laptop } from "lucide-react";
import type { UniverseTone } from "@rf/brand";

export interface Universe {
  name: string;
  /** Slug que "lista" el terminal del hero. */
  command: string;
  eyebrow: string;
  /** Estado corto para el badge de la card. */
  status: string;
  title: string;
  body: string;
  href: string;
  icon: LucideIcon;
  tone: UniverseTone;
}

export const universes: readonly Universe[] = [
  {
    name: "RF-fit",
    command: "fit",
    eyebrow: "Producto activo",
    status: "activo",
    title: "Gestion de entrenamiento y centros fitness.",
    body: "El lado mas operativo de RF: rutinas, centros, alumnos y seguimiento sin hacer de cada plan una planilla eterna.",
    href: "https://rf-fit.netlify.app/",
    icon: Dumbbell,
    tone: "fit"
  },
  {
    name: "RF-dev",
    command: "dev",
    eyebrow: "Portfolio vivo",
    status: "vivo",
    title: "Una historia de codigo, cambios de paradigma y oficio.",
    body: "Mi recorrido contado en dos velocidades: una version con relato y otra pensada para recruiters que necesitan entender rapido.",
    href: "https://rf-dev.vercel.app/",
    icon: Laptop,
    tone: "dev"
  },
  {
    name: "RF-music",
    command: "music",
    eyebrow: "Persona artistica",
    status: "proceso",
    title: "Instrumentales, covers e ideas que todavia respiran.",
    body: "Un rincón mas crudo y sensible, donde la musica aparece como proceso y no solamente como producto terminado.",
    href: "https://rf-music.vercel.app/",
    icon: Guitar,
    tone: "music"
  },
  {
    name: "RF-games",
    command: "games",
    eyebrow: "Arcade curado",
    status: "arcade",
    title: "Juegos web chicos, raros, queridos y jugables.",
    body: "Un portal liviano para que cada juego tenga su ficha, su historia y su salida sin cargar todo de entrada.",
    href: "https://rf-games.vercel.app/",
    icon: Gamepad2,
    tone: "games"
  }
];

export const GITHUB_URL = "https://github.com/rodrigofrende";
export const CONTACT_EMAIL = "hola@rf.dev";
