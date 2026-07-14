import { useEffect, useState } from "react";
import { useReducedMotion } from "motion/react";
import { ArrowDown, ArrowUpRight, Sparkles } from "lucide-react";
import { Button, GradientText, GridBackdrop, Kicker, TerminalWindow, TypeText } from "@rf/brand";
import { useContent } from "../i18n/LanguageProvider";
import "./Hero.css";

const LINE_STAGGER_MS = 170;

interface HeroProps {
  onOpenPalette: () => void;
}

export function Hero({ onOpenPalette }: HeroProps) {
  const content = useContent();
  const { universes } = content;
  const reduceMotion = useReducedMotion() === true;
  const [commandDone, setCommandDone] = useState(false);
  const [visibleLines, setVisibleLines] = useState(0);

  useEffect(() => {
    if (!commandDone || reduceMotion || visibleLines >= universes.length) return undefined;
    const timer = window.setTimeout(() => setVisibleLines((count) => count + 1), LINE_STAGGER_MS);
    return () => window.clearTimeout(timer);
  }, [commandDone, visibleLines, reduceMotion, universes.length]);

  const shown = reduceMotion ? universes.length : visibleLines;
  const listingDone = shown >= universes.length;

  return (
    <section className="hub-hero" aria-labelledby="hero-title">
      <GridBackdrop />
      <div className="hub-hero__inner">
        <div className="hub-hero__copy">
          <Kicker icon={<Sparkles size={14} />}>{content.hero.kicker}</Kicker>
          <h1 id="hero-title">
            {content.hero.titleLead}
            <GradientText animate>{content.hero.titleGradient}</GradientText>
            {content.hero.titleTail}
          </h1>
          <p className="hub-hero__lede">{content.hero.lede}</p>
          <Button variant="ghost" href="#ahora" className="hub-hero__cta">
            {content.hero.cta} <ArrowDown size={15} aria-hidden="true" />
          </Button>
        </div>

        <TerminalWindow title={content.hero.terminalTitle} className="hub-hero__terminal">
          <p className="hub-terminal__command">
            <span className="hub-terminal__prompt" aria-hidden="true">
              ${" "}
            </span>
            <TypeText
              text={content.hero.command}
              startDelay={500}
              caret={!commandDone}
              onDone={() => setCommandDone(true)}
            />
          </p>
          <ul className="hub-terminal__list">
            {universes.map((universe, index) => (
              <li key={universe.command} className={index < shown ? "is-visible" : undefined}>
                <a href={universe.href} data-tone={universe.tone} rel="noopener noreferrer">
                  <span className="hub-terminal__dot" aria-hidden="true" />
                  <span className="hub-terminal__name">{universe.command}</span>
                  <span className="hub-terminal__desc">{universe.terminalDesc}</span>
                  <ArrowUpRight size={14} aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
          <button
            type="button"
            className={listingDone ? "hub-terminal__tip is-visible" : "hub-terminal__tip"}
            onClick={onOpenPalette}
            tabIndex={listingDone ? 0 : -1}
            aria-hidden={!listingDone}
          >
            <span className="hub-terminal__prompt" aria-hidden="true">
              ${" "}
            </span>
            {content.hero.tip}
            <span className="hub-terminal__caret" aria-hidden="true" />
          </button>
        </TerminalWindow>
      </div>
    </section>
  );
}
