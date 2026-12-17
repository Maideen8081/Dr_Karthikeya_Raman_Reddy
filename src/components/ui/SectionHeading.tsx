import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Eyebrow } from "@/components/ui/Eyebrow";

/** Heading block for a section. `kicker` is optional and only used where it adds information. */
export function SectionHeading({
  kicker,
  title,
  intro,
  align = "left",
  tone = "dark",
  className,
  id,
}: {
  kicker?: string;
  title: ReactNode;
  intro?: ReactNode;
  align?: "left" | "center";
  tone?: "dark" | "light";
  className?: string;
  id?: string;
}) {
  return (
    <div className={cn("max-w-2xl", align === "center" && "mx-auto text-center", className)}>
      {kicker && (
        <Eyebrow light={tone === "light"} className="mb-4">
          {kicker}
        </Eyebrow>
      )}
      <h2 id={id} className={cn("type-h2", tone === "light" && "text-white")}>
        {title}
      </h2>
      {intro && <p className={cn("mt-5 type-lead", tone === "light" && "text-on-ink-muted")}>{intro}</p>}
    </div>
  );
}
