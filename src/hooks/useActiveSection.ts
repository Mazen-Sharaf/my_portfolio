import { useEffect, useState } from "react";

/**
 * Tracks which in-page section is currently being read so the navbar can
 * mark it with aria-current. The root margin treats a band near the top of
 * the viewport as the "reading line"; above the first section (the hero)
 * nothing is active.
 */
export function useActiveSection(sectionIds: readonly string[]): string | null {
  const [activeId, setActiveId] = useState<string | null>(null);

  useEffect(() => {
    if (!("IntersectionObserver" in window)) {
      return;
    }
    const intersecting = new Set<string>();

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            intersecting.add(entry.target.id);
          } else {
            intersecting.delete(entry.target.id);
          }
        }
        // Sections are observed in document order, so the first match is the topmost one.
        setActiveId(sectionIds.find((id) => intersecting.has(id)) ?? null);
      },
      { rootMargin: "-20% 0px -70% 0px" },
    );

    sectionIds
      .map((id) => document.getElementById(id))
      .filter((element): element is HTMLElement => element !== null)
      .forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, [sectionIds]);

  return activeId;
}
