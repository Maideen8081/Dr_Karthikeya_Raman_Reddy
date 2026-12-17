import Image from "next/image";
import type { ReactNode } from "react";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { TractLine } from "@/components/ui/TractLine";
import { JsonLd, breadcrumbSchema } from "@/lib/jsonld";

/** Hero for inner pages: breadcrumbs, title, intro and an optional image. */
export function PageHero({
  title,
  intro,
  breadcrumbs,
  image,
  children,
}: {
  title: string;
  intro?: ReactNode;
  breadcrumbs: { name: string; path: string }[];
  image?: { src: string; alt: string };
  children?: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden border-b border-line bg-white">
      <TractLine className="pointer-events-none absolute -left-36 top-0 h-[28rem] text-brand-soft-strong/60" strokeWidth={12} />
      <div className={`container-site relative grid items-center gap-10 py-14 lg:py-20 ${image ? "lg:grid-cols-[1.15fr_0.85fr]" : ""}`}>
        <div className="max-w-3xl">
          <Breadcrumbs items={breadcrumbs} />
          <h1 className="mt-6 font-display text-[clamp(2.3rem,1.5rem+3vw,4rem)] font-bold leading-[1.02] tracking-[-0.03em]">
            {title}
          </h1>
          {intro && <div className="type-lead mt-6 max-w-2xl">{intro}</div>}
          {children && <div className="mt-8">{children}</div>}
        </div>
        {image && (
          <div className="relative aspect-[4/3] overflow-hidden rounded-[var(--radius-media)] bg-white">
            <Image src={image.src} alt={image.alt} fill priority sizes="(min-width: 1024px) 36vw, 92vw" className="object-cover" />
          </div>
        )}
      </div>
      <JsonLd data={breadcrumbSchema(breadcrumbs)} />
    </section>
  );
}
