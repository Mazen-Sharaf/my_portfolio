import { CalendarDays, GraduationCap, Languages, MapPin } from "lucide-react";
import { Reveal } from "@/components/Reveal/Reveal";
import { Section } from "@/components/Section/Section";
import { languages } from "@/data/languages";
import { aboutParagraphs, profile } from "@/data/profile";
import { useToday } from "@/hooks/useToday";
import { calculateAge } from "@/utils/calculateAge";
import "./About.css";

export function About() {
  const today = useToday();
  const age = calculateAge(profile.dateOfBirth, today);

  const facts = [
    { icon: CalendarDays, label: "Age", value: `${age} years` },
    { icon: MapPin, label: "Based in", value: profile.location },
    {
      icon: GraduationCap,
      label: "Graduating",
      value: profile.expectedGraduation,
    },
    {
      icon: Languages,
      label: "Languages",
      value: languages.map((language) => language.name).join(", "),
    },
  ];

  return (
    <Section id="about" eyebrow="About me" title="Simplicity is beauty!">
      <div className="about">
        <Reveal className="about__text">
          {aboutParagraphs.map((paragraph) => (
            <p key={paragraph.slice(0, 24)}>{paragraph}</p>
          ))}
        </Reveal>
        <Reveal as="dl" className="about__facts" delayMs={120}>
          {facts.map(({ icon: Icon, label, value }) => (
            <div key={label} className="about__fact">
              <dt className="about__fact-label mono-label">
                <Icon size={16} aria-hidden="true" />
                {label}
              </dt>
              <dd className="about__fact-value">{value}</dd>
            </div>
          ))}
        </Reveal>
      </div>
    </Section>
  );
}
