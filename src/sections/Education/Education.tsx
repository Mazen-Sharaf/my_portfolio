import { GraduationCap } from "lucide-react";
import { Section } from "@/components/Section/Section";
import { Timeline } from "@/components/Timeline/Timeline";
import { education } from "@/data/education";

export function Education() {
  return (
    <Section
      id="education"
      tone="raised"
      eyebrow="Education"
      title="Where I have studied."
    >
      <Timeline entries={education} icon={GraduationCap} label="Education" />
    </Section>
  );
}
