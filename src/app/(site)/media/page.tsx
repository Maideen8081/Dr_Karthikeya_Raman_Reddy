import type { ComponentType, SVGProps } from "react";
import { ArrowUpRight, CalendarCheck, Check, ChevronRight, Smartphone, Users } from "lucide-react";
import Link from "next/link";
import { channels, instagramPosts, instagramProfile, mediaVideos, youtubeChannel } from "@/data/videos";
import { siteConfig } from "@/config/site";
import { pageMetadata } from "@/lib/metadata";
import { JsonLd, breadcrumbSchema } from "@/lib/jsonld";
import { VideoGrid } from "@/components/media/VideoGrid";
import { InstagramIcon, YouTubeIcon } from "@/components/ui/BrandIcons";

export const metadata = pageMetadata({
  title: "Media and talks",
  description: `Videos of ${siteConfig.shortName} on acidity, fatty liver, bowel bleeding and advanced endoscopy, from his own YouTube channel and hospital channels, in English and Telugu.`,
  path: "/media",
});

const breadcrumbs = [
  { name: "Home", path: "/" },
  { name: "Media", path: "/media" },
];

/** Embed URL for an Instagram post or reel, e.g. /reel/ABC/ -> /reel/ABC/embed. */
const instagramEmbed = (url: string) => `${url.split("?")[0].replace(/\/?$/, "/")}embed`;

/** Hospital and other channels that also publish his videos, linked under the follow cards. */
const otherChannels = [channels.sunrise, channels.care, channels.volga];

/** YouTube Shorts and the vertical intro video, then the regular (16:9) YouTube videos. */
const shortVideos = mediaVideos.filter((v) => v.portraitPoster);
const wideVideos = mediaVideos.filter((v) => !v.portraitPoster);

type FollowCard = { icon: ComponentType<SVGProps<SVGSVGElement> & { strokeWidth?: number }>; title: string; body: string; cta: string; href: string; external: boolean; className: string; ctaClass: string };

