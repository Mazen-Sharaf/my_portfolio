import type { NavigationItem } from "@/types/content.types";

/** Section ids double as in-page anchors, so they must match the rendered <section id>. */
export const navigationItems: readonly NavigationItem[] = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "education", label: "Education" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" },
];
