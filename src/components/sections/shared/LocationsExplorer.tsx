"use client";

import Image from "next/image";
import { useState } from "react";
import { ArrowUpRight, Building2, Clock, MapPin, Navigation, Phone } from "lucide-react";
import type { Location } from "@/types";
import { cn } from "@/lib/utils";

/** Hospital cards on the left choose which hospital the map on the right shows. */
export function LocationsExplorer({ locations }: { locations: Location[] }) {
  const [activeId, setActiveId] = useState(locations[0]?.id);
  const active = locations.find((l) => l.id === activeId) ?? locations[0];
  if (!active) return null;

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_1.15fr] lg:gap-8">
      <ul className="grid content-start gap-5" aria-label="Hospitals">
        {locations.map((l) => {
          const selected = l.id === active.id;
          const open = l.hours.filter((h) => h.time !== "Closed");
          const hoursLine =
            open.length > 2
              ? `${open[0].day} to ${open[open.length - 1].day}, ${open[0].time}`
              : open.map((h) => `${h.day} ${h.time}`).join(" · ");
          return (
            <li key={l.id}>
              <article
                className={cn(
                  "relative flex flex-col gap-5 overflow-hidden rounded-[1.75rem] border p-4 transition-[border-color,background-color,box-shadow] sm:flex-row sm:items-center",
                  selected
                    ? "border-brand/30 bg-brand-soft shadow-[0_18px_40px_-24px_rgb(25_34_115/0.55)]"
                    : "border-line bg-white hover:border-brand/25",
                )}
              >
                {selected && (
                  <span aria-hidden="true" className="absolute inset-y-0 left-0 w-1.5 bg-linear-to-b from-brand to-accent-deep" />
                )}
                <span className="relative block aspect-[4/3] w-full shrink-0 overflow-hidden rounded-2xl sm:aspect-[4/5] sm:w-36">
                  {l.image ? (
                    <Image src={l.image.src} alt={l.image.alt} fill sizes="(min-width: 640px) 144px, 90vw" className="object-cover" />
                  ) : (
                    <span className="grid size-full place-items-center bg-linear-to-br from-brand to-accent-deep text-white">
                      <Building2 className="size-10" aria-hidden="true" />
                    </span>
                  )}
                </span>

                <div className="min-w-0 flex-1 pr-1">
                  <h3 className="flex flex-wrap items-center gap-x-3 gap-y-1.5 font-display text-[1.35rem] font-semibold leading-tight text-ink">
                    {/* The whole card selects the map; the button covers it so the inner links stay clickable above it. */}
                    <button
                      type="button"
                      onClick={() => setActiveId(l.id)}
                      aria-pressed={selected}
                      className="text-left after:absolute after:inset-0 after:content-[''] focus-visible:outline-none focus-visible:after:rounded-[1.75rem] focus-visible:after:ring-2 focus-visible:after:ring-brand"
                    >
                      {l.name}
                    </button>
                    {l.badge && (
                      <span className="rounded-full bg-white px-2.5 py-0.5 font-sans text-xs font-bold text-accent-deep ring-1 ring-accent-deep/20">
                        {l.badge}
                      </span>
                    )}
                  </h3>
                  <p className="mt-3 flex gap-2.5 text-[0.93rem] text-ink-soft">
                    <MapPin className="mt-0.5 size-4 shrink-0 text-accent-deep" aria-hidden="true" />
                    <span>
                      {l.address}
                      {l.landmark && <span className="block text-muted">{l.landmark}</span>}
                    </span>
                  </p>
                  {hoursLine && (
                    <p className="mt-2 flex gap-2.5 text-[0.9rem] text-muted">
                      <Clock className="mt-0.5 size-4 shrink-0 text-accent-deep" aria-hidden="true" />
                      {hoursLine}
                    </p>
                  )}
                  <div className="relative z-10 mt-3 flex flex-wrap gap-x-5 gap-y-2 text-[0.9rem]">
                    <a href={`tel:${l.phone.replace(/\s/g, "")}`} className="flex items-center gap-2 font-semibold text-brand hover:underline">
                      <Phone className="size-4" aria-hidden="true" /> {l.phone}
                    </a>
                    <a href={l.mapsUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 font-semibold text-ink hover:text-brand">
                      <Navigation className="size-4" aria-hidden="true" /> Get directions
                      <span className="sr-only">(opens Google Maps)</span>
                    </a>
                  </div>
                </div>
              </article>
            </li>
          );
        })}
      </ul>

      <div className="relative min-h-[24rem] overflow-hidden rounded-[1.75rem] border border-line bg-brand-soft lg:min-h-full">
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
          className="absolute left-4 top-4 flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-brand shadow-[0_10px_24px_-12px_rgb(15_23_42/0.5)] hover:bg-brand-soft"
        >
          <MapPin className="size-4 text-accent-deep" aria-hidden="true" />
          Open in Google Maps
          <ArrowUpRight className="size-4" aria-hidden="true" />
          <span className="sr-only">(opens in a new tab)</span>
        </a>
        <div className="absolute bottom-4 right-4 flex flex-wrap justify-end gap-2" role="group" aria-label="Show on map">
          {locations.map((l) => (
            <button
              key={l.id}
              type="button"
              onClick={() => setActiveId(l.id)}
              aria-pressed={l.id === active.id}
              className={cn(
                "rounded-full px-4 py-2 text-sm font-semibold shadow-[0_10px_24px_-12px_rgb(15_23_42/0.5)] transition-colors",
                l.id === active.id ? "bg-linear-to-r from-brand to-accent-deep text-white" : "bg-white text-ink hover:bg-brand-soft",
              )}
            >
              {l.shortName}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