// Layout follows the reference media pages: centred title, sticky tabs with counts, a grid of vertical Short cards, then the other videos and follow cards.
export default function MediaPage() {
  const followCards: FollowCard[] = [
    ...(instagramProfile
      ? [{
          icon: InstagramIcon,
          title: "Instagram",
          body: "Short health tips and reels",
          cta: "Follow",
          href: instagramProfile,
          external: true,
          className: "bg-linear-to-br from-[#833ab4] via-[#e1306c] to-[#f77737]",
          ctaClass: "bg-ink text-white",
        }]
      : []),
    {
      icon: YouTubeIcon,
      title: "YouTube",
      body: "Short health videos on his own channel",
      cta: "Subscribe",
      href: youtubeChannel.url,
      external: true,
      className: "bg-linear-to-br from-[#ff1a1a] to-[#c00000]",
      ctaClass: "bg-white text-[#c00000]",
    },
    {
      icon: CalendarCheck,
      title: "Ask in person",
      body: "Discuss your own reports at a consultation",
      cta: "Book appointment",
      href: "/contact#appointment",
      external: false,
      className: "bg-linear-to-br from-brand to-navy",
      ctaClass: "bg-accent text-ink",
    },
  ];

  const tabs: { href: string; label: string; count?: number; icon: FollowCard["icon"] }[] = [
    { href: "#shorts", label: "YouTube Shorts", count: shortVideos.length, icon: Smartphone },
    ...(wideVideos.length > 0 ? [{ href: "#videos", label: "YouTube Videos", count: wideVideos.length, icon: YouTubeIcon }] : []),
    ...(instagramPosts.length > 0 ? [{ href: "#instagram", label: "Instagram Reels", count: instagramPosts.length, icon: InstagramIcon }] : []),
    { href: "#connect", label: "Stay connected", icon: Users },
  ];

  return (
    <>
      <section className="bg-white pb-10 pt-14 text-center lg:pb-12 lg:pt-20" aria-labelledby="media-title">
        <div className="container-site">
          <h1
            id="media-title"
            className="mx-auto max-w-4xl font-display text-[clamp(2.5rem,1.6rem+3.4vw,4.5rem)] font-bold leading-[1.04] tracking-[-0.03em]"
          >
            Media and talks
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-[1.05rem] text-muted">
            Short health videos from Dr Karthikeya on acidity, fatty liver, bowel health and advanced endoscopy.
          </p>
        </div>
        <JsonLd data={breadcrumbSchema(breadcrumbs)} />
      </section>

      <nav aria-label="Video categories" className="sticky top-20 z-30 border-b border-line bg-white/95 backdrop-blur">
        <div className="container-site">
          <ul className="-mb-px flex gap-7 overflow-x-auto">
            {tabs.map(({ href, label, count, icon: Icon }) => (
              <li key={href} className="shrink-0">
                <a
                  href={href}
                  className="inline-flex items-center gap-2 border-b-2 border-transparent py-4 font-display text-[1.1rem] font-semibold text-ink-soft transition-colors hover:border-brand hover:text-brand"
                >
                  <Icon className="size-4.5" aria-hidden="true" />
                  {label}
                  {count !== undefined && <span className="font-sans text-[0.8rem] font-medium text-muted">({count})</span>}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </nav>

      <section id="shorts" className="scroll-mt-40 pb-14 pt-12 lg:pb-20 lg:pt-14" aria-labelledby="shorts-title">
        <div className="container-site">
          <h2 id="shorts-title" className="type-h2 text-brand">
            YouTube Shorts
          </h2>
          <div className="mt-8">
            <VideoGrid videos={shortVideos} variant="short" />
          </div>
          <div className="mt-10 text-center">
            <a
              href={`${youtubeChannel.url}/shorts`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-6 py-3 font-semibold text-ink shadow-lift transition-colors hover:border-brand hover:text-brand"
            >
              View all Shorts <ArrowUpRight className="size-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      {wideVideos.length > 0 && (
        <section id="videos" className="scroll-mt-40 border-t border-line py-14 lg:py-20" aria-labelledby="videos-title">
          <div className="container-site">
            <h2 id="videos-title" className="type-h2 text-brand">
              YouTube Videos
            </h2>
            <div className="mt-8">
              <VideoGrid videos={wideVideos} variant="wide" />
            </div>
            <p className="mt-8 text-[0.9rem] text-muted">Videos give general health information and do not replace a consultation.</p>
          </div>
        </section>
      )}

      {/* Instagram posts: hidden until confirmed posts are added in src/data/videos.ts */}
      {instagramPosts.length > 0 && (
        <section id="instagram" className="scroll-mt-40 border-t border-line py-16 lg:py-24" aria-labelledby="instagram-title">
          <div className="container-site">
            <h2 id="instagram-title" className="type-h2">
              From Instagram
            </h2>
            <ul className="mt-10 grid justify-items-center gap-8 md:grid-cols-2 lg:grid-cols-3">
              {instagramPosts.map((p) => (
                <li key={p.url} className="w-full max-w-[26rem] overflow-hidden rounded-[var(--radius-card)] border border-line bg-white shadow-lift">
                  <iframe src={instagramEmbed(p.url)} title={p.title} loading="lazy" className="h-[36rem] w-full" />
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <section id="connect" className="scroll-mt-40 border-t border-line py-16 lg:py-24" aria-labelledby="connect-title">
        <div className="container-site">
          <p className="font-display text-[1.25rem] font-semibold italic text-accent-deep">Stay connected</p>
          <h2 id="connect-title" className="type-h2 mt-2 max-w-2xl">
            Keep learning about <em className="text-accent-deep">your gut and liver</em>
          </h2>
          <ul className="mt-6 flex flex-wrap gap-x-8 gap-y-2 font-semibold text-ink-soft">
            {["Acidity, fatty liver and bowel health in short videos", "New videos on his YouTube channel", "Plain-language guides on this site"].map((t) => (
              <li key={t} className="flex items-center gap-2">
                <Check className="size-4 text-accent-deep" aria-hidden="true" /> {t}
              </li>
            ))}
          </ul>

          <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {followCards.map(({ icon: Icon, title, body, cta, href, external, className, ctaClass }) => {
              const linkProps = external ? { target: "_blank", rel: "noopener noreferrer" } : {};
              const content = (
                <>
                  <Icon aria-hidden="true" className="pointer-events-none absolute -right-8 -top-8 size-52 text-white/12" strokeWidth={1.25} />
                  <span className="grid size-13 place-items-center rounded-2xl bg-white text-ink">
                    <Icon className="size-6" aria-hidden="true" />
                  </span>
                  <span className="mt-auto block pt-16 font-sans text-[1.7rem] font-bold text-white">{title}</span>
                  <span className="mt-1 block text-[0.95rem] text-white/85">{body}</span>
                  <span className={`mt-6 inline-flex w-fit items-center gap-1.5 rounded-full px-5 py-2.5 font-semibold ${ctaClass}`}>
                    {cta} <ChevronRight className="size-4" aria-hidden="true" />
                  </span>
                </>
              );
              const cls = `group relative isolate flex h-full min-h-[19rem] flex-col overflow-hidden rounded-[var(--radius-media)] p-7 shadow-lift transition-transform duration-300 hover:-translate-y-1 ${className}`;
              return (
                <li key={title}>
                  {external ? (
                    <a href={href} className={cls} {...linkProps}>
                      {content}
                    </a>
                  ) : (
                    <Link href={href} className={cls}>
                      {content}
                    </Link>
                  )}
                </li>
              );
            })}
          </ul>
          <p className="mt-6 text-[0.95rem] text-muted">
            His talks also appear on{" "}
            {otherChannels.map((c, i) => (
              <span key={c.url}>
                <a href={c.url} target="_blank" rel="noopener noreferrer" className="font-semibold text-accent-deep hover:underline">
                  {c.name}
                </a>
                {i < otherChannels.length - 2 ? ", " : i === otherChannels.length - 2 ? " and " : "."}
              </span>
            ))}
          </p>
        </div>
      </section>
    </>
  );
}
