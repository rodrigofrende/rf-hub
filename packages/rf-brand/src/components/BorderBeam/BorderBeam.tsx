import type { CSSProperties } from "react";
import type { UniverseTone } from "../../tokens/tokens";
import "./BorderBeam.css";

export interface BorderBeamProps {
  /** Segundos que tarda el haz en recorrer el borde. */
  duration?: number;
  /** Largo del haz como porción del perímetro (0–1). */
  size?: number;
  /** Grosor del borde en px. */
  borderWidth?: number;
  tone?: UniverseTone;
  className?: string;
}

/**
 * Haz de luz que recorre el borde del contenedor (conic-gradient rotado vía
 * @property). Posicionar dentro de un padre `position: relative` con
 * border-radius; con reduced-motion queda un borde estático sutil.
 */
export function BorderBeam({ duration = 6, size = 0.14, borderWidth = 1, tone, className }: BorderBeamProps) {
  return (
    <div
      className={["rf-border-beam", className].filter(Boolean).join(" ")}
      data-tone={tone}
      aria-hidden="true"
      style={
        {
          "--rf-beam-duration": `${duration}s`,
          "--rf-beam-size": `${Math.min(Math.max(size, 0.02), 1) * 100}%`,
          "--rf-beam-width": `${borderWidth}px`
        } as CSSProperties
      }
    />
  );
}
