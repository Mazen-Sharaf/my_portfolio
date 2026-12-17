import type { ContactChannel } from "@/types/content.types";
import "./ContactCard.css";

interface ContactCardProps {
  channel: ContactChannel;
}

export function ContactCard({ channel }: ContactCardProps) {
  const { label, value, href, icon: Icon, external } = channel;
  const externalProps = external
    ? { target: "_blank", rel: "noopener noreferrer" }
    : {};

  return (
    <a href={href} className="contact-card" {...externalProps}>
      <span className="contact-card__icon" aria-hidden="true">
        <Icon size={20} />
      </span>
      <span className="contact-card__text">
        <span className="contact-card__label mono-label">{label}</span>
        <span className="contact-card__value">{value}</span>
      </span>
      {external && (
        <span className="visually-hidden"> (opens in a new tab)</span>
      )}
    </a>
  );
}
