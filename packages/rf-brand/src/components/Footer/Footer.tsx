import { externalRel } from "../../utils/links";
import type { UniverseTone } from "../../tokens/tokens";
import "./Footer.css";

export interface FooterLink {
  label: string;
  href: string;
  tone?: UniverseTone;
}

export interface FooterProps {
  /** Mapa de universos RF. */
  universes?: FooterLink[];
  /** URL del perfil o repo de GitHub. */
  github?: string;
  /** Email de contacto (sin mailto:). */
  email?: string;
  /** Línea de identidad junto al logo. */
  note?: string;
  /** Encabezado de la columna de universos. */
  universesLabel?: string;
  /** Encabezado de la columna de contacto. */
  signalsLabel?: string;
  /** Línea final de cierre. */
  fineprint?: string;
}

export function Footer({
  universes = [],
  github,
  email,
  note,
  universesLabel = "Universos",
  signalsLabel = "Señales",
  fineprint = "Hecho en el mismo estudio — React 19 · Vite · pnpm · TypeScript"
}: FooterProps) {
  return (
    <footer className="rf-footer">
      <div className="rf-footer__inner">
        <div className="rf-footer__brand">
          <span className="rf-footer__logo" aria-hidden="true">
            RF
          </span>
          {note ? <p>{note}</p> : null}
        </div>

        {universes.length > 0 ? (
          <nav className="rf-footer__col" aria-label={universesLabel}>
            <span className="rf-footer__heading">{universesLabel}</span>
            <ul>
              {universes.map((universe) => (
                <li key={universe.href}>
                  <a href={universe.href} data-tone={universe.tone} rel={externalRel(universe.href)}>
                    {universe.tone ? <span className="rf-footer__dot" aria-hidden="true" /> : null}
                    {universe.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        ) : null}

        {github || email ? (
          <div className="rf-footer__col">
            <span className="rf-footer__heading">{signalsLabel}</span>
            <ul>
              {github ? (
                <li>
                  <a href={github} rel="noopener noreferrer">
                    GitHub
                  </a>
                </li>
              ) : null}
              {email ? (
                <li>
                  <a href={`mailto:${email}`}>{email}</a>
                </li>
              ) : null}
            </ul>
          </div>
        ) : null}
      </div>
      <p className="rf-footer__fine">{fineprint}</p>
    </footer>
  );
}
