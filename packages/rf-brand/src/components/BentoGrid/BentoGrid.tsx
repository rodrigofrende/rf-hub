import type { ReactNode } from "react";
import { GlowCard } from "../GlowCard";
import type { UniverseTone } from "../../tokens/tokens";
import "./BentoGrid.css";

export interface BentoGridProps {
  children: ReactNode;
  className?: string;
}

/** Grid bento de 12 columnas (6 en tablet, 1 en mobile). */
export function BentoGrid({ children, className }: BentoGridProps) {
  return <div className={["rf-bento", className].filter(Boolean).join(" ")}>{children}</div>;
}

export type BentoSpan = 3 | 4 | 6 | 8 | 12;

export interface BentoCellProps {
  /** Columnas que ocupa en desktop (de 12); en tablet se reacomoda solo. */
  colSpan?: BentoSpan;
  /** Filas que ocupa. */
  rowSpan?: 1 | 2;
  tone?: UniverseTone;
  /** Si se pasa, la celda entera es un link (hereda GlowCard). */
  href?: string;
  className?: string;
  children: ReactNode;
}

/** Celda del bento: compone GlowCard (glass + glow que sigue al puntero). */
export function BentoCell({ colSpan = 4, rowSpan = 1, tone, href, className, children }: BentoCellProps) {
  return (
    <div className={`rf-bento__cell rf-bento__cell--c${colSpan} rf-bento__cell--r${rowSpan}`}>
      <GlowCard tone={tone} href={href} className={["rf-bento__card", className].filter(Boolean).join(" ")}>
        {children}
      </GlowCard>
    </div>
  );
}
