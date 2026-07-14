import type { ReactNode } from "react";
import "./TerminalWindow.css";

export interface TerminalWindowProps {
  /** Título mono en el chrome de la ventana. */
  title?: string;
  className?: string;
  children: ReactNode;
}

/** Chrome de terminal: dots, título mono y body monoespaciado. */
export function TerminalWindow({ title = "rf@void:~", className, children }: TerminalWindowProps) {
  return (
    <div className={["rf-terminal", className].filter(Boolean).join(" ")}>
      <div className="rf-terminal__chrome">
        <span className="rf-terminal__dots" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <span className="rf-terminal__title">{title}</span>
      </div>
      <div className="rf-terminal__body">{children}</div>
    </div>
  );
}
