import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { getGuide, guides } from "@/data/media";
import { getCondition } from "@/data/conditions";
import { siteConfig } from "@/config/site";
import { pageMetadata } from "@/lib/metadata";
import { JsonLd } from "@/lib/jsonld";
import { PageHero } from "@/components/sections/shared/PageHero";
import { CtaBand } from "@/components/sections/shared/CtaBand";

export const dynamicParams = false;

export function generateStaticParams() {
  return guides.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }: PageProps<"/patient-education/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const g = getGuide(slug);
  if (!g) return {};
  return pageMetadata({
    title: g.title,
    description: g.excerpt,
    path: `/patient-education/${g.slug}`,
    image: g.image.src,
    imageAlt: g.image.alt,
    type: "article",
  });
}

export default async function GuidePage({ params }: PageProps<"/patient-education/[slug]">) {
  const { slug } = await params;
  const g = getGuide(slug);
  if (!g) notFound();
  const path = `/patient-education/${g.slug}`;
  const related = g.relatedConditions.map(getCondition).filter((c) => c !== undefined);

  return (
    <>
      <PageHero
        title={g.title}
        intro={g.excerpt}
        image={g.image}
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "Patient education", path: "/patient-education" },
          { name: g.title, path },
        ]}
      >
        <p className="text-[0.92rem] text-muted">
          {g.readMinutes} minute read. Written for patients of {siteConfig.name}.
        </p>
      </PageHero>

      <article className="section-y">
        <div className="container-site max-w-3xl">
          {g.sections.map((s) => (
            <section key={s.heading} className="mt-12 first:mt-0">
              <h2 className="type-h3">{s.heading}</h2>
              <div className="prose-body mt-4">
                {s.body.map((p) => (
                  <p key={p.slice(0, 30)} className="text-[1.08rem]">{p}</p>
                ))}
              </div>
            </section>
          ))}

          {g.sources.length > 0 && (
            <div className="mt-14 border-t border-line pt-6">
              <h2 className="font-sans text-[0.95rem] font-semibold text-muted">Checked against</h2>
              <ul className="mt-3 grid gap-1.5">
                {g.sources.map((s) => (
                  <li key={s.url}>
                    <a href={s.url} target="_blank" rel="noopener noreferrer" className="text-[0.95rem] text-brand underline underline-offset-4 hover:text-accent-deep">
                      {s.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {related.length > 0 && (
            <div className="mt-16 rounded-[var(--radius-card)] border border-line bg-white p-6 shadow-lift">
              <h2 className="font-display text-lg font-semibold">Read next</h2>
              <ul className="mt-3 grid gap-2">
                {related.map((c) => (
                  <li key={c.slug}>
                    <Link href={`/conditions/${c.slug}`} className="flex items-center gap-2 font-semibold text-accent-deep hover:underline">
                      {c.name} <ArrowUpRight className="size-4" aria-hidden="true" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </article>

      <CtaBand />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "MedicalWebPage",
          headline: g.title,
          description: g.excerpt,
          url: `${siteConfig.url}${path}`,
          author: { "@id": `${siteConfig.url}/#physician` },
          inLanguage: "en-IN",
        }}
      />
    </>
  );
}
