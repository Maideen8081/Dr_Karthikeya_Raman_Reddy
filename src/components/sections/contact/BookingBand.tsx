import Image from "next/image";
import { Siren } from "lucide-react";
import { siteConfig } from "@/config/site";
import { contactPage } from "@/data/contact";
import { AppointmentForm } from "@/components/forms/AppointmentForm";
import { Eyebrow } from "@/components/ui/Eyebrow";

/**
 * Online booking: photo on the left over a soft diagonal shape, "Book appointments for" list and the request form on
 * the right. Phone numbers, addresses and hours are not repeated here: the contact cards and Directions show them.
 */
export function BookingBand() {
  const { contact } = siteConfig;
  const { booking } = contactPage;
  const { image } = booking;

  return (
    <section
      id="appointment"
      className="relative isolate scroll-mt-28 overflow-hidden bg-white text-ink"
      aria-labelledby="booking-title"
    >
      <div
        aria-hidden="true"
        className="absolute -left-40 top-16 -z-10 hidden h-[46rem] w-[46rem] rotate-45 rounded-[6rem] bg-[linear-gradient(135deg,var(--color-brand-soft),rgb(238_240_255/0))] lg:block"
      />
      <div className="container-site pb-[clamp(4rem,3rem+4vw,7rem)]">
        <div className="mx-auto max-w-2xl text-center">
          <Eyebrow>Book a visit</Eyebrow>
          <h2 id="booking-title" className="type-h2 mt-4">
            {booking.title}
          </h2>
        </div>
        <div className="mt-12 grid items-end gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <div className="hidden lg:block">
            {image && (
              <Image
                src={image.src}
                alt={image.alt}
                width={image.width}
                height={image.height}
                sizes="(min-width: 1024px) 30rem, 0px"
                className="mx-auto h-auto w-full max-w-[30rem] object-contain object-bottom"
              />
            )}
          </div>

          <div>
            <div>
              <AppointmentForm />
            </div>
            <p className="mt-8 flex gap-3 border-l-4 border-brand pl-4 text-[0.92rem] leading-relaxed text-muted">
              <Siren
                className="mt-0.5 size-5 shrink-0 text-brand"
                aria-hidden="true"
              />
              <span>
                <b className="text-ink">
                  In a medical emergency, do not wait for an appointment.
                </b>{" "}
                Call{" "}
                <a
                  href={`tel:${contact.emergency}`}
                  className="font-semibold text-brand underline underline-offset-4"
                >
                  {contact.emergency}
                </a>{" "}
                or go to the nearest emergency department.
              </span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
