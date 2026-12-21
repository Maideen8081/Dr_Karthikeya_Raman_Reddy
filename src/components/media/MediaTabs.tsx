"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";

export type MediaTab = {
  /** id of the section the tab scrolls to */
  id: string;
  /** First word(s) of the label, hidden visually on phones so every tab fits */
  prefix?: string;
  label: string;
  count?: number;
  icon: ReactNode;
};

/** Centred, floating pill of section links. The section being read is filled in brand blue. */
export function MediaTabs({ tabs }: { tabs: MediaTab[] }) {
  const navRef = useRef<HTMLElement>(null);
  const [active, setActive] = useState(tabs[0]?.id);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      // The current section is the last one whose top has reached the underside of the bar.
      const line = (navRef.current?.getBoundingClientRect().bottom ?? 0) + 8;
      const reached = tabs.filter(({ id }) => (document.getElementById(id)?.getBoundingClientRect().top ?? Infinity) <= line);
      setActive((reached.at(-1) ?? tabs[0])?.id);
    };
    const schedule = () => {
      frame ||= requestAnimationFrame(update);
    };
    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [tabs]);

  return (
    <nav ref={navRef} aria-label="Video categories" className="pointer-events-none sticky top-20 z-30 py-3">
      <div className="container-site flex justify-center">
        <ul className="pointer-events-auto flex max-w-full gap-1 overflow-x-auto rounded-full border border-line bg-white p-1 [scrollbar-width:none] sm:p-1.5 shadow-lift">
          {tabs.map(({ id, prefix, label, count, icon }) => {
            const current = active === id;
            return (
              <li key={id} className="shrink-0">
                <a
                  href={`#${id}`}
                  aria-current={current ? "location" : undefined}
                  className={cn(
                    "flex min-h-11 items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 text-[0.8125rem] font-semibold transition-colors duration-200 focus-visible:-outline-offset-3 focus-visible:rounded-full sm:gap-2 sm:px-5 sm:text-[0.95rem]",
                    current ? "bg-brand text-white focus-visible:outline-accent" : "text-ink-soft hover:bg-brand-soft hover:text-brand",
                  )}
                >
                  <span className="hidden sm:block" aria-hidden="true">
                    {icon}
                  </span>
                  <span>
                    {prefix && <span className="max-sm:sr-only">{prefix} </span>}
                    {label}
                  </span>
                  {count !== undefined && (
                    <span
                      className={cn(
                        "grid h-5.5 min-w-5.5 max-[22.5rem]:hidden place-items-center rounded-full px-1.5 text-[0.75rem] font-bold leading-none tabular-nums transition-colors duration-200",
                        current ? "bg-white text-brand" : "bg-brand-soft text-brand",
                      )}
                    >
                      {count}
                    </span>
                  )}
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </nav>
  );
}
