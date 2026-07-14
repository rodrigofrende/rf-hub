import { useLang } from "../i18n/LanguageProvider";
import type { Lang } from "../content";
import "./LangToggle.css";

const LANGS: Lang[] = ["es", "en"];

export function LangToggle() {
  const { lang, setLang } = useLang();

  return (
    <div className="hub-lang" role="group" aria-label="Idioma / Language">
      {LANGS.map((code) => (
        <button
          key={code}
          type="button"
          className="hub-lang__option"
          aria-pressed={lang === code}
          onClick={() => setLang(code)}
        >
          {code.toUpperCase()}
        </button>
      ))}
    </div>
  );
}
