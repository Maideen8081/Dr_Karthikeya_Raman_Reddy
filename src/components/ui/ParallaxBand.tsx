import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * Full-width band with a fixed background photo that stays still while the page scrolls over it,
 * under a navy wash so white text stays readable.
 * The photo is pinned on md and up only: iOS Safari and most phone browsers ignore background-attachment: fixed.
 */
export function ParallaxBand({
  image,
  position = "center",
  overlay = "strong",
  className,
  children,
  ...rest
}: {
  image: string;
  position?: string;
  /** "soft" lets more of the photo show; keep text on the darker left side when using it.
   *  "none" shows the photo as it is: use it only with a photo that is already dark where the text sits. */
  overlay?: "strong" | "soft" | "none";
  className?: string;
  children: ReactNode;
} & Omit<ComponentProps<"section">, "className" | "children">) {
  return (
    <section
      className={cn("relative isolate overflow-clip bg-cover bg-scroll text-white md:bg-fixed", className)}
      style={{ backgroundImage: `url(${image})`, backgroundPosition: position }}
      {...rest}
    >
      <div
        className={cn(
          "absolute inset-0 -z-10",
          {
            strong: "bg-[linear-gradient(150deg,rgb(8_15_64/0.94),rgb(21_39_133/0.88)_55%,rgb(35_73_152/0.84))]",
            soft: "bg-[linear-gradient(100deg,rgb(8_15_64/0.9),rgb(21_39_133/0.74)_50%,rgb(35_73_152/0.62))]",
            none: "hidden",
          }[overlay],
        )}
        aria-hidden="true"
      />
      {children}
    </section>
  );
}
