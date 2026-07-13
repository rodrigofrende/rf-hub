import { ArrowUpRight } from "lucide-react";
import { Badge, GlowCard, Reveal, SectionHeading } from "@rf/brand";
import { universes } from "../content";
import "./UniverseGrid.css";

export function UniverseGrid() {
  return (
    <section className="hub-universes" id="universos" aria-labelledby="universos-title">
      <SectionHeading kicker="Entradas rapidas" title="Cuatro puertas, una misma marca." id="universos-title" />
      <div className="hub-universes__grid">
        {universes.map((universe, index) => {
          const Icon = universe.icon;
          return (
            <Reveal key={universe.name} delay={index * 0.06} className="hub-universes__cell">
              <GlowCard tone={universe.tone} href={universe.href} className="hub-universe-card">
                <span className="hub-universe-card__top">
                  <span className="hub-universe-card__icon" aria-hidden="true">
                    <Icon size={22} />
                  </span>
                  <Badge tone={universe.tone}>{universe.status}</Badge>
                </span>
                <span className="hub-universe-card__eyebrow">{universe.eyebrow}</span>
                <strong>{universe.name}</strong>
                <span className="hub-universe-card__title">{universe.title}</span>
                <span className="hub-universe-card__body">{universe.body}</span>
                <span className="hub-universe-card__action">
                  Entrar <ArrowUpRight size={17} aria-hidden="true" />
                </span>
              </GlowCard>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
