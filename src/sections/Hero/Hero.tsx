import { ArrowDown, Mail } from "lucide-react";
import { ButtonLink } from "@/components/Button/Button";
import { profile } from "@/data/profile";
import "./Hero.css";

export function Hero() {
  return (
    <section id="top" className="hero" aria-labelledby="hero-heading">
      <div className="hero__backdrop" aria-hidden="true" />
      <div className="hero__inner container">
        <p className="hero__status mono-label">
          <span className="hero__status-dot" aria-hidden="true" />
          {profile.educationStatus}
        </p>
        <h1 id="hero-heading" className="hero__title">
          Hi, I&apos;m {profile.firstName}.
          <span className="hero__title-accent"> {profile.title}.</span>
        </h1>
        <p className="hero__lead">
          I build software across the whole stack — from user interfaces to
          APIs, databases and the tooling that ships them.
        </p>
        <div className="hero__actions">
          <ButtonLink href="#projects" size="lg" icon={<ArrowDown size={18} />}>
            View my projects
          </ButtonLink>
          <ButtonLink
            href="#contact"
            size="lg"
            variant="secondary"
            icon={<Mail size={18} />}
          >
            Get in touch
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
