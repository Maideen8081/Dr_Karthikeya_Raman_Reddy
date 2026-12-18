"use client";

import Image from "next/image";
import { useRef, useState, type ReactNode } from "react";
import { ArrowUpRight, ChevronRight, Play, Star } from "lucide-react";
import type { MediaVideo } from "@/types";
import { cn } from "@/lib/utils";

/**
 * Featured player with a "More videos" list beside it. Choosing a video from the list moves it into the player.
 * YouTube loads only after the play button is pressed (privacy-enhanced embed).
 */
export function MediaShowcase({
  videos,
  channel,
  facts,
}: {
  videos: MediaVideo[];
  channel: { name: string; url: string };
  facts: ReactNode;
}) {
  const [selectedId, setSelectedId] = useState(videos[0]?.id);
  const [playing, setPlaying] = useState(false);
  const playerRef = useRef<HTMLDivElement>(null);
  const selected = videos.find((v) => v.id === selectedId) ?? videos[0];
  if (!selected) return null;
  const others = videos.filter((v) => v.id !== selected.id);

  const choose = (id: string) => {
    setSelectedId(id);
    setPlaying(true);
    // On small screens the list sits below the player, so bring the player back into view.
    if (window.matchMedia("(max-width: 1023px)").matches) playerRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="grid gap-8 lg:grid-cols-[1.45fr_1fr] lg:gap-7">
      <div className="min-w-0">
        <div
          ref={playerRef}
          className="relative aspect-video scroll-mt-28 overflow-hidden rounded-[var(--radius-media)] bg-navy shadow-[0_30px_60px_-30px_rgb(8_15_64/0.7)]"
        >
          {playing ? (
            selected.kind === "youtube" ? (
              <iframe
                key={selected.id}
                src={`https://www.youtube-nocookie.com/embed/${selected.youtubeId}?autoplay=1&rel=0`}
                title={selected.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="absolute inset-0 size-full"
              />
            ) : (
              <video
                key={selected.id}
                src={selected.src}
                controls
                autoPlay
                playsInline
                className="absolute inset-0 size-full object-contain"
                aria-label={selected.title}
              />
            )
          ) : (
            <button
              type="button"
              onClick={() => setPlaying(true)}
              className="group absolute inset-0 text-left"
              aria-label={`Play video: ${selected.title}`}
            >
              {selected.portrait ? (
                // Vertical video: blurred fill behind, the full frame on the right.
                <>
                  <Image src={selected.thumbnail} alt="" fill sizes="10vw" className="scale-110 object-cover opacity-40 blur-2xl" />
                  <span className="absolute inset-y-0 right-[8%] aspect-[9/14]">
                    <Image src={selected.thumbnail} alt="" fill sizes="(min-width: 1024px) 22vw, 40vw" className="object-cover" />
                  </span>
                </>
              ) : (
                <Image
                  src={selected.thumbnail}
                  alt=""
                  fill
                  priority
                  sizes="(min-width: 1024px) 56vw, 92vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                />
              )}
              <span className="absolute inset-0 bg-linear-to-r from-navy/95 via-navy/60 to-navy/5" />
              <span className="absolute inset-y-0 left-0 flex w-[68%] flex-col justify-center p-5 sm:w-[60%] sm:p-10">
                <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-white px-3 py-1 text-[0.72rem] font-bold uppercase tracking-[0.12em] text-ink sm:text-[0.78rem]">
                  <Star className="size-3.5 fill-accent text-accent" aria-hidden="true" /> Featured video
                </span>
                <span className="mt-3 block font-display sm:mt-4 text-[clamp(1.2rem,0.7rem+2vw,2.6rem)] font-bold leading-[1.08] text-white">
                  {selected.title}
                </span>
                <span className="mt-3 hidden text-[0.98rem] text-on-ink sm:block">{selected.summary}</span>
              </span>
              <span className="absolute left-[83%] top-1/2 grid size-14 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-accent text-ink shadow-[0_0_0_10px_rgb(134_155_255/0.25)] transition-transform group-hover:scale-110 sm:left-[80%] sm:size-20">
                <Play className="size-7 translate-x-0.5 fill-current sm:size-8" aria-hidden="true" />
              </span>
            </button>
          )}
        </div>
        {facts}
      </div>

      {others.length > 0 && (
        <aside aria-labelledby="more-videos-title" className="self-start rounded-[var(--radius-media)] border border-line bg-white p-5 shadow-lift sm:p-6">
          <div className="flex items-center justify-between gap-4">
            <h2 id="more-videos-title" className="font-sans text-[1.35rem] font-bold tracking-tight">
              More videos
            </h2>
            <a
              href={channel.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-[0.88rem] font-semibold text-accent-deep hover:underline"
            >
              YouTube <ArrowUpRight className="size-4" aria-hidden="true" />
            </a>
          </div>
          <ul className="mt-3 divide-y divide-line">
            {others.map((v) => (
              <li key={v.id}>
                <button
                  type="button"
                  onClick={() => choose(v.id)}
                  className="group flex w-full items-center gap-4 py-4 text-left"
                  aria-label={`Play video: ${v.title}`}
                >
                  <span className="relative aspect-video w-32 shrink-0 overflow-hidden rounded-xl bg-navy sm:w-36">
                    <Image
                      src={v.thumbnail}
                      alt=""
                      fill
                      sizes="9rem"
                      className={cn("transition-transform duration-500 group-hover:scale-105", v.portrait ? "object-cover object-[50%_30%]" : "object-cover")}
                    />
                    <span className="absolute bottom-1.5 right-1.5 inline-flex items-center gap-1 rounded-md bg-ink/80 px-1.5 py-0.5 text-[0.7rem] font-semibold text-white">
                      <Play className="size-2.5 fill-current" aria-hidden="true" /> Play
                    </span>
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="inline-block rounded-full bg-brand-soft px-2.5 py-0.5 text-[0.7rem] font-bold uppercase tracking-[0.1em] text-accent-deep">
                      {v.tag}
                    </span>
                    <span className="mt-1.5 block font-semibold leading-snug text-ink group-hover:text-brand">{v.title}</span>
                  </span>
                  <span className="grid size-9 shrink-0 place-items-center rounded-full border border-line text-ink transition-colors group-hover:border-brand group-hover:bg-brand group-hover:text-white">
                    <ChevronRight className="size-4" aria-hidden="true" />
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </aside>
      )}
    </div>
  );
}
