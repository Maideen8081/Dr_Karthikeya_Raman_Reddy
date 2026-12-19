// Doctor biography, education and career. From the CARE Hospitals profile and the doctor's onboarding form.

export const biography = [
  "Dr B Karthikeya Raman Reddy is a consultant gastroenterologist, hepatologist and advanced therapeutic endoscopist in Hyderabad. He sees patients with problems of the food pipe, stomach, intestines, liver, pancreas and bile ducts, from everyday acidity to complex conditions that need specialist endoscopy.",
  "After his MBBS and MD in General Medicine, he completed a DrNB in Gastroenterology at Believers Church Medical College in Tiruvalla, Kerala. He has since worked as a consultant at Kamineni Hospitals and Yashoda Hospitals, and now consults at CARE Hospitals, HITEC City and Shreshta Sunrise Hospital, Shamshabad.",
  "His procedure work includes ERCP, diagnostic and therapeutic endoscopic ultrasound (EUS), POEM, double-balloon enteroscopy, oesophageal and anorectal manometry, variceal band ligation, polypectomy, EMR and stenting.",
];

export const education = [
  {
    year: "2012",
    degree: "MBBS",
    institution: "Prathima Institute of Medical Sciences, Karimnagar",
  },
  {
    year: "2016",
    degree: "MD, General Medicine",
    institution: "SVS Medical College, Mahbubnagar",
  },
  {
    year: "2022",
    degree: "DrNB, Gastroenterology",
    institution: "Believers Church Medical College, Tiruvalla, Kerala",
  },
];

export const career = [
  {
    period: "2022 – 2023",
    role: "Consultant Gastroenterologist",
    place: "Kamineni Hospitals, LB Nagar",
  },
  {
    period: "2023 – 2025",
    role: "Consultant Gastroenterologist & Hepatologist",
    place: "Yashoda Hospitals, Malakpet",
  },
  {
    period: "2025 – present",
    role: "Consultant Gastroenterologist & Hepatologist",
    place: "CARE Hospitals, HITEC City",
  },
  {
    period: "Present",
    role: "Visiting Consultant",
    place: "Shreshta Sunrise Hospital, Shamshabad",
  },
];

/** Areas of expertise as listed on the CARE Hospitals profile. */
export const expertise = [
  "Management of liver cirrhosis",
  "Treatment of chronic hepatitis B and C",
  "Acute and chronic pancreatitis",
  "Evaluation and treatment of pancreatic cysts",
  "Bile duct stones and obstructive jaundice",
  "Pancreatic and biliary cancer evaluation",
  "Inflammatory bowel disease (ulcerative colitis, Crohn's disease)",
  "Complex gastrointestinal disorders",
  "Advanced therapeutic endoscopy",
  "Diagnostic and therapeutic EUS",
  "ERCP",
  "Double-balloon enteroscopy",
  "Oesophageal and anorectal manometry",
  "POEM (peroral endoscopic myotomy)",
];

export type AboutSlide = {
  id: string;
  kicker: string;
  title: string;
  /** Shown under the title, e.g. the doctor's role at that hospital. */
  role?: string;
  /** Image bounds in the shared frame's SVG coordinates. */
  image: {
    src: string;
    alt: string;
    bounds: { x: number; y: number; width: number; height: number };
    cutout?: boolean;
  };
  /** Smaller photo overlapping the bottom-left corner of the main one. */
  inset: { src: string; alt: string; position?: string };
  paragraphs: string[];
};

/**
 * Home-page About slider, after the hero: the doctor, then each hospital with his role and work there.
 * Built only from the CARE profile facts above and src/data/locations.ts.
 */
export const aboutSlides: AboutSlide[] = [
  {
    id: "about",
    kicker: "About the doctor",
    title: "Dr B Karthikeya Raman Reddy",
    image: { src: "/images/doctor/about-portrait.webp", alt: "Dr B Karthikeya Raman Reddy standing with arms folded in a clinic", bounds: { x: 57, y: 251, width: 630, height: 788 } },
    inset: { src: "/images/guides/consultation-8413178.webp", alt: "Doctor taking notes during a consultation", position: "50% 40%" },
    paragraphs: [
      biography[0],
      "Before his current roles he was a consultant gastroenterologist at Kamineni Hospitals, LB Nagar (2022 to 2023) and a consultant gastroenterologist and hepatologist at Yashoda Hospitals, Malakpet (2023 to 2025). He is a member of the Indian Society of Gastroenterology (ISG) and the Society of Gastrointestinal Endoscopy of India (SGEI).",
    ],
  },
  {
    id: "care",
    kicker: "CARE Hospitals, HITEC City",
    title: "Consultant at CARE Hospitals",
    role: "Consultant Gastroenterologist & Hepatologist, since 2025",
    image: { src: "/images/care-hitec-city.png", alt: "CARE Hospitals building in HITEC City, Hyderabad", bounds: { x: -80, y: 245, width: 1550, height: 771 } },
    inset: { src: "/images/guides/endoscopy-room.webp", alt: "Endoscopy suite with the endoscope tower beside the patient couch" },
    paragraphs: [
      "He joined CARE Hospitals, HITEC City, in 2025 as a consultant gastroenterologist and hepatologist. It is his main practice, where he sees outpatients Monday to Saturday and carries out diagnostic and advanced therapeutic endoscopy.",
      "Endoscopy and other procedure slots are booked separately, after the consultation.",
    ],
  },
  {
    id: "sunrise",
    kicker: "Shreshta Sunrise Hospital, Shamshabad",
    title: "Visiting consultant at Shreshta Sunrise",
    role: "Visiting Consultant, Gastroenterology & Hepatology",
    image: { src: "/images/doctor/profile-portrait.webp", alt: "Dr B Karthikeya Raman Reddy in a white coat with a stethoscope", bounds: { x: 42, y: 195, width: 755, height: 826 }, cutout: true },
    inset: { src: "/images/guides/consultation-room.webp", alt: "Bright consultation room with a desk and two chairs" },
    paragraphs: [
      "For patients in Shamshabad and south Hyderabad, he consults as a visiting specialist at Shreshta Sunrise Hospital on the Hyderabad–Bengaluru Highway, with morning and evening clinics. Consultation days vary, so call before you travel.",
    ],
  },
];

export type Award = { title: string; year: string; body?: string };
export type Publication = { title: string; detail: string; year?: string; url?: string };

/**
 * Awards and recognition. Empty until the doctor confirms them with certificates
 * (see docs/LAUNCH-CHECKLIST.md); the About page hides the section while this is empty.
 */
export const awards: Award[] = [];

/**
 * Theses and papers. Empty until the doctor confirms titles and authorship
 * (see docs/LAUNCH-CHECKLIST.md); the About page hides the section while this is empty.
 */
export const publications: Publication[] = [];
