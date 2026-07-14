import type { MouseEventHandler, ReactNode } from "react";
import { externalRel } from "../../utils/links";
import "./Button.css";

export type ButtonVariant = "primary" | "ghost" | "link";
export type ButtonSize = "sm" | "md";

export interface ButtonProps {
  /** Estilo visual del control. */
  variant?: ButtonVariant;
  /** Escala del control. */
  size?: ButtonSize;
  /** Si se pasa, el botón se renderiza como `<a>`. */
  href?: string;
  target?: "_blank" | "_self";
  type?: "button" | "submit";
  disabled?: boolean;
  onClick?: MouseEventHandler<HTMLElement>;
  className?: string;
  "aria-label"?: string;
  children: ReactNode;
}

export function Button({
  variant = "primary",
  size = "md",
  href,
  target,
  type = "button",
  disabled,
  onClick,
  className,
  "aria-label": ariaLabel,
  children
}: ButtonProps) {
  const classes = ["rf-button", `rf-button--${variant}`, `rf-button--${size}`, className]
    .filter(Boolean)
    .join(" ");

  if (href) {
    return (
      <a
        className={classes}
        href={href}
        target={target}
        rel={target === "_blank" ? "noopener noreferrer" : externalRel(href)}
        onClick={onClick}
        aria-label={ariaLabel}
      >
        {children}
      </a>
    );
  }

  return (
    <button className={classes} type={type} disabled={disabled} onClick={onClick} aria-label={ariaLabel}>
      {children}
    </button>
  );
}
