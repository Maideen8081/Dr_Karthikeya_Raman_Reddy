"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2, Loader2, Send } from "lucide-react";
import { locations } from "@/data/locations";
import { siteConfig } from "@/config/site";
import { appointmentMessage, concernOptions, validateAppointment } from "@/lib/validation";
import { buttonClasses } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

type Status = { kind: "idle" } | { kind: "sending" } | { kind: "sent"; ref?: string; viaEmailApp?: boolean } | { kind: "error"; message: string };

const field =
  "mt-2 block h-12 w-full rounded-xl border border-line bg-white px-4 text-ink placeholder:text-muted/70 transition-colors focus:border-accent focus:outline-none focus:ring-4 focus:ring-accent/15";

export function AppointmentForm({ defaultLocation }: { defaultLocation?: string }) {
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const today = new Date().toISOString().slice(0, 10);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const formEl = e.currentTarget;
    const form = new FormData(formEl);
    const fields = Object.fromEntries(form.entries());
    const result = validateAppointment(fields);
    if (!result.success) {
      setStatus({ kind: "error", message: result.error });
      return;
    }

    setStatus({ kind: "sending" });
    try {
      const res = await fetch("/api/appointment", { method: "POST", body: form });
      if (res.status === 503) {
        // Email sending is not configured: open the visitor's email app with the request filled in.
        const subject = encodeURIComponent(`Appointment request — ${result.data.name}`);
        const body = encodeURIComponent(appointmentMessage(result.data));
        window.location.href = `mailto:${siteConfig.contact.email}?subject=${subject}&body=${body}`;
        setStatus({ kind: "sent", viaEmailApp: true });
        return;
      }
      const json = (await res.json().catch(() => ({}))) as { ok?: boolean; ref?: string; error?: string };
      if (!res.ok || !json.ok) throw new Error(json.error || "The request could not be sent.");
      formEl.reset();
      setStatus({ kind: "sent", ref: json.ref });
    } catch (err) {
      setStatus({
        kind: "error",
        message: `${err instanceof Error ? err.message : "The request could not be sent."} You can also call ${siteConfig.contact.phone}.`,
      });
    }
  }

  if (status.kind === "sent") {
    return (
      <div className="rounded-[var(--radius-card)] border border-line bg-white p-8 text-center" role="status">
        <CheckCircle2 className="mx-auto size-12 text-accent" aria-hidden="true" />
        <h3 className="type-h3 mt-4">{status.viaEmailApp ? "Your email app is open" : "Request sent"}</h3>
        <p className="mx-auto mt-3 max-w-md text-muted">
          {status.viaEmailApp
            ? "Send the prepared email to complete your request. The clinic will call you to confirm a time."
            : `The clinic will call you to confirm a time.${status.ref ? ` Your reference is ${status.ref}.` : ""}`}
        </p>
        <p className="mt-3 text-[0.92rem] text-muted">
          Need it sooner? Call <a className="font-semibold text-accent-deep" href={siteConfig.contact.phoneHref}>{siteConfig.contact.phone}</a>.
        </p>
        <button type="button" onClick={() => setStatus({ kind: "idle" })} className={buttonClasses({ variant: "outline", className: "mt-6" })}>
          Send another request
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-5 sm:grid-cols-2" aria-describedby="form-note">
      {/* Honeypot: hidden from people, filled in by bots. */}
      <div className="hidden" aria-hidden="true">
        <label>
          Company <input name="company" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <label className="text-[0.92rem] font-semibold">
        Full name
        <input name="name" required autoComplete="name" className={field} placeholder="Your name" />
      </label>
      <label className="text-[0.92rem] font-semibold">
        Mobile number
        <input name="phone" required type="tel" inputMode="tel" autoComplete="tel" className={field} placeholder="10-digit mobile" />
      </label>
      <label className="text-[0.92rem] font-semibold">
        Email <span className="font-normal text-muted">(optional)</span>
        <input name="email" type="email" autoComplete="email" className={field} placeholder="you@example.com" />
      </label>
      <label className="text-[0.92rem] font-semibold">
        Preferred date <span className="font-normal text-muted">(optional)</span>
        <input name="date" type="date" min={today} className={field} />
      </label>

      <fieldset className="sm:col-span-2">
        <legend className="text-[0.92rem] font-semibold">Hospital</legend>
        <div className="mt-2 grid gap-3 sm:grid-cols-2">
          {locations.map((l, i) => (
            <label
              key={l.id}
              className="flex cursor-pointer items-start gap-3 rounded-xl border border-line bg-white p-4 transition-colors has-[:checked]:border-accent has-[:checked]:bg-brand-soft"
            >
              <input
                type="radio"
                name="location"
                value={l.id}
                defaultChecked={defaultLocation ? defaultLocation === l.id : i === 0}
                className="mt-1 size-4 accent-[var(--color-accent)]"
              />
              <span>
                <span className="block font-semibold leading-snug">{l.shortName}</span>
                <span className="block text-[0.85rem] text-muted">{l.area}</span>
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      <label className="text-[0.92rem] font-semibold sm:col-span-2">
        Reason for visit
        <select name="concern" required defaultValue="" className={cn(field, "appearance-none")}>
          <option value="" disabled>
            Choose the closest match
          </option>
          {concernOptions.map((o) => (
            <option key={o} value={o}>
              {o}
            </option>
          ))}
        </select>
      </label>

      <label className="text-[0.92rem] font-semibold sm:col-span-2">
        Message <span className="font-normal text-muted">(optional)</span>
        <textarea
          name="message"
          rows={4}
          maxLength={1000}
          className={cn(field, "h-auto py-3")}
          placeholder="Briefly describe your symptoms. Please don't include detailed medical records."
        />
      </label>

      {status.kind === "error" && (
        <p role="alert" className="rounded-xl bg-brand-soft px-4 py-3 text-[0.95rem] font-medium text-accent-deep sm:col-span-2">
          {status.message}
        </p>
      )}

      <div className="flex flex-col gap-4 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
        <p id="form-note" className="max-w-sm text-[0.85rem] text-muted">
          This sends a request, not a confirmed booking. The clinic calls you back to confirm a time.
        </p>
        <button type="submit" disabled={status.kind === "sending"} className={buttonClasses({ size: "lg" })}>
          {status.kind === "sending" ? <Loader2 className="size-5 animate-spin" aria-hidden="true" /> : <Send className="size-5" aria-hidden="true" />}
          {status.kind === "sending" ? "Sending request" : "Request appointment"}
        </button>
      </div>
    </form>
  );
}
