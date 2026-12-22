import { siteConfig } from "@/config/site";
import Link from "next/link";
import { cn } from "@/lib/utils";

/**
 * The practice mark: a stomach with a small medical cross, white on the brand-blue tile.
 * The same drawing is used for the header, footer, favicon (src/app/icon.svg) and app icon (src/app/apple-icon.png):
 * keep them in step if it changes.
 */
export const STOMACH_PATH =
  "M18 4h5v8c1-3 7-5 12-3 6 3 7 11 5 18-3 9-12 14-21 13-4-.5-7-2-9-5.5-1-2 .5-4 2.5-4 4 0 8 1 11-.5 4-2 4-7 1-11-2.5-3-6-4-6.5-7z";

export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true" fill="none">
      <g transform="translate(4.5 4) scale(.88)">
        <path d={STOMACH_PATH} fill="white" />
        <path d="M27 16c3 2 5 5 5 9" stroke="var(--color-accent)" strokeWidth="2" strokeLinecap="round" />
      </g>
      <path d="M11 9.5v7M7.5 13h7" stroke="var(--color-accent)" strokeWidth="2.6" strokeLinecap="round" />
    </svg>
  );
}

/** The mark on its tile, with the doctor's name and specialty. */
export function Logo({ className, tone = "dark", size = "md" }: { className?: string; tone?: "dark" | "light"; size?: "md" | "lg" }) {
  const lg = size === "lg";
  return (
    <Link href="/" className={cn("group flex items-center", lg ? "gap-5" : "gap-3", className)} aria-label={`${siteConfig.name} — home`}>
      <span
        className={cn(
          "grid shrink-0 place-items-center bg-brand shadow-brand",
          lg ? "size-[4.5rem] rounded-[1.3rem]" : "size-11 rounded-[0.85rem]",
          tone === "light" && "ring-1 ring-white/20",
        )}
      >
        <LogoMark className={lg ? "size-14" : "size-9"} />
      </span>
      <span className="leading-tight">
        <span className={cn("block font-display font-semibold tracking-tight sm:whitespace-nowrap", lg ? "text-[clamp(1.5rem,1.1rem+1.2vw,2.2rem)]" : "text-[1.08rem]", tone === "dark" ? "text-ink" : "text-white")}>
          {siteConfig.name}
        </span>
        <span className={cn("block", lg ? "mt-1 text-[1rem] tracking-wide" : "text-[0.8rem]", tone === "dark" ? "text-muted" : "text-on-ink-muted")}>
          {siteConfig.specialty}
        </span>
      </span>
    </Link>
  );
}
