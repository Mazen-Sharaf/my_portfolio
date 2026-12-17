import { ExternalLink } from "@/components/ExternalLink/ExternalLink";
import { Logo } from "@/components/Logo/Logo";
import { env } from "@/config/env";
import { contactChannels } from "@/data/contact";
import { profile } from "@/data/profile";
import "./Footer.css";

const socialChannels = contactChannels.filter((channel) => channel.external);

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer__inner container">
        <div className="footer__brand">
          <Logo />
          <p className="footer__tagline">
            {profile.fullName} · {profile.title}
          </p>
        </div>
        <ul className="footer__links" role="list">
          {socialChannels.map(({ id, label, href, icon: Icon }) => (
            <li key={id}>
              <ExternalLink
                href={href}
                className="footer__icon-link"
                aria-label={label}
              >
                <Icon size={18} aria-hidden="true" />
              </ExternalLink>
            </li>
          ))}
          {env.msstackUrl && (
            <li>
              <ExternalLink
                href={env.msstackUrl}
                className="footer__text-link"
              >
                MSStack
              </ExternalLink>
            </li>
          )}
        </ul>
        <p className="footer__copyright">
          © {year} {profile.fullName}
        </p>
      </div>
    </footer>
  );
}
