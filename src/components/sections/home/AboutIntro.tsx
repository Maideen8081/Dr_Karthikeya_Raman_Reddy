"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { aboutSlides } from "@/data/doctor";
import { cn } from "@/lib/utils";
import { ButtonLink } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";

/** Time each slide stays on screen before the next one fades in. */
const SLIDE_MS = 7000;

/**
 * About slider: photo on the left, heading and paragraphs on the right, dots below.
 * Slides share one grid cell, so the section keeps the height of the tallest slide.
 */
export function AboutIntro() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  // Auto-advance, paused while hovered or focused, and off for people who prefer reduced motion.
  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setTimeout(() => setActive((i) => (i + 1) % aboutSlides.length), SLIDE_MS);
    return () => window.clearTimeout(id);
  }, [active, paused]);

  return (
    <section
      // Less bottom padding: Our specialities follows directly.
      className="bg-white pb-10 pt-[clamp(4.5rem,3rem+5vw,8rem)] lg:pb-12"
      aria-labelledby="about-title"
      aria-roledescription="carousel"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setPaused(false);
      }}
    >
      <h2 id="about-title" className="sr-only">About the doctor</h2>
      <div className="mx-auto grid w-full max-w-[95rem] px-[clamp(1.25rem,4vw,2.5rem)]">
        {aboutSlides.map((slide, i) => {
          const on = i === active;
          return (
            <div
              key={slide.id}
              role="group"
              aria-roledescription="slide"
              aria-label={`${i + 1} of ${aboutSlides.length}: ${slide.kicker}`}
              aria-hidden={!on}
              inert={!on}
              className={cn(
                "col-start-1 row-start-1 grid items-center gap-10 transition-opacity duration-700 lg:gap-16",
                i % 2 === 1 ? "lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]" : "lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]",
                on ? "opacity-100" : "pointer-events-none opacity-0",
              )}
            >
              <div className={cn(
                // Height is capped by the viewport so the whole slide fits on a laptop screen.
                "relative aspect-[4/3] overflow-hidden rounded-[var(--radius-media)] bg-linear-to-b from-brand-soft to-brand-soft-strong lg:aspect-auto lg:h-[min(66svh,36rem)]",
                // Alternate sides on desktop: image left, then right, then left.
                i % 2 === 1 && "lg:order-last",
              )}>
                <Image
                  src={slide.image.src}
                  alt={slide.image.alt}
                  fill
                  sizes="(min-width: 1024px) 40vw, 92vw"
                  className={slide.image.fit === "contain" ? "object-contain pt-6" : "object-cover"}
                  style={{ objectPosition: slide.image.position ?? "50% 50%" }}
                />
              </div>

              <div>
                <Eyebrow className="mb-4">{slide.kicker}</Eyebrow>
                <h3 className="type-h2 text-balance text-brand">{slide.title}</h3>
                {slide.role && <p className="mt-3 text-lg font-semibold text-accent-deep">{slide.role}</p>}
                <div className="mt-6 space-y-5 text-[clamp(1rem,0.92rem+0.3vw,1.2rem)] leading-[1.75] text-ink-soft">
                  {slide.paragraphs.map((p) => (
                    <p key={p.slice(0, 24)}>{p}</p>
                  ))}
                </div>
                <ButtonLink href="/about" variant="outline" className="mt-9">
                  Read the doctor&apos;s profile
                </ButtonLink>
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-10 flex justify-center gap-3">
        {aboutSlides.map((slide, i) => (
          <button
            key={slide.id}
            type="button"
            aria-label={`Show slide ${i + 1}: ${slide.kicker}`}
            aria-current={i === active}
            onClick={() => setActive(i)}
            className={cn(
              "size-4 rounded-full transition-colors",
              i === active ? "bg-accent-deep" : "bg-accent/40 hover:bg-accent/70",
            )}
          />
        ))}
      </div>
    </section>
  );
}
