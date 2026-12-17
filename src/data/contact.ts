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
    intro:
      "Consultations are at CARE Hospitals, HITEC City, Monday to Saturday, and at Shreshta Sunrise Hospital, Shamshabad, by prior appointment. Request a time online or call, and bring your previous reports, scans and medicine list.",
    formIntro: "Takes under a minute. The clinic calls you back to confirm a time.",
    confirmNote: "The clinic calls you back to confirm your time",
  },
} as const;
