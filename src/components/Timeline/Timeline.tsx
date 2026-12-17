import type { LucideIcon } from "lucide-react";
import type { TimelineEntry } from "@/types/content.types";
import { TimelineItem } from "./TimelineItem";
import "./Timeline.css";

interface TimelineProps {
  entries: readonly TimelineEntry[];
  icon: LucideIcon;
  label: string;
}

export function Timeline({ entries, icon, label }: TimelineProps) {
  return (
    <ol className="timeline" aria-label={label}>
      {entries.map((entry, index) => (
        <TimelineItem key={entry.id} entry={entry} icon={icon} index={index} />
      ))}
    </ol>
  );
}
