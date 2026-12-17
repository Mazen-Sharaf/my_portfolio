import { Reveal } from "@/components/Reveal/Reveal";
import { Section } from "@/components/Section/Section";
import { SkillCard } from "@/components/SkillCard/SkillCard";
import { skillCategories } from "@/data/skills";
import "./Skills.css";

const STAGGER_MS = 80;

export function Skills() {
  return (
    <Section
      id="skills"
      tone="raised"
      eyebrow="Technical skills"
      title="Tools I build with."
      intro="Technologies I have worked with across frontend, backend, data and delivery."
    >
      <div className="skills__grid">
        {skillCategories.map((category, index) => (
          <Reveal key={category.id} delayMs={index * STAGGER_MS}>
            <SkillCard category={category} />
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
