import { PageMeta } from "@/components/PageMeta/PageMeta";
import { profile } from "@/data/profile";
import { About } from "@/sections/About/About";
import { Contact } from "@/sections/Contact/Contact";
import { Education } from "@/sections/Education/Education";
import { Experience } from "@/sections/Experience/Experience";
import { Hero } from "@/sections/Hero/Hero";
import { Languages } from "@/sections/Languages/Languages";
import { MSStackPromo } from "@/sections/MSStackPromo/MSStackPromo";
import { Projects } from "@/sections/Projects/Projects";
import { Skills } from "@/sections/Skills/Skills";

export function Home() {
  return (
    <>
      <PageMeta
        title={`${profile.fullName} — ${profile.title}`}
        description={`Portfolio of ${profile.fullName}, ${profile.title} and ${profile.educationStatus}.`}
        path="/"
      />
      <Hero />
      <About />
      <Skills />
      <Experience />
      <Education />
      <Projects />
      <Languages />
      <Contact />
      <MSStackPromo />
    </>
  );
}
