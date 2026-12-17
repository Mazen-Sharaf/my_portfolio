import { Briefcase } from "lucide-react";
import { Section } from "@/components/Section/Section";
import { Timeline } from "@/components/Timeline/Timeline";
import { experience } from "@/data/experience";

export function Experience() {
  return (
    <Section
      id="experience"
      eyebrow="Professional experience"
      title="Where I have worked."
    >
      <Timeline
        entries={experience}
        icon={Briefcase}
        label="Professional experience"
      />
    </Section>
  );
}
