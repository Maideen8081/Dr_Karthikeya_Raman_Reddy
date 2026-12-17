import Image from "next/image";
import { MapPin } from "lucide-react";
import { siteConfig } from "@/config/site";
import { locations } from "@/data/locations";
import { AppointmentForm } from "@/components/forms/AppointmentForm";
import { LocationsExplorer } from "./LocationsExplorer";

/** Navy band with the hospital photo, an overlapping panel of hospital cards and map, then the appointment form. */
export function LocationsBooking() {
  const photo = locations.find((l) => l.image)?.image;

  return (
    <section id="appointment" className="scroll-mt-28 bg-white pb-[clamp(4.5rem,3rem+5vw,8rem)]" aria-labelledby="booking-title">
      <div className="relative isolate overflow-hidden bg-[#0e1547] pb-44 pt-[clamp(4.5rem,3rem+4vw,7rem)] text-white">
        {photo && (
          <div className="absolute inset-y-0 right-0 -z-10 w-full md:w-[58%]">
            <Image src={photo.src} alt="" fill sizes="(min-width: 768px) 58vw, 100vw" className="object-cover object-center" />
            <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(90deg,#0e1547_0%,rgb(14_21_71/0.85)_30%,rgb(14_21_71/0.35)_70%,rgb(14_21_71/0.2)_100%)]" />
          </div>
        )}
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[radial-gradient(60rem_30rem_at_0%_0%,rgb(26_204_191/0.14),transparent)]" />

        <div className="container-site">
          <p className="flex items-center gap-3 border-l-2 border-accent pl-4 text-xs font-bold uppercase tracking-[0.22em] text-white">
            <MapPin className="size-4.5 text-accent" aria-hidden="true" /> Hospital locations
          </p>
          <h2 id="booking-title" className="mt-6 type-h2 text-white">
            Where to{" "}
            <span className="relative inline-block whitespace-nowrap text-accent">
              see the doctor
              <svg
                aria-hidden="true"
                viewBox="0 0 300 16"
                preserveAspectRatio="none"
                className="absolute -bottom-3 left-0 h-3 w-full text-accent"
              >
                <path d="M4 12 C 80 2, 220 2, 296 9" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
              </svg>
            </span>
          </h2>
          <p className="mt-8 max-w-xl type-lead text-on-ink">
            Consult {siteConfig.name} at {locations.map((l) => l.shortName).join(" or ")}. Bring your previous reports,
            scans and medicine list to the consultation.
          </p>
        </div>
      </div>

      <div id="locations" className="container-site relative -mt-32 scroll-mt-28">
        <div className="rounded-[2.5rem] border border-line bg-white p-4 shadow-[0_40px_80px_-40px_rgb(14_21_71/0.45)] sm:p-7">
          <LocationsExplorer locations={locations} />
        </div>

        <div className="mt-14 grid gap-8 rounded-[2.5rem] border border-line bg-white p-6 shadow-lift sm:p-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14">
          <div>
            <h3 className="type-h3">Request an appointment</h3>
            <p className="mt-3 text-muted">Takes under a minute. We&apos;ll call you to confirm the time.</p>
            {locations[0]?.hoursNote && <p className="mt-6 text-[0.92rem] text-muted">{locations[0].hoursNote}</p>}
          </div>
          <AppointmentForm />
        </div>
      </div>
    </section>
  );
}
