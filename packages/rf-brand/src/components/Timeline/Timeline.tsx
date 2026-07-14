import type { ReactNode } from "react";
import type { UniverseTone } from "../../tokens/tokens";
import "./Timeline.css";

export interface TimelineProps {
  children: ReactNode;
  className?: string;
  /** aria-label de la lista. */
  label?: string;
}

/** Timeline vertical: componer con TimelineItem. */
export function Timeline({ children, className, label }: TimelineProps) {
  return (
    <ol className={["rf-timeline", className].filter(Boolean).join(" ")} aria-label={label}>
      {children}
    </ol>
  );
}

export interface TimelineItemProps {
  /** Marca temporal mono (ej. "2024 · KIU"). */
  marker?: string;
  title?: string;
  tone?: UniverseTone;
  children?: ReactNode;
}

export function TimelineItem({ marker, title, tone, children }: TimelineItemProps) {
  return (
    <li className="rf-timeline__item" data-tone={tone}>
      <span className="rf-timeline__dot" aria-hidden="true" />
      <div className="rf-timeline__content">
        {marker ? <span className="rf-timeline__marker">{marker}</span> : null}
        {title ? <h3 className="rf-timeline__title">{title}</h3> : null}
        {children}
      </div>
    </li>
  );
}
