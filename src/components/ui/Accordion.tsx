import { Plus } from "lucide-react";
import type { Faq } from "@/types";

/** FAQ list built on <details>, so it works without JavaScript and is keyboard accessible. */
export function Accordion({ items }: { items: Faq[] }) {
  return (
    <div className="divide-y divide-line border-y border-line">
      {items.map((item) => (
        <details key={item.q} className="group">
          <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-5 text-left font-display text-[1.15rem] font-semibold tracking-tight [&::-webkit-details-marker]:hidden">
            {item.q}
            <span className="mt-0.5 grid size-8 shrink-0 place-items-center rounded-full bg-brand-soft text-accent-deep transition-transform duration-300 group-open:rotate-45">
              <Plus className="size-4" aria-hidden="true" />
            </span>
          </summary>
          <p className="max-w-[68ch] pb-6 pr-14 text-ink-soft">{item.a}</p>
        </details>
      ))}
    </div>
  );
}
