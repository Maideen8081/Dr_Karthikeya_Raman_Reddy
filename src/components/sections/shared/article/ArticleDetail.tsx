import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowRight, ArrowUpRight, CalendarCheck, CircleCheck, Clock, Info, MapPin, Phone } from "lucide-react";
import type { DoctorVideo, Faq, ImageAsset } from "@/types";
import { siteConfig } from "@/config/site";
import { locations } from "@/data/locations";
import { Accordion } from "@/components/ui/Accordion";
import { JsonLd, breadcrumbSchema, faqSchema } from "@/lib/jsonld";
import { ArticleToc } from "./ArticleToc";
import { ArticleVideos } from "./ArticleVideos";

export type ArticleSection = { title: string; items?: string[]; paragraphs?: string[] };
export type ArticleFact = { label: string; value: string; detail?: string };
export type ArticleLink = { label: string; href: string; image: ImageAsset; category: string; detail: string };

const slugify = (s: string) =>
  s.toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

/** Words per minute used for the reading-time estimate. */
const WPM = 200;

/**
 * Article-style page shared by condition and procedure detail pages: centred header, wide image,
 * numbered sections with a sticky "In this article" list and booking card, then the author box,
 * related links, disclaimer and a "Keep reading" row.
 */
export function ArticleDetail({
  category,
  categoryHref,
  title,
  lead,
  image,
  facts,
  sections,
  notice,
  videos = [],
  faqs,
  related,
  relatedTitle,
  bookingTitle,
  keepReading,
  keepReadingHref,
  keepReadingLabel,
  breadcrumbs,
}: {
  category: string;
  categoryHref: string;
  title: string;
  lead: string;
  image: ImageAsset;
  facts: ArticleFact[];
  sections: ArticleSection[];
  notice?: { title: string; body: string };
  videos?: DoctorVideo[];
  faqs: Faq[];
  related: { label: string; href: string }[];
  relatedTitle: string;
  bookingTitle: string;
  keepReading: ArticleLink[];
  keepReadingHref: string;
  keepReadingLabel: string;
  breadcrumbs: { name: string; path: string }[];
}) {
  const blocks = sections.map((s) => ({ ...s, id: slugify(s.title) }));
  const toc = [
    ...blocks.map(({ id, title }) => ({ id, title })),
    ...(videos.length ? [{ id: "videos", title: "Videos" }] : []),
    ...(faqs.length ? [{ id: "questions", title: "Common questions" }] : []),
  ];

  const words = [lead, ...sections.flatMap((s) => [...(s.items ?? []), ...(s.paragraphs ?? [])]), ...faqs.flatMap((f) => [f.q, f.a])]
    .join(" ")
    .split(/\s+/).length;
  const readMinutes = Math.max(2, Math.round(words / WPM));
  const where = locations.map((l) => `${l.shortName}, ${l.area}`).join(" or ");

  return (
    <>
      {/* Header */}
      <header className="container-site pt-14 text-center lg:pt-20">
        <Link
          href={categoryHref}
          className="inline-flex items-center gap-2 rounded-full bg-brand-soft px-3.5 py-1.5 text-[0.78rem] font-bold uppercase tracking-[0.12em] text-brand transition-colors hover:bg-brand-soft-strong"
        >
          <span className="size-1.5 rounded-full bg-accent-deep" aria-hidden="true" />
          {category}
        </Link>
        <h1 className="mx-auto mt-6 max-w-4xl font-display text-[clamp(2.2rem,1.4rem+3vw,3.9rem)] font-bold leading-[1.06] tracking-[-0.03em]">
          {title}
        </h1>
        <Pulse className="mx-auto mt-6 h-3 w-32 text-accent-deep" />
        <ul className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-[0.95rem] text-muted">
          <li className="flex items-center gap-2.5">
            <span className="relative size-9 overflow-hidden rounded-full border-2 border-brand-soft-strong bg-brand-soft">
              <Image src="/images/doctor/profile-portrait.webp" alt="" fill sizes="36px" className="object-cover object-top" />
            </span>
            <span className="font-semibold text-ink">{siteConfig.name}</span>
          </li>
          <li className="flex items-center gap-2">
            <Clock className="size-4 text-accent-deep" aria-hidden="true" />
            {readMinutes} min read
          </li>
        </ul>
      </header>

      {/* Wide image. Most source images are near-square scans, so they are shown whole over a blurred copy. */}
      <div className="container-site mt-10 lg:mt-12">
        <div className="relative aspect-[4/3] overflow-hidden rounded-[var(--radius-media)] bg-navy sm:aspect-[16/9] lg:aspect-[16/6]">
          <Image src={image.src} alt="" aria-hidden="true" fill sizes="10vw" className="scale-110 object-cover opacity-70 blur-2xl" />
          <Image src={image.src} alt={image.alt} fill priority sizes="(min-width: 1280px) 78rem, 92vw" className="object-contain" />
          <span className="absolute right-4 top-4 rounded-full bg-brand px-3 py-1 text-[0.78rem] font-semibold text-white shadow-brand">
            {category}
          </span>
        </div>
      </div>

      {/* Body + sidebar */}
      <div className="container-site grid gap-14 pb-20 pt-12 lg:grid-cols-[minmax(0,1fr)_18.5rem] lg:gap-14 lg:pb-28 xl:grid-cols-[minmax(0,1fr)_20rem]">
        <article className="min-w-0">
          <p className="border-l-4 border-brand pl-5 font-display text-[clamp(1.2rem,1rem+0.7vw,1.6rem)] leading-[1.5] text-ink sm:pl-6">
            {lead}
          </p>

          {facts.length > 0 && (
            <ul className={`mt-10 grid gap-3.5 ${facts.length > 2 ? "sm:grid-cols-3" : "sm:grid-cols-2"}`}>
              {facts.map((f) => (
                <li key={f.label} className="rounded-[var(--radius-card)] bg-brand-soft px-5 py-4">
                  <p className="text-[0.75rem] font-bold uppercase tracking-[0.1em] text-accent-deep">{f.label}</p>
                  <p className="mt-1.5 font-display text-[1.15rem] font-bold leading-snug">{f.value}</p>
                  {f.detail && <p className="mt-1 text-[0.85rem] text-muted">{f.detail}</p>}
                </li>
              ))}
            </ul>
          )}

          {blocks.map((b, i) => (
            <Section key={b.id} id={b.id} index={i + 1} title={b.title}>
              {b.paragraphs?.map((p) => (
                <p key={p.slice(0, 40)} className="text-[1.05rem] leading-[1.75] text-ink-soft">{p}</p>
              ))}
              {b.items && (
                <ul className="grid gap-2.5">
                  {b.items.map((item) => (
                    <li key={item} className="flex gap-3 rounded-xl bg-mist px-4 py-3.5 text-[0.98rem] text-ink-soft">
                      <CircleCheck className="mt-0.5 size-5 shrink-0 fill-brand text-white" aria-hidden="true" />
                      {item}
                    </li>
                  ))}
                </ul>
              )}
              {/* The notice sits with the first section, where readers decide whether this applies to them. */}
              {i === 0 && notice && (
                <aside className="mt-2 rounded-[var(--radius-card)] border border-brand/15 bg-white p-5 shadow-lift sm:p-6">
                  <p className="flex items-center gap-2 font-display text-lg font-semibold">
                    <Info className="size-5 text-accent-deep" aria-hidden="true" />
                    {notice.title}
                  </p>
                  <p className="mt-2 text-ink-soft">{notice.body}</p>
                </aside>
              )}
            </Section>
          ))}

          {videos.length > 0 && (
            <Section id="videos" index={blocks.length + 1} eyebrow="Watch" title={`${siteConfig.shortName} explains`}>
              <ArticleVideos videos={videos} />
            </Section>
          )}

          {faqs.length > 0 && (
            <Section id="questions" index={toc.length} title="Common questions">
              <Accordion items={faqs} variant="cards" />
            </Section>
          )}

          {/* Author */}
          <div className="mt-16 flex flex-col gap-5 rounded-[var(--radius-card)] border border-line bg-mist p-5 sm:flex-row sm:items-center sm:p-6">
            <span className="relative size-16 shrink-0 overflow-hidden rounded-full border-2 border-white bg-brand-soft shadow-lift">
              <Image src="/images/doctor/profile-portrait.webp" alt={siteConfig.name} fill sizes="64px" className="object-cover object-top" />
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-[0.75rem] font-bold uppercase tracking-[0.12em] text-muted">About the doctor</p>
              <p className="mt-1 text-ink-soft">
                <span className="font-bold text-ink">{siteConfig.name}</span>, {siteConfig.doctor.qualifications}
              </p>
              <p className="text-[0.92rem] text-muted">
                {siteConfig.doctor.designation} · Reg. {siteConfig.doctor.registration}
              </p>
            </div>
            <Link href="/about" className="inline-flex shrink-0 items-center gap-1.5 text-[0.95rem] font-semibold text-brand hover:text-accent-deep">
              Full profile <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>

          {related.length > 0 && (
            <div className="mt-10">
              <p className="text-[0.8rem] font-bold uppercase tracking-[0.18em] text-muted">{relatedTitle}</p>
              <ul className="mt-4 flex flex-wrap gap-2.5">
                {related.map((r) => (
                  <li key={r.href}>
                    <Link
                      href={r.href}
                      className="inline-flex items-center gap-1.5 rounded-full bg-brand-soft px-4 py-2 text-[0.95rem] font-semibold text-brand transition-colors hover:bg-brand hover:text-white"
                    >
                      {r.label} <ArrowRight className="size-3.5" aria-hidden="true" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <p className="mt-10 flex gap-3 rounded-[var(--radius-card)] bg-brand-soft px-5 py-4 text-[0.95rem] text-ink-soft">
            <Info className="mt-0.5 size-5 shrink-0 text-accent-deep" aria-hidden="true" />
            <span>
              This page is general information and does not replace a consultation. {siteConfig.shortName} advises on your own
              situation after examining you and reviewing your reports. In an emergency, call {siteConfig.contact.emergency}.
            </span>
          </p>
        </article>

        {/* Sidebar */}
        <aside className="grid content-start gap-8 lg:sticky lg:top-28 lg:self-start">
          <div className="hidden lg:block">
            <ArticleToc items={toc} />
          </div>
          <div className="relative overflow-hidden rounded-[1.5rem] bg-navy p-6 text-on-ink shadow-brand">
            <div className="pointer-events-none absolute -right-16 -top-16 size-48 rounded-full bg-brand blur-3xl" aria-hidden="true" />
            <div className="relative">
              <h2 className="font-display text-[1.4rem] font-bold leading-tight text-white">{bookingTitle}</h2>
              <p className="mt-3 text-[0.92rem] text-on-ink-muted">
                Book a consultation with {siteConfig.shortName} at {where}.
              </p>
              <Link
                href="/contact#appointment"
                className="mt-6 flex h-12 items-center justify-center gap-2 rounded-full bg-white font-semibold text-brand transition-colors hover:bg-brand-soft"
              >
                <CalendarCheck className="size-4" aria-hidden="true" />
                Book a consultation
              </Link>
              <a
                href={siteConfig.contact.phoneHref}
                className="mt-3 flex h-12 items-center justify-center gap-2 rounded-full border border-white/25 font-semibold text-white transition-colors hover:bg-white/10"
              >
                <Phone className="size-4" aria-hidden="true" />
                {siteConfig.contact.phone}
              </a>
              <p className="mt-5 flex items-start gap-2 text-[0.82rem] text-on-ink-muted">
                <MapPin className="mt-0.5 size-3.5 shrink-0" aria-hidden="true" />
                {locations.map((l) => l.area).join(" · ")}, Hyderabad
              </p>
            </div>
          </div>
        </aside>
      </div>

      {/* Keep reading */}
      {keepReading.length > 0 && (
        <section className="border-t border-line bg-white py-16 lg:py-20" aria-labelledby="keep-reading">
          <div className="container-site">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <h2 id="keep-reading" className="type-h3 !text-[clamp(1.6rem,1.2rem+1.2vw,2.2rem)]">
                Keep <Accent>reading</Accent>
              </h2>
              <Link href={keepReadingHref} className="inline-flex items-center gap-1.5 font-semibold text-brand hover:text-accent-deep">
                {keepReadingLabel} <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </div>
            <ul className="mt-8 grid gap-4 md:grid-cols-2">
              {keepReading.map((k) => (
                <li key={k.href} className="min-w-0">
                  <Link
                    href={k.href}
                    className="group flex items-center gap-5 rounded-[var(--radius-card)] border border-line bg-white p-3 pr-5 transition-[border-color,box-shadow] hover:border-brand/30 hover:shadow-lift"
                  >
                    <span className="relative aspect-[4/3] w-28 shrink-0 overflow-hidden rounded-xl bg-brand-soft sm:w-32">
                      <Image src={k.image.src} alt="" fill sizes="128px" className="object-cover transition-transform duration-500 group-hover:scale-105" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-[0.75rem] font-bold uppercase tracking-[0.1em] text-accent-deep">{k.category}</span>
                      <span className="mt-1 block font-display text-[1.15rem] font-bold leading-snug group-hover:text-brand">{k.label}</span>
                      <span className="mt-1 block truncate text-[0.88rem] text-muted">{k.detail}</span>
                    </span>
                    <ArrowUpRight className="size-4 shrink-0 text-accent-deep" aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <JsonLd data={breadcrumbSchema(breadcrumbs)} />
      {faqs.length > 0 && <JsonLd data={faqSchema(faqs)} />}
    </>
  );
}

function Section({ id, index, eyebrow, title, children }: { id: string; index: number; eyebrow?: string; title: string; children: ReactNode }) {
  const cut = title.lastIndexOf(" ");
  return (
    <section id={id} className="mt-14 scroll-mt-28" aria-labelledby={`${id}-title`}>
      <p className="text-[0.78rem] font-bold uppercase tracking-[0.18em] text-accent-deep">
        {eyebrow ?? String(index).padStart(2, "0")}
      </p>
      <h2 id={`${id}-title`} className="mt-2 font-display text-[clamp(1.6rem,1.2rem+1.2vw,2.2rem)] font-bold leading-tight tracking-tight">
        {cut > 0 ? (
          <>
            {title.slice(0, cut)} <Accent>{title.slice(cut + 1)}</Accent>
          </>
        ) : (
          <Accent>{title}</Accent>
        )}
      </h2>
      <div className="mt-5 grid gap-4">{children}</div>
    </section>
  );
}

/** Last word of a heading in the accent colour, with a hand-drawn underline. */
function Accent({ children }: { children: ReactNode }) {
  return (
    <span className="relative inline-block whitespace-nowrap text-accent-deep">
      {children}
      <svg viewBox="0 0 100 8" preserveAspectRatio="none" aria-hidden="true" className="absolute -bottom-1.5 left-[8%] h-2 w-[86%]">
        <path d="M2 6 C 25 1.5, 70 1.5, 98 5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
      </svg>
    </span>
  );
}

/** Short divider under the title: a line with a small wave in the middle. */
function Pulse({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 128 12" fill="none" aria-hidden="true" className={className}>
      <path d="M0 6 H46 C50 6 51 1 55 1 S60 11 64 11 S69 1 73 1 S78 6 82 6 H128" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}
