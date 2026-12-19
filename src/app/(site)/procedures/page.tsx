import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { procedures } from "@/data/procedures";
import { siteConfig } from "@/config/site";
import { pageMetadata } from "@/lib/metadata";
import { PageHero } from "@/components/sections/shared/PageHero";
import { CtaBand } from "@/components/sections/shared/CtaBand";

export const metadata = pageMetadata({
  title: "Endoscopy and procedures",
  description: `Upper GI endoscopy, colonoscopy, ERCP, EUS, POEM, variceal banding, EMR, stenting, manometry and enteroscopy with ${siteConfig.shortName} in ${siteConfig.address.locality}.`,
  path: "/procedures",
  image: "/images/procedures/ercp.webp",
});

export default function ProceduresPage() {
  return (
    <>
      <PageHero
        title="Endoscopy and procedures"
        intro="From a routine endoscopy to ERCP, EUS and POEM. A procedure is advised after consultation, and you will know why it is needed, how to prepare and what to expect."
        image={{ src: "/images/procedures/eus.webp", alt: "Illustration of endoscopic ultrasound near the pancreas" }}
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "Advanced Endoscopy", path: "/procedures" },
        ]}
      />

      <section className="section-y">
        <ul className="container-site grid gap-5 md:grid-cols-2">
          {procedures.map((p) => (
            <li key={p.slug}>
              <Link
                href={`/procedures/${p.slug}`}
                className="group grid h-full overflow-hidden rounded-[var(--radius-card)] border border-line bg-white transition-[border-color,box-shadow] hover:border-accent/40 hover:shadow-lift sm:grid-cols-[11rem_1fr]"
              >
                <span className="relative block aspect-[16/9] bg-white sm:aspect-auto">
                  <Image src={p.image.src} alt="" fill sizes="(min-width: 640px) 11rem, 92vw" className="object-cover" />
                </span>
                <span className="flex flex-col p-6">
                  <span className="font-display text-[1.25rem] font-semibold leading-snug tracking-tight">{p.name}</span>
                  <span className="mt-1 text-[0.9rem] font-medium text-accent-deep">{p.usedFor}</span>
                  <span className="mt-3 text-[0.95rem] text-muted">{p.summary}</span>
                  <span className="mt-auto flex items-center gap-1.5 pt-4 text-[0.92rem] font-semibold">
                    What to expect <ArrowUpRight className="size-4 text-accent-deep" aria-hidden="true" />
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <CtaBand title="Not sure which test you need?" body="That is what the consultation is for. Bring your reports and your questions." />
    </>
  );
}
