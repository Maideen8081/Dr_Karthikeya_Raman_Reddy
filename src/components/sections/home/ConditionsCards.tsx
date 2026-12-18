import Image from "next/image";
import { Droplet, Flame, MoveVertical, Waves, Waypoints, type LucideIcon } from "lucide-react";
import type { Condition } from "@/types";

export type ConditionCard = {
  slug: string;
  name: string;
  group: Condition["group"];
  image: string;
  inset: string;
  points: string[];
};

const groupIcons: Record<Condition["group"], LucideIcon> = {
  Digestive: Flame,
  Liver: Droplet,
  "Pancreas & bile duct": Waypoints,
  "Swallowing & motility": MoveVertical,
  Bowel: Waves,
};

/** Condition cards, no links (each condition has its own page in the menu): four cards a row on wide screens, two on tablets, one on phones. A short last row is centred. */
export function ConditionsCards({ items }: { items: ConditionCard[] }) {
  return (
    <ul className="mt-12 flex flex-wrap justify-center gap-[30px]">
      {items.map((c) => {
        const Icon = groupIcons[c.group];
        return (
          <li key={c.slug} className="flex w-full sm:w-[calc((100%-30px)/2)] xl:w-[calc((100%-90px)/4)]">
            <article className="flex w-full flex-col overflow-hidden rounded-2xl border-b-[3px] border-brand bg-white shadow-[0_20px_45px_-26px_rgb(25_34_115/0.4)]">
              {/* Container query units keep the overlay title inside the photo at every card width */}
              <span className="@container relative block aspect-[5/4] overflow-hidden">
                <Image
                  src={c.image}
                  alt=""
                  fill
                  sizes="(min-width: 1280px) 22vw, (min-width: 640px) 46vw, 92vw"
                  className="object-cover"
                />
                <span
                  aria-hidden="true"
                  className="absolute inset-0 bg-[linear-gradient(90deg,rgb(25_34_115/0.92)_0%,rgb(25_34_115/0.6)_50%,rgb(25_34_115/0.1)_85%)]"
                />
                <span className="absolute right-[6cqw] top-[6cqw] aspect-square w-[36%] overflow-hidden rounded-full border-4 border-white bg-white shadow-lift ring-4 ring-accent/80">
                  <Image src={c.inset} alt="" fill sizes="140px" className="object-cover" />
                </span>
                <span
                  aria-hidden="true"
                  className="absolute bottom-[7cqw] left-[7cqw] max-w-[78%] font-sans text-[clamp(1.05rem,8cqw,2rem)] font-extrabold uppercase leading-[1.02] tracking-[-0.01em] text-white [text-shadow:0_2px_12px_rgb(0_0_0/0.35)]"
                >
                  {c.name}
                </span>
              </span>

              <span className="flex flex-1 flex-col p-7">
                <span className="flex items-center gap-4">
                  <span className="grid size-11 shrink-0 place-items-center rounded-lg border-2 border-brand/25 text-brand">
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <h3 className="font-sans text-[1.15rem] font-semibold leading-snug text-ink">{c.name}</h3>
                </span>

                <ul className="mt-5 space-y-2.5">
                  {c.points.map((p) => (
                    <li key={p} className="flex gap-3 text-[0.95rem] leading-snug text-ink-soft">
                      <span aria-hidden="true" className="mt-2 size-1.5 shrink-0 rounded-full bg-accent" />
                      {p}
                    </li>
                  ))}
                </ul>

              </span>
            </article>
          </li>
        );
      })}
    </ul>
  );
}
