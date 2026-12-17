import { Mail, Phone } from "lucide-react";
import { siteConfig } from "@/config/site";
import { generalFaqs } from "@/data/faqs";
import { locations } from "@/data/locations";
import { pageMetadata } from "@/lib/metadata";
import { PageHero } from "@/components/sections/shared/PageHero";
import { LocationsBooking } from "@/components/sections/shared/LocationsBooking";
import { WarningSigns } from "@/components/sections/shared/WarningSigns";
import { FaqSection } from "@/components/sections/shared/FaqSection";

export const metadata = pageMetadata({
  title: "Book an appointment",
  description:
    "Book a consultation with Dr B Karthikeya Raman Reddy at CARE Hospitals, HITEC City (Mon–Sat, 10 AM – 4 PM) or Shreshta Sunrise Hospital, Shamshabad. Call +91 98850 30699.",
  path: "/contact",
});

export default function ContactPage() {
  const { contact } = siteConfig;
  const quick = [
    { icon: Phone, label: "Appointments", value: contact.phone, href: contact.phoneHref },
    { icon: Phone, label: "CARE Hospitals desk", value: contact.careBookingPhone, href: contact.careBookingPhoneHref },
    { icon: Mail, label: "Email", value: contact.email, href: contact.emailHref },
  ];
  return (
    <>
      <PageHero
        title="Book an appointment"
        intro="Call, or send a request and the clinic will call you back to confirm a time."
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "Contact", path: "/contact" },
        ]}
      >
        <ul className="grid gap-3 sm:grid-cols-3">
          {quick.map(({ icon: Icon, label, value, href }) => (
            <li key={label}>
              <a href={href} className="block rounded-[var(--radius-card)] border border-line bg-white p-4 transition-colors hover:border-accent">
                <Icon className="size-5 text-accent-deep" aria-hidden="true" />
                <span className="mt-3 block text-[0.85rem] text-muted">{label}</span>
                <span className="block break-words font-semibold">{value}</span>
              </a>
            </li>
          ))}
        </ul>
      </PageHero>

      <LocationsBooking />

      <section className="pb-4 pt-16" aria-labelledby="maps-title">
        <div className="container-site">
          <h2 id="maps-title" className="type-h3">Find the hospitals</h2>
          <div className="mt-6 grid gap-5 md:grid-cols-2">
            {locations.map((l) => (
              <div key={l.id} className="overflow-hidden rounded-[var(--radius-card)] border border-line">
                <iframe
                  title={`Map of ${l.name}`}
                  src={`https://www.google.com/maps?q=${encodeURIComponent(l.mapEmbedQuery)}&output=embed`}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="aspect-[16/10] w-full"
                />
                <p className="px-5 py-4 font-semibold">{l.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <WarningSigns />
      <FaqSection faqs={generalFaqs} />
    </>
  );
}
