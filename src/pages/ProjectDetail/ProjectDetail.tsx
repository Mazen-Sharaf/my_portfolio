import { ArrowLeft, Github } from "lucide-react";
import { Link, useParams } from "react-router";
import { ExternalLink } from "@/components/ExternalLink/ExternalLink";
import { PageMeta } from "@/components/PageMeta/PageMeta";
import { ProjectIllustration } from "@/components/ProjectIllustration/ProjectIllustration";
import { profile } from "@/data/profile";
import { findProjectBySlug } from "@/data/projects";
import { NotFound } from "@/pages/NotFound/NotFound";
import "./ProjectDetail.css";

export function ProjectDetail() {
  const { slug } = useParams();
  const project = findProjectBySlug(slug);

  if (!project) {
    return <NotFound />;
  }

  const { title, category, summary, illustration, technologies, details } =
    project;

  return (
    <article className="project-detail container">
      <PageMeta
        title={`${title} — ${category} | ${profile.fullName}`}
        description={summary}
        path={`/projects/${project.slug}`}
      />

      <Link to="/#projects" className="project-detail__back">
        <ArrowLeft size={16} aria-hidden="true" /> All projects
      </Link>

      <header className="project-detail__header">
        <p className="mono-label project-detail__category">{category}</p>
        <h1 className="project-detail__title">{title}</h1>
        <p className="project-detail__summary">
          {details?.overview ?? summary}
        </p>
        {technologies.length > 0 && (
          <ul
            className="project-detail__tags"
            role="list"
            aria-label="Technologies"
          >
            {technologies.map((technology) => (
              <li key={technology}>{technology}</li>
            ))}
          </ul>
        )}
      </header>

      <div className="project-detail__visual">
        <ProjectIllustration variant={illustration} />
      </div>

      {details ? (
        <div className="project-detail__content">
          {details.sections.map((section) => (
            <section key={section.heading}>
              <h2>{section.heading}</h2>
              <p>{section.body}</p>
            </section>
          ))}
          {details.repositoryUrl && (
            <ExternalLink
              href={details.repositoryUrl}
              className="project-detail__repo"
            >
              <Github size={18} aria-hidden="true" /> View repository
            </ExternalLink>
          )}
        </div>
      ) : (
        <p className="project-detail__pending" role="status">
          A detailed case study for this project is being written and will be
          published here soon.
        </p>
      )}
    </article>
  );
}
