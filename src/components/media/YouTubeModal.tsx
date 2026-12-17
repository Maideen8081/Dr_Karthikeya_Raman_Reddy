"use client";

import { useEffect, useRef } from "react";
import { X } from "lucide-react";

/** Native <dialog> holding a privacy-enhanced YouTube embed. Loaded only when opened. */
export function YouTubeModal({ videoId, title, onClose }: { videoId: string | null; title: string; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (videoId && !dialog.open) dialog.showModal();
    if (!videoId && dialog.open) dialog.close();
  }, [videoId]);

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(e) => e.target === ref.current && onClose()}
      aria-label={title}
      className="m-auto w-[min(56rem,92vw)] overflow-visible bg-transparent p-0 backdrop:bg-navy/80 backdrop:backdrop-blur-sm"
    >
      <button
        type="button"
        onClick={onClose}
        className="absolute -top-14 right-0 grid size-11 place-items-center rounded-full bg-white text-ink"
        aria-label="Close video"
      >
        <X className="size-5" />
      </button>
      {videoId && (
        <div className="aspect-video overflow-hidden rounded-[var(--radius-card)] bg-black">
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0`}
            title={title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="size-full"
          />
        </div>
      )}
    </dialog>
  );
}
