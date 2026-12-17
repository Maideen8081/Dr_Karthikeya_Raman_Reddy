import { siteConfig } from "@/config/site";
import Link from "next/link";
import { cn } from "@/lib/utils";

/** Digestive care mark, with the doctor's name. */
export function Logo({ className, tone = "dark", size = "md" }: { className?: string; tone?: "dark" | "light"; size?: "md" | "lg" }) {
  const lg = size === "lg";
  return (
    <Link href="/" className={cn("group flex items-center", lg ? "gap-5" : "gap-3", className)} aria-label={`${siteConfig.name} — home`}>
      <span className={cn("grid shrink-0 place-items-center text-accent", lg ? "size-[4.5rem] rounded-[1.4rem]" : "size-11 rounded-[0.9rem]", tone === "dark" ? "bg-brand" : "bg-white/10 ring-1 ring-white/15")}>
        <svg viewBox="0 0 32 32" className={lg ? "size-11" : "size-7"} aria-hidden="true" fill="none">
          {tone === "dark" ? (
            <g stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 2v4c0 4 4 5 4 9a5 5 0 0 1-6 5C5 19 2 22 2 27v2m5 0v-2c0-2 2-3 4-2 9 6 19-1 19-11 0-7-7-11-12-6-1-1-1-2-1-3V2" />
              <path d="M23 12v6m-3-3h6" />
            </g>
          ) : (
          <path
            d="M16 3 C16 8 15.5 10 16 12 C16.6 14.4 21 14.6 21.6 17.4 C22.3 20.6 18.6 21.6 15.6 20.8 C12.6 20 10 21.2 10.4 24 C10.8 27 15 27.6 18 26.6"
            stroke="currentColor"
            strokeWidth="2.6"
            strokeLinecap="round"
          />
          )}
        </svg>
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
