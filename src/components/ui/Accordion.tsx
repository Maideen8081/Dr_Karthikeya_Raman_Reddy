import { Plus } from "lucide-react";
import type { Faq } from "@/types";
import { cn } from "@/lib/utils";

/** FAQ list built on <details>, so it works without JavaScript and is keyboard accessible. `cards` puts each item in its own bordered card. */
export function Accordion({ items, variant = "lines" }: { items: Faq[]; variant?: "lines" | "cards" }) {
  const cards = variant === "cards";
  return (
    <div className={cards ? "grid gap-3" : "divide-y divide-line border-y border-line"}>
      {items.map((item) => (
        <details
          key={item.q}
          className={cn(
            "group",
            cards && "rounded-[1.25rem] border border-line bg-white px-6 transition-[border-color,box-shadow] open:border-brand/30 open:shadow-lift",
          )}
        >
          <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-5 text-left font-display text-[1.15rem] font-semibold tracking-tight [&::-webkit-details-marker]:hidden">
            {item.q}
            <span className="mt-0.5 grid size-8 shrink-0 place-items-center rounded-full bg-brand-soft text-accent-deep transition-[transform,background-color,color] duration-300 group-open:rotate-45 group-open:bg-brand group-open:text-white">
              <Plus className="size-4" aria-hidden="true" />
            </span>
          </summary>
          <p className="max-w-[68ch] pb-6 pr-14 text-ink-soft">{item.a}</p>
        </details>
      ))}
    </div>
  );
}
