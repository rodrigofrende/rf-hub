import type { CSSProperties, ReactNode } from "react";
import "./IconCloud.css";

export interface IconCloudProps {
  /** Elemento central (logo, icono, texto). */
  center?: ReactNode;
  /** Anillos concéntricos: cada array es un anillo de iconos. */
  rings: ReactNode[][];
  /** Radio px de cada anillo (mismo orden que rings). */
  radii?: number[];
  /** Segundos por vuelta de cada anillo (alterna sentido por defecto). */
  durations?: number[];
  className?: string;
}

/**
 * Órbitas concéntricas de iconos (estilo orbiting circles): cada anillo
 * rota a su velocidad y los iconos se contra-rotan para quedar derechos.
 * Con reduced-motion las órbitas quedan estáticas.
 */
export function IconCloud({ center, rings, radii, durations, className }: IconCloudProps) {
  const maxRadius = Math.max(...rings.map((_, index) => radii?.[index] ?? 70 + index * 55));
  const size = maxRadius * 2 + 56;

  return (
    <div
      className={["rf-icon-cloud", className].filter(Boolean).join(" ")}
      style={{ "--rf-cloud-size": `${size}px` } as CSSProperties}
      aria-hidden="true"
    >
      {center ? <div className="rf-icon-cloud__center">{center}</div> : null}
      {rings.map((ring, ringIndex) => {
        const radius = radii?.[ringIndex] ?? 70 + ringIndex * 55;
        const duration = durations?.[ringIndex] ?? 22 + ringIndex * 10;
        return (
          <div
            // Los anillos son estructurales y estables.
            key={ringIndex}
            className="rf-icon-cloud__ring"
            data-reverse={ringIndex % 2 === 1 || undefined}
            style={
              {
                "--rf-ring-radius": `${radius}px`,
                "--rf-ring-duration": `${duration}s`
              } as CSSProperties
            }
          >
            {ring.map((icon, iconIndex) => (
              <span
                // Posiciones fijas dentro del anillo.
                key={iconIndex}
                className="rf-icon-cloud__item"
                style={{ "--rf-item-angle": `${(360 / ring.length) * iconIndex}deg` } as CSSProperties}
              >
                <span className="rf-icon-cloud__icon">{icon}</span>
              </span>
            ))}
          </div>
        );
      })}
    </div>
  );
}
