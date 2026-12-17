import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/** Section label: capitals between two short accent-blue lines, as in the symptom guide. */
export function Eyebrow({ children, light = false, className }: { children: ReactNode; light?: boolean; className?: string }) {
  return (
    <p
      className={cn(
        "inline-flex items-center gap-[1em] text-[clamp(0.85rem,1.24vw,1.3rem)] font-extrabold uppercase tracking-[0.13em]",
        "before:h-0.5 before:w-[3.5em] before:bg-accent after:h-0.5 after:w-[3.5em] after:bg-accent",
        light ? "text-white" : "text-brand",
        className,
      )}
    >
      {children}
    </p>
  );
}
