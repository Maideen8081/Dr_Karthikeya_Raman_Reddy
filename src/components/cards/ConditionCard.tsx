import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Condition } from "@/types";

export function ConditionCard({ condition }: { condition: Condition }) {
  return (
    <Link
      href={`/conditions/${condition.slug}`}
      className="group flex h-full flex-col overflow-hidden rounded-[var(--radius-card)] border border-line bg-white transition-[border-color,box-shadow] duration-300 hover:border-accent/40 hover:shadow-lift"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-white">
        <Image
          src={condition.image.src}
          alt={condition.image.alt}
          fill
          sizes="(min-width: 1024px) 24vw, (min-width: 640px) 45vw, 92vw"
          className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
        />
        <span className="absolute left-3 top-3 rounded-full bg-white/90 px-3 py-1 text-[0.8rem] font-semibold text-ink backdrop-blur">
          {condition.group}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-display text-[1.2rem] font-semibold leading-snug tracking-tight">{condition.shortName}</h3>
        <p className="mt-2 line-clamp-3 text-[0.93rem] text-muted">{condition.summary}</p>
        <span className="mt-auto flex items-center gap-1.5 pt-5 text-[0.92rem] font-semibold text-accent-deep">
          Read about this condition
          <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
        </span>
      </div>
    </Link>
  );
}
