import type { ReactNode } from "react";
import "./Kicker.css";

export interface KickerProps {
  /** Icono opcional (ej. un lucide de 14px). */
  icon?: ReactNode;
  className?: string;
  children: ReactNode;
}

/** Eyebrow mono uppercase para abrir secciones. */
export function Kicker({ icon, className, children }: KickerProps) {
  return (
    <p className={["rf-kicker", className].filter(Boolean).join(" ")}>
      {icon ? (
        <span className="rf-kicker__icon" aria-hidden="true">
          {icon}
        </span>
      ) : null}
      {children}
    </p>
  );
}
