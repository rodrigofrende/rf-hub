import type { ReactNode } from "react";
import type { UniverseTone } from "../../tokens/tokens";
import "./LiveBadge.css";

export type LiveStatus = "live" | "building" | "paused";

export interface LiveBadgeProps {
  /** Estado: live pulsa, building titila lento, paused queda estático. */
  status?: LiveStatus;
  /** Tono del universo para el dot en estado live. */
  tone?: UniverseTone;
  className?: string;
  children: ReactNode;
}

/** Badge de estado "vivo": dot pulsante + label mono. */
export function LiveBadge({ status = "live", tone, className, children }: LiveBadgeProps) {
  return (
    <span
      className={["rf-live-badge", className].filter(Boolean).join(" ")}
      data-status={status}
      data-tone={tone}
    >
      <span className="rf-live-badge__dot" aria-hidden="true" />
      {children}
    </span>
  );
}
