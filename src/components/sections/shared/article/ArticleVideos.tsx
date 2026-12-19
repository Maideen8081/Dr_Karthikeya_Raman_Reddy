"use client";

import Image from "next/image";
import { useState } from "react";
import { Play } from "lucide-react";
import type { DoctorVideo } from "@/types";

/** Video cards for an article. YouTube loads only after play is pressed (privacy-enhanced embed). */
export function ArticleVideos({ videos }: { videos: DoctorVideo[] }) {
  const [playing, setPlaying] = useState<string | null>(null);
  return (
    <ul className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
      {videos.map((v) => (
        <li key={v.youtubeId}>
          <div className="relative aspect-video overflow-hidden rounded-[var(--radius-card)] bg-navy">
            {playing === v.youtubeId ? (
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${v.youtubeId}?autoplay=1&rel=0`}
                title={v.title}
                allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="absolute inset-0 size-full"
              />
            ) : (
              <button
                type="button"
                onClick={() => setPlaying(v.youtubeId)}
                className="group absolute inset-0 size-full"
                aria-label={`Play video: ${v.title}`}
              >
                <Image src={v.thumbnail} alt="" fill sizes="(min-width: 1280px) 20vw, (min-width: 640px) 40vw, 92vw" className="object-cover transition-transform duration-500 group-hover:scale-[1.04]" />
                <span className="absolute inset-0 bg-gradient-to-t from-navy/60 to-transparent" />
                <span className="absolute left-1/2 top-1/2 grid size-14 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-brand text-white shadow-brand transition-transform group-hover:scale-110">
                  <Play className="ml-0.5 size-5 fill-current" aria-hidden="true" />
                </span>
              </button>
            )}
          </div>
          <p className="mt-3 font-semibold leading-snug">{v.title}</p>
          <p className="mt-1 text-[0.88rem] text-muted">{v.channel.name} on YouTube</p>
        </li>
      ))}
    </ul>
  );
}
