import { useEffect, useState } from "react";
import { useReducedMotion } from "motion/react";

export interface TypewriterOptions {
  /** Milisegundos entre caracteres. */
  speed?: number;
  /** Espera inicial antes de empezar a tipear, en ms. */
  startDelay?: number;
  /** Permite demorar el arranque hasta que la UI esté lista. */
  active?: boolean;
}

export interface TypewriterState {
  output: string;
  done: boolean;
}

/**
 * Tipea `text` carácter a carácter. Con `prefers-reduced-motion`
 * devuelve el texto completo de inmediato.
 */
export function useTypewriter(text: string, options: TypewriterOptions = {}): TypewriterState {
  const { speed = 34, startDelay = 0, active = true } = options;
  const reduceMotion = useReducedMotion() === true;
  const [typed, setTyped] = useState(0);

  useEffect(() => {
    if (reduceMotion || !active) return undefined;
    setTyped(0);
    let count = 0;
    let interval: number | undefined;
    const start = window.setTimeout(() => {
      interval = window.setInterval(() => {
        count += 1;
        setTyped(count);
        if (count >= text.length && interval !== undefined) {
          window.clearInterval(interval);
        }
      }, speed);
    }, startDelay);

    return () => {
      window.clearTimeout(start);
      if (interval !== undefined) {
        window.clearInterval(interval);
      }
    };
  }, [text, speed, startDelay, active, reduceMotion]);

  const visible = reduceMotion ? text.length : Math.min(typed, text.length);
  return { output: text.slice(0, visible), done: visible >= text.length };
}
