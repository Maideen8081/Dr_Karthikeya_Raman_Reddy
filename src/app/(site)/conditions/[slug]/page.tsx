import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { conditions, getCondition } from "@/data/conditions";
import { getProcedure } from "@/data/procedures";
import { pageMetadata } from "@/lib/metadata";
import { JsonLd, medicalPageSchema } from "@/lib/jsonld";
import { doctorVideos } from "@/data/videos";
import { locations } from "@/data/locations";
import { ArticleDetail, type ArticleFact } from "@/components/sections/shared/article/ArticleDetail";

export const dynamicParams = false;

export function generateStaticParams() {
  return conditions.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: PageProps<"/conditions/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const c = getCondition(slug);
  if (!c) return {};
  return pageMetadata({
    title: c.metaTitle ?? `${c.shortName} treatment in Hyderabad`,
    description: c.summary,
    path: `/conditions/${c.slug}`,
    image: c.image.src,
    imageAlt: c.image.alt,
    type: "article",
  });
}

export default async function ConditionPage({ params }: PageProps<"/conditions/[slug]">) {
  const { slug } = await params;
  const c = getCondition(slug);
  if (!c) notFound();

  const relatedProcedures = c.relatedProcedures.map(getProcedure).filter((p) => p !== undefined);
  const videos = (c.videos ?? []).map((id) => doctorVideos.find((v) => v.youtubeId === id)).filter((v) => v !== undefined);

  // Two more conditions to read next: same care area first, then the ones that follow in the list.
  const index = conditions.indexOf(c);
  const others = [...conditions.slice(index + 1), ...conditions.slice(0, index)];
  const keepReading = [...others.filter((o) => o.group === c.group), ...others.filter((o) => o.group !== c.group)].slice(0, 2);

  const facts: ArticleFact[] = [
    { label: "Care area", value: c.group, detail: "Conditions and care" },
    ...(relatedProcedures.length
      ? [{ label: "Related procedures", value: relatedProcedures.slice(0, 2).map((p) => p.shortName).join(", "), detail: relatedProcedures.length > 2 ? `and ${relatedProcedures.length - 2} more` : undefined }]
      : []),
    { label: "Consultations", value: `${locations.length} hospitals`, detail: locations.map((l) => l.area).join(" · ") },
  ];

  const path = `/conditions/${c.slug}`;
  return (
    <>
      <ArticleDetail
        category={c.group}
        categoryHref="/conditions"
        title={c.name}
        lead={c.summary}
        image={c.image}
        facts={facts}
        sections={[
          { title: "Overview", paragraphs: c.overview },
          { title: "Common symptoms", items: c.symptoms },
          { title: "Causes and risk factors", items: c.causes },
          { title: "How it is diagnosed", items: c.evaluation },
          { title: "Treatment options", items: c.treatment },
        ]}
        notice={{ title: "When to see a doctor", body: c.whenToSeeDoctor }}
        videos={videos}
        faqs={c.faqs}
        related={relatedProcedures.map((p) => ({ label: p.shortName, href: `/procedures/${p.slug}` }))}
        relatedTitle="Related procedures"
        bookingTitle="Have questions about your condition?"
        keepReading={keepReading.map((o) => ({
          label: o.shortName,
          href: `/conditions/${o.slug}`,
          image: o.image,
          category: o.group,
          detail: o.summary,
        }))}
        keepReadingHref="/conditions"
        keepReadingLabel="All conditions"
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "Conditions", path: "/conditions" },
          { name: c.shortName, path },
        ]}
      />
      <JsonLd data={medicalPageSchema({ name: c.name, description: c.summary, path, kind: "condition" })} />
    </>
  );
}
