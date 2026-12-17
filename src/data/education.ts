import type { TimelineEntry } from "@/types/content.types";

export const education: readonly TimelineEntry[] = [
  {
    id: "via",
    title: "Software Engineering",
    organisation: "VIA University College",
    start: { year: 2024 },
    end: { year: 2028, month: 1 },
    endIsExpected: true,
    description:
      "Software Engineering programme. Expected graduation: January 2028.",
  },
  {
    id: "htx",
    title: "HTX – Communication and IT",
    organisation: "Learnmark Horsens",
    start: { year: 2020 },
    end: { year: 2023 },
    description:
      "Higher technical examination with the study direction Communication and IT.",
  },
];
