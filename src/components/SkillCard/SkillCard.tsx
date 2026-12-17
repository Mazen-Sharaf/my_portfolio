import type { SkillCategory } from "@/types/content.types";
import "./SkillCard.css";

interface SkillCardProps {
  category: SkillCategory;
}

export function SkillCard({ category }: SkillCardProps) {
  const { id, title, icon: Icon, skills } = category;
  const headingId = `skills-${id}`;

  return (
    <article className="skill-card" aria-labelledby={headingId}>
      <div className="skill-card__header">
        <span className="skill-card__icon" aria-hidden="true">
          <Icon size={20} />
        </span>
        <h3 id={headingId} className="skill-card__title">
          {title}
        </h3>
      </div>
      <ul className="skill-card__list" role="list">
        {skills.map((skill) => (
          <li key={skill} className="skill-card__chip">
            {skill}
          </li>
        ))}
      </ul>
    </article>
  );
}
