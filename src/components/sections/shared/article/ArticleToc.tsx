"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

/** "In this article" list for the sidebar. Highlights the section that is currently being read. */
export function ArticleToc({ items }: { items: { id: string; title: string }[] }) {
  const [active, setActive] = useState(items[0]?.id);

  useEffect(() => {
    const targets = items.map((i) => document.getElementById(i.id)).filter((el): el is HTMLElement => el !== null);
    if (!targets.length) return;
    let frame = 0;
    // The active section is the last one whose top has passed the upper third of the screen (the first one before that).
    const update = () => {
      frame = 0;
      const line = window.innerHeight * 0.3;
      const current = targets.filter((t) => t.getBoundingClientRect().top <= line).at(-1) ?? targets[0];
      setActive(current.id);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(frame);
    };
  }, [items]);

  return (
    <nav aria-label="In this article">
      <p className="text-[0.8rem] font-bold uppercase tracking-[0.18em] text-muted">In this article</p>
      <ol className="relative mt-5 grid gap-1 before:absolute before:bottom-4 before:left-[0.9rem] before:top-4 before:w-px before:bg-line">
        {items.map((item, i) => {
          const isActive = item.id === active;
          return (
            <li key={item.id} className="relative">
              <a
                href={`#${item.id}`}
                aria-current={isActive ? "location" : undefined}
                className={cn(
                  "flex items-center gap-3.5 rounded-lg py-2 pr-2 text-[0.95rem] transition-colors",
                  isActive ? "font-semibold text-ink" : "text-muted hover:text-ink",
                )}
              >
                <span
                  className={cn(
                    "relative grid size-[1.8rem] shrink-0 place-items-center rounded-full border text-[0.7rem] font-bold tabular-nums transition-colors",
                    isActive ? "border-brand bg-brand text-white" : "border-line bg-white text-muted",
                  )}
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                {item.title}
              </a>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
