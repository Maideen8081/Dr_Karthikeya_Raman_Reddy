import { ArrowRight, Building2, Mail, Phone, type LucideIcon } from "lucide-react";
import { siteConfig } from "@/config/site";
import { contactPage } from "@/data/contact";
import { JsonLd, breadcrumbSchema } from "@/lib/jsonld";
import { cn } from "@/lib/utils";

type Card = { icon: LucideIcon; title: string; description: string; cta: string; href: string; tag?: string; featured?: boolean };

/** Centred "Get in touch" heading over three contact cards; the middle one is navy. */
export function ContactIntro({ breadcrumbs }: { breadcrumbs: { name: string; path: string }[] }) {
  const { contact } = siteConfig;
  const { cards } = contactPage;
  const items: Card[] = [
    { icon: Phone, title: contact.phone, href: contact.phoneHref, ...cards.appointments },
    { icon: Building2, title: contact.careBookingPhone, href: contact.careBookingPhoneHref, featured: true, ...cards.careDesk },
    { icon: Mail, title: contact.email, href: contact.emailHref, ...cards.email },
  ];

  return (
    <section className="bg-white pb-[clamp(4rem,3rem+3vw,6rem)] pt-[clamp(3.5rem,2.5rem+3vw,6rem)]" aria-labelledby="contact-title">
      <div className="container-site">
        <div className="mx-auto max-w-2xl text-center">
          <h1 id="contact-title" className="type-display">
            Get in touch
          </h1>
          <p className="type-lead mt-6">{contactPage.intro}</p>
        </div>

        <ul className="mt-14 grid gap-6 md:grid-cols-3">
          {items.map(({ icon: Icon, title, description, cta, href, tag, featured }) => (
            <li key={href}>
              <a
                href={href}
                className={cn(
                  "group relative isolate flex h-full flex-col overflow-hidden rounded-[1.75rem] border p-7 transition-[box-shadow,transform] duration-300 hover:-translate-y-1",
                  featured
                    ? "border-brand bg-linear-to-br from-brand to-navy text-white shadow-[0_30px_60px_-30px_rgb(21_39_133/0.8)]"
                    : "border-line bg-white shadow-lift",
                )}
              >
                <span
                  aria-hidden="true"
                  className={cn(
                    "absolute -right-10 -top-10 -z-10 size-32 rounded-full",
                    featured ? "bg-white/8 ring-[1.5rem] ring-white/5" : "bg-brand-soft ring-[1.5rem] ring-brand-soft/50",
                  )}
                />
                <span className="flex items-start justify-between gap-4">
                  <span className={cn("grid size-12 place-items-center rounded-2xl", featured ? "bg-white text-brand" : "bg-brand text-white")}>
                    <Icon className="size-5.5" aria-hidden="true" />
                  </span>
                  {tag && (
                    <span className="rounded-full bg-white px-3 py-1 text-[0.7rem] font-bold uppercase tracking-[0.12em] text-accent-deep ring-1 ring-accent-deep/20">
                      {tag}
                    </span>
                  )}
                </span>
                <span
                  className={cn(
                    "mt-6 block font-bold leading-snug [overflow-wrap:anywhere]",
                    title.includes("@") ? "text-[1.08rem]" : "text-[1.3rem]",
                    featured ? "text-white" : "text-ink",
                  )}
                >
                  {title}
                </span>
                <span className={cn("mt-3 block flex-1 text-[0.95rem] leading-relaxed", featured ? "text-on-ink-muted" : "text-muted")}>
                  {description}
                </span>
                <span className={cn("mt-6 inline-flex items-center gap-2 font-semibold", featured ? "text-accent" : "text-brand")}>
                  {cta}
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
      <JsonLd data={breadcrumbSchema(breadcrumbs)} />
    </section>
  );
}
