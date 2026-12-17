import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getCondition } from "@/data/conditions";
import { getProcedure, procedures } from "@/data/procedures";
import { pageMetadata } from "@/lib/metadata";
import { JsonLd, medicalPageSchema } from "@/lib/jsonld";
import { PageHero } from "@/components/sections/shared/PageHero";
import { DetailLayout } from "@/components/sections/shared/DetailLayout";
import { FaqSection } from "@/components/sections/shared/FaqSection";
import { CtaBand } from "@/components/sections/shared/CtaBand";

export const dynamicParams = false;

export function generateStaticParams() {
  return procedures.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/procedures/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const p = getProcedure(slug);
  if (!p) return {};
  return pageMetadata({
    title: `${p.shortName} in Hyderabad`,
    description: p.summary,
    path: `/procedures/${p.slug}`,
    image: p.image.src,
    imageAlt: p.image.alt,
    type: "article",
  });
}

export default async function ProcedurePage({ params }: PageProps<"/procedures/[slug]">) {
  const { slug } = await params;
  const p = getProcedure(slug);
  if (!p) notFound();

  const related = p.relatedConditions
    .map(getCondition)
    .filter((c) => c !== undefined)
    .map((c) => ({ label: c.shortName, href: `/conditions/${c.slug}`, detail: c.group }));

  const path = `/procedures/${p.slug}`;
  return (
    <>
      <PageHero
        title={p.name}
        intro={p.summary}
        image={p.image}
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "Procedures", path: "/procedures" },
          { name: p.shortName, path },
        ]}
      />
      <DetailLayout
        overview={p.overview}
        blocks={[
          { title: "When it is advised", items: p.whenConsidered },
          { title: "How to prepare", items: p.preparation },
          { title: "During the procedure", items: p.duringProcedure },
          { title: "Recovery", items: p.recovery },
          { title: "Risks", paragraphs: [p.risks] },
        ]}
        notice={{
          title: "Before you book",
          body: "A procedure is scheduled after consultation. The hospital gives you written preparation instructions for your booking.",
        }}
        related={related}
        relatedTitle="Conditions it helps with"
      />
      <FaqSection faqs={p.faqs} title={`Questions about ${p.shortName}`} />
      <CtaBand />
      <JsonLd data={medicalPageSchema({ name: p.name, description: p.summary, path, kind: "procedure" })} />
    </>
  );
}
