import type { ElementType, ReactNode } from "react";
import { useRevealOnScroll } from "@/hooks/useRevealOnScroll";

interface RevealProps {
  children: ReactNode;
  as?: ElementType;
  className?: string;
  /** Stagger delay in milliseconds for sibling elements. */
  delayMs?: number;
}

/** Fades content in on first scroll into view. Styling lives in global.css (.reveal). */
export function Reveal({
  children,
  as: Component = "div",
  className = "",
  delayMs = 0,
}: RevealProps) {
  const { ref, isVisible } = useRevealOnScroll<HTMLElement>();

  return (
    <Component
      ref={ref}
      className={`reveal ${isVisible ? "is-visible" : ""} ${className}`.trim()}
      style={delayMs ? { transitionDelay: `${delayMs}ms` } : undefined}
    >
      {children}
    </Component>
  );
}
