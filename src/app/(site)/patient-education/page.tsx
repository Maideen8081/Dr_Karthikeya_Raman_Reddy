import { ShieldCheck } from "lucide-react";
import { guides } from "@/data/media";
import { siteConfig } from "@/config/site";
import { pageMetadata } from "@/lib/metadata";
import { JsonLd, breadcrumbSchema } from "@/lib/jsonld";
import { GuideCard } from "@/components/sections/education/GuideCard";

export const metadata = pageMetadata({
  title: "Patient education",
  description: `Plain-language guides from ${siteConfig.shortName} on your first consultation, endoscopy, EUS and ERCP, fatty liver, and preparing for an endoscopy.`,
  path: "/patient-education",
});

const breadcrumbs = [
  { name: "Home", path: "/" },
  { name: "Patient education", path: "/patient-education" },
];

// Centred header as on the About and Contact pages, then the guides. No closing booking band (user request).
export default function PatientEducationPage() {
  return (
    <>
      <section className="bg-white pb-4 pt-14 text-center lg:pt-20" aria-labelledby="education-title">
        <div className="container-site">
          <h1
            id="education-title"
            className="mx-auto max-w-4xl font-display text-[clamp(2.5rem,1.6rem+3.4vw,4.5rem)] font-bold leading-[1.04] tracking-[-0.03em]"
          >
            Patient education
          </h1>
          <p className="type-lead mx-auto mt-6 max-w-2xl">
            Plain-language guides to help you understand your condition and prepare for tests. They support, but don&apos;t
            replace, your consultation.
          </p>
          <p className="mx-auto mt-5 max-w-2xl text-[0.92rem] text-muted">
            <ShieldCheck className="mr-1.5 inline size-4.5 -translate-y-px align-middle text-accent-deep" aria-hidden="true" />
            Every guide is checked against NHS or NIDDK patient information, linked at the end.
          </p>
        </div>
        <JsonLd data={breadcrumbSchema(breadcrumbs)} />
      </section>

      <section className="pb-20 pt-12 lg:pb-28 lg:pt-16" aria-label="Guides">
        <div className="container-site">
          <ul className="grid gap-8 md:grid-cols-2">
            {guides.map((g) => (
              <li key={g.slug}>
                <GuideCard guide={g} sizes="(min-width: 768px) 45vw, 92vw" />
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
