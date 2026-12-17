import { PageHero } from "@/components/sections/shared/PageHero";

export function LegalPage({
  title,
  path,
  updated,
  sections,
}: {
  title: string;
  path: string;
  updated: string;
  sections: { heading: string; body: string[] }[];
}) {
  return (
    <>
      <PageHero
        title={title}
        intro={`Last updated ${updated}.`}
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: title, path },
        ]}
      />
      <article className="section-y">
        <div className="container-site max-w-3xl">
          {sections.map((s) => (
            <section key={s.heading} className="mt-10 first:mt-0">
              <h2 className="type-h3">{s.heading}</h2>
              <div className="prose-body mt-4">
                {s.body.map((p) => (
                  <p key={p.slice(0, 30)}>{p}</p>
                ))}
              </div>
            </section>
          ))}
        </div>
      </article>
    </>
  );
}
