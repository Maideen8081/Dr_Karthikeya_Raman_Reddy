import { cn } from "@/lib/utils";

/**
 * The site's signature: the digestive tract drawn as one continuous accent line —
 * oesophagus, stomach, then the coils of the intestine. `animate` draws it once on load.
 */
export function TractLine({ className, animate = false, strokeWidth = 10 }: { className?: string; animate?: boolean; strokeWidth?: number }) {
  return (
    <svg viewBox="0 0 400 560" fill="none" aria-hidden="true" className={cn("overflow-visible", className)}>
      <path
        pathLength={1}
        className={cn("tract-path", animate && "animate-draw")}
        d="M206 0 C206 60 200 110 204 150 C208 190 250 196 268 222 C290 256 270 300 226 304 C180 308 150 280 128 300 C96 330 120 370 160 372 C210 374 262 352 292 378 C322 404 300 446 254 446 C204 446 164 424 122 440 C80 456 84 506 130 512 C176 518 224 500 262 516 C292 528 296 552 280 560"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
