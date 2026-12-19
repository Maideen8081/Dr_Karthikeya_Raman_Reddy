import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getCondition } from "@/data/conditions";
import { getProcedure, procedures } from "@/data/procedures";
import { pageMetadata } from "@/lib/metadata";
import { JsonLd, medicalPageSchema } from "@/lib/jsonld";
import { locations } from "@/data/locations";
import { ArticleDetail, type ArticleFact } from "@/components/sections/shared/article/ArticleDetail";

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

  const relatedConditions = p.relatedConditions.map(getCondition).filter((c) => c !== undefined);

  // Two more procedures to read next: the ones that follow in the list.
  const index = procedures.indexOf(p);
  const keepReading = [...procedures.slice(index + 1), ...procedures.slice(0, index)].slice(0, 2);

  const facts: ArticleFact[] = [
    { label: "Used for", value: p.usedFor },
    ...(relatedConditions.length
      ? [{ label: "Helps with", value: relatedConditions.slice(0, 2).map((c) => c.shortName).join(", "), detail: relatedConditions.length > 2 ? `and ${relatedConditions.length - 2} more` : undefined }]
      : []),
    { label: "Consultations", value: `${locations.length} hospitals`, detail: locations.map((l) => l.area).join(" · ") },
  ];

  const path = `/procedures/${p.slug}`;
  return (
    <>
      <ArticleDetail
        category="Advanced Endoscopy"
        categoryHref="/procedures"
        title={p.name}
        lead={p.summary}
        image={p.image}
        facts={facts}
        sections={[
          { title: "Overview", paragraphs: p.overview },
          { title: "When it is advised", items: p.whenConsidered },
          { title: "How to prepare", items: p.preparation },
          { title: "During the procedure", items: p.duringProcedure },
          { title: "Recovery", items: p.recovery },
          { title: "Risks and alternatives", paragraphs: [p.risks, p.alternatives] },
        ]}
        notice={{
          title: "Before you book",
          body: "A procedure is scheduled after consultation. The hospital gives you written preparation instructions for your booking.",
        }}
        faqs={p.faqs}
        related={relatedConditions.map((c) => ({ label: c.shortName, href: `/conditions/${c.slug}` }))}
        relatedTitle="Conditions it helps with"
        bookingTitle="Planning a procedure?"
        keepReading={keepReading.map((o) => ({
          label: o.shortName,
          href: `/procedures/${o.slug}`,
          image: o.image,
          category: "Advanced Endoscopy",
          detail: o.usedFor,
        }))}
        keepReadingHref="/procedures"
        keepReadingLabel="All procedures"
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "Advanced Endoscopy", path: "/procedures" },
          { name: p.shortName, path },
        ]}
      />
      <JsonLd data={medicalPageSchema({ name: p.name, description: p.summary, path, kind: "procedure" })} />
    </>
  );
}
