import { Link } from "react-router";
import { profile } from "@/data/profile";
import "./Logo.css";

interface LogoProps {
  to?: string;
  onNavigate?: () => void;
}

export function Logo({ to = "/#top", onNavigate }: LogoProps) {
  return (
    <Link
      to={to}
      className="logo"
      onClick={onNavigate}
      aria-label={`${profile.fullName} — back to top`}
    >
      <span className="logo__mark" aria-hidden="true">
        {profile.logoText}
      </span>
    </Link>
  );
}
