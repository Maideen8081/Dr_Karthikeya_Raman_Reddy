import { conditions } from "@/data/conditions";
import { pageMetadata } from "@/lib/metadata";
import { PageHero } from "@/components/sections/shared/PageHero";
import { ConditionCard } from "@/components/cards/ConditionCard";
import { WarningSigns } from "@/components/sections/shared/WarningSigns";
import { CtaBand } from "@/components/sections/shared/CtaBand";

export const metadata = pageMetadata({
  title: "Conditions treated",
  description:
    "Acid reflux, fatty liver, hepatitis B and C, cirrhosis, bile duct stones, pancreatitis, pancreatic and bile duct tumours, swallowing difficulty, IBD and IBS: conditions treated by Dr B Karthikeya Raman Reddy in Hyderabad.",
  path: "/conditions",
});

const groups = ["Digestive", "Liver", "Pancreas & bile duct", "Swallowing & motility", "Bowel"] as const;

export default function ConditionsPage() {
  return (
    <>
      <PageHero
        title="Conditions treated"
        intro="Problems of the food pipe, stomach, intestines, liver, pancreas and bile ducts. Each page explains symptoms, tests and treatment in plain language."
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "Conditions", path: "/conditions" },
        ]}
      />

      <section className="section-y">
        <div className="container-site grid gap-16">
          {groups.map((group) => {
            const list = conditions.filter((c) => c.group === group);
            if (!list.length) return null;
            return (
              <div key={group}>
                <h2 className="type-h3 border-b border-line pb-4">{group}</h2>
                <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                  {list.map((c) => (
                    <li key={c.slug}>
                      <ConditionCard condition={c} />
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </section>

      <WarningSigns />
      <CtaBand />
    </>
  );
}
