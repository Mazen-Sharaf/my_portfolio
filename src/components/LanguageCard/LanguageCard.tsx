import type { SpokenLanguage } from "@/types/content.types";
import "./LanguageCard.css";

interface LanguageCardProps {
  language: SpokenLanguage;
}

export function LanguageCard({ language }: LanguageCardProps) {
  return (
    <div className="language-card">
      <span className="language-card__name">{language.name}</span>
      <span className="language-card__level">{language.level}</span>
    </div>
  );
}
