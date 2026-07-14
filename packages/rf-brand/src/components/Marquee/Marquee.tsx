import type { CSSProperties, ReactNode } from "react";
import "./Marquee.css";

export interface MarqueeProps {
  children: ReactNode;
  /** Segundos que tarda un loop completo. */
  duration?: number;
  /** Invierte el sentido del scroll. */
  reverse?: boolean;
  /** Pausa la animación al pasar el mouse. */
  pauseOnHover?: boolean;
  /** Degradé de fade en los bordes laterales. */
  fade?: boolean;
  className?: string;
}

/**
 * Loop infinito horizontal (contenido duplicado + keyframes CSS).
 * Con `prefers-reduced-motion` se muestra una sola copia estática con wrap.
 */
export function Marquee({
  children,
  duration = 28,
  reverse = false,
  pauseOnHover = true,
  fade = true,
  className
}: MarqueeProps) {
  return (
    <div
      className={["rf-marquee", className].filter(Boolean).join(" ")}
      data-fade={fade || undefined}
      data-pause={pauseOnHover || undefined}
      data-reverse={reverse || undefined}
      style={{ "--rf-marquee-duration": `${duration}s` } as CSSProperties}
    >
      <div className="rf-marquee__track">
        <div className="rf-marquee__group">{children}</div>
        <div className="rf-marquee__group" aria-hidden="true">
          {children}
        </div>
      </div>
    </div>
  );
}
