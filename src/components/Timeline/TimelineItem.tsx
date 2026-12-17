import type { LucideIcon } from "lucide-react";
import { useRevealOnScroll } from "@/hooks/useRevealOnScroll";
import type { TimelineEntry } from "@/types/content.types";
import { formatYearMonth, toDateTimeAttribute } from "@/utils/formatDateRange";

const STAGGER_MS = 80;

interface TimelineItemProps {
  entry: TimelineEntry;
  icon: LucideIcon;
  index: number;
}

export function TimelineItem({ entry, icon: Icon, index }: TimelineItemProps) {
  const { ref, isVisible } = useRevealOnScroll<HTMLLIElement>();
  const {
    title,
    organisation,
    subtitle,
    start,
    end,
    endIsExpected,
    description,
  } = entry;

  return (
    <li
      ref={ref}
      className={`timeline__item ${isVisible ? "is-visible" : ""}`}
      style={{ transitionDelay: `${index * STAGGER_MS}ms` }}
    >
      <span className="timeline__marker" aria-hidden="true">
        <Icon size={16} strokeWidth={2} />
      </span>
      <article className="timeline__card">
        <p className="timeline__date mono-label">
          <time dateTime={toDateTimeAttribute(start)}>
            {formatYearMonth(start)}
          </time>
          {" – "}
          {end ? (
            <time dateTime={toDateTimeAttribute(end)}>
              {formatYearMonth(end)}
            </time>
          ) : (
            "Present"
          )}
          {endIsExpected && " (expected)"}
        </p>
        <h3 className="timeline__title">{title}</h3>
        {organisation && (
          <p className="timeline__organisation">{organisation}</p>
        )}
        {subtitle && <p className="timeline__subtitle">{subtitle}</p>}
        {description && <p className="timeline__description">{description}</p>}
      </article>
    </li>
  );
}
