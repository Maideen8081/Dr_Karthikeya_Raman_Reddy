"use client";

import { useEffect, useRef, useState } from "react";

/** Review text clamped to five lines, with a "Read more" toggle shown only when the text is actually cut. */
export function ReviewText({ text }: { text: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const [open, setOpen] = useState(false);
  const [clamped, setClamped] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const check = () => setClamped(el.scrollHeight > el.clientHeight + 1);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  return (
    <>
      <p ref={ref} className={open ? "text-[1.02rem] leading-[1.7] text-ink-soft" : "line-clamp-5 text-[1.02rem] leading-[1.7] text-ink-soft"}>
        “{text}”
      </p>
      {(clamped || open) && (
        <button
          type="button"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="mt-4 self-start font-semibold text-brand underline underline-offset-4 hover:text-accent-deep"
        >
          {open ? "Show less" : "Read more"}
        </button>
      )}
    </>
  );
}
