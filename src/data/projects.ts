import type { Project } from "@/types/content.types";

/*
 * Only the project categories have been provided so far. Summaries are
 * deliberately neutral placeholders and `details` is left undefined, so the
 * detail pages show a "details coming soon" state instead of invented content.
 * To publish a case study, fill in `details` (and `technologies`) here.
 */
export const projects: readonly Project[] = [
  {
    slug: "single-user-system",
    title: "Project 1",
    category: "Single-user system",
    summary:
      "A semester project focused on designing and building a single-user software system. Full case study coming soon.",
    illustration: "single-user",
    technologies: [],
    details: {
      overview:
        "A semester project focused on designing and building a single-user software system.",
      sections: [],
      repositoryUrl: "https://github.com/B4lck/SEP1-eksamen",
    },
  },
  {
    slug: "client-server-system",
    title: "Project 2",
    category: "Client/Server system",
    summary:
      "A semester project focused on a client/server architecture. Full case study coming soon.",
    illustration: "client-server",
    technologies: [],
    details: {
      overview: "A semester project focused on a client/server architecture.",
      sections: [],
      repositoryUrl: "https://github.com/B4lck/SEP2-Eksamen",
    },
  },
  {
    slug: "distributed-system",
    title: "Project 3",
    category: "Distributed system",
    summary:
      "A semester project focused on a distributed system. Full case study coming soon.",
    illustration: "distributed",
    technologies: [],
  },
  {
    slug: "collaborative-system",
    title: "Project 4",
    category: "Collaborative system",
    summary:
      "A semester project focused on a collaborative system. Full case study coming soon.",
    illustration: "collaborative",
    technologies: [],
    details: {
      overview: "A semester project focused on a collaborative system.",
      sections: [],
      repositoryUrl: "https://github.com/YounasSaid/Sep4",
    },
  },
];

export function findProjectBySlug(
  slug: string | undefined,
): Project | undefined {
  return projects.find((project) => project.slug === slug);
}
