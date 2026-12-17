import type { ReactNode } from "react";
import { Reveal } from "@/components/Reveal/Reveal";
import { SectionHeading } from "@/components/SectionHeading/SectionHeading";
import "./Section.css";

interface SectionProps {
  id: string;
  eyebrow: string;
  title: string;
  intro?: string;
  children: ReactNode;
  tone?: "default" | "raised";
}

export function Section({
  id,
  eyebrow,
  title,
  intro,
  children,
  tone = "default",
}: SectionProps) {
  const headingId = `${id}-heading`;

  return (
    <section
      id={id}
      className={`section section--${tone}`}
      aria-labelledby={headingId}
    >
      <div className="container">
        <Reveal>
          <SectionHeading
            id={headingId}
            eyebrow={eyebrow}
            title={title}
            intro={intro}
          />
        </Reveal>
        {children}
      </div>
    </section>
  );
}
