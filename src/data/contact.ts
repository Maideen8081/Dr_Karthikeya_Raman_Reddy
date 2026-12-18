// Copy for the contact page. Phone numbers, email and hours come from src/config/site.ts and src/data/locations.ts.

export const contactPage = {
  intro: "Reach the practice by phone or email. For appointments, a phone call is quickest.",
  cards: {
    appointments: {
      tag: "Appointments",
      description: "Appointment line for both hospitals. For bookings and consultation timings.",
      cta: "Call now",
    },
    careDesk: {
      tag: "CARE desk",
      description: "Book a consultation at CARE Hospitals, HITEC City through the hospital's appointment desk.",
      cta: "Call the desk",
    },
    email: {
      description: "For non-urgent questions and sharing reports. Do not email about urgent symptoms.",
      cta: "Write to us",
    },
  },
  directions: {
    intro: "Find the doctor at CARE Hospitals, HITEC City or Shreshta Sunrise Hospital, Shamshabad, with directions from wherever you are.",
  },
  booking: {
    title: "Book an appointment",
    /** Cut-out photo beside the form. Source: Pexels photo 5214958 (Pexels licence, free for commercial use), background
     * removed. Must stay a licensed stock image, never one taken from another site. */
    image: {
      src: "/images/contact/nurse.webp",
      alt: "Smiling medical staff member in a white coat holding a clipboard",
      width: 1079,
      height: 1520,
    } as { src: string; alt: string; width: number; height: number } | null,
  },
} as const;
