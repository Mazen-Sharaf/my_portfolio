import { LanguageCard } from "@/components/LanguageCard/LanguageCard";
import { Reveal } from "@/components/Reveal/Reveal";
import { Section } from "@/components/Section/Section";
import { languages } from "@/data/languages";
import "./Languages.css";

export function Languages() {
  return (
    <Section
      id="languages"
      tone="raised"
      eyebrow="Languages"
      title="I speak three languages fluently."
    >
      <ul className="languages__list" role="list">
        {languages.map((language, index) => (
          <Reveal as="li" key={language.name} delayMs={index * 80}>
            <LanguageCard language={language} />
          </Reveal>
        ))}
      </ul>
    </Section>
  );
}
