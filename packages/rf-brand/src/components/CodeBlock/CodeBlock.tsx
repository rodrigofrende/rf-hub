import { useEffect, useRef, useState } from "react";
import "./CodeBlock.css";

export interface CodeBlockProps {
  code: string;
  /** Etiqueta de lenguaje en el chrome (ej. "tsx"). */
  language?: string;
  /** Líneas a resaltar, 1-based. */
  highlightLines?: number[];
  showLineNumbers?: boolean;
  /** Labels del botón copiar. */
  copyLabel?: string;
  copiedLabel?: string;
  className?: string;
}

/**
 * Bloque de código estilo RF: chrome mínimo con label de lenguaje y botón
 * copiar. Sin syntax highlighting por ahora (shiki queda para la etapa
 * Storybook); soporta resaltado de líneas por índice.
 */
export function CodeBlock({
  code,
  language,
  highlightLines = [],
  showLineNumbers = false,
  copyLabel = "Copiar",
  copiedLabel = "Copiado",
  className
}: CodeBlockProps) {
  const [copied, setCopied] = useState(false);
  const resetTimer = useRef<number | undefined>(undefined);
  const lines = code.replace(/\n$/, "").split("\n");

  useEffect(() => {
    return () => {
      if (resetTimer.current !== undefined) window.clearTimeout(resetTimer.current);
    };
  }, []);

  const onCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      if (resetTimer.current !== undefined) window.clearTimeout(resetTimer.current);
      resetTimer.current = window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard no disponible (permisos/contexto): el botón simplemente no confirma.
    }
  };

  return (
    <div className={["rf-codeblock", className].filter(Boolean).join(" ")}>
      <div className="rf-codeblock__chrome">
        <span className="rf-codeblock__lang">{language ?? "code"}</span>
        <button type="button" className="rf-codeblock__copy" onClick={onCopy} data-copied={copied || undefined}>
          {copied ? copiedLabel : copyLabel}
        </button>
      </div>
      <pre className="rf-codeblock__pre">
        <code>
          {lines.map((line, index) => (
            <span
              // El orden de líneas es estable; el índice es la key natural.
              key={index}
              className="rf-codeblock__line"
              data-highlight={highlightLines.includes(index + 1) || undefined}
            >
              {showLineNumbers ? (
                <span className="rf-codeblock__lineno" aria-hidden="true">
                  {index + 1}
                </span>
              ) : null}
              {line || " "}
            </span>
          ))}
        </code>
      </pre>
    </div>
  );
}
