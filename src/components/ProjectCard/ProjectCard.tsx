import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router";
import { ProjectIllustration } from "@/components/ProjectIllustration/ProjectIllustration";
import type { Project } from "@/types/content.types";
import "./ProjectCard.css";

interface ProjectCardProps {
  project: Project;
}

export function ProjectCard({ project }: ProjectCardProps) {
  const { slug, title, category, summary, illustration, technologies } =
    project;

  return (
    <article className="project-card">
      <ProjectIllustration variant={illustration} />
      <div className="project-card__body">
        <p className="project-card__category mono-label">{category}</p>
        <h3 className="project-card__title">
          {/* Stretched link: the whole card is clickable while only one link is announced. */}
          <Link to={`/projects/${slug}`} className="project-card__link">
            {title}
          </Link>
        </h3>
        <p className="project-card__summary">{summary}</p>
        {technologies.length > 0 && (
          <ul
            className="project-card__tags"
            role="list"
            aria-label="Technologies"
          >
            {technologies.map((technology) => (
              <li key={technology}>{technology}</li>
            ))}
          </ul>
        )}
        <span className="project-card__cta" aria-hidden="true">
          View project <ArrowUpRight size={16} />
        </span>
      </div>
    </article>
  );
}
