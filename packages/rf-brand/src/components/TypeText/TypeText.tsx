import { useEffect, useRef } from "react";
import { useTypewriter } from "../../hooks/useTypewriter";
import "./TypeText.css";

export interface TypeTextProps {
  text: string;
  /** Milisegundos entre caracteres. */
  speed?: number;
  /** Espera inicial antes de tipear, en ms. */
  startDelay?: number;
  /** Permite demorar el arranque. */
  active?: boolean;
  /** Caret parpadeante al final. */
  caret?: boolean;
  className?: string;
  /** Se dispara una única vez cuando termina de tipear. */
  onDone?: () => void;
}

/**
 * Efecto typing con caret. Los lectores de pantalla reciben el texto
 * completo de entrada; con reduced-motion se renderiza el estado final.
 */
export function TypeText({ text, speed, startDelay, active = true, caret = true, className, onDone }: TypeTextProps) {
  const { output, done } = useTypewriter(text, { speed, startDelay, active });
  const notified = useRef(false);

  useEffect(() => {
    if (done && !notified.current) {
      notified.current = true;
      onDone?.();
    }
  }, [done, onDone]);

  return (
    <span className={["rf-typetext", className].filter(Boolean).join(" ")}>
      <span className="rf-visually-hidden">{text}</span>
      <span aria-hidden="true">{output}</span>
      {caret ? <span className="rf-typetext__caret" aria-hidden="true" /> : null}
    </span>
  );
}
