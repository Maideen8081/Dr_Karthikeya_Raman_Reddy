import type { Faq } from "@/types";

export const generalFaqs: Faq[] = [
  {
    q: "Where can I consult Dr Karthikeya?",
    a: "At CARE Hospitals, HITEC City (Monday to Saturday, 10:00 AM – 4:00 PM) and at Shreshta Sunrise Hospital, Shamshabad (8:00 – 9:00 AM and 5:00 – 7:00 PM). Please confirm your slot before you travel.",
  },
  {
    q: "How do I book an appointment?",
    a: "Call +91 98850 30699, call the CARE Hospitals desk on +91 40 6810 6529 for HITEC City, or send a request with the form on this site. Your appointment is confirmed only when the clinic calls you back.",
  },
  {
    q: "Which languages does the doctor speak?",
    a: "English, Telugu, Hindi and Malayalam.",
  },
  {
    q: "What is the consultation fee?",
    a: "Fees differ by hospital. The appointment desk will tell you the fee when you book.",
  },
  {
    q: "Are online or video consultations available?",
    a: "Video consultations are not offered at present. Please call +91 98850 30699 to book an in-person visit.",
  },
  {
    q: "Does every digestive problem need an endoscopy?",
    a: "No. Many problems are diagnosed with a careful history, examination, blood tests or ultrasound. Endoscopy, EUS, ERCP or manometry are advised only when they will help answer a clinical question.",
  },
  {
    q: "What should I bring to my visit?",
    a: "Earlier prescriptions, a list of current medicines (including blood thinners and diabetes medicines), recent blood and liver tests, scan reports, and any earlier endoscopy or discharge summaries.",
  },
];

/** Symptoms that need emergency care, not an outpatient appointment. */
export const warningSigns = [
  { title: "Vomiting blood", detail: "Fresh blood or material that looks like coffee grounds." },
  { title: "Black or bloody stools", detail: "Tar-like black stools or passing a lot of blood." },
  { title: "Jaundice with fever", detail: "Yellow eyes or skin together with fever or shivering." },
  { title: "Severe abdominal pain", detail: "Sudden, intense pain, especially with vomiting or a rigid abdomen." },
  { title: "Food completely stuck", detail: "Unable to swallow even saliva after eating." },
  { title: "Confusion in liver disease", detail: "New drowsiness or confusion in someone with cirrhosis." },
];
