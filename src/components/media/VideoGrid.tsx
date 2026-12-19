"use client";

import Image from "next/image";
import { useState } from "react";
import { Play } from "lucide-react";
import type { MediaVideo } from "@/types";
import { YouTubeIcon } from "@/components/ui/BrandIcons";
import { cn } from "@/lib/utils";

/**
 * A grid of video cards. "short" shows vertical 9:16 cards, at most 4 a row (YouTube Shorts and the intro), "wide" shows 16:9 cards.
 * A card plays in place when pressed; YouTube loads only then (privacy-enhanced embed).
 */
export function VideoGrid({ videos, variant }: { videos: MediaVideo[]; variant: "short" | "wide" }) {
  const [playing, setPlaying] = useState<string | null>(null);
  const short = variant === "short";

  return (
    <ul
      className={cn(
        "grid gap-6",
        short ? "grid-cols-2 sm:grid-cols-3 lg:grid-cols-4" : "sm:grid-cols-2",
      )}
    >
      {videos.map((v, i) => {
        const poster = short ? (v.portraitPoster ?? v.thumbnail) : v.thumbnail;
        const isPlaying = playing === v.id;
        return (
          <li
            key={v.id}
            className="group flex flex-col overflow-hidden rounded-[var(--radius-card)] border border-line bg-white shadow-lift transition-transform duration-300 hover:-translate-y-1"
          >
            <div className={cn("relative overflow-hidden bg-navy", short ? "aspect-[9/16]" : "aspect-video")}>
              {isPlaying ? (
                v.kind === "youtube" ? (
                  <iframe
                    src={`https://www.youtube-nocookie.com/embed/${v.youtubeId}?autoplay=1&rel=0&playsinline=1`}
                    title={v.title}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    className="absolute inset-0 size-full"
                  />
                ) : (
                  <video src={v.src} controls autoPlay playsInline className="absolute inset-0 size-full object-cover" aria-label={v.title} />
                )
              ) : (
                <button type="button" onClick={() => setPlaying(v.id)} className="absolute inset-0 size-full" aria-label={`Play video: ${v.title}`}>
                  <Image
                    src={poster}
                    alt=""
                    fill
                    loading={i < 4 ? "eager" : "lazy"}
                    sizes={short ? "(min-width: 1024px) 23vw, (min-width: 640px) 31vw, 46vw" : "(min-width: 640px) 46vw, 92vw"}
                    className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                  />
                  <span className="absolute inset-0 bg-linear-to-b from-ink/35 via-transparent to-ink/25" />
                  <span className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-ink/75 px-2.5 py-1 text-[0.68rem] font-bold uppercase tracking-[0.08em] text-white backdrop-blur-sm">
                    {v.kind === "youtube" ? <YouTubeIcon className="size-3.5 text-[#ff1a1a]" aria-hidden="true" /> : <Play className="size-3 fill-current" aria-hidden="true" />}
                    {v.kind === "youtube" ? (short ? "Short" : "Video") : "Intro"}
                  </span>
                  <span className="absolute left-1/2 top-1/2 grid size-14 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white text-brand shadow-[0_0_0_8px_rgb(255_255_255/0.25)] transition-transform duration-300 group-hover:scale-110">
                    <Play className="size-6 translate-x-0.5 fill-current" aria-hidden="true" />
                  </span>
                </button>
              )}
            </div>
            <div className="flex flex-1 flex-col p-4">
              <h3 className="line-clamp-2 font-sans text-[1rem] font-semibold leading-snug text-brand">{v.title}</h3>
              <p className="mt-auto pt-2 text-[0.85rem] font-semibold text-accent-deep">{v.tag}</p>
              <p className="truncate text-[0.8rem] text-muted" title={v.source}>
                {v.source}
              </p>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
