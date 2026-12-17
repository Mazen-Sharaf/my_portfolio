import { ArrowUpRight, X } from "lucide-react";
import { useEffect, useRef } from "react";
import { Link } from "react-router";
import { Logo } from "@/components/Logo/Logo";
import { env } from "@/config/env";
import { navigationItems } from "@/data/navigation";
import { useLockBodyScroll } from "@/hooks/useLockBodyScroll";
import "./MobileMenu.css";

interface MobileMenuProps {
  id: string;
  isOpen: boolean;
  onClose: () => void;
  activeId: string | null;
}

/**
 * Built on the native <dialog> element: showModal() gives us a focus trap,
 * Esc-to-close and an inert background without extra code or dependencies.
 */
export function MobileMenu({ id, isOpen, onClose, activeId }: MobileMenuProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  useLockBodyScroll(isOpen);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) {
      return;
    }
    if (isOpen && !dialog.open) {
      dialog.showModal();
    } else if (!isOpen && dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  return (
    <dialog
      ref={dialogRef}
      id={id}
      className="mobile-menu"
      aria-label="Menu"
      onClose={onClose}
    >
      <div className="mobile-menu__header">
        <Logo onNavigate={onClose} />
        <button type="button" className="mobile-menu__close" onClick={onClose}>
          <X size={22} aria-hidden="true" />
          <span className="visually-hidden">Close menu</span>
        </button>
      </div>

      <nav aria-label="Mobile">
        <ul className="mobile-menu__links" role="list">
          {navigationItems.map(({ id: sectionId, label }) => (
            <li key={sectionId}>
              <Link
                to={`/#${sectionId}`}
                className="mobile-menu__link"
                aria-current={activeId === sectionId ? "location" : undefined}
                onClick={onClose}
              >
                {label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      {env.msstackUrl && (
        <a
          className="mobile-menu__cta"
          href={env.msstackUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={onClose}
        >
          Visit MSStack <ArrowUpRight size={18} aria-hidden="true" />
          <span className="visually-hidden"> (opens in a new tab)</span>
        </a>
      )}
    </dialog>
  );
}
