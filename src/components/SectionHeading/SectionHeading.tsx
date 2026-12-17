import "./SectionHeading.css";

interface SectionHeadingProps {
  id: string;
  eyebrow: string;
  title: string;
  intro?: string;
}

export function SectionHeading({
  id,
  eyebrow,
  title,
  intro,
}: SectionHeadingProps) {
  return (
    <header className="section-heading">
      <p className="section-heading__eyebrow mono-label">{eyebrow}</p>
      <h2 id={id} className="section-heading__title">
        {title}
      </h2>
      {intro && <p className="section-heading__intro">{intro}</p>}
    </header>
  );
}
