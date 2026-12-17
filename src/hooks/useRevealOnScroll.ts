import { useEffect, useRef, useState } from "react";
import { usePrefersReducedMotion } from "./usePrefersReducedMotion";

const VISIBILITY_THRESHOLD = 0.15;

/**
 * Marks an element as visible the first time it scrolls into view.
 * Elements are revealed only once — re-hiding on scroll-out is distracting.
 */
export function useRevealOnScroll<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const prefersReducedMotion = usePrefersReducedMotion();
  const [hasBeenSeen, setHasBeenSeen] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (
      !element ||
      hasBeenSeen ||
      prefersReducedMotion ||
      !("IntersectionObserver" in window)
    ) {
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setHasBeenSeen(true);
          observer.disconnect();
        }
      },
      { threshold: VISIBILITY_THRESHOLD },
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [hasBeenSeen, prefersReducedMotion]);

  const isVisible =
    hasBeenSeen || prefersReducedMotion || !("IntersectionObserver" in window);
  return { ref, isVisible };
}
