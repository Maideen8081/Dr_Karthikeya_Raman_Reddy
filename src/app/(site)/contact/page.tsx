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
  description:
    "Book a consultation with Dr B Karthikeya Raman Reddy at CARE Hospitals, HITEC City (Mon–Sat, 10 AM – 4 PM) or Shreshta Sunrise Hospital, Shamshabad. Call +91 98850 30699.",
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
