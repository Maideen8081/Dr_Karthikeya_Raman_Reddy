import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, BadgeCheck, CalendarCheck, CircleCheck, Clock, Info, Lightbulb, Phone, PlayCircle, Plus, TriangleAlert } from "lucide-react";
import type { DoctorVideo, Guide, GuideCallout, GuideSection } from "@/types";
import { siteConfig } from "@/config/site";
import { guideReadMinutes } from "@/data/media";
import { locations } from "@/data/locations";
import { cn } from "@/lib/utils";
import { ArticleToc } from "@/components/sections/shared/article/ArticleToc";
import { ArticleVideos } from "@/components/sections/shared/article/ArticleVideos";
import { GuideCard } from "./GuideCard";

const slugify = (s: string) =>
  s.toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

/**
 * Patient guide page, after the layout of manasakantha.com/blog/preparing-for-a-pain-procedure, in the site's blue:
 * centred header with author and reading time, wide photo, key takeaways, sections with bullets, numbered step
 * cards and callouts, videos, numbered FAQ, sources, author card and disclaimer; a sticky sidebar with
 * "On this page", the booking card and related care; then the other guides.
 * Each item appears once: the sidebar's contents list is desktop-only rather than repeated on phones.
 */
export function GuideDetail({
  guide,
  videos,
  related,
  others,
}: {
  guide: Guide;
  videos: DoctorVideo[];
  related: { label: string; href: string }[];
  others: Guide[];
}) {
  const sections = guide.sections.map((s) => ({ ...s, id: slugify(s.heading) }));
  const toc = [
    ...sections.map(({ id, heading }) => ({ id, title: heading })),
    ...(videos.length ? [{ id: "videos", title: "Watch and learn" }] : []),
    ...(guide.faqs.length ? [{ id: "questions", title: "Frequently asked questions" }] : []),
  ];
  const where = locations.map((l) => `${l.shortName}, ${l.area}`).join(" or ");

  return (
    <>
      {/* Header */}
      <header className="container-site pt-14 text-center lg:pt-20">
        <p className="inline-flex items-center gap-2 rounded-full bg-brand-soft px-3.5 py-1.5 text-[0.78rem] font-bold uppercase tracking-[0.12em] text-brand">
          <span className="size-1.5 rounded-full bg-accent-deep" aria-hidden="true" />
          Patient guide · {guide.category}
        </p>
        <h1 className="mx-auto mt-6 max-w-4xl font-display text-[clamp(2.2rem,1.4rem+3vw,3.9rem)] font-bold leading-[1.06] tracking-[-0.03em]">
          {guide.title}
        </h1>
        <p className="type-lead mx-auto mt-5 max-w-2xl">{guide.excerpt}</p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-4 text-left">
          <div className="flex items-center gap-3">
            <span className="relative size-11 overflow-hidden rounded-full border-2 border-brand-soft-strong bg-brand-soft">
              <Image src="/images/doctor/profile-portrait.webp" alt="" fill sizes="44px" className="object-cover object-top" />
            </span>
            <span>
              <span className="flex items-center gap-1.5 font-semibold text-ink">
                {siteConfig.name}
                <BadgeCheck className="size-4 text-accent-deep" aria-hidden="true" />
              </span>
              <span className="block text-[0.85rem] text-muted">{siteConfig.doctor.designation}</span>
            </span>
          </div>
          <span className="hidden h-9 w-px bg-line sm:block" aria-hidden="true" />
          <span className="flex items-center gap-2 text-[0.95rem] text-muted">
            <Clock className="size-4 text-accent-deep" aria-hidden="true" />
            {guideReadMinutes(guide)} min read
          </span>
        </div>
      </header>

      {/* Wide photo */}
      <div className="container-site mt-10 lg:mt-12">
        <div className="relative aspect-[4/3] overflow-hidden rounded-[var(--radius-media)] bg-brand-soft shadow-lift sm:aspect-[16/9] lg:aspect-[21/9]">
          <Image src={guide.image.src} alt={guide.image.alt} fill priority sizes="(min-width: 1280px) 80rem, 94vw" className="object-cover" />
        </div>
      </div>

      {/* Body + sidebar */}
      <div className="container-site grid gap-14 pb-20 pt-12 lg:grid-cols-[minmax(0,1fr)_19rem] lg:gap-16 xl:grid-cols-[minmax(0,1fr)_20rem] xl:gap-20 lg:pb-24 lg:pt-16">
        <article className="min-w-0">
          <section className="rounded-[var(--radius-card)] border border-brand/10 bg-brand-soft p-6 sm:p-8" aria-labelledby="takeaways-title">
            <h2 id="takeaways-title" className="font-sans text-[0.8rem] font-bold uppercase tracking-[0.18em] text-accent-deep">
              Key takeaways
            </h2>
            <ul className="mt-5 grid gap-3.5">
              {guide.takeaways.map((t) => (
                <li key={t} className="flex gap-3 text-[1.02rem] text-ink-soft">
                  <CircleCheck className="mt-0.5 size-5 shrink-0 text-accent-deep" aria-hidden="true" />
                  {t}
                </li>
              ))}
            </ul>
          </section>

          <p className="mt-10 text-[1.1rem] leading-[1.8] text-ink-soft">{guide.intro}</p>

          {sections.map((s) => (
            <Section key={s.id} section={s} id={s.id} />
          ))}

          {videos.length > 0 && (
            <section id="videos" className="mt-14 scroll-mt-28" aria-labelledby="videos-title">
              <h2 id="videos-title" className="flex items-center gap-3 font-display text-[clamp(1.6rem,1.2rem+1.2vw,2.15rem)] font-bold leading-tight tracking-tight">
                <PlayCircle className="size-8 shrink-0 text-accent-deep" strokeWidth={1.75} aria-hidden="true" />
                Watch and learn
              </h2>
              <p className="mt-3 text-ink-soft">Short explainers from {siteConfig.shortName} on this topic.</p>
              <div className="mt-6">
                <ArticleVideos videos={videos} />
              </div>
            </section>
          )}

          {guide.faqs.length > 0 && (
            <section id="questions" className="mt-14 scroll-mt-28" aria-labelledby="questions-title">
              <h2 id="questions-title" className="font-display text-[clamp(1.6rem,1.2rem+1.2vw,2.15rem)] font-bold leading-tight tracking-tight">
                Frequently asked questions
              </h2>
              <div className="mt-6 grid gap-3">
                {guide.faqs.map((f, i) => (
                  <details
                    key={f.q}
                    open={i === 0}
                    className="group rounded-[1.25rem] border border-line bg-white px-5 transition-[border-color,box-shadow] open:border-brand/25 open:shadow-lift sm:px-6"
                  >
                    <summary className="flex cursor-pointer list-none items-center gap-4 py-5 [&::-webkit-details-marker]:hidden sm:gap-5">
                      <span className="w-10 shrink-0 font-display text-[1.9rem] font-bold leading-none tabular-nums text-brand-soft-strong transition-colors group-open:text-brand">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span className="flex-1 font-display text-[1.12rem] font-semibold leading-snug tracking-tight">{f.q}</span>
                      <span className="grid size-9 shrink-0 place-items-center rounded-full bg-brand-soft text-accent-deep transition-[transform,background-color,color] duration-300 group-open:rotate-45 group-open:bg-brand group-open:text-white">
                        <Plus className="size-4" aria-hidden="true" />
                      </span>
                    </summary>
                    <p className="pb-6 pl-14 pr-2 text-ink-soft sm:pl-15 sm:pr-14">{f.a}</p>
                  </details>
                ))}
              </div>
            </section>
          )}

          {guide.sources.length > 0 && (
            <div className="mt-14 border-t border-line pt-6">
              <h2 className="font-sans text-[0.8rem] font-bold uppercase tracking-[0.18em] text-muted">Checked against</h2>
              <ul className="mt-3 grid gap-1.5">
                {guide.sources.map((s) => (
                  <li key={s.url}>
                    <a href={s.url} target="_blank" rel="noopener noreferrer" className="text-[0.95rem] text-brand underline underline-offset-4 hover:text-accent-deep">
                      {s.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Author */}
          <div className="mt-10 flex flex-col gap-5 rounded-[var(--radius-card)] border border-line bg-white p-6 shadow-lift sm:flex-row sm:p-8">
            <span className="relative size-20 shrink-0 overflow-hidden rounded-2xl bg-brand-soft">
              <Image src="/images/doctor/profile-portrait.webp" alt={siteConfig.name} fill sizes="80px" className="object-cover object-top" />
            </span>
            <div className="min-w-0">
              <p className="text-[0.78rem] font-bold uppercase tracking-[0.18em] text-muted">About the author</p>
              <p className="mt-1.5 font-display text-[1.3rem] font-bold leading-snug">{siteConfig.name}</p>
              <p className="text-[0.92rem] font-semibold text-accent-deep">{siteConfig.doctor.qualifications}</p>
              <p className="mt-3 text-[0.95rem] text-ink-soft">
                {siteConfig.doctor.designation} and {siteConfig.doctor.subDesignation.toLowerCase()}, consulting at {where}.
              </p>
              <Link href="/about" className="mt-4 inline-flex items-center gap-1.5 font-semibold text-brand hover:text-accent-deep">
                More about {siteConfig.shortName} <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <p className="mt-8 flex gap-3 rounded-[var(--radius-card)] bg-brand-soft px-5 py-4 text-[0.95rem] text-ink-soft">
            <Info className="mt-0.5 size-5 shrink-0 text-accent-deep" aria-hidden="true" />
            <span>
              <strong className="text-ink">Medical disclaimer:</strong> this guide is general information and does not replace a
              consultation. In an emergency, call {siteConfig.contact.emergency}.
            </span>
          </p>

          <Link href="/patient-education" className="mt-8 inline-flex items-center gap-2 font-semibold text-brand hover:text-accent-deep">
            <ArrowLeft className="size-4" aria-hidden="true" /> All patient guides
          </Link>
        </article>

        {/* Sidebar */}
        <aside className="grid content-start gap-6 lg:sticky lg:top-28 lg:self-start">
          <div className="hidden lg:block">
            <ArticleToc items={toc} title="On this page" variant="rule" />
          </div>
          <div className="relative overflow-hidden rounded-[1.5rem] bg-gradient-to-br from-brand to-navy p-6 text-on-ink shadow-brand">
            <h2 className="font-display text-[1.35rem] font-bold leading-tight text-white">Have questions about your care?</h2>
            <p className="mt-3 text-[0.92rem] text-on-ink-muted">Book a consultation with {siteConfig.shortName} at {where}.</p>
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
          </div>
          {related.length > 0 && (
            <div className="rounded-[1.5rem] border border-line bg-white p-6">
              <h2 className="font-sans text-[0.78rem] font-bold uppercase tracking-[0.18em] text-muted">Related care</h2>
              <ul className="mt-3 grid">
                {related.map((r) => (
                  <li key={r.href}>
                    <Link href={r.href} className="group flex items-center justify-between gap-3 rounded-lg py-2.5 text-[0.95rem] font-semibold text-ink hover:text-brand">
                      {r.label}
                      <ArrowRight className="size-4 shrink-0 text-accent-deep transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </aside>
      </div>

      {/* Keep reading: the other guides */}
      {others.length > 0 && (
        <section className="border-t border-line bg-white py-16 lg:py-20" aria-labelledby="keep-reading">
          <div className="container-site">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <h2 id="keep-reading" className="type-h2">Keep reading</h2>
              <Link href="/patient-education" className="inline-flex items-center gap-1.5 font-semibold text-brand hover:text-accent-deep">
                All patient guides <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </div>
            <ul className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {others.map((g) => (
                <li key={g.slug}>
                  <GuideCard guide={g} sizes="(min-width: 1024px) 30vw, (min-width: 768px) 45vw, 92vw" compact />
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}
    </>
  );
}

function Section({ section: s, id }: { section: GuideSection; id: string }) {
  return (
    <section id={id} className="mt-14 scroll-mt-28" aria-labelledby={`${id}-title`}>
      <h2 id={`${id}-title`} className="font-display text-[clamp(1.6rem,1.2rem+1.2vw,2.15rem)] font-bold leading-tight tracking-tight">
        {s.heading}
      </h2>
      <div className="mt-5 grid gap-5">
        {s.paragraphs?.map((p) => (
          <p key={p.slice(0, 40)} className="text-[1.05rem] leading-[1.8] text-ink-soft">{p}</p>
        ))}

        {s.points && (
          <ul className="grid gap-3">
            {s.points.map((p) => (
              <li key={p.text} className="flex gap-3 text-[1.03rem] leading-[1.7] text-ink-soft">
                <span className="mt-[0.7em] size-1.5 shrink-0 rounded-full bg-accent-deep" aria-hidden="true" />
                <span>
                  {p.lead && <strong className="font-semibold text-ink">{p.lead}</strong>}
                  {p.lead && (/^[(:]/.test(p.text) ? " " : ": ")}
                  {p.text}
                </span>
              </li>
            ))}
          </ul>
        )}

        {s.steps && (
          <ol className="grid gap-3">
            {s.steps.map((st, i) => (
              <li key={st.title} className="flex gap-4 rounded-[1.25rem] border border-line bg-white p-5 sm:gap-5 sm:p-6">
                <span className="grid size-9 shrink-0 place-items-center rounded-full bg-brand text-[0.9rem] font-bold tabular-nums text-white">
                  {i + 1}
                </span>
                <span>
                  <span className="block font-display text-[1.1rem] font-semibold leading-snug text-ink">{st.title}</span>
                  <span className="mt-1.5 block text-ink-soft">{st.text}</span>
                </span>
              </li>
            ))}
          </ol>
        )}

        {s.table && (
          <div className="overflow-x-auto rounded-[1.25rem] border border-line">
            <table className="w-full min-w-[36rem] border-collapse text-left text-[0.95rem]">
              <thead>
                <tr className="bg-brand text-white">
                  <th scope="col" className="p-4 font-semibold"><span className="sr-only">Compare</span></th>
                  {s.table.columns.map((c) => (
                    <th key={c} scope="col" className="p-4 font-display text-[1.05rem] font-bold">{c}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {s.table.rows.map((r) => (
                  <tr key={r.label} className="border-t border-line align-top even:bg-brand-soft/50">
                    <th scope="row" className="p-4 font-semibold text-ink">{r.label}</th>
                    {r.cells.map((c, i) => (
                      <td key={i} className="p-4 text-ink-soft">{c}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {s.callouts?.map((c) => <Callout key={c.title} callout={c} />)}
      </div>
    </section>
  );
}

/** Tip in soft blue; urgent-care warning in the site's warning red. */
function Callout({ callout: c }: { callout: GuideCallout }) {
  const warning = c.tone === "warning";
  const Icon = warning ? TriangleAlert : Lightbulb;
  return (
    <aside
      className={cn(
        "flex gap-4 rounded-[1.25rem] border p-5 sm:p-6",
        warning ? "border-red-200 bg-red-50" : "border-brand/15 bg-brand-soft/60",
      )}
    >
      <Icon className={cn("mt-0.5 size-6 shrink-0", warning ? "text-red-700" : "text-accent-deep")} strokeWidth={1.75} aria-hidden="true" />
      <div>
        <p className={cn("font-display text-[1.08rem] font-semibold", warning ? "text-red-900" : "text-ink")}>{c.title}</p>
        <p className="mt-1.5 text-ink-soft">{c.body}</p>
        {c.link && (
          <Link href={c.link.href} className="mt-3 inline-flex items-center gap-1.5 font-semibold text-brand hover:text-accent-deep">
            {c.link.label} <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        )}
      </div>
    </aside>
  );
}
