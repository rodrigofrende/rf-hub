import type { ReactNode } from "react";
import { Kicker } from "../Kicker";
import "./SectionHeading.css";

export interface SectionHeadingProps {
  /** Eyebrow mono arriba del título. */
  kicker?: string;
  /** Icono del kicker. */
  icon?: ReactNode;
  title: string;
  /** Bajada opcional debajo del título. */
  lede?: string;
  /** Id del h2, útil para aria-labelledby. */
  id?: string;
  className?: string;
}

export function SectionHeading({ kicker, icon, title, lede, id, className }: SectionHeadingProps) {
  return (
    <header className={["rf-section-heading", className].filter(Boolean).join(" ")}>
      {kicker ? <Kicker icon={icon}>{kicker}</Kicker> : null}
      <h2 id={id}>{title}</h2>
      {lede ? <p>{lede}</p> : null}
    </header>
  );
}
