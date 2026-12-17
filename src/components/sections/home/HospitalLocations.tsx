"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowRight, ArrowUpRight, Building2, CalendarCheck, MapPin, Phone, PhoneCall } from "lucide-react";
import { siteConfig } from "@/config/site";
import { locations } from "@/data/locations";
import { cn } from "@/lib/utils";
import { Eyebrow } from "@/components/ui/Eyebrow";

/** Photos of the hospitals themselves. Locations without a real photo get an icon tile instead. */
const photos: Record<string, { src: string; alt: string }> = {
  "care-hitec-city": { src: "/images/care-hitec-city.png", alt: "CARE Hospitals building, HITEC City" },
};

/** White panel: hospital cards on the left, a live map on the right, then the appointment phone strip. */
export function HospitalLocations() {
  const [activeId, setActiveId] = useState(locations[0].id);
  const active = locations.find((l) => l.id === activeId) ?? locations[0];
  const { contact } = siteConfig;

  return (
    <section aria-labelledby="locations-title" className="bg-white py-12 sm:py-14 lg:py-16">
      <div className="mb-10 px-5 text-center">
        <Eyebrow>Hospitals</Eyebrow>
        <h2 id="locations-title" className="type-h2 mt-2 text-brand">Where to consult the doctor</h2>
      </div>

      <div className="mx-auto w-full max-w-[84rem] px-[clamp(1.25rem,4vw,2.5rem)]">
        <div>
          <div className="grid gap-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-8">
            <ul className="grid auto-rows-fr gap-4">
              {locations.map((l, i) => {
                const on = l.id === activeId;
                const photo = photos[l.id];
                return (
                  <li key={l.id}>
                    <button
                      type="button"
                      aria-pressed={on}
                      onClick={() => setActiveId(l.id)}
                      className={cn(
                        "relative flex h-full min-h-40 w-full items-stretch gap-4 overflow-hidden rounded-3xl border p-3.5 text-left transition sm:gap-5 sm:p-4",
                        on ? "border-brand/30 bg-brand-soft/60 shadow-lift" : "border-line bg-white hover:border-brand/30",
                      )}
                    >
                      {on && <span aria-hidden="true" className="absolute inset-y-0 left-0 w-1.5 bg-linear-to-b from-brand to-accent-deep" />}
                      <span className="relative block w-24 shrink-0 overflow-hidden rounded-2xl sm:w-36">
                        {photo ? (
                          <Image src={photo.src} alt={photo.alt} fill sizes="9rem" className="object-cover" />
                        ) : (
                          <span className="grid size-full place-items-center bg-linear-to-br from-brand to-accent-deep text-white">
                            <Building2 className="size-10" aria-hidden="true" />
                          </span>
                        )}
                      </span>
                      <span className="min-w-0 flex-1 self-center py-1">
                        <span className="flex flex-wrap items-center gap-2">
                          <b className="font-display text-xl font-semibold text-ink sm:text-2xl">{l.shortName}</b>
                          {i === 0 && (
                            <span className="rounded-full bg-brand-soft px-2.5 py-0.5 text-xs font-bold text-brand">Primary location</span>
                          )}
                        </span>
                        <span className="mt-1 block text-sm font-medium text-accent-deep">{l.role}</span>
                        <span className="mt-3 flex items-start gap-2.5 text-sm leading-relaxed text-muted">
                          <MapPin className="mt-0.5 size-4 shrink-0 text-brand" aria-hidden="true" />
                          {l.address}
                        </span>
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>

            <div className="relative min-h-[22rem] overflow-hidden rounded-3xl border border-line bg-brand-soft">
              <iframe
                key={active.id}
                title={`Map of ${active.name}`}
                src={`https://maps.google.com/maps?q=${encodeURIComponent(active.mapEmbedQuery)}&t=m&z=15&output=embed&iwloc=near`}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="absolute inset-0 size-full border-0"
              />
              <a
                href={active.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2.5 text-sm font-bold text-brand shadow-lift transition hover:bg-brand hover:text-white"
              >
                <MapPin className="size-4" aria-hidden="true" />
                Open in Google Maps
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </a>
              <div className="absolute bottom-4 left-4 right-4 flex gap-2 sm:left-auto">
                {locations.map((l) => (
                  <button
                    key={l.id}
                    type="button"
                    aria-pressed={l.id === activeId}
                    onClick={() => setActiveId(l.id)}
                    className={cn(
                      "flex-1 rounded-full px-4 py-2 text-sm font-bold shadow-lift transition sm:flex-none",
                      l.id === activeId ? "bg-linear-to-r from-brand to-accent-deep text-white" : "bg-white text-ink hover:text-brand",
                    )}
                  >
                    {l.shortName}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto mt-6 w-full max-w-[84rem] px-[clamp(1.25rem,4vw,2.5rem)]">
        <div className="grid items-center gap-5 rounded-[2rem] border border-line bg-white p-5 shadow-lift sm:grid-cols-2 lg:grid-cols-[auto_1fr_1fr_auto] lg:gap-0 lg:px-8 lg:py-5">
          <p className="flex items-center gap-3 font-bold text-ink lg:pr-8">
            <span className="grid size-12 place-items-center rounded-full bg-brand-soft text-brand">
              <PhoneCall className="size-5" aria-hidden="true" />
            </span>
            Appointments &amp; enquiries
          </p>
          <a href={contact.careBookingPhoneHref} className="flex items-center gap-3 lg:border-l lg:border-line lg:px-8">
            <Phone className="size-5 text-accent-deep" aria-hidden="true" />
            <span>
              <span className="block text-sm text-muted">CARE appointment desk</span>
              <b className="whitespace-nowrap text-xl text-brand xl:text-2xl">{contact.careBookingPhone}</b>
            </span>
          </a>
          <a href={contact.phoneHref} className="flex items-center gap-3 lg:border-l lg:border-line lg:px-8">
            <Phone className="size-5 text-accent-deep" aria-hidden="true" />
            <span>
              <span className="block text-sm text-muted">Appointment line</span>
              <b className="whitespace-nowrap text-xl text-brand xl:text-2xl">{contact.phone}</b>
            </span>
          </a>
          <Link
            href="/contact#appointment"
            className="inline-flex items-center justify-center gap-2.5 rounded-full bg-linear-to-r from-brand to-accent-deep px-6 py-3.5 font-semibold text-white shadow-brand transition hover:brightness-110"
          >
            <CalendarCheck className="size-5" aria-hidden="true" />
            Book an appointment
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
