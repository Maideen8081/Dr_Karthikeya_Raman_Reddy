"use client";

import Image from "next/image";
import { useState } from "react";
import { Play } from "lucide-react";
import { doctorVideos, introVideo } from "@/data/media";
import { YouTubeModal } from "./YouTubeModal";

/** The doctor's own introduction clip, plus his CARE Hospitals videos opened in a modal. */
export function VideoGallery({ showIntro = true }: { showIntro?: boolean }) {
  const [active, setActive] = useState<string | null>(null);
  const activeVideo = doctorVideos.find((v) => v.youtubeId === active);

  return (
    <div className={showIntro ? "grid gap-6 lg:grid-cols-[0.62fr_1.38fr]" : ""}>
      {showIntro && (
        <figure className="self-start overflow-hidden rounded-[var(--radius-media)] border border-line bg-white shadow-lift">
          <video
            controls
            preload="none"
            playsInline
            poster={introVideo.poster}
            className="aspect-[9/14] w-full object-cover"
            aria-label={introVideo.title}
          >
            <source src={introVideo.src} type="video/mp4" />
          </video>
          <figcaption className="flex items-center justify-between px-5 py-4">
            <span className="font-display font-semibold">{introVideo.title}</span>
            <span className="text-[0.88rem] text-muted">{introVideo.duration}</span>
          </figcaption>
        </figure>
      )}

      <ul className="grid content-start gap-5 sm:grid-cols-2">
        {doctorVideos.map((v, i) => (
          <li key={v.youtubeId} className={showIntro && i === 0 ? "sm:col-span-2" : ""}>
            <button
              type="button"
              onClick={() => setActive(v.youtubeId)}
              className="group block w-full text-left"
              aria-label={`Play video: ${v.title}`}
            >
              <span className="relative block aspect-video overflow-hidden rounded-[var(--radius-card)] border border-line bg-white">
                <Image
                  src={v.thumbnail}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 40vw, 92vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                />
                <span className="absolute inset-0 bg-gradient-to-t from-ink/60 to-transparent" />
                <span className="absolute bottom-4 left-4 grid size-14 place-items-center rounded-full bg-accent text-ink shadow-brand transition-transform group-hover:scale-110">
                  <Play className="size-6 fill-current" aria-hidden="true" />
                </span>
              </span>
              <span className="mt-4 block font-display text-[1.15rem] font-semibold tracking-tight">{v.title}</span>
              <span className="mt-1 block text-[0.92rem] text-muted">{v.summary}</span>
              <span className="mt-2 block text-[0.85rem] text-muted">Video by {v.source}</span>
            </button>
          </li>
        ))}
      </ul>

      <YouTubeModal videoId={active} title={activeVideo?.title ?? "Video"} onClose={() => setActive(null)} />
    </div>
  );
}
