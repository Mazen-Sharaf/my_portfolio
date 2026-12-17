import type { TimelineEntry } from "@/types/content.types";

/** Newest first. Only information provided by Mazen — no invented responsibilities. */
export const experience: readonly TimelineEntry[] = [
  {
    id: "nullcarbon-intern",
    title: "Fullstack Software Engineer Intern",
    organisation: "NullCarbon",
    start: { year: 2026, month: 8 },
    end: { year: 2026, month: 12 },
    description: "Worked on full-stack software development at NullCarbon.",
  },
  {
    id: "nullcarbon-student",
    title: "Student Software Engineer",
    organisation: "NullCarbon",
    subtitle: "Student Assistant – Fullstack Software Engineer",
    start: { year: 2026, month: 6 },
    end: { year: 2026, month: 8 },
    description: "Worked with the NullCarbon CO2 calculator.",
  },
  {
    id: "lifeguard",
    title: "Lifeguard",
    start: { year: 2019 },
    end: { year: 2021 },
    description: "Worked as a lifeguard at a swimming pool.",
  },
  {
    id: "swimming-instructor",
    title: "Swimming Instructor",
    start: { year: 2017 },
    end: { year: 2021 },
    description: "Worked as a swimming instructor.",
  },
];
