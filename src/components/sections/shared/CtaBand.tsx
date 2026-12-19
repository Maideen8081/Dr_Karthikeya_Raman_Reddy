import { CalendarCheck, Phone } from "lucide-react";
import { siteConfig } from "@/config/site";
import { locations } from "@/data/locations";
import { ButtonLink } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { ParallaxBand } from "@/components/ui/ParallaxBand";
import { TractLine } from "@/components/ui/TractLine";

/** Closing booking prompt over a fixed photo of the consultation room. */
export function CtaBand({
  title = "Ready to talk about your symptoms?",
  body = `Book at ${locations.map((l) => l.name).join(" or ")}.`,
}: {
  title?: string;
  body?: string;
}) {
  return (
    <ParallaxBand image="/images/guides/consultation-room.webp" className="py-24 sm:py-28" aria-label="Book an appointment">
      <TractLine className="pointer-events-none absolute -right-6 -top-24 h-[34rem] text-accent/25" strokeWidth={16} />
      <div className="container-site relative flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
        <div className="max-w-xl">
          <Eyebrow light className="mb-4">Appointments</Eyebrow>
          <h2 className="type-h2 text-white">{title}</h2>
          <p className="mt-4 type-lead text-on-ink">{body}</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <ButtonLink
            href="/contact#appointment"
            size="lg"
            className="bg-accent text-ink shadow-none hover:bg-accent-hover"
            icon={<CalendarCheck className="size-5" aria-hidden="true" />}
          >
            Book appointment
          </ButtonLink>
          <ButtonLink
            href={siteConfig.contact.phoneHref}
            size="lg"
            variant="light"
            icon={<Phone className="size-5" aria-hidden="true" />}
          >
            {siteConfig.contact.phone}
          </ButtonLink>
        </div>
      </div>
    </ParallaxBand>
  );
}
