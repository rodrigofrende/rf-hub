import { Wrench } from "lucide-react";
import { Kicker, Marquee, Reveal } from "@rf/brand";
import { useContent } from "../i18n/LanguageProvider";
import { STACK } from "../content";
import "./WorkshopBand.css";

export function WorkshopBand() {
  const content = useContent();

  return (
    <section className="hub-workshop" aria-labelledby="taller-title">
      <Reveal>
        <div className="hub-workshop__inner">
          <Kicker icon={<Wrench size={14} />}>{content.workshop.kicker}</Kicker>
          <h2 id="taller-title">{content.workshop.title}</h2>
          <p>{content.workshop.body}</p>
          <Marquee className="hub-workshop__marquee" duration={24}>
            {[...STACK, ...STACK].map((item, index) => (
              <span key={`${item}-${index}`} className="hub-workshop__chip">
                {item}
              </span>
            ))}
          </Marquee>
        </div>
      </Reveal>
    </section>
  );
}
