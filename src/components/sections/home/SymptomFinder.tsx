import "./symptom-guide.css";
import { conditions } from "@/data/conditions";
import { procedures } from "@/data/procedures";
import { symptoms } from "@/data/symptoms";
import { SymptomTabs, type ResolvedSymptom } from "./SymptomTabs";

/** Resolves symptom slugs on the server, so the client tabs only receive what they show. */
export function SymptomFinder() {
  const resolved: ResolvedSymptom[] = symptoms.map((s) => ({
    id: s.id,
    label: s.label,
    short: s.short,
    explainer: s.explainer,
    urgent: s.urgent,
    conditions: s.conditions.flatMap((slug) => {
      const c = conditions.find((x) => x.slug === slug);
      return c ? [{ slug: c.slug, name: c.shortName, summary: c.summary, image: c.image }] : [];
    }),
    procedures: s.procedures.flatMap((slug) => {
      const p = procedures.find((x) => x.slug === slug);
      return p ? [{ slug: p.slug, name: p.shortName, usedFor: p.usedFor }] : [];
    }),
  }));

  return (
    <section className="symptom-guide" aria-labelledby="symptoms-title">
      <div className="guide-container">
        <header className="guide-heading">
          <p className="type-guide-eyebrow">Symptoms &amp; procedures</p>
          <h2 id="symptoms-title" className="type-guide-heading">
            From symptom to <em>procedure</em>
          </h2>
          <p>Choose a symptom to see what it can mean, the procedures used to find and treat the cause, and when to seek urgent care.</p>
        </header>
        <SymptomTabs symptoms={resolved} />
      </div>
    </section>
  );
}
