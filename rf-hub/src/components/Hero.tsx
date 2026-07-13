import { useEffect, useState } from "react";
import { useReducedMotion } from "motion/react";
import { ArrowDown, ArrowUpRight, Sparkles } from "lucide-react";
import { Button, GridBackdrop, Kicker, TerminalWindow, TypeText } from "@rf/brand";
import { GITHUB_URL, universes } from "../content";
import "./Hero.css";

const COMMAND = "rf list --universes";
const LINE_STAGGER_MS = 170;

export function Hero() {
  const reduceMotion = useReducedMotion() === true;
  const [commandDone, setCommandDone] = useState(false);
  const [visibleLines, setVisibleLines] = useState(0);

  useEffect(() => {
    if (!commandDone || reduceMotion || visibleLines >= universes.length) return undefined;
    const timer = window.setTimeout(() => setVisibleLines((count) => count + 1), LINE_STAGGER_MS);
    return () => window.clearTimeout(timer);
  }, [commandDone, visibleLines, reduceMotion]);

  const shown = reduceMotion ? universes.length : visibleLines;
  const listingDone = shown >= universes.length;

  return (
    <section className="hub-hero" aria-labelledby="hero-title">
      <GridBackdrop />
      <div className="hub-hero__inner">
        <div className="hub-hero__copy">
          <Kicker icon={<Sparkles size={14} />}>Marca paraguas, sin ponerse solemne</Kicker>
          <h1 id="hero-title">
            RF es una <span className="hub-hero__gradient">constelacion</span> de cosas que hago, pruebo y
            sostengo.
          </h1>
          <p className="hub-hero__lede">
            Software fitness, portfolio dev, musica y juegos web conviviendo bajo una misma identidad. Cada
            universo tiene su clima, pero todos salen del mismo taller.
          </p>
          <div className="hub-hero__actions">
            <Button href="#universos">
              Explorar universos <ArrowDown size={16} aria-hidden="true" />
            </Button>
            <Button variant="ghost" href={GITHUB_URL}>
              GitHub <ArrowUpRight size={15} aria-hidden="true" />
            </Button>
          </div>
        </div>

        <TerminalWindow title="rf@void:~" className="hub-hero__terminal">
          <p className="hub-terminal__command">
            <span className="hub-terminal__prompt" aria-hidden="true">
              ${" "}
            </span>
            <TypeText
              text={COMMAND}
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
                  <span className="hub-terminal__desc">{universe.eyebrow.toLowerCase()}</span>
                  <ArrowUpRight size={14} aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
          {listingDone ? (
            <p className="hub-terminal__idle" aria-hidden="true">
              <span className="hub-terminal__prompt">$ </span>
              <span className="hub-terminal__caret" />
            </p>
          ) : null}
        </TerminalWindow>
      </div>
    </section>
  );
}
