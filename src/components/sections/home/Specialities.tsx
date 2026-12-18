import { conditionCardImages, conditions } from "@/data/conditions";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { ConditionsCards, type ConditionCard } from "./ConditionsCards";

/**
 * What the doctor treats: one card per condition in src/data/conditions.ts, each with its own real
 * medical image (scans, endoscopy and histology; sources in credits.ts). These images are not used
 * anywhere else on the home page. How each condition is investigated is the symptom guide below.
 */
export function Specialities() {
  const items: ConditionCard[] = conditions.map((c) => ({
    slug: c.slug,
    name: c.shortName,
    group: c.group,
    image: conditionCardImages[c.slug].photo,
    inset: conditionCardImages[c.slug].inset,
    points: c.symptoms.slice(0, 4),
  }));

  return (
    // Less top padding than other sections: it follows the About slider directly.
    <section className="bg-white pb-10 pt-[clamp(4.5rem,3rem+5vw,8rem)] lg:pb-12" aria-labelledby="specialities-title">
      <div className="mx-auto w-full max-w-[95rem] px-[clamp(1.25rem,4vw,2.5rem)]">
        <div className="text-center">
          <Eyebrow className="mb-3">Our specialities</Eyebrow>
          <h2 id="specialities-title" className="type-h2 text-balance text-brand">
            Specialised areas of care
          </h2>
          <p className="mx-auto mt-3 max-w-[60ch] type-lead">Conditions of the gut, liver, pancreas and bile ducts that he diagnoses and treats.</p>
        </div>

        <ConditionsCards items={items} />
      </div>
    </section>
  );
}
