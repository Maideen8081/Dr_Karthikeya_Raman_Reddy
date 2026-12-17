"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CalendarCheck, CircleUserRound, ChevronLeft, ChevronRight, GraduationCap } from "lucide-react";
import { siteConfig } from "@/config/site";
import { CareIcon } from "./CareIcon";
import { careAreas, homeHero, endoscopySlide } from "@/data/home";
import "./hero.css";

/** Time each slide stays on screen before the next one fades in. */
const SLIDE_MS = 6000;

const titles = [homeHero.name, endoscopySlide.title];

export function Hero() {
  const [slide, setSlide] = useState(0);
  const [paused, setPaused] = useState(false);
  const move = (step: number) => setSlide(current => (current + step + titles.length) % titles.length);

  // Auto-advance, paused while hovered or focused, and off for people who prefer reduced motion.
  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setTimeout(() => move(1), SLIDE_MS);
    return () => window.clearTimeout(id);
  }, [slide, paused]);

  return (
    <section
      aria-label="Practice highlights"
      aria-roledescription="carousel"
      className="relative isolate grid overflow-hidden bg-navy text-white"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setPaused(false);
      }}
    >
      <div className="hero-panel gastro-hero relative isolate overflow-hidden" inert={slide !== 0} aria-hidden={slide !== 0}>
        <div className="hero-anatomy" aria-hidden="true"></div>
        <div className="hero-badges">
          {careAreas.map(({badge}, index) => badge && (
            <div key={badge}><CareIcon index={index} /><span>{badge}</span></div>
          ))}
        </div>
        <DigestiveCare />
      </div>
      <div className="hero-panel mosaic-slide flex flex-col items-center justify-center px-5 py-20 text-center"
        inert={slide !== 1} aria-hidden={slide !== 1}>
        <h2 className="type-slide-title text-white">
          <span className="block font-light">{endoscopySlide.intro}</span>
          {endoscopySlide.title}
        </h2>
        <p className="type-slide-location uppercase">{endoscopySlide.location}</p>
        <div className="mt-6 w-full max-w-[522px] slide-experience rounded-lg border px-3 py-2 text-white">
          <p className="type-slide-highlight">{endoscopySlide.highlight}</p>
          <p className="font-medium">{endoscopySlide.caption}</p>
        </div>
        <Link href="/procedures" className="mt-5 py-1 hover:underline">Know More &gt;&gt;</Link>
      </div>
      <span className="sr-only" aria-live={paused ? "polite" : "off"}>
        {slide + 1} of {titles.length}: {titles[slide]}
      </span>
      {[ChevronLeft, ChevronRight].map((Icon, index) => (
        <button key={index} type="button" aria-label={index ? "Next slide" : "Previous slide"}
          onClick={() => move(index ? 1 : -1)} className="hero-arrow">
          <Icon size={30} strokeWidth={1.25} aria-hidden="true" />
        </button>
      ))}
    </section>
  );
}

function DigestiveCare() {
  return (
    <>
      <div className="hero-copy mx-auto flex w-[92%] max-w-[1530px] items-center pt-10 lg:min-h-[593px] lg:pt-20 lg:pb-24">
        <div className="lg:w-[54%]">
          <p className="type-hero-kicker text-accent">{homeHero.kicker}</p>
          <h1 id="hero-title" className="type-hero mt-3 text-white">{homeHero.name}</h1>
          <p className="type-hero-role mt-4 text-white">
            {homeHero.designation}
            <span className="block text-on-ink">{homeHero.subDesignation}</span>
          </p>
          <p className="mt-5 inline-flex items-center gap-2.5 rounded-full border border-accent/40 bg-white/5 px-4 py-2 text-[0.95rem] font-semibold text-white sm:text-base">
            <GraduationCap aria-hidden="true" className="size-5 shrink-0 text-accent" />
            {homeHero.qualifications}
          </p>
          <div className="mt-8 flex flex-wrap gap-2.5 text-sm font-medium sm:text-base lg:mt-10">
            <Link href="/contact#appointment" className="rounded-full border border-accent px-3 py-3 sm:px-7">
              <CalendarCheck /> Book an Appointment
            </Link>
            <Link href="/about" className="rounded-full border border-accent px-3 py-3 hover:bg-white/10 sm:px-7">
              <CircleUserRound /> View Doctor Profile <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </div>
      <Image src={siteConfig.doctor.headerPhoto} alt={siteConfig.name} width={1536} height={1024}
        priority quality={90} sizes="(min-width: 1024px) 30vw, 70vw"
        className="relative mt-4 aspect-[880/1024] h-auto w-[70%] max-w-[540px] object-cover object-left contrast-[1.045] lg:absolute lg:bottom-[clamp(-56px,calc(540px_-_35vw),0px)] lg:left-[66%] lg:mt-0 lg:w-[30%] lg:-translate-x-1/2" />
    </>
  );
}
