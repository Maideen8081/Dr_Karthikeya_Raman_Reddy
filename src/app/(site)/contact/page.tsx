import { siteConfig } from "@/config/site";
import { generalFaqs } from "@/data/faqs";
import { contactPage } from "@/data/contact";
import { locations } from "@/data/locations";
import { pageMetadata } from "@/lib/metadata";
import { ContactIntro } from "@/components/sections/contact/ContactIntro";
import { Directions } from "@/components/sections/contact/Directions";
import { BookingBand } from "@/components/sections/contact/BookingBand";
import { FaqSection } from "@/components/sections/shared/FaqSection";

export const metadata = pageMetadata({
  title: "Book an appointment",
  description: `Book a consultation with ${siteConfig.name} at ${locations.map((l) => l.name).join(" or ")}. Call ${siteConfig.contact.phone}.`,
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <ContactIntro
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "Contact Us", path: "/contact" },
        ]}
      />
      <Directions locations={locations} intro={contactPage.directions.intro} />
      <BookingBand />
      <FaqSection
        faqs={generalFaqs}
        kicker="Frequently asked"
        layout="centered"
        title={
          <>
            Questions, <em className="text-accent-deep">answered</em>
          </>
        }
      />
    </>
  );
}
