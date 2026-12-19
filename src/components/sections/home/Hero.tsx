import { CalendarCheck } from "lucide-react";
import { heroContent } from "@/data/home";
import { ButtonLink } from "@/components/ui/Button";
import "./hero.css";

/**
 * Home hero: heading, one line of introduction and a single call to action, from the doctor's website brief.
 * Name, phone and locations are already in the header, so they are not repeated here.
 */
export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="relative isolate grid overflow-hidden bg-navy text-white">
      <div className="hero-panel mosaic-slide hero-single flex flex-col items-center justify-center px-gutter pt-20 text-center">
        <h1 id="hero-title" className="type-slide-title text-white">{heroContent.title}</h1>
        <p className="type-slide-location uppercase">{heroContent.location}</p>
        <p className="mt-5 max-w-[40rem] text-[clamp(1rem,0.9rem+0.4vw,1.25rem)] leading-relaxed text-on-ink">{heroContent.intro}</p>
        <ButtonLink
          href="/contact#appointment"
          size="lg"
          variant="light"
          className="mt-8"
          icon={<CalendarCheck className="size-5" aria-hidden="true" />}
        >
          Request an Appointment
        </ButtonLink>
      </div>
    </section>
  );
}
