import Image from "next/image";
import Link from "next/link";
import { Clock } from "lucide-react";
import { guides } from "@/data/media";
import { pageMetadata } from "@/lib/metadata";
import { PageHero } from "@/components/sections/shared/PageHero";
import { VideoGallery } from "@/components/media/VideoGallery";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CtaBand } from "@/components/sections/shared/CtaBand";

export const metadata = pageMetadata({
  title: "Patient education",
  description:
    "Videos and plain-language guides from Dr B Karthikeya Raman Reddy on fatty liver, endoscopy, EUS and ERCP, and preparing for your consultation.",
  path: "/patient-education",
});

export default function PatientEducationPage() {
  return (
    <>
      <PageHero
        title="Patient education"
        intro="Short videos and guides to help you understand your condition and prepare for tests. They support, but don't replace, your consultation."
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "Patient education", path: "/patient-education" },
        ]}
      />

      <section className="section-y" aria-labelledby="guides-title">
        <div className="container-site">
          <SectionHeading id="guides-title" title="Guides" />
          <ul className="mt-10 grid gap-6 md:grid-cols-2">
            {guides.map((g) => (
              <li key={g.slug}>
                <Link href={`/patient-education/${g.slug}`} className="group block">
                  <span className="relative block aspect-[16/9] overflow-hidden rounded-[var(--radius-media)] bg-white">
                    <Image
                      src={g.image.src}
                      alt={g.image.alt}
                      fill
                      sizes="(min-width: 768px) 45vw, 92vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                    />
                  </span>
                  <span className="mt-5 flex items-center gap-2 text-[0.88rem] text-muted">
                    <Clock className="size-4" aria-hidden="true" /> {g.readMinutes} minute read
                  </span>
                  <span className="mt-2 block font-display text-[1.45rem] font-semibold leading-snug tracking-tight group-hover:text-accent-deep">
                    {g.title}
                  </span>
                  <span className="mt-2 block max-w-[60ch] text-muted">{g.excerpt}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section-y border-y border-line bg-white" aria-labelledby="videos-title">
        <div className="container-site">
          <SectionHeading id="videos-title" title="Videos" intro="Dr Karthikeya's introduction and his CARE Hospitals videos on fatty liver." />
          <div className="mt-10">
            <VideoGallery />
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
