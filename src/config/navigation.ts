import { conditions } from "@/data/conditions";
import { procedures } from "@/data/procedures";
import type { NavItem } from "@/types";

export const mainNav: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  {
    label: "Conditions",
    href: "/conditions",
    children: conditions.map((c) => ({ label: c.shortName, href: `/conditions/${c.slug}`, description: c.group })),
  },
  {
    label: "Advanced Endoscopy",
    href: "/procedures",
    children: procedures.map((p) => ({ label: p.shortName, href: `/procedures/${p.slug}`, description: p.usedFor })),
  },
  { label: "Patient education", href: "/patient-education" },
  { label: "Media", href: "/media" },
  { label: "Contact Us", href: "/contact" },
];

export const footerNav = {
  practice: [
    { label: "About the doctor", href: "/about" },
    { label: "Conditions", href: "/conditions" },
    { label: "Advanced Endoscopy", href: "/procedures" },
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
