import { siteConfig } from "@/config/site";
import { appointmentMessage, validateAppointment } from "@/lib/validation";

/**
 * Emails an appointment request to the practice through Resend.
 * Returns 503 when Resend is not configured, so the form falls back to the visitor's email app.
 */
export async function POST(request: Request) {
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.APPOINTMENT_FROM_EMAIL;
  if (!apiKey || !from) {
    return Response.json({ error: "Email sending is not set up." }, { status: 503 });
  }

  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return Response.json({ error: "The request could not be read. Please try again." }, { status: 400 });
  }

  // Honeypot: only bots fill this in. Pretend success.
  if (form.get("company")) return Response.json({ ok: true });

  const fields = Object.fromEntries([...form.entries()].filter(([, v]) => typeof v === "string"));
  const result = validateAppointment(fields);
  if (!result.success) return Response.json({ error: result.error }, { status: 400 });

  const ref = `KR-${Date.now().toString(36).toUpperCase()}`;
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from,
      to: [process.env.APPOINTMENT_TO_EMAIL || siteConfig.contact.email],
      reply_to: result.data.email,
      subject: `Appointment request — ${result.data.name} (${ref})`,
      text: `Reference: ${ref}\n\n${appointmentMessage(result.data)}`,
    }),
  });

  if (!res.ok) {
    console.error("Appointment email failed", res.status, await res.text().catch(() => ""));
    return Response.json({ error: "The request could not be sent." }, { status: 502 });
  }
  return Response.json({ ok: true, ref });
}
