import { Star } from "lucide-react";
import { googleProfile, reviews } from "@/data/reviews";
import { ReviewText } from "./ReviewText";
import { Eyebrow } from "@/components/ui/Eyebrow";

/** Five real Google reviews on white: centred heading with the profile rating pill, cards three then two. */
export function GoogleReviews() {
  return (
    <section className="section-y bg-white" aria-labelledby="reviews-title">
      <div className="mx-auto w-full max-w-[95rem] px-[clamp(1.25rem,4vw,2.5rem)]">
        <div className="text-center">
          <Eyebrow>Patient reviews</Eyebrow>
          <h2 id="reviews-title" className="type-h2 mt-2 text-brand">
            What patients say
          </h2>
          <a
            href={googleProfile.url}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex items-center gap-2.5 rounded-full border border-line bg-white px-5 py-2.5 shadow-lift transition hover:border-brand/30"
          >
            <GoogleMark className="size-5" />
            <b className="text-lg text-ink">{googleProfile.rating.toFixed(1)}</b>
            <Stars rating={Math.round(googleProfile.rating)} />
            <span className="text-brand underline underline-offset-4">{googleProfile.count} Google reviews</span>
          </a>
        </div>

        <ul className="mt-12 flex flex-wrap justify-center gap-6">
          {reviews.map((r) => (
            <li key={r.name} className="flex w-full sm:w-[calc((100%-1.5rem)/2)] lg:w-[calc((100%-3rem)/3)]">
              <article className="flex w-full flex-col rounded-[1.75rem] border border-line bg-white p-7 shadow-lift">
                <header className="flex items-start gap-3">
                  <span
                    aria-hidden="true"
                    className="grid size-11 shrink-0 place-items-center rounded-full bg-linear-to-br from-brand to-accent-deep font-bold text-white"
                  >
                    {r.name.charAt(0).toUpperCase()}
                  </span>
                  <span className="min-w-0 flex-1">
                    <b className="block truncate font-semibold text-brand">{r.name}</b>
                    <span className="mt-1 flex items-center gap-2 text-sm text-muted">
                      <Stars rating={r.rating} small />
                      {r.date}
                    </span>
                  </span>
                  <GoogleMark className="mt-1 size-6 shrink-0" />
                </header>
                <div className="mt-5 flex flex-1 flex-col">
                  <ReviewText text={r.text} />
                </div>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Stars({ rating, small = false }: { rating: number; small?: boolean }) {
  const size = small ? "size-3.5" : "size-4.5";
  return (
    <span className="flex gap-0.5" role="img" aria-label={`${rating} out of 5 stars`}>
      {Array.from({ length: 5 }, (_, i) => (
        <Star key={i} className={i < rating ? `${size} fill-[#fbbc04] text-[#fbbc04]` : `${size} text-line`} aria-hidden="true" />
      ))}
    </span>
  );
}

function GoogleMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      <path fill="#FFC107" d="M43.6 20.1H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 13 4 4 13 4 24s9 20 20 20 20-9 20-20c0-1.3-.1-2.6-.4-3.9z" />
      <path fill="#FF3D00" d="m6.3 14.7 6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z" />
      <path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-7.9l-6.5 5C9.5 39.6 16.2 44 24 44z" />
      <path fill="#1976D2" d="M43.6 20.1H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.6-.4-3.9z" />
    </svg>
  );
}
