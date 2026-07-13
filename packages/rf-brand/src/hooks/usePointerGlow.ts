import { useCallback } from "react";
import type { PointerEvent } from "react";

/**
 * Devuelve un handler `onPointerMove` que publica la posición del puntero
 * como variables CSS (`--rf-glow-x` / `--rf-glow-y`) relativas al elemento.
 * Pensado para superficies con glow que sigue al cursor (GlowCard).
 */
export function usePointerGlow<T extends HTMLElement>(): (event: PointerEvent<T>) => void {
  return useCallback((event: PointerEvent<T>) => {
    const element = event.currentTarget;
    const rect = element.getBoundingClientRect();
    element.style.setProperty("--rf-glow-x", `${event.clientX - rect.left}px`);
    element.style.setProperty("--rf-glow-y", `${event.clientY - rect.top}px`);
  }, []);
}
