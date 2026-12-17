import type { LucideIcon } from "lucide-react";

export interface YearMonth {
  year: number;
  /** 1–12. Omitted when only the year is known. */
  month?: number;
}

export interface TimelineEntry {
  id: string;
  title: string;
  organisation?: string;
  subtitle?: string;
  start: YearMonth;
  /** Omitted for ongoing entries. */
  end?: YearMonth;
  /** Marks a date that has not happened yet, e.g. an expected graduation. */
  endIsExpected?: boolean;
  description?: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  icon: LucideIcon;
  skills: readonly string[];
}

export type ProjectCategory =
  | "Single-user system"
  | "Client/Server system"
  | "Distributed system"
  | "Collaborative system";

export type ProjectIllustrationVariant =
  "single-user" | "client-server" | "distributed" | "collaborative";

export interface Project {
  /** Used for the /projects/:slug detail route. */
  slug: string;
  title: string;
  category: ProjectCategory;
  summary: string;
  illustration: ProjectIllustrationVariant;
  technologies: readonly string[];
  /**
   * Long-form content for the detail page. Left undefined until real
   * project information is provided, so nothing is invented.
   */
  details?: {
    overview: string;
    sections: readonly { heading: string; body: string }[];
    repositoryUrl?: string;
  };
}

export type LanguageLevel = "Native" | "Fluent";

export interface SpokenLanguage {
  name: string;
  level: LanguageLevel;
}

export interface ContactChannel {
  id: string;
  label: string;
  value: string;
  href: string;
  icon: LucideIcon;
  external: boolean;
}

export interface NavigationItem {
  id: string;
  label: string;
}
