import { siteConfig } from "@/config/site";
import { procedures } from "@/data/procedures";

export const homeHero = {
  kicker: "Digestive, liver and pancreas care in Hyderabad",
  name: siteConfig.name,
  designation: siteConfig.doctor.designation,
  subDesignation: siteConfig.doctor.subDesignation,
  qualifications: siteConfig.doctor.qualifications,
  description: "Consults at CARE Hospitals, HITEC City and Shreshta Sunrise Hospital, Shamshabad.",
};

export const endoscopySlide = {
  intro: "Advanced",
  title: "Therapeutic Endoscopy",
  location: `in ${siteConfig.address.locality}`,
  highlight: `${siteConfig.doctor.experienceYears} years in gastroenterology`,
  caption: siteConfig.name,
};

export type Achievement = {
  id: string;
  /** The figure shown large. Leave null until the doctor confirms it: null cards are not shown. */
  value: string | null;
  label: string;
  detail: string;
  icon: "procedures" | "reviews" | "experience" | "endoscopy" | "hospitals" | "languages";
};

/**
 * Cards under the hero. The first four with a value are shown, in this order, so confirmed counts
 * (procedures, reviews) push the fallback facts out. See docs/LAUNCH-CHECKLIST.md before filling them in.
 */
export const achievements: Achievement[] = [
  { id: "procedures-done", value: null, label: "Procedures performed", detail: "Endoscopies, ERCPs and EUS, to date", icon: "procedures" },
  { id: "patient-reviews", value: null, label: "Patient reviews", detail: "Verified Google reviews", icon: "reviews" },
  {
    id: "experience",
    value: `${siteConfig.doctor.experienceYears}+`,
    label: "Years in practice",
    detail: "Specialist care for the gut, liver and pancreas",
    icon: "experience",
  },
  {
    id: "endoscopy",
    value: `${procedures.length}`,
    label: "Endoscopic procedures",
    detail: "Including ERCP, EUS, POEM and EMR",
    icon: "endoscopy",
  },
  { id: "hospitals", value: "2", label: "Hospitals", detail: "CARE Hospitals, HITEC City and Shreshta Sunrise, Shamshabad", icon: "hospitals" },
  {
    id: "languages",
    value: `${siteConfig.doctor.languages.length}`,
    label: "Languages",
    detail: siteConfig.doctor.languages.join(", "),
    icon: "languages",
  },
];

export const careAreas = [
  { name: "Gastroenterology", badge: "Gastroenterology Expertise", href: "/conditions" },
  { name: "Hepatology & Liver Care", badge: "Liver Care", href: "/conditions/fatty-liver" },
  { name: "Pancreatic Diseases", badge: "Pancreas Care", href: "/conditions/pancreatitis-pancreatic-cysts" },
  { name: "Bile Duct & Jaundice", href: "/conditions/bile-duct-stones-jaundice" },
  { name: "Inflammatory Bowel Disease", href: "/conditions/inflammatory-bowel-disease" },
  { name: "Therapeutic Endoscopy & ERCP", badge: "Advanced Endoscopy", href: "/procedures/ercp" },
  { name: "Endoscopic Ultrasound (EUS)", href: "/procedures/endoscopic-ultrasound" },
  { name: "GI Motility & POEM", href: "/procedures/poem" },
];
