"use client";

import { useState, type FormEvent, type ReactNode } from "react";
import {
  CalendarDays,
  CheckCircle2,
  ChevronDown,
  Hospital,
  Loader2,
  Mail,
  MessageSquareText,
  Phone,
  Send,
  ShieldCheck,
  Stethoscope,
  User,
  type LucideIcon,
} from "lucide-react";
import { locations } from "@/data/locations";
import { siteConfig } from "@/config/site";
import { appointmentMessage, concernOptions, validateAppointment } from "@/lib/validation";
import { buttonClasses } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

type Status = { kind: "idle" } | { kind: "sending" } | { kind: "sent"; ref?: string; viaEmailApp?: boolean } | { kind: "error"; message: string };

const field =
  "block h-13 w-full rounded-lg border border-line bg-white pl-12 pr-4 text-ink placeholder:text-muted/70 transition-all hover:border-brand-soft-strong focus:border-brand focus:outline-none focus:ring-4 focus:ring-accent/15";

const labelText = "text-[0.82rem] font-semibold uppercase tracking-[0.06em] text-ink/80";

/** Label with an icon inside the control. */
function Field({
  label,
  optional,
  icon: Icon,
  iconTop,
  className,
  children,
}: {
  label: string;
  optional?: boolean;
  icon: LucideIcon;
  iconTop?: boolean;
  className?: string;
  children: ReactNode;
}) {
  return (
    <label className={cn("block", className)}>
      <span className={labelText}>
        {label} {optional && <span className="font-normal normal-case tracking-normal text-muted">(optional)</span>}
      </span>
      <span className="relative mt-2 block">
        <Icon
          className={cn("pointer-events-none absolute left-4 size-5 text-brand/70", iconTop ? "top-3.5" : "top-1/2 -translate-y-1/2")}
          aria-hidden="true"
        />
        {children}
      </span>
    </label>
  );
}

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
    <form onSubmit={onSubmit} noValidate className="grid gap-x-5 gap-y-6 sm:grid-cols-2" aria-describedby="form-note">
      {/* Honeypot: hidden from people, filled in by bots. */}
      <div className="hidden" aria-hidden="true">
        <label>
          Company <input name="company" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <Field label="Full name" icon={User}>
        <input name="name" required autoComplete="name" className={field} placeholder="Your name" />
      </Field>
      <Field label="Mobile number" icon={Phone}>
        <input name="phone" required type="tel" inputMode="tel" autoComplete="tel" className={field} placeholder="10-digit mobile" />
      </Field>
      <Field label="Email" optional icon={Mail}>
        <input name="email" type="email" autoComplete="email" className={field} placeholder="you@example.com" />
      </Field>
      <Field label="Preferred date" optional icon={CalendarDays}>
        <input name="date" type="date" min={today} className={field} />
      </Field>

      <fieldset className="sm:col-span-2">
        <legend className={labelText}>Hospital</legend>
        <div className="mt-2 flex flex-wrap gap-3">
          {locations.map((l, i) => (
            <label
              key={l.id}
              className="flex cursor-pointer items-center gap-3 rounded-full border border-line px-4 py-2.5 transition-colors hover:border-brand-soft-strong has-[:checked]:border-brand has-[:checked]:bg-brand has-[:checked]:text-white has-[:focus-visible]:ring-4 has-[:focus-visible]:ring-accent/25"
            >
              <input
                type="radio"
                name="location"
                value={l.id}
                defaultChecked={defaultLocation ? defaultLocation === l.id : i === 0}
                className="peer sr-only"
              />
              <Hospital className="size-4.5 shrink-0" aria-hidden="true" />
              <span className="text-[0.95rem] font-semibold leading-tight">
                {l.shortName} <span className="font-normal opacity-75">· {l.area}</span>
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      <Field label="Reason for visit" icon={Stethoscope} className="sm:col-span-2">
        <select name="concern" required defaultValue="" className={cn(field, "appearance-none pr-11")}>
          <option value="" disabled>
            Choose the closest match
          </option>
          {concernOptions.map((o) => (
            <option key={o} value={o}>
              {o}
            </option>
          ))}
        </select>
        <ChevronDown className="pointer-events-none absolute right-4 top-1/2 size-5 -translate-y-1/2 text-muted" aria-hidden="true" />
      </Field>

      <Field label="Message" optional icon={MessageSquareText} className="sm:col-span-2" iconTop>
        <textarea
          name="message"
          rows={4}
          maxLength={1000}
          className={cn(field, "h-auto resize-none py-3.5")}
          placeholder="Briefly describe your symptoms. Please don't include detailed medical records."
        />
      </Field>

      {status.kind === "error" && (
        <p role="alert" className="rounded-xl bg-brand-soft px-4 py-3 text-[0.95rem] font-medium text-accent-deep sm:col-span-2">
          {status.message}
        </p>
      )}

      <div className="sm:col-span-2">
        <button type="submit" disabled={status.kind === "sending"} className={buttonClasses({ size: "lg", className: "w-full" })}>
          {status.kind === "sending" ? <Loader2 className="size-5 animate-spin" aria-hidden="true" /> : <Send className="size-5" aria-hidden="true" />}
          {status.kind === "sending" ? "Sending request" : "Request appointment"}
        </button>
        <p id="form-note" className="mt-3 flex items-center justify-center gap-2 text-center text-[0.85rem] text-muted">
          <ShieldCheck className="size-4 shrink-0 text-accent-deep" aria-hidden="true" />
          This sends a request, not a confirmed booking. The clinic calls you back to confirm a time.
        </p>
      </div>
    </form>
  );
}
