import { useEffect, useRef, useState } from "react";
import { animate, useInView, useReducedMotion } from "motion/react";
import { rfMotion } from "../../tokens/tokens";
import "./NumberTicker.css";

export interface NumberTickerProps {
  value: number;
  /** Duración del count-up en segundos. */
  duration?: number;
  prefix?: string;
  suffix?: string;
  /** Decimales a mostrar. */
  decimals?: number;
  className?: string;
}

/**
 * Contador que sube hasta `value` al entrar al viewport.
 * Con reduced-motion muestra el valor final directo; los lectores de
 * pantalla siempre reciben el valor final vía aria-label.
 */
export function NumberTicker({
  value,
  duration = 1.4,
  prefix = "",
  suffix = "",
  decimals = 0,
  className
}: NumberTickerProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const reduceMotion = useReducedMotion() === true;
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    if (!inView) return undefined;
    if (reduceMotion) {
      setCurrent(value);
      return undefined;
    }
    const controls = animate(0, value, {
      duration,
      ease: rfMotion.easeOut,
      onUpdate: (latest) => setCurrent(latest)
    });
    return () => controls.stop();
  }, [inView, value, duration, reduceMotion]);

  const finalText = `${prefix}${value.toFixed(decimals)}${suffix}`;

  return (
    <span ref={ref} className={["rf-ticker", className].filter(Boolean).join(" ")} aria-label={finalText}>
      <span aria-hidden="true">
        {prefix}
        {current.toFixed(decimals)}
        {suffix}
      </span>
    </span>
  );
}
