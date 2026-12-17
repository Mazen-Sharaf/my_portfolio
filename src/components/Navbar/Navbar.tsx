import { ArrowUpRight, Menu } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router";
import { Logo } from "@/components/Logo/Logo";
import { MobileMenu } from "@/components/MobileMenu/MobileMenu";
import { env } from "@/config/env";
import { navigationItems } from "@/data/navigation";
import { useActiveSection } from "@/hooks/useActiveSection";
import { useScrolledPast } from "@/hooks/useScrolledPast";
import "./Navbar.css";

const SCROLL_SHADOW_OFFSET_PX = 8;
const sectionIds = navigationItems.map((item) => item.id);

export function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const activeId = useActiveSection(sectionIds);
  const isScrolled = useScrolledPast(SCROLL_SHADOW_OFFSET_PX);

  return (
    <header className={`navbar ${isScrolled ? "navbar--scrolled" : ""}`}>
      <nav className="navbar__inner container" aria-label="Main">
        <Logo />

        <ul className="navbar__links" role="list">
          {navigationItems.map(({ id, label }) => (
            <li key={id}>
              <Link
                to={`/#${id}`}
                className="navbar__link"
                aria-current={activeId === id ? "location" : undefined}
              >
                {label}
              </Link>
            </li>
          ))}
        </ul>

        {env.msstackUrl && (
          <a
            className="navbar__cta"
            href={env.msstackUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            MSStack <ArrowUpRight size={16} aria-hidden="true" />
            <span className="visually-hidden"> (opens in a new tab)</span>
          </a>
        )}

        <button
          type="button"
          className="navbar__menu-button"
          aria-expanded={isMenuOpen}
          aria-controls="mobile-menu"
          onClick={() => setIsMenuOpen(true)}
        >
          <Menu size={22} aria-hidden="true" />
          <span className="visually-hidden">Open menu</span>
        </button>
      </nav>

      <MobileMenu
        id="mobile-menu"
        isOpen={isMenuOpen}
        onClose={() => setIsMenuOpen(false)}
        activeId={activeId}
      />
    </header>
  );
}
