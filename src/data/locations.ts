import type { Location } from "@/types";

// Doctor's outpatient hours, not hospital opening hours. Confirm Sunrise days before travelling.
export const locations: Location[] = [
  {
    id: "care-hitec-city",
    name: "CARE Hospitals, HITEC City",
    shortName: "CARE Hospitals",
    area: "HITEC City",
    address:
      "Old Mumbai Highway, near Cyberabad Police Commissionerate, Jayabheri Pine Valley, HITEC City, Hyderabad, Telangana 500032",
    role: "Consultant Gastroenterologist & Hepatologist",
    phone: "+91 40 6810 6529",
    phoneLabel: "CARE appointment desk",
    hours: [
      { day: "Monday", time: "10:00 AM – 4:00 PM" },
      { day: "Tuesday", time: "10:00 AM – 4:00 PM" },
      { day: "Wednesday", time: "10:00 AM – 4:00 PM" },
      { day: "Thursday", time: "10:00 AM – 4:00 PM" },
      { day: "Friday", time: "10:00 AM – 4:00 PM" },
      { day: "Saturday", time: "10:00 AM – 4:00 PM" },
      { day: "Sunday", time: "Closed" },
    ],
    hoursNote: "Endoscopy and procedure slots are booked separately after consultation.",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=CARE+Hospitals+HITEC+City+Hyderabad",
    mapEmbedQuery: "CARE Hospitals HITEC City Hyderabad",
    image: { src: "/images/care-hitec-city.png", alt: "CARE Hospitals building in HITEC City, Hyderabad" },
    badge: "Main location",
  },
  {
    id: "sunrise-shamshabad",
    name: "Shreshta Sunrise Hospital, Shamshabad",
    shortName: "Shreshta Sunrise Hospital",
    area: "Shamshabad",
    address:
      "23-178/4/2, Madhura Nagar, Hyderabad–Bengaluru Highway, Shamshabad, Hyderabad, Telangana 501218",
    landmark: "Near Maruthi Service Centre",
    role: "Visiting Consultant",
    phone: "+91 98850 30699",
    phoneLabel: "Appointment line",
    hours: [
      { day: "Morning", time: "8:00 AM – 9:00 AM" },
      { day: "Evening", time: "5:00 PM – 7:00 PM" },
    ],
    hoursNote: "Consultation days vary. Please call before you travel to confirm the day.",
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Shreshta+Sunrise+Hospital+Madhura+Nagar+Shamshabad+501218",
    mapEmbedQuery: "Madhura Nagar Shamshabad Hyderabad 501218",
    // Photo supplied by the site owner (19 Dec 2026).
    image: { src: "/images/sunrise-shamshabad.webp", alt: "Shreshta Sunrise Hospital building and entrance, Shamshabad" },
  },
];

