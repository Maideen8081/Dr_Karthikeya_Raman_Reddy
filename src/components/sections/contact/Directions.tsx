"use client";

import { useState } from "react";
import { ArrowUpRight, Navigation } from "lucide-react";
import type { Location } from "@/types";
import { hoursSummary } from "@/lib/hours";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { buttonClasses } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

/** "Get directions now": hospital pills switch the details on the left and the map on the right. */
export function Directions({ locations, intro }: { locations: Location[]; intro: string }) {
  const [activeId, setActiveId] = useState(locations[0]?.id);
  const active = locations.find((l) => l.id === activeId) ?? locations[0];
  if (!active) return null;

  const details = [
    { label: "Address", value: active.address },
    active.landmark ? { label: "Landmark", value: active.landmark } : null,
    {
      label: active.phoneLabel,
      value: (
        <a href={`tel:${active.phone.replace(/\s/g, "")}`} className="underline decoration-line underline-offset-4 hover:decoration-brand">
          {active.phone}
        </a>
      ),
    },
    {
      label: "Consultation hours",
      value: (
        <>
          {hoursSummary(active.hours).map((line) => (
            <span key={line} className="block">
              {line}
            </span>
          ))}
          <span className="mt-1 block text-[0.9rem] font-normal text-muted">{active.hoursNote}</span>
        </>
      ),
    },
  ].filter((d) => d !== null);

  return (
    <section id="locations" className="scroll-mt-28 bg-white pb-[clamp(4.5rem,3rem+5vw,8rem)]" aria-labelledby="directions-title">
      <div className="container-site">
        <div className="mx-auto max-w-2xl text-center">
          <Eyebrow>Directions</Eyebrow>
          <h2 id="directions-title" className="type-h2 mt-4">
            Get <em className="text-accent-deep">directions</em> now
          </h2>
          <p className="type-lead mt-5">{intro}</p>
        </div>

        <div className="mt-12 grid overflow-hidden rounded-[2rem] border border-line bg-white shadow-lift lg:grid-cols-[0.9fr_1.1fr]">
          <div className="p-6 sm:p-10">
            <div className="flex flex-wrap gap-2" role="group" aria-label="Choose a hospital">
              {locations.map((l) => (
                <button
                  key={l.id}
                  type="button"
                  onClick={() => setActiveId(l.id)}
                  aria-pressed={l.id === active.id}
                  className={cn(
                    "rounded-full px-5 py-2.5 text-[0.95rem] font-semibold transition-colors",
                    l.id === active.id ? "bg-brand text-white shadow-brand" : "border border-line bg-white text-ink hover:border-brand/40",
                  )}
                >
                  {l.shortName}
                </button>
              ))}
            </div>

            <dl className="mt-8 grid gap-6" aria-live="polite">
              {details.map((d) => (
                <div key={d.label}>
                  <dt className="text-xs font-bold uppercase tracking-[0.16em] text-accent-deep">{d.label}</dt>
                  <dd className="mt-1.5 font-semibold leading-relaxed text-ink">{d.value}</dd>
                </div>
              ))}
            </dl>

            <a href={active.mapsUrl} target="_blank" rel="noopener noreferrer" className={buttonClasses({ size: "lg", className: "mt-9" })}>
              <Navigation className="size-4.5" aria-hidden="true" />
              Open in Google Maps
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          </div>

          <div className="relative min-h-[22rem] bg-brand-soft lg:min-h-full">
            <iframe
              key={active.id}
              title={`Map showing ${active.name}`}
              src={`https://www.google.com/maps?q=${encodeURIComponent(active.mapEmbedQuery)}&output=embed`}
              className="absolute inset-0 size-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
            <a
              href={active.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="absolute left-4 top-4 flex items-center gap-1.5 rounded-full bg-navy px-4 py-2 text-sm font-semibold text-white shadow-lift hover:bg-brand"
            >
              Open in Maps
              <ArrowUpRight className="size-4" aria-hidden="true" />
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
