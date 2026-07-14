import "./GridBackdrop.css";

export interface GridBackdropProps {
  className?: string;
}

/**
 * Fondo decorativo: grid retro en perspectiva + glow radial violeta +
 * scanlines sutiles. CSS puro, sin interacción; se posiciona absolute
 * dentro de un contenedor relative.
 */
export function GridBackdrop({ className }: GridBackdropProps) {
  return <div className={["rf-grid-backdrop", className].filter(Boolean).join(" ")} aria-hidden="true" />;
}
