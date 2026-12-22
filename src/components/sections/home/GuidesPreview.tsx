import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Clock } from "lucide-react";
import { guideReadMinutes, guides } from "@/data/media";
import { cn } from "@/lib/utils";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/Button";
import { ParallaxBand } from "@/components/ui/ParallaxBand";

/** Home-page preview of the patient guides over a fixed gastro photo: the first guide large, the rest as a reading list. */
export function GuidesPreview() {
  const [featured, ...rest] = guides;
  if (!featured) return null;

  return (
    <ParallaxBand image="/images/guides/patient-education.webp" position="center" overlay="none"
      // The photo is dark navy behind the text, so it needs no wash. Keeps the earlier teal accents.
      className="section-y [--color-accent:#1accbf] [--color-accent-hover:#43d5cb] [--color-accent-deep:#0b7e76] [--color-brand:#2a2e34] [--color-ink:#16181c] [--color-on-ink:#eceef0] [--color-on-ink-muted:#c4c9cf]" aria-labelledby="guides-preview-title">
      <div className="container-site">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            id="guides-preview-title"
            tone="light"
            kicker="Patient education"
            title="Patient guides"
            intro="Plain-language guides on your first consultation, endoscopy tests and fatty liver care, checked against NHS and NIDDK patient information."
          />
          <ButtonLink href="/patient-education" variant="light" className="shrink-0">
            All patient guides
          </ButtonLink>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-[1.15fr_1fr] lg:gap-12">
          <Link
            href={`/patient-education/${featured.slug}`}
            className="group flex flex-col overflow-hidden rounded-[var(--radius-media)] bg-white shadow-[0_30px_60px_-30px_rgb(0_0_0/0.8)]"
          >
            <span className="relative block aspect-[16/10] overflow-hidden">
              <Image
                src={featured.image.src}
                alt={featured.image.alt}
                fill
                sizes="(min-width: 1024px) 44vw, 92vw"
                className="object-cover object-[50%_32%] transition-transform duration-700 group-hover:scale-[1.03]"
              />
            </span>
            <span className="flex flex-1 flex-col p-7 sm:p-9">
              <ReadTime minutes={guideReadMinutes(featured)} />
              <span className="mt-3 block font-display text-[clamp(1.4rem,1.1rem+0.9vw,1.9rem)] font-bold leading-snug text-ink group-hover:text-brand">
                {featured.title}
              </span>
              <span className="mt-3 block max-w-[56ch] text-muted">{featured.excerpt}</span>
            </span>
          </Link>

          <ul className="flex flex-col divide-y divide-white/15 border-y border-white/15">
            {rest.map((g) => (
              <li key={g.slug} className="flex-1">
                <Link href={`/patient-education/${g.slug}`} className="group flex h-full items-center gap-5 py-6">
                  <span className="relative size-24 shrink-0 overflow-hidden rounded-2xl border border-white/20 bg-white sm:size-28">
                    <Image src={g.image.src} alt="" fill sizes="112px" className="object-cover transition-transform duration-700 group-hover:scale-[1.05]" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <ReadTime minutes={guideReadMinutes(g)} light />
                    <span className="mt-1.5 block font-display text-[1.18rem] font-bold leading-snug text-white group-hover:text-accent">
                      {g.title}
                    </span>
                    <span className="mt-1 line-clamp-2 block text-[0.93rem] text-on-ink-muted">{g.excerpt}</span>
                  </span>
                  <span className="hidden size-10 shrink-0 place-items-center rounded-full border border-white/25 text-white transition-colors group-hover:border-accent group-hover:bg-accent group-hover:text-ink sm:grid">
                    <ArrowUpRight className="size-4.5" aria-hidden="true" />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </ParallaxBand>
  );
}

function ReadTime({ minutes, light = false }: { minutes: number; light?: boolean }) {
  return (
    <span className={cn("flex items-center gap-2 text-[0.86rem]", light ? "text-on-ink-muted" : "text-muted")}>
      <Clock className={cn("size-4", light ? "text-accent" : "text-accent-deep")} aria-hidden="true" /> {minutes} minute read
    </span>
  );
}
