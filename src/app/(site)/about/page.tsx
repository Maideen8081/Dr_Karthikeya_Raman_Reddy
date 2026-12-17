import Image from "next/image";
import type { ReactNode } from "react";
import { BadgeCheck, CircleCheck, GraduationCap, Hospital, MapPin, Phone, ScrollText, Trophy } from "lucide-react";
import { siteConfig } from "@/config/site";
import { awards, biography, career, education, expertise, publications } from "@/data/doctor";
import { locations } from "@/data/locations";
import { pageMetadata } from "@/lib/metadata";
import { JsonLd, breadcrumbSchema } from "@/lib/jsonld";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { CtaBand } from "@/components/sections/shared/CtaBand";

export const metadata = pageMetadata({
  title: "About Dr B Karthikeya Raman Reddy",
  description:
    "MBBS, MD (General Medicine), DrNB (Gastroenterology). Consultant gastroenterologist, hepatologist and advanced therapeutic endoscopist at CARE Hospitals, HITEC City and Shreshta Sunrise Hospital, Shamshabad.",
  path: "/about",
  image: "/images/doctor/about-portrait.webp",
});

const breadcrumbs = [
  { name: "Home", path: "/" },
  { name: "About", path: "/about" },
];

// Section order follows the reference About page: overview, expertise, education, journey,
// practice locations, memberships, awards, research.
export default function AboutPage() {
  const { doctor } = siteConfig;
  return (
    <>
      {/* Header */}
      <section className="pt-14 pb-4 text-center lg:pt-20">
        <div className="container-site">
          <h1 className="mx-auto max-w-4xl font-display text-[clamp(2.5rem,1.6rem+3.4vw,4.5rem)] font-bold leading-[1.04] tracking-[-0.03em]">
            About {siteConfig.shortName}
          </h1>
          <p className="type-lead mx-auto mt-6 max-w-2xl">
            {doctor.designation} and {doctor.subDesignation.toLowerCase()} in {siteConfig.address.locality}, caring for
            digestive, liver, pancreas and bile duct conditions.
          </p>
        </div>
        <JsonLd data={breadcrumbSchema(breadcrumbs)} />
      </section>

      {/* 1. Professional overview: portrait and text centred against each other, key facts below (as in the reference) */}
      <section id="overview" className="scroll-mt-32 pt-10 pb-16 lg:pt-14 lg:pb-24">
        <div className="container-site" style={{ maxWidth: "88rem" }}>
          <div className="grid items-center gap-14 lg:grid-cols-[0.85fr_1fr] lg:gap-20">
            <div className="relative pt-4 pr-4 sm:pt-5 sm:pr-5 lg:ml-14">
              <span
                className="absolute inset-y-0 right-0 left-8 rounded-[calc(var(--radius-media)+0.5rem)] border-2 border-accent"
                aria-hidden="true"
              />
              <Sparkles className="absolute -left-4 top-6 hidden sm:block lg:-left-16" />
              <div className="relative aspect-[4/5] overflow-hidden rounded-[var(--radius-media)] bg-white shadow-[0_24px_50px_-24px_rgb(21_39_133/0.35)]">
                <Image
                  src="/images/doctor/about-portrait.webp"
                  alt="Dr B Karthikeya Raman Reddy, gastroenterologist"
                  fill
                  priority
                  sizes="(min-width: 1024px) 40vw, 92vw"
                  className="object-cover object-top"
                />
                <span className="absolute bottom-5 left-5 inline-flex items-center gap-2.5 rounded-full bg-white py-2 pr-4 pl-2 text-[0.92rem] font-semibold shadow-[0_8px_24px_-10px_rgb(8_15_64/0.4)]">
                  <span className="grid size-8 place-items-center rounded-full bg-brand text-white">
                    <Hospital className="size-4" aria-hidden="true" />
                  </span>
                  {locations[0].name}
                </span>
              </div>
            </div>

            <div>
              <Eyebrow className="mb-4">Meet your doctor</Eyebrow>
              <h2 className="type-h2">
                Professional <Accent>overview</Accent>
              </h2>
              <p className="mt-5 font-semibold text-accent-deep">
                {doctor.designation} · {doctor.subDesignation}
              </p>
              <div className="prose-body mt-6 [&_p]:max-w-none">
                {biography.map((p) => (
                  <p key={p.slice(0, 24)}>{p}</p>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-14 rounded-[var(--radius-card)] bg-[linear-gradient(120deg,var(--color-brand),var(--color-navy))] px-7 py-8 shadow-[0_24px_50px_-24px_rgb(8_15_64/0.55)] sm:px-10 sm:py-9">
            <h2 className="font-sans text-[1.35rem] font-bold tracking-[-0.01em] text-white">At a glance</h2>
            <dl className="mt-6 grid gap-y-6 sm:grid-cols-2 lg:grid-cols-4">
              {[
                { k: "Qualifications", v: doctor.qualifications },
                { k: "Clinical experience", v: `${doctor.experienceYears} years` },
                { k: "Medical registration", v: doctor.registration },
                { k: "Consultation languages", v: doctor.languages.join(", ") },
              ].map(({ k, v }) => (
                <div key={k} className="lg:border-l lg:border-white/15 lg:px-6 lg:first:border-l-0 lg:first:pl-0">
                  <dt className="text-[0.75rem] font-bold uppercase tracking-[0.14em] text-accent">{k}</dt>
                  <dd className="mt-2 font-medium leading-snug text-white">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* 2. Areas of expertise */}
      <AboutSection id="expertise" kicker="Expertise" title={<>What he <Accent>specialises</Accent> in</>}>
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {expertise.map((x) => (
            <li key={x} className="flex items-center gap-4 rounded-[var(--radius-card)] border border-line bg-white px-5 py-4">
              <span className="grid size-10 shrink-0 place-items-center rounded-full bg-brand-soft text-brand">
                <CircleCheck className="size-5" aria-hidden="true" />
              </span>
              <span className="font-medium leading-snug">{x}</span>
            </li>
          ))}
        </ul>
      </AboutSection>

      {/* 3. Education and training */}
      <AboutSection id="education" kicker="Qualifications" title={<>Education &amp; <Accent>training</Accent></>}>
        <ol className="grid gap-5 md:grid-cols-3">
          {[...education].reverse().map((e) => (
            <li key={e.degree} className="rounded-[var(--radius-card)] border border-line bg-white p-7">
              <span className="grid size-12 place-items-center rounded-full bg-brand-soft text-brand">
                <GraduationCap className="size-6" aria-hidden="true" />
              </span>
              <p className="mt-5 font-display text-lg font-bold text-accent-deep">{e.year}</p>
              <h3 className="mt-1 text-[1.15rem] font-bold">{e.degree}</h3>
              <p className="mt-2 text-muted">{e.institution}</p>
            </li>
          ))}
        </ol>
      </AboutSection>

      {/* 4. Professional journey */}
      <AboutSection id="journey" kicker="Work experience" title={<>Professional <Accent>journey</Accent></>}>
        <ol className="relative mx-auto max-w-3xl border-l-2 border-brand-soft-strong pl-8">
          {[...career].reverse().map((c) => (
            <li key={c.place} className="relative pb-10 last:pb-0">
              <span
                className="absolute -left-[2.55rem] top-1 size-4 rounded-full border-4 border-white bg-accent ring-2 ring-accent"
                aria-hidden="true"
              />
              <p className="text-[0.9rem] font-semibold text-accent-deep">{c.period}</p>
              <h3 className="mt-1 font-display text-[1.25rem] font-semibold">{c.place}</h3>
              <p className="text-muted">{c.role}</p>
            </li>
          ))}
        </ol>
      </AboutSection>

      {/* 5. Where he practises */}
      <AboutSection id="practice" kicker="Affiliations" title={<>Where he <Accent>practises</Accent></>}>
        <ul className="grid gap-6 md:grid-cols-2">
          {locations.map((l) => (
            <li key={l.id} className="flex flex-col rounded-[var(--radius-card)] border border-line bg-white p-7">
              {l.badge && (
                <span className="self-start rounded-full bg-brand-soft px-3 py-1 text-[0.8rem] font-semibold text-brand">
                  {l.badge}
                </span>
              )}
              <h3 className="mt-4 text-[1.25rem] font-bold">{l.name}</h3>
              <p className="mt-1 font-medium text-accent-deep">{l.role}</p>
              <p className="mt-4 flex gap-3 text-muted">
                <MapPin className="mt-0.5 size-5 shrink-0 text-accent-deep" aria-hidden="true" />
                {l.address}
              </p>
              <p className="mt-3 flex gap-3">
                <Phone className="mt-0.5 size-5 shrink-0 text-accent-deep" aria-hidden="true" />
                <a href={`tel:${l.phone.replace(/\s/g, "")}`} className="font-semibold hover:text-accent-deep">
                  {l.phone}
                </a>
                <span className="text-muted">({l.phoneLabel})</span>
              </p>
              <a
                href={l.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 self-start font-semibold text-brand underline-offset-4 hover:underline"
              >
                Get directions
              </a>
            </li>
          ))}
        </ul>
      </AboutSection>

      {/* 6. Professional membership */}
      <AboutSection id="memberships" kicker="Memberships" title={<>Professional <Accent>membership</Accent></>}>
        <ul className="mx-auto grid max-w-4xl gap-5 sm:grid-cols-2">
          {doctor.memberships.map((m) => (
            <li key={m} className="flex items-center gap-4 rounded-[var(--radius-card)] border border-line bg-white p-6">
              <span className="grid size-12 shrink-0 place-items-center rounded-full bg-brand-soft text-brand">
                <BadgeCheck className="size-6" aria-hidden="true" />
              </span>
              <span className="font-semibold">{m}</span>
            </li>
          ))}
        </ul>
      </AboutSection>

      {/* 7. Awards and achievements: shown once confirmed entries exist in src/data/doctor.ts */}
      {awards.length > 0 && (
        <AboutSection id="awards" kicker="Recognition" title={<>Awards &amp; <Accent>achievements</Accent></>}>
          <ul className="grid gap-5 md:grid-cols-2">
            {awards.map((a) => (
              <li key={a.title} className="flex gap-4 rounded-[var(--radius-card)] border border-line bg-white p-6">
                <Trophy className="size-6 shrink-0 text-accent-deep" aria-hidden="true" />
                <div>
                  <p className="text-[0.9rem] font-semibold text-accent-deep">{a.year}</p>
                  <h3 className="mt-1 font-bold">{a.title}</h3>
                  {a.body && <p className="mt-1 text-muted">{a.body}</p>}
                </div>
              </li>
            ))}
          </ul>
        </AboutSection>
      )}

      {/* 8. Research and publications: shown once confirmed entries exist in src/data/doctor.ts */}
      {publications.length > 0 && (
        <AboutSection id="research" kicker="Research" title={<>Research &amp; <Accent>publications</Accent></>}>
          <ul className="mx-auto grid max-w-4xl gap-px overflow-hidden rounded-[var(--radius-card)] border border-line bg-line">
            {publications.map((p) => (
              <li key={p.title} className="flex gap-4 bg-white px-6 py-5">
                <ScrollText className="mt-0.5 size-5 shrink-0 text-accent-deep" aria-hidden="true" />
                <div>
                  <h3 className="font-semibold">
                    {p.url ? (
                      <a href={p.url} className="hover:text-accent-deep">
                        {p.title}
                      </a>
                    ) : (
                      p.title
                    )}
                  </h3>
                  <p className="mt-1 text-muted">
                    {p.detail}
                    {p.year && ` · ${p.year}`}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </AboutSection>
      )}

      <CtaBand title={`Book a consultation with ${siteConfig.shortName}`} />
    </>
  );
}

/** Centred eyebrow + heading section (every background stays white). */
function AboutSection({ id, kicker, title, children }: { id: string; kicker: string; title: ReactNode; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="scroll-mt-32 py-16 lg:py-24">
      <div className="container-site">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <Eyebrow className="mb-4">{kicker}</Eyebrow>
          <h2 id={`${id}-title`} className="type-h2">
            {title}
          </h2>
        </div>
        {children}
      </div>
    </section>
  );
}

/** Accent word in a heading, underlined like the reference headings. */
function Accent({ children }: { children: ReactNode }) {
  return (
    <span className="text-accent-deep underline decoration-accent decoration-2 underline-offset-[0.18em]">{children}</span>
  );
}

/** Three four-point stars beside the portrait, echoing the reference layout. */
function Sparkles({ className = "" }: { className?: string }) {
  const star = "M12 0 C13 8 16 11 24 12 C16 13 13 16 12 24 C11 16 8 13 0 12 C8 11 11 8 12 0Z";
  return (
    <svg viewBox="0 0 60 110" className={`h-28 w-16 text-accent ${className}`} fill="currentColor" aria-hidden="true">
      <path d={star} transform="translate(4 0) scale(0.75)" />
      <path d={star} transform="translate(18 34) scale(1.6)" />
      <path d={star} transform="translate(8 92) scale(0.55)" />
    </svg>
  );
}
