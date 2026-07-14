import { useEffect, useMemo, useRef, useState } from "react";
import type { KeyboardEvent, ReactNode } from "react";
import { externalRel } from "../../utils/links";
import type { UniverseTone } from "../../tokens/tokens";
import "./CommandPalette.css";

export interface CommandItem {
  /** Id estable, usado para aria-activedescendant. */
  id: string;
  label: string;
  /** Destino del item; ignorado si hay onSelect. */
  href?: string;
  onSelect?: () => void;
  tone?: UniverseTone;
  /** Encabezado de grupo (los items se agrupan preservando el orden). */
  group?: string;
  /** Términos extra para el filtro. */
  keywords?: string[];
  icon?: ReactNode;
}

export interface CommandPaletteProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  items: CommandItem[];
  placeholder?: string;
  /** Mensaje cuando el filtro no matchea nada. */
  emptyLabel?: string;
  /** aria-label del dialog. */
  label?: string;
  /** Hint de teclas al pie (ej. "↑↓ navegar · ↵ abrir · esc cerrar"). */
  footerHint?: string;
}

function normalize(text: string): string {
  return text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
}

/**
 * Paleta de comandos estilo ⌘K: input con filtro, navegación por teclado
 * (↑↓/Enter/Esc) vía aria-activedescendant y grupos con encabezado.
 * Combinar con useCommandPalette() para el atajo global.
 */
export function CommandPalette({
  open,
  onOpenChange,
  items,
  placeholder = "Buscar...",
  emptyLabel = "Sin resultados",
  label = "Paleta de comandos",
  footerHint
}: CommandPaletteProps) {
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const restoreFocusRef = useRef<HTMLElement | null>(null);

  const filtered = useMemo(() => {
    const term = normalize(query.trim());
    if (!term) return items;
    return items.filter((item) =>
      normalize([item.label, item.group ?? "", ...(item.keywords ?? [])].join(" ")).includes(term)
    );
  }, [items, query]);

  const grouped = useMemo(() => {
    const map = new Map<string, { item: CommandItem; index: number }[]>();
    filtered.forEach((item, index) => {
      const key = item.group ?? "";
      const list = map.get(key) ?? [];
      list.push({ item, index });
      map.set(key, list);
    });
    return Array.from(map.entries());
  }, [filtered]);

  useEffect(() => {
    if (!open) return undefined;
    setQuery("");
    setActiveIndex(0);
    restoreFocusRef.current = document.activeElement as HTMLElement | null;
    const frame = requestAnimationFrame(() => inputRef.current?.focus());
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      cancelAnimationFrame(frame);
      document.body.style.overflow = previousOverflow;
      restoreFocusRef.current?.focus();
    };
  }, [open]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  if (!open) return null;

  const active = filtered[activeIndex];

  const selectItem = (item: CommandItem) => {
    onOpenChange(false);
    if (item.onSelect) {
      item.onSelect();
      return;
    }
    if (item.href) {
      window.location.assign(item.href);
    }
  };

  const onInputKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setActiveIndex((index) => Math.min(index + 1, Math.max(filtered.length - 1, 0)));
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setActiveIndex((index) => Math.max(index - 1, 0));
    } else if (event.key === "Enter") {
      event.preventDefault();
      if (active) selectItem(active);
    } else if (event.key === "Escape") {
      event.preventDefault();
      onOpenChange(false);
    } else if (event.key === "Tab") {
      // Trap básico: la paleta es una superficie de un solo input.
      event.preventDefault();
    }
  };

  return (
    <div className="rf-palette" role="presentation" onPointerDown={() => onOpenChange(false)}>
      <div
        className="rf-palette__panel"
        role="dialog"
        aria-modal="true"
        aria-label={label}
        onPointerDown={(event) => event.stopPropagation()}
      >
        <div className="rf-palette__input-row">
          <span className="rf-palette__prompt" aria-hidden="true">
            $
          </span>
          <input
            ref={inputRef}
            className="rf-palette__input"
            type="text"
            role="combobox"
            aria-expanded="true"
            aria-controls="rf-palette-list"
            aria-activedescendant={active ? `rf-palette-item-${active.id}` : undefined}
            aria-autocomplete="list"
            placeholder={placeholder}
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            onKeyDown={onInputKeyDown}
          />
        </div>
        <ul className="rf-palette__list" id="rf-palette-list" role="listbox" aria-label={label}>
          {grouped.map(([groupName, entries]) => (
            <li key={groupName || "__default"} role="presentation" className="rf-palette__group">
              {groupName ? (
                <span className="rf-palette__group-label" aria-hidden="true">
                  {groupName}
                </span>
              ) : null}
              <ul role="presentation">
                {entries.map(({ item, index }) => (
                  <li
                    key={item.id}
                    id={`rf-palette-item-${item.id}`}
                    role="option"
                    aria-selected={index === activeIndex}
                    data-tone={item.tone}
                    className="rf-palette__option"
                  >
                    {item.href && !item.onSelect ? (
                      <a
                        href={item.href}
                        tabIndex={-1}
                        rel={externalRel(item.href)}
                        onClick={() => onOpenChange(false)}
                        onPointerEnter={() => setActiveIndex(index)}
                      >
                        {item.tone ? <span className="rf-palette__dot" aria-hidden="true" /> : item.icon}
                        <span className="rf-palette__option-label">{item.label}</span>
                        <span className="rf-palette__option-hint" aria-hidden="true">
                          ↗
                        </span>
                      </a>
                    ) : (
                      <button
                        type="button"
                        tabIndex={-1}
                        onClick={() => selectItem(item)}
                        onPointerEnter={() => setActiveIndex(index)}
                      >
                        {item.tone ? <span className="rf-palette__dot" aria-hidden="true" /> : item.icon}
                        <span className="rf-palette__option-label">{item.label}</span>
                      </button>
                    )}
                  </li>
                ))}
              </ul>
            </li>
          ))}
          {filtered.length === 0 ? (
            <li className="rf-palette__empty" role="presentation">
              {emptyLabel}
            </li>
          ) : null}
        </ul>
        {footerHint ? (
          <p className="rf-palette__footer" aria-hidden="true">
            {footerHint}
          </p>
        ) : null}
      </div>
    </div>
  );
}
