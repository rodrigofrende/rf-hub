import type { ReactNode } from "react";
import { externalRel } from "../../utils/links";
import type { UniverseTone } from "../../tokens/tokens";
import "./Dock.css";

export interface DockItem {
  label: string;
  icon: ReactNode;
  href?: string;
  onSelect?: () => void;
  tone?: UniverseTone;
}

export interface DockProps {
  items: DockItem[];
  /** aria-label de la navegación. */
  label?: string;
  className?: string;
}

/**
 * Dock flotante inferior estilo macOS con magnificación al hover
 * (CSS puro: el item activo escala y contagia a los vecinos).
 */
export function Dock({ items, label = "Navegación rápida", className }: DockProps) {
  return (
    <nav className={["rf-dock", className].filter(Boolean).join(" ")} aria-label={label}>
      <ul className="rf-dock__list">
        {items.map((item) => (
          <li key={item.label} className="rf-dock__item" data-tone={item.tone} data-label={item.label}>
            {item.href ? (
              <a href={item.href} rel={externalRel(item.href)} aria-label={item.label}>
                {item.icon}
              </a>
            ) : (
              <button type="button" onClick={item.onSelect} aria-label={item.label}>
                {item.icon}
              </button>
            )}
          </li>
        ))}
      </ul>
    </nav>
  );
}
