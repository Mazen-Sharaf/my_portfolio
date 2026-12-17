import { ProjectCard } from "@/components/ProjectCard/ProjectCard";
import { Reveal } from "@/components/Reveal/Reveal";
import { Section } from "@/components/Section/Section";
import { projects } from "@/data/projects";
import "./Projects.css";

const STAGGER_MS = 80;

export function Projects() {
  return (
    <Section
      id="projects"
      eyebrow="Projects"
      title="Software engineering projects."
      intro="Semester projects from my Software Engineering education, each exploring a different kind of system."
    >
      <ul className="projects__grid" role="list">
        {projects.map((project, index) => (
          <Reveal as="li" key={project.slug} delayMs={index * STAGGER_MS}>
            <ProjectCard project={project} />
          </Reveal>
        ))}
      </ul>
    </Section>
  );
}
