import type { ReactNode } from "react";
import type { Faq } from "@/types";
import { Accordion } from "@/components/ui/Accordion";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { JsonLd, faqSchema } from "@/lib/jsonld";

/** FAQ block. `split` puts the heading beside the list; `centered` stacks a centred heading over card-style items. */
export function FaqSection({
  faqs,
  title = "Common questions",
  intro,
  kicker,
  layout = "split",
}: {
  faqs: Faq[];
  title?: ReactNode;
  intro?: string;
  kicker?: string;
  layout?: "split" | "centered";
}) {
  if (!faqs.length) return null;
  const centered = layout === "centered";
  return (
    <section className="section-y" aria-labelledby="faq-title">
      <div className={centered ? "container-site" : "container-site grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20"}>
        <div className={centered ? "text-center" : undefined}>
          {kicker && <Eyebrow className="mb-4">{kicker}</Eyebrow>}
          <h2 id="faq-title" className="type-h2">{title}</h2>
          {intro && <p className="type-lead mt-5">{intro}</p>}
        </div>
        <div className={centered ? "mx-auto mt-12 max-w-3xl" : undefined}>
          <Accordion items={faqs} variant={centered ? "cards" : "lines"} />
        </div>
      </div>
      <JsonLd data={faqSchema(faqs)} />
    </section>
  );
}
