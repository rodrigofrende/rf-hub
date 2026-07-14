import { ArrowUpRight } from "lucide-react";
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
            <div className="hub-now__cell-top">
              <span className="hub-now__name">{universe.name}</span>
              <LiveBadge status={universe.status} tone={universe.tone}>
                {universe.statusLabel}
              </LiveBadge>
            </div>
            <p className="hub-now__body">{universe.nowBody}</p>
            <ul className="hub-now__tags">
              {universe.tags.map((tag) => (
                <li key={tag} className="hub-now__chip">
                  {tag}
                </li>
              ))}
            </ul>
          </BentoCell>
        ))}
        <BentoCell colSpan={4} className="hub-now__cell">
          <span className="hub-now__name">{content.now.statsTitle}</span>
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
        {content.now.extras.map((extra) => (
          <BentoCell key={extra.name} colSpan={4} href={extra.href} className="hub-now__cell">
            <div className="hub-now__cell-top">
              <span className="hub-now__name">
                {extra.name}
                <ArrowUpRight size={13} aria-hidden="true" />
              </span>
              <LiveBadge status={extra.status}>{extra.statusLabel}</LiveBadge>
            </div>
            <p className="hub-now__body">{extra.body}</p>
            <ul className="hub-now__tags">
              {extra.tags.map((tag) => (
                <li key={tag} className="hub-now__chip">
                  {tag}
                </li>
              ))}
            </ul>
          </BentoCell>
        ))}
        <BentoCell colSpan={8} className="hub-now__cell hub-now__who">
          <span className="hub-now__name">{content.now.whoTitle}</span>
          <p className="hub-now__body hub-now__who-body">{content.now.whoBody}</p>
        </BentoCell>
      </BentoGrid>
    </section>
  );
}
