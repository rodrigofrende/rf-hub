import type { ReactNode } from "react";
import "./GradientText.css";

export interface GradientTextProps {
  children: ReactNode;
  /** Anima el barrido del gradiente (reduced-motion lo deja estático). */
  animate?: boolean;
  /** Elemento a renderizar. */
  as?: "span" | "strong" | "em";
  className?: string;
}

/** Texto con gradiente violeta→magenta de marca, opcionalmente animado. */
export function GradientText({ children, animate = false, as: Tag = "span", className }: GradientTextProps) {
  return (
    <Tag
      className={["rf-gradient-text", className].filter(Boolean).join(" ")}
      data-animate={animate || undefined}
    >
      {children}
    </Tag>
  );
}
