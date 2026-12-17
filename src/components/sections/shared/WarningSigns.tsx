import { Siren } from "lucide-react";
import { warningSigns } from "@/data/faqs";
import { siteConfig } from "@/config/site";

/** Emergency symptoms: tells visitors when not to wait for an appointment. */
export function WarningSigns() {
  return (
    <section className="py-16" aria-labelledby="warning-title">
      <div className="container-site">
        <div className="grid gap-10 rounded-[var(--radius-media)] border border-line border-t-4 border-t-accent bg-white p-7 shadow-lift sm:p-10 lg:grid-cols-[0.8fr_1.2fr] lg:p-14">
          <div>
            <span className="grid size-14 place-items-center rounded-2xl bg-brand-soft text-brand">
              <Siren className="size-7" aria-hidden="true" />
            </span>
            <h2 id="warning-title" className="type-h3 mt-6 !text-[clamp(1.6rem,1.2rem+1.2vw,2.2rem)]">
              Don&apos;t wait for an appointment if you have these
            </h2>
            <p className="mt-4 text-ink-soft">
              Go to the nearest hospital emergency department, or call{" "}
              <a href={`tel:${siteConfig.contact.emergency}`} className="font-semibold text-accent-deep underline underline-offset-4">
                {siteConfig.contact.emergency}
              </a>
              .
            </p>
          </div>
          <ul className="grid gap-3 sm:grid-cols-2">
            {warningSigns.map((s) => (
              <li key={s.title} className="rounded-[var(--radius-card)] bg-white p-5">
                <p className="font-display font-semibold">{s.title}</p>
                <p className="mt-1 text-[0.92rem] text-muted">{s.detail}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
