import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowUpRight, CalendarCheck, Check, Phone } from "lucide-react";
import { siteConfig } from "@/config/site";
import { locations } from "@/data/locations";
import { hoursSummary } from "@/lib/hours";
import { ButtonLink } from "@/components/ui/Button";

export type DetailBlock = { title: string; items?: string[]; paragraphs?: string[] };

/** Article body plus a sticky booking sidebar, shared by condition and procedure pages. */
export function DetailLayout({
  overview,
  blocks,
  notice,
  related,
  relatedTitle,
}: {
  overview: string[];
  blocks: DetailBlock[];
  notice?: { title: string; body: string };
  related: { label: string; href: string; detail?: string }[];
  relatedTitle: string;
}) {
  return (
    <section className="section-y">
      <div className="container-site grid gap-14 lg:grid-cols-[1.35fr_0.65fr] lg:gap-16">
        <article>
          <div className="prose-body">
            {overview.map((p) => (
              <p key={p.slice(0, 30)} className="text-[1.12rem]">{p}</p>
            ))}
          </div>

          {blocks.map((b) => (
            <Block key={b.title} title={b.title}>
              {b.paragraphs?.map((p) => (
                <p key={p.slice(0, 30)} className="max-w-[68ch] text-ink-soft">{p}</p>
              ))}
              {b.items && (
                <ul className="grid gap-3 sm:grid-cols-2">
                  {b.items.map((item) => (
                    <li key={item} className="flex gap-3 rounded-xl border border-line bg-white px-4 py-3.5 text-[0.98rem]">
                      <Check className="mt-0.5 size-5 shrink-0 text-accent-deep" aria-hidden="true" />
                      {item}
                    </li>
                  ))}
                </ul>
              )}
            </Block>
          ))}

          <p className="mt-14 rounded-xl border border-line px-5 py-4 text-[0.9rem] text-muted">
            This page is general information and does not replace a consultation. Dr Karthikeya advises on your own
            situation after examining you and reviewing your reports.
          </p>
        </article>

        <aside className="grid content-start gap-6 lg:sticky lg:top-32 lg:self-start">
          {notice && (
            <div className="rounded-[var(--radius-card)] border border-line border-l-4 border-l-accent bg-white p-6 shadow-lift">
              <h2 className="font-display text-lg font-semibold">{notice.title}</h2>
              <p className="mt-2 text-[0.95rem] text-ink-soft">{notice.body}</p>
            </div>
          )}

          <div className="rounded-[var(--radius-card)] border border-line bg-white p-6 shadow-lift">
            <h2 className="font-display text-xl font-semibold">Talk to Dr Karthikeya</h2>
            <ul className="mt-3 grid gap-3 text-[0.95rem] text-muted">
              {locations.map((l) => (
                <li key={l.id}>
                  <span className="block font-semibold text-ink-soft">{l.name}</span>
                  {hoursSummary(l.hours.filter((h) => h.time !== "Closed")).join(" · ")}
                </li>
              ))}
            </ul>
            <div className="mt-6 grid gap-3">
              <ButtonLink href="/contact#appointment" icon={<CalendarCheck className="size-4" aria-hidden="true" />}>
                Book appointment
              </ButtonLink>
              <ButtonLink
                href={siteConfig.contact.phoneHref}
                variant="outline"

                icon={<Phone className="size-4" aria-hidden="true" />}
              >
                {siteConfig.contact.phone}
              </ButtonLink>
            </div>
          </div>

          {related.length > 0 && (
            <div className="rounded-[var(--radius-card)] border border-line p-6">
              <h2 className="font-display text-lg font-semibold">{relatedTitle}</h2>
              <ul className="mt-4 divide-y divide-line">
                {related.map((r) => (
                  <li key={r.href}>
                    <Link href={r.href} className="group flex items-center justify-between gap-4 py-3">
                      <span>
                        <span className="block font-semibold group-hover:text-accent-deep">{r.label}</span>
                        {r.detail && <span className="block text-[0.85rem] text-muted">{r.detail}</span>}
                      </span>
                      <ArrowUpRight className="size-4 shrink-0 text-accent-deep" aria-hidden="true" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </aside>
      </div>
    </section>
  );
}

function Block({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="mt-14">
      <h2 className="type-h3">{title}</h2>
      <div className="mt-5 grid gap-4">{children}</div>
    </div>
  );
}
