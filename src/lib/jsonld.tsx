import { siteConfig } from "@/config/site";
import { locations } from "@/data/locations";
import type { Faq } from "@/types";

/** Renders a JSON-LD block. "<" is escaped so content can never close the script tag. */
export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

const url = siteConfig.url;

export function physicianSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Physician",
    "@id": `${url}/#physician`,
    name: siteConfig.name,
    url,
    image: `${url}${siteConfig.doctor.photo}`,
    description: siteConfig.description,
    telephone: siteConfig.contact.phone,
    email: siteConfig.contact.email,
    medicalSpecialty: ["Gastroenterologic", "Hepatologic"],
    knowsLanguage: siteConfig.doctor.languages,
    hasCredential: siteConfig.doctor.qualifications.split(", ").map((name) => ({
      "@type": "EducationalOccupationalCredential",
      name,
    })),
    memberOf: siteConfig.doctor.memberships.map((name) => ({ "@type": "MedicalOrganization", name })),
    sameAs: [siteConfig.doctor.careProfileUrl],
    workLocation: locations.map((l) => ({
      "@type": "Hospital",
      name: l.name,
      telephone: l.phone,
      address: {
        "@type": "PostalAddress",
        streetAddress: l.address,
        addressLocality: siteConfig.address.locality,
        addressRegion: siteConfig.address.region,
        addressCountry: siteConfig.address.country,
      },
    })),
  };
}

export function faqSchema(faqs: Faq[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: `${url}${item.path}`,
    })),
  };
}

export function medicalPageSchema({ name, description, path, kind }: { name: string; description: string; path: string; kind: "condition" | "procedure" }) {
  return {
    "@context": "https://schema.org",
    "@type": "MedicalWebPage",
    name,
    description,
    url: `${url}${path}`,
    about: { "@type": kind === "condition" ? "MedicalCondition" : "MedicalProcedure", name },
    reviewedBy: { "@id": `${url}/#physician` },
    inLanguage: "en-IN",
  };
}
