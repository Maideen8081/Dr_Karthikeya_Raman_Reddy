import { conditions } from "@/data/conditions";
import { procedures } from "@/data/procedures";
import type { NavItem } from "@/types";

export const mainNav: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  {
    id: "conditions",
    label: "Conditions",
    basePath: "/conditions/",
    intro: "Symptoms, tests and treatment for stomach, bowel, liver and pancreas problems, in plain language.",
    prompt: "Not sure what is causing it?",
    children: conditions.map((c) => ({ label: c.shortName, href: `/conditions/${c.slug}`, description: c.group, image: c.image.src })),
  },
  {
    id: "endoscopy",
    label: "Advanced Endoscopy",
    basePath: "/procedures/",
    intro: "Why each procedure is advised, how to prepare and what to expect on the day.",
    prompt: "Not sure which test you need?",
    children: procedures.map((p) => ({ label: p.shortName, href: `/procedures/${p.slug}`, description: p.usedFor, image: p.image.src })),
  },
  { label: "Patient education", href: "/patient-education" },
  { label: "Media", href: "/media" },
  { label: "Contact Us", href: "/contact" },
];

export const footerNav = {
  practice: [
    { label: "About the doctor", href: "/about" },
    { label: "Patient education", href: "/patient-education" },
    { label: "Media", href: "/media" },
    { label: "Book an appointment", href: "/contact#appointment" },
    { label: "Locations & timings", href: "/contact#locations" },
  ],
  legal: [
    { label: "Privacy policy", href: "/privacy-policy" },
    { label: "Medical disclaimer", href: "/medical-disclaimer" },
  ],
};
