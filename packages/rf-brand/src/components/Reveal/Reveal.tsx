import type { ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";
import { rfMotion } from "../../tokens/tokens";

export interface RevealProps {
  children: ReactNode;
  /** Retardo en segundos, útil para stagger manual. */
  delay?: number;
  /** Desplazamiento vertical inicial en px. */
  y?: number;
  /** Anima solo la primera vez que entra al viewport. */
  once?: boolean;
  /** Porción visible necesaria para disparar (0–1). */
  amount?: number;
  className?: string;
}

/** Scroll-reveal con motion; con reduced-motion renderiza estático. */
export function Reveal({ children, delay = 0, y = 24, once = true, amount = 0.3, className }: RevealProps) {
  const reduceMotion = useReducedMotion();

  if (reduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, amount }}
      transition={{ duration: rfMotion.slow, delay, ease: rfMotion.easeOut }}
    >
      {children}
    </motion.div>
  );
}
