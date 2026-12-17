import { ContactCard } from "@/components/ContactCard/ContactCard";
import { Reveal } from "@/components/Reveal/Reveal";
import { Section } from "@/components/Section/Section";
import { contactChannels } from "@/data/contact";
import "./Contact.css";

export function Contact() {
  return (
    <Section
      id="contact"
      eyebrow="Contact"
      title="Let's talk."
      intro="Whether it is an opportunity, a project or just a question — I would be happy to hear from you."
    >
      <ul className="contact__grid" role="list">
        {contactChannels.map((channel, index) => (
          <Reveal as="li" key={channel.id} delayMs={index * 60}>
            <ContactCard channel={channel} />
          </Reveal>
        ))}
      </ul>
    </Section>
  );
}
