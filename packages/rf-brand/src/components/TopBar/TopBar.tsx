import type { ReactNode } from "react";
import { externalRel } from "../../utils/links";
import type { UniverseTone } from "../../tokens/tokens";
import "./TopBar.css";

export interface TopBarLink {
  label: string;
  href: string;
  /** Colorea el dot del link con el tono del universo. */
  tone?: UniverseTone;
}

export interface TopBarProps {
  /** Destino del logo RF (por defecto la raíz del sitio). */
  brandHref?: string;
  brandLabel?: string;
  /** aria-label del logo cuando el destino no es la raíz (ej. "Volver al hub RF"). */
  brandAriaLabel?: string;
  links?: TopBarLink[];
  /** Controles extra a la derecha (ej. toggle de idioma, botón ⌘K). */
  actions?: ReactNode;
  /** Link destacado a la derecha (ej. GitHub o Contacto). */
  cta?: TopBarLink;
  ariaLabel?: string;
}

/** Barra glass sticky con brand RF y links configurables. */
export function TopBar({
  brandHref = "/",
  brandLabel = "RF",
  brandAriaLabel,
  links = [],
  actions,
  cta,
  ariaLabel = "Navegación principal"
}: TopBarProps) {
  return (
    <header className="rf-topbar">
      <nav className="rf-topbar__inner" aria-label={ariaLabel}>
        <a
          className="rf-topbar__brand"
          href={brandHref}
          rel={externalRel(brandHref)}
          aria-label={brandAriaLabel}
        >
          {brandLabel}
        </a>
        {links.length > 0 ? (
          <ul className="rf-topbar__links">
            {links.map((link) => (
              <li key={link.href}>
                <a href={link.href} data-tone={link.tone} rel={externalRel(link.href)}>
                  {link.tone ? <span className="rf-topbar__dot" aria-hidden="true" /> : null}
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        ) : null}
        {actions ? <div className="rf-topbar__actions">{actions}</div> : null}
        {cta ? (
          <a className="rf-topbar__cta" href={cta.href} rel={externalRel(cta.href)}>
            {cta.label}
          </a>
        ) : null}
      </nav>
    </header>
  );
}
