import { Phone, Siren } from "lucide-react";
import { siteConfig } from "@/config/site";
import { contactPage } from "@/data/contact";
import { locations } from "@/data/locations";
import { hoursSummary } from "@/lib/hours";
import { AppointmentForm } from "@/components/forms/AppointmentForm";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { buttonClasses } from "@/components/ui/Button";

/** Navy band: "Make an appointment" with call buttons, then the online request form. */
export function BookingBand() {
  const { contact } = siteConfig;
  const { booking } = contactPage;

  return (
    <section id="appointment" className="relative isolate scroll-mt-28 overflow-hidden bg-navy text-white" aria-labelledby="booking-title">
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[radial-gradient(60rem_30rem_at_0%_0%,rgb(134_155_255/0.16),transparent),radial-gradient(50rem_30rem_at_100%_100%,rgb(43_69_196/0.35),transparent)]" />

      <div className="container-site py-[clamp(4.5rem,3rem+5vw,8rem)]">
        {/* Make an appointment */}
        <div className="grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <div>
            <Eyebrow light>Book a visit</Eyebrow>
            <h2 id="booking-title" className="type-h2 mt-4 text-white">
              Make an <em className="text-accent">appointment</em>
            </h2>
            <p className="mt-5 max-w-2xl text-[1.08rem] leading-relaxed text-on-ink">{booking.intro}</p>
          </div>
          <div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <a href={contact.phoneHref} className={buttonClasses({ variant: "light", size: "lg", className: "sm:flex-1" })}>
                <Phone className="size-4.5" aria-hidden="true" /> Call {contact.phone}
              </a>
              <a
                href={contact.careBookingPhoneHref}
                className={buttonClasses({ size: "lg", className: "border border-white/40 sm:flex-1 bg-transparent shadow-none hover:bg-white/10" })}
              >
                CARE desk {contact.careBookingPhone}
              </a>
            </div>
            <p className="mt-4 flex gap-3 rounded-2xl border-l-4 border-accent bg-white/8 p-5 text-[0.95rem] leading-relaxed text-on-ink">
              <Siren className="mt-0.5 size-5 shrink-0 text-accent" aria-hidden="true" />
              <span>
                <b className="text-white">In a medical emergency, do not wait for an appointment.</b> Call{" "}
                <a href={`tel:${contact.emergency}`} className="font-semibold text-white underline underline-offset-4">
                  {contact.emergency}
                </a>{" "}
                or go to the nearest emergency department.
              </span>
            </p>
          </div>
        </div>

        {/* Online booking */}
        <div className="mt-[clamp(4rem,3rem+3vw,6rem)] text-center">
          <Eyebrow light>Online booking</Eyebrow>
          <h3 className="type-h2 mt-4 text-white">Request an appointment</h3>
          <p className="mt-4 text-[1.08rem] text-on-ink-muted">{booking.formIntro}</p>
        </div>
        <div className="mx-auto mt-10 max-w-4xl rounded-[2rem] bg-white p-6 text-ink shadow-[0_40px_80px_-30px_rgb(0_0_0/0.6)] sm:p-10">
          <AppointmentForm />
        </div>
        <ul className="mx-auto mt-8 flex max-w-4xl flex-wrap justify-center gap-x-8 gap-y-2 text-[0.9rem] text-on-ink-muted">
          {locations.map((l) => (
            <li key={l.id} className="flex items-center gap-2.5">
              <span aria-hidden="true" className="size-1.5 rounded-full bg-accent" />
              {l.shortName}: {hoursSummary(l.hours).filter((h) => !h.endsWith("Closed")).join(" · ")}
            </li>
          ))}
          <li className="flex items-center gap-2.5">
            <span aria-hidden="true" className="size-1.5 rounded-full bg-accent" />
            {booking.confirmNote}
          </li>
        </ul>

      </div>
    </section>
  );
}
