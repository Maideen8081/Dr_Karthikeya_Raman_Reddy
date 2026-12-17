import type { Faq } from "@/types";
import { Accordion } from "@/components/ui/Accordion";
import { JsonLd, faqSchema } from "@/lib/jsonld";

export function FaqSection({ faqs, title = "Common questions", intro }: { faqs: Faq[]; title?: string; intro?: string }) {
  if (!faqs.length) return null;
  return (
    <section className="section-y" aria-labelledby="faq-title">
      <div className="container-site grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <div>
          <h2 id="faq-title" className="type-h2">{title}</h2>
          {intro && <p className="type-lead mt-5">{intro}</p>}
        </div>
        <Accordion items={faqs} />
      </div>
      <JsonLd data={faqSchema(faqs)} />
    </section>
  );
}
