import { ArrowUpRight } from "lucide-react";
import { ButtonLink } from "@/components/Button/Button";
import { Reveal } from "@/components/Reveal/Reveal";
import { env } from "@/config/env";
import "./MSStackPromo.css";

/** Promotes the independently hosted MSStack website. Never an internal route. */
export function MSStackPromo() {
  if (!env.msstackUrl) {
    return null;
  }

  return (
    <section className="msstack-promo" aria-labelledby="msstack-promo-heading">
      <div className="container">
        <Reveal className="msstack-promo__card">
          <div className="msstack-promo__text">
            <p className="mono-label msstack-promo__eyebrow">
              MSStack · Teknologi gjort enkelt
            </p>
            <h2 id="msstack-promo-heading" className="msstack-promo__title">
              Need professional IT assistance or a modern website?
            </h2>
            <p className="msstack-promo__lead">
              Explore MSStack and discover how I can help you with technology.
            </p>
          </div>
          <ButtonLink
            href={env.msstackUrl}
            external
            size="lg"
            icon={<ArrowUpRight size={18} />}
          >
            Visit MSStack
          </ButtonLink>
        </Reveal>
      </div>
    </section>
  );
}
