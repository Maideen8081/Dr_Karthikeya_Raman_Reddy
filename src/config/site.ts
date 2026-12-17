// Practice-wide facts: one place to change the name, contacts and URLs used across the site.
// Sources: CARE Hospitals provider profile (Dec 2026) and the doctor's onboarding form (30 Nov 2026).

export const siteConfig = {
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://www.drkarthikeyaramanreddy.com").replace(/\/$/, ""),
  name: "Dr B Karthikeya Raman Reddy",
  shortName: "Dr Karthikeya",
  specialty: "Gastroenterology & Hepatology",
  brand: "Dr Karthikeya · Gastro & Liver Care",
  title: "Dr B Karthikeya Raman Reddy | Gastroenterologist & Hepatologist in Hyderabad",
  description:
    "Consultant gastroenterologist, hepatologist and advanced therapeutic endoscopist in Hyderabad. Consultations for digestive, liver, pancreas and bile duct conditions at CARE Hospitals, HITEC City and Shreshta Sunrise Hospital, Shamshabad.",

  doctor: {
    designation: "Consultant Gastroenterologist & Hepatologist",
    subDesignation: "Advanced Therapeutic Endoscopist",
    qualifications: "MBBS, MD (General Medicine), DrNB (Gastroenterology)",
    registration: "APMC/FMR/77085",
    experienceYears: 10,
    languages: ["English", "Telugu", "Hindi", "Malayalam"],
    memberships: [
      "Indian Society of Gastroenterology (ISG)",
      "Society of Gastrointestinal Endoscopy of India (SGEI)",
    ],
    photo: "/images/doctor/hero-portrait.webp",
    headerPhoto: "/images/doctor/header-portrait.png",
    careProfileUrl:
      "https://www.carehospitals.com/doctor/hyderabad/hitec-city/karthikeya-raman-reddy-gastroenterologist",
  },

  contact: {
    phone: "+91 98850 30699",
    phoneHref: "tel:+919885030699",
    careBookingPhone: "+91 40 6810 6529",
    careBookingPhoneHref: "tel:+914068106529",
    email: "karthikeyaraman.b@gmail.com",
    emailHref: "mailto:karthikeyaraman.b@gmail.com",
    /** India's national emergency number, shown with the warning-signs panel. */
    emergency: "112",
  },

  address: {
    locality: "Hyderabad",
    region: "Telangana",
    country: "IN",
  },
} as const;

export type SiteConfig = typeof siteConfig;
