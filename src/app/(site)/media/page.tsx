import type { ComponentType, SVGProps } from "react";
import { ArrowDown, Building2, CalendarCheck, Check, ChevronRight, Clapperboard, Stethoscope, type LucideIcon } from "lucide-react";
import Link from "next/link";
import { instagramPosts, instagramProfile, mediaVideos, youtubeChannel } from "@/data/videos";
import { pageMetadata } from "@/lib/metadata";
import { JsonLd, breadcrumbSchema } from "@/lib/jsonld";
import { MediaShowcase } from "@/components/media/MediaShowcase";
import { InstagramIcon, YouTubeIcon } from "@/components/ui/BrandIcons";

export const metadata = pageMetadata({
  title: "Media and talks",
  description:
    "Videos of Dr B Karthikeya Raman Reddy: his introduction and his CARE Hospitals YouTube talks on fatty liver.",
  path: "/media",
});

const breadcrumbs = [
  { name: "Home", path: "/" },
  { name: "Media", path: "/media" },
];

/** Embed URL for an Instagram post or reel, e.g. /reel/ABC/ -> /reel/ABC/embed. */
const instagramEmbed = (url: string) => `${url.split("?")[0].replace(/\/?$/, "/")}embed`;

const facts: { icon: LucideIcon; value: string; label: string }[] = [
  { icon: Clapperboard, value: String(mediaVideos.length), label: "Health videos" },
  { icon: Building2, value: "CARE Hospitals", label: "HITEC City" },
  { icon: Stethoscope, value: "Gastroenterology", label: "& Hepatology" },
];

type FollowCard = { icon: ComponentType<SVGProps<SVGSVGElement> & { strokeWidth?: number }>; title: string; body: string; cta: string; href: string; external: boolean; className: string; ctaClass: string };

// Layout follows the reference media page: centred title and jump links, featured player with a list beside it, then follow cards.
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
      body: `His talks on the ${youtubeChannel.name} channel`,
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

  const jumpLinks = [
    { href: "#featured", label: "Featured video" },
    ...(instagramPosts.length > 0 ? [{ href: "#instagram", label: "Instagram" }] : []),
    { href: "#connect", label: "Stay connected" },
  ];

  return (
    <>
      <section className="bg-white pb-4 pt-14 text-center lg:pt-20" aria-labelledby="media-title">
        <div className="container-site">
          <h1
            id="media-title"
            className="mx-auto max-w-4xl font-display text-[clamp(2.5rem,1.6rem+3.4vw,4.5rem)] font-bold leading-[1.04] tracking-[-0.03em]"
          >
            Media and talks
          </h1>
          <nav aria-label="On this page" className="mt-9">
            <ul className="flex flex-wrap justify-center gap-3">
              {jumpLinks.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    className="inline-flex items-center gap-2.5 rounded-full bg-brand py-2 pl-5 pr-2 text-[0.95rem] font-semibold text-white transition-colors hover:bg-brand-hover"
                  >
                    {l.label}
                    <span className="grid size-6 place-items-center rounded-full bg-accent text-ink">
                      <ArrowDown className="size-3.5" aria-hidden="true" />
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <JsonLd data={breadcrumbSchema(breadcrumbs)} />
      </section>

      <section id="featured" className="scroll-mt-28 pb-16 pt-12 lg:pb-24 lg:pt-14" aria-label="Featured video">
        <div className="container-site">
          <MediaShowcase
            videos={mediaVideos}
            channel={youtubeChannel}
            facts={
              <ul className="mt-5 grid grid-cols-1 divide-y divide-line rounded-[var(--radius-card)] border border-line bg-white px-5 shadow-lift sm:grid-cols-3 sm:divide-x sm:divide-y-0 sm:px-0 sm:py-4">
                {facts.map(({ icon: Icon, value, label }) => (
                  <li key={value} className="flex items-center gap-3 py-3 sm:justify-center sm:px-4 sm:py-0">
                    <span className="grid size-10 shrink-0 place-items-center rounded-full bg-brand-soft text-brand">
                      <Icon className="size-4.5" aria-hidden="true" />
                    </span>
                    <span className="leading-tight">
                      <span className="block font-bold text-ink">{value}</span>
                      <span className="block text-[0.88rem] text-muted">{label}</span>
                    </span>
                  </li>
                ))}
              </ul>
            }
          />
          <p className="mt-8 text-[0.9rem] text-muted">Videos give general health information and do not replace a consultation.</p>
        </div>
      </section>

      {/* Instagram posts: hidden until confirmed posts are added in src/data/videos.ts */}
      {instagramPosts.length > 0 && (
        <section id="instagram" className="scroll-mt-28 border-t border-line py-16 lg:py-24" aria-labelledby="instagram-title">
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

      <section id="connect" className="scroll-mt-28 border-t border-line py-16 lg:py-24" aria-labelledby="connect-title">
        <div className="container-site">
          <p className="font-display text-[1.25rem] font-semibold italic text-accent-deep">Stay connected</p>
          <h2 id="connect-title" className="type-h2 mt-2 max-w-2xl">
            Keep learning about <em className="text-accent-deep">your gut and liver</em>
          </h2>
          <ul className="mt-6 flex flex-wrap gap-x-8 gap-y-2 font-semibold text-ink-soft">
            {["Fatty liver explained in short videos", `New talks on the ${youtubeChannel.name} channel`, "Plain-language guides on this site"].map((t) => (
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
        </div>
      </section>
    </>
  );
}
