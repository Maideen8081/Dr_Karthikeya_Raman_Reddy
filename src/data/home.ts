import { siteConfig } from "@/config/site";
import { procedures } from "@/data/procedures";

// Home hero copy: the "Home page" section of the doctor's website brief (Dr-Karthikeya-Website-Information, Dec 2026).
export const heroContent = {
  title: "Gastroenterology and Advanced Endoscopy",
  location: `in ${siteConfig.address.locality}`,
  intro:
    "Digestive, liver and pancreatic care, with diagnostic and therapeutic endoscopic procedures. Consultations at HITEC City and Shamshabad.",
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
    label: "Specialist procedures",
    detail: "Including ERCP, EUS, POEM, EMR and manometry",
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
