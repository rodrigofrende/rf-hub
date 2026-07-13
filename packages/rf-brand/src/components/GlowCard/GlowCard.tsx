import type { ReactNode } from "react";
import { usePointerGlow } from "../../hooks/usePointerGlow";
import { externalRel } from "../../utils/links";
import type { UniverseTone } from "../../tokens/tokens";
import "./GlowCard.css";

export interface GlowCardProps {
  /** Tono del universo: colorea borde, glow y dots internos. */
  tone?: UniverseTone;
  /** Si se pasa, la card entera es un `<a>`. */
  href?: string;
  target?: "_blank" | "_self";
  className?: string;
  children: ReactNode;
}

/** Panel glass con borde glow que sigue al puntero. */
export function GlowCard({ tone, href, target, className, children }: GlowCardProps) {
  const onPointerMove = usePointerGlow<HTMLElement>();
  const classes = ["rf-glow-card", className].filter(Boolean).join(" ");

  if (href) {
    return (
      <a
        className={classes}
        data-tone={tone}
        href={href}
        target={target}
        rel={target === "_blank" ? "noopener noreferrer" : externalRel(href)}
        onPointerMove={onPointerMove}
      >
        {children}
      </a>
    );
  }

  return (
    <article className={classes} data-tone={tone} onPointerMove={onPointerMove}>
      {children}
    </article>
  );
}
