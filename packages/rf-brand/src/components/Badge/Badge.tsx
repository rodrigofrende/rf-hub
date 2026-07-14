import type { ReactNode } from "react";
import type { UniverseTone } from "../../tokens/tokens";
import "./Badge.css";

export type BadgeTone = UniverseTone | "neutral";

export interface BadgeProps {
  /** Tono del universo; `neutral` usa el violeta de marca. */
  tone?: BadgeTone;
  /** Muestra un punto con el color del tono. */
  dot?: boolean;
  className?: string;
  children: ReactNode;
}

export function Badge({ tone = "neutral", dot = true, className, children }: BadgeProps) {
  return (
    <span
      className={["rf-badge", className].filter(Boolean).join(" ")}
      data-tone={tone === "neutral" ? undefined : tone}
    >
      {dot ? <span className="rf-badge__dot" aria-hidden="true" /> : null}
      {children}
    </span>
  );
}
