import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { conditions, getCondition } from "@/data/conditions";
import { getProcedure } from "@/data/procedures";
import { pageMetadata } from "@/lib/metadata";
import { JsonLd, medicalPageSchema } from "@/lib/jsonld";
import { PageHero } from "@/components/sections/shared/PageHero";
import { DetailLayout } from "@/components/sections/shared/DetailLayout";
import { FaqSection } from "@/components/sections/shared/FaqSection";
import { CtaBand } from "@/components/sections/shared/CtaBand";

export const dynamicParams = false;

export function generateStaticParams() {
  return conditions.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: PageProps<"/conditions/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const c = getCondition(slug);
  if (!c) return {};
  return pageMetadata({
    title: `${c.shortName} treatment in Hyderabad`,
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

  const related = c.relatedProcedures
    .map(getProcedure)
    .filter((p) => p !== undefined)
    .map((p) => ({ label: p.shortName, href: `/procedures/${p.slug}`, detail: p.usedFor }));

  const path = `/conditions/${c.slug}`;
  return (
    <>
      <PageHero
        title={c.name}
        intro={c.summary}
        image={c.image}
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "Conditions", path: "/conditions" },
          { name: c.shortName, path },
        ]}
      />
      <DetailLayout
        overview={c.overview}
        blocks={[
          { title: "Common symptoms", items: c.symptoms },
          { title: "Causes and risk factors", items: c.causes },
          { title: "How it is diagnosed", items: c.evaluation },
          { title: "Treatment options", items: c.treatment },
        ]}
        notice={{ title: "When to see a doctor", body: c.whenToSeeDoctor }}
        related={related}
        relatedTitle="Related procedures"
      />
      <FaqSection faqs={c.faqs} title={`Questions about ${c.shortName.toLowerCase()}`} />
      <CtaBand />
      <JsonLd data={medicalPageSchema({ name: c.name, description: c.summary, path, kind: "condition" })} />
    </>
  );
}
