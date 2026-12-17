import { Github, Linkedin, Mail, Phone } from "lucide-react";
import type { ContactChannel } from "@/types/content.types";

export const contactChannels: readonly ContactChannel[] = [
  {
    id: "email",
    label: "Email",
    value: "mazen.sharaf03@gmail.com",
    href: "mailto:mazen.sharaf03@gmail.com",
    icon: Mail,
    external: false,
  },
  {
    id: "phone",
    label: "Phone",
    value: "+45 42 49 98 81",
    href: "tel:+4542499881",
    icon: Phone,
    external: false,
  },
  {
    id: "github",
    label: "GitHub",
    value: "github.com/Mazen-Sharaf",
    href: "https://github.com/Mazen-Sharaf",
    icon: Github,
    external: true,
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    value: "linkedin.com/in/mazensharaf03",
    href: "https://www.linkedin.com/in/mazensharaf03/",
    icon: Linkedin,
    external: true,
  },
];
