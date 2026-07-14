import { ArrowUpRight } from "lucide-react";
import { BentoCell, BentoGrid, LiveBadge, SectionHeading } from "@rf/brand";
import { useContent } from "../i18n/LanguageProvider";
import "./ProjectsSection.css";

export function ProjectsSection() {
  const content = useContent();

  return (
    <section className="hub-projects" id="proyectos" aria-labelledby="proyectos-title">
      <SectionHeading kicker={content.projects.kicker} title={content.projects.title} id="proyectos-title" />
      <BentoGrid>
        {content.projects.items.map((project) => (
          <BentoCell
            key={project.name}
            colSpan={6}
            tone={project.tone}
            href={project.href}
            className="hub-projects__cell"
          >
            <img
              className="hub-card__preview"
              src={project.image}
              alt={project.name}
              width={1024}
              height={512}
              loading="lazy"
              decoding="async"
            />
            <div className="hub-card__top">
              <span className="hub-card__name">
                {project.name}
                <ArrowUpRight size={13} aria-hidden="true" />
              </span>
              <span className="hub-card__meta">
                {project.version ? <span className="hub-card__version">v{project.version}</span> : null}
                <LiveBadge status={project.status} tone={project.tone}>
                  {project.statusLabel}
                </LiveBadge>
              </span>
            </div>
            <p className="hub-card__body">{project.body}</p>
            <ul className="hub-card__tags">
              {project.tags.map((tag) => (
                <li key={tag} className="hub-card__chip">
                  {tag}
                </li>
              ))}
            </ul>
          </BentoCell>
        ))}
      </BentoGrid>
    </section>
  );
}
