import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Clock } from "lucide-react";
import type { Guide } from "@/types";
import { guideReadMinutes } from "@/data/media";

/** A guide with its image, subject, reading time and summary, linking to the full guide. */
/** `compact` is the smaller card for the three-across "Keep reading" row. */
export function GuideCard({ guide, sizes, compact = false }: { guide: Guide; sizes: string; compact?: boolean }) {
  return (
    <Link
      href={`/patient-education/${guide.slug}`}
      className="group flex h-full flex-col overflow-hidden rounded-[var(--radius-media)] border border-line bg-white shadow-lift transition-shadow duration-300 hover:shadow-brand"
    >
      <span className="relative block aspect-[16/9] overflow-hidden bg-brand-soft">
        <Image
          src={guide.image.src}
          alt={guide.image.alt}
          fill
          sizes={sizes}
          className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
        />
      </span>
      <span className={compact ? "flex flex-1 flex-col p-6" : "flex flex-1 flex-col p-6 sm:p-8"}>
        <span className="flex flex-wrap items-center gap-x-4 gap-y-2 text-[0.85rem]">
          <span className="rounded-full bg-brand-soft px-3 py-1 font-bold uppercase tracking-[0.1em] text-accent-deep">
            {guide.category}
          </span>
          <span className="inline-flex items-center gap-1.5 text-muted">
            <Clock className="size-4" aria-hidden="true" /> {guideReadMinutes(guide)} min read
          </span>
        </span>
        <span className={`mt-4 block font-display ${compact ? "text-[1.25rem]" : "text-[clamp(1.3rem,1.1rem+0.6vw,1.65rem)]"} font-bold leading-snug tracking-tight text-ink group-hover:text-brand`}>
          {guide.title}
        </span>
        <span className="mt-3 block max-w-[58ch] text-muted">{guide.excerpt}</span>
        <span className={`mt-auto inline-flex items-center gap-2 ${compact ? "pt-5" : "pt-7"} font-semibold text-brand`}>
          Read the guide
          <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
        </span>
      </span>
    </Link>
  );
}
