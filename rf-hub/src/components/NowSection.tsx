import { BentoCell, BentoGrid, LiveBadge, NumberTicker, SectionHeading } from "@rf/brand";
import { useContent } from "../i18n/LanguageProvider";
import "./NowSection.css";

export function NowSection() {
  const content = useContent();

  return (
    <section className="hub-now" id="ahora" aria-labelledby="ahora-title">
      <SectionHeading kicker={content.now.kicker} title={content.now.title} id="ahora-title" />
      <BentoGrid>
        {content.universes.map((universe, index) => (
          <BentoCell
            key={universe.command}
            tone={universe.tone}
            colSpan={index < 2 ? 6 : 4}
            className="hub-now__cell"
          >
            <div className="hub-card__top">
              <span className="hub-card__name">{universe.name}</span>
              <LiveBadge status={universe.status} tone={universe.tone}>
                {universe.statusLabel}
              </LiveBadge>
            </div>
            <p className="hub-card__body">{universe.nowBody}</p>
            <ul className="hub-card__tags">
              {universe.tags.map((tag) => (
                <li key={tag} className="hub-card__chip">
                  {tag}
                </li>
              ))}
            </ul>
          </BentoCell>
        ))}
        <BentoCell colSpan={4} className="hub-now__cell">
          <span className="hub-card__name">{content.now.statsTitle}</span>
          <dl className="hub-now__stats">
            {content.now.stats.map((stat) => (
              <div key={stat.label}>
                <dd>
                  <NumberTicker value={stat.value} suffix={stat.suffix} />
                </dd>
                <dt>{stat.label}</dt>
              </div>
            ))}
          </dl>
        </BentoCell>
        <BentoCell colSpan={12} className="hub-now__cell hub-now__who">
          <span className="hub-card__name">{content.now.whoTitle}</span>
          <p className="hub-card__body hub-now__who-body">{content.now.whoBody}</p>
        </BentoCell>
      </BentoGrid>
    </section>
  );
}
