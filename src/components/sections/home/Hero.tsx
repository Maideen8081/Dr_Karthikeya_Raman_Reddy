import { Pause, Play } from "lucide-react";
import { heroContent } from "@/data/home";
import "./hero.css";

export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="relative isolate grid overflow-hidden bg-black text-white">
      <div className="hero-panel hero-single flex flex-col items-center justify-center px-gutter pt-20 text-center">
        <label className="absolute right-4 bottom-[calc(6*var(--hero-vw)+0.5rem)] grid size-10 cursor-pointer place-items-center rounded-full border border-white/50 bg-black/40 motion-reduce:hidden has-focus-visible:outline-2">
          <input type="checkbox" className="peer sr-only" aria-label="Pause background slideshow" />
          <Pause size={16} className="peer-checked:hidden" aria-hidden="true" />
          <Play size={16} className="hidden peer-checked:block" aria-hidden="true" />
        </label>
        <div className="hero-photos" aria-hidden="true" />
        <h1 id="hero-title" className="type-slide-title text-balance text-white">{heroContent.title}</h1>
        <p className="type-slide-location uppercase">{heroContent.location}</p>
        <p className="mt-5 max-w-[40rem] text-[clamp(1rem,0.9rem+0.4vw,1.25rem)] leading-relaxed text-balance text-on-ink">{heroContent.intro}</p>
      </div>
    </section>
  );
}
