import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getGuide, guides } from "@/data/media";
import { getCondition } from "@/data/conditions";
import { getProcedure } from "@/data/procedures";
import { doctorVideos } from "@/data/videos";
import { siteConfig } from "@/config/site";
import { pageMetadata } from "@/lib/metadata";
import { JsonLd, breadcrumbSchema, faqSchema } from "@/lib/jsonld";
import { GuideDetail } from "@/components/sections/education/GuideDetail";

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

  const videos = g.videos.map((id) => doctorVideos.find((v) => v.youtubeId === id)).filter((v) => v !== undefined);
  const related = [
    ...g.relatedConditions
      .map(getCondition)
      .filter((c) => c !== undefined)
      .map((c) => ({ label: c.shortName, href: `/conditions/${c.slug}` })),
    ...g.relatedProcedures
      .map(getProcedure)
      .filter((p) => p !== undefined)
      .map((p) => ({ label: p.shortName ?? p.name, href: `/procedures/${p.slug}` })),
  ];
  const others = guides.filter((o) => o.slug !== g.slug);

  return (
    <>
      <GuideDetail guide={g} videos={videos} related={related} others={others} />
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Patient education", path: "/patient-education" },
          { name: g.title, path },
        ])}
      />
      {g.faqs.length > 0 && <JsonLd data={faqSchema(g.faqs)} />}
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "MedicalWebPage",
          headline: g.title,
          description: g.excerpt,
          url: `${siteConfig.url}${path}`,
          image: `${siteConfig.url}${g.image.src}`,
          author: { "@id": `${siteConfig.url}/#physician` },
          inLanguage: "en-IN",
        }}
      />
    </>
  );
}
