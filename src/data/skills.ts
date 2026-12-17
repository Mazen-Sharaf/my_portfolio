import { Database, Layout, Server, Wrench } from "lucide-react";
import type { SkillCategory } from "@/types/content.types";

export const skillCategories: readonly SkillCategory[] = [
  {
    id: "frontend",
    title: "Frontend",
    icon: Layout,
    skills: ["React", "TypeScript", "JavaScript", "HTML", "CSS"],
  },
  {
    id: "backend",
    title: "Backend",
    icon: Server,
    skills: ["Node.js", "Java", "C#", "Python", "REST APIs"],
  },
  {
    id: "databases",
    title: "Databases",
    icon: Database,
    skills: ["PostgreSQL"],
  },
  {
    id: "tools",
    title: "Tools & DevOps",
    icon: Wrench,
    skills: ["Git", "GitHub", "Docker", "Visual Studio Code", "Figma", "Astah"],
  },
];
