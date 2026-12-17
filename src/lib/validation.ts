import { locations } from "@/data/locations";

export type AppointmentRequest = {
  name: string;
  phone: string;
  email?: string;
  location: string;
  date?: string;
  concern: string;
  message?: string;
};

export const concernOptions = [
  "Acidity, gastritis or ulcer",
  "Fatty liver, hepatitis or liver follow-up",
  "Jaundice, bile duct stones or pancreatitis",
  "Swallowing difficulty",
  "Bowel problems, IBS or IBD",
  "Endoscopy, colonoscopy, ERCP or EUS",
  "Something else",
];

type Result = { success: true; data: AppointmentRequest } | { success: false; error: string };

const clean = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");

/** Validates the appointment form on both the browser and the server. */
export function validateAppointment(input: Record<string, unknown>): Result {
  const data: AppointmentRequest = {
    name: clean(input.name, 80),
    phone: clean(input.phone, 20),
    email: clean(input.email, 120) || undefined,
    location: clean(input.location, 60),
    date: clean(input.date, 10) || undefined,
    concern: clean(input.concern, 80),
    message: clean(input.message, 1000) || undefined,
  };

  if (data.name.length < 2) return { success: false, error: "Enter your full name." };
  const digits = data.phone.replace(/\D/g, "");
  if (digits.length < 10 || digits.length > 13) return { success: false, error: "Enter a 10-digit mobile number." };
  if (data.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email))
    return { success: false, error: "Enter a valid email address, or leave it empty." };
  if (!locations.some((l) => l.id === data.location)) return { success: false, error: "Choose a hospital." };
  if (!concernOptions.includes(data.concern)) return { success: false, error: "Choose the reason for your visit." };
  if (data.date && !/^\d{4}-\d{2}-\d{2}$/.test(data.date)) return { success: false, error: "Choose a valid date." };

  return { success: true, data };
}

/** Plain-text body used for both the email sent by the server and the mailto fallback. */
export function appointmentMessage(d: AppointmentRequest) {
  const loc = locations.find((l) => l.id === d.location)?.name ?? d.location;
  return [
    "Appointment request",
    "",
    `Name: ${d.name}`,
    `Phone: ${d.phone}`,
    d.email ? `Email: ${d.email}` : null,
    `Hospital: ${loc}`,
    d.date ? `Preferred date: ${d.date}` : null,
    `Reason: ${d.concern}`,
    d.message ? `\nMessage:\n${d.message}` : null,
  ]
    .filter((l) => l !== null)
    .join("\n");
}
