import { Wrench } from "lucide-react";
import { Kicker, Reveal } from "@rf/brand";
import "./WorkshopBand.css";

const stack = ["React 19", "Vite 7", "pnpm", "TypeScript", "Motion"] as const;

export function WorkshopBand() {
  return (
    <section className="hub-workshop" aria-labelledby="taller-title">
      <Reveal>
        <div className="hub-workshop__inner">
          <Kicker icon={<Wrench size={14} />}>Mismo taller</Kicker>
          <h2 id="taller-title">Cada universo tiene su clima, pero todos salen del mismo taller.</h2>
          <p>
            Una sola identidad, tokens compartidos y componentes que viajan entre universos sin disfrazarse.
          </p>
          <ul className="hub-workshop__stack" aria-label="Stack del taller">
            {stack.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </Reveal>
    </section>
  );
}
