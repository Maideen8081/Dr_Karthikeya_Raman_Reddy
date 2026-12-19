import "./footer.css";
import Link from "next/link";
import type { ReactNode } from "react";
import { ChevronRight, MapPin } from "lucide-react";
import { footerNav } from "@/config/navigation";
import { siteConfig } from "@/config/site";
import { imageCredits } from "@/data/credits";
import { locations } from "@/data/locations";
import { procedures } from "@/data/procedures";
import { Logo } from "@/components/ui/Logo";

/** Brand on top; links, procedures and hospitals below; then the emergency note and copyright. */
export function Footer() {
  const { contact, doctor } = siteConfig;

  return (
    <footer className="practice-footer text-white">
      <div className="container-site pt-20">
        <div className="relative overflow-hidden rounded-[2rem] border footer-profile p-7 sm:p-10">
          <span aria-hidden="true" className="absolute inset-x-0 top-0 h-1 bg-linear-to-r from-accent via-accent-hover to-transparent" />
          <div className="grid gap-8 lg:grid-cols-[auto_minmax(0,1fr)] lg:items-center lg:gap-14">
            <Logo tone="light" size="lg" />
            <div className="lg:border-l lg:border-[#4679a3] lg:pl-14">
              <p className="font-display text-[clamp(1.05rem,0.95rem+0.4vw,1.3rem)] leading-snug text-white">
                {doctor.designation}, {doctor.subDesignation.toLowerCase()}.
              </p>
              <p className="mt-2 text-[0.95rem] text-on-ink">{doctor.qualifications}</p>
              <p className="mt-1 text-[0.88rem] text-on-ink-muted">Medical registration {doctor.registration}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="container-site grid gap-12 py-14 sm:grid-cols-2 lg:grid-cols-[0.8fr_1.4fr_1.5fr] lg:gap-14">
        <FooterColumn title="Useful links">
          <LinkList items={footerNav.practice.map((l) => ({ href: l.href, label: l.label }))} />
        </FooterColumn>

        <FooterColumn title="Advanced Endoscopy">
          <LinkList
            columns
            items={procedures.map((p) => ({ href: `/procedures/${p.slug}`, label: p.shortName }))}
          />
        </FooterColumn>

        <FooterColumn title="Hospitals" className="sm:col-span-2 lg:col-span-1">
          <ul className="grid gap-6 text-[0.95rem]">
            {locations.map((l) => (
              <li key={l.id} className="flex items-start gap-3.5">
                <MapPin aria-hidden="true" className="mt-1 size-[1.15rem] shrink-0 text-accent-hover" />
                <span className="leading-relaxed">
                  <a href={l.mapsUrl} target="_blank" rel="noopener noreferrer" className="font-semibold text-white hover:text-accent-hover">
                    {l.name}
                  </a>
                  <span className="block text-[0.88rem] text-accent-hover">{l.role}</span>
                  <span className="mt-1 block text-on-ink-muted">{l.address}</span>
                </span>
              </li>
            ))}
          </ul>
        </FooterColumn>
      </div>

      <div className="container-site">
        <p className="border-t border-[#36577a] py-5 text-[0.88rem] text-on-ink-muted">
          In an emergency, such as vomiting blood, black stools, or jaundice with fever, go to the nearest hospital emergency
          department or call {contact.emergency}.
        </p>
        <div className="flex flex-col gap-4 border-t border-[#36577a] py-7 text-[0.9rem] sm:flex-row sm:items-center sm:justify-between">
          <p>
            Copyright © {new Date().getFullYear()} <span className="font-semibold text-white">{siteConfig.name}</span>. All rights reserved.
          </p>
          <ul className="flex gap-7">
            {footerNav.legal.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="font-medium text-white hover:text-accent-hover">{l.label}</Link>
              </li>
            ))}
          </ul>
        </div>
        <details className="pb-28 sm:pb-6 text-[0.8rem] text-on-ink-muted">
          <summary className="cursor-pointer">Image credits</summary>
          <ul className="mt-2 grid gap-1">
            {imageCredits.map((c) => (
              <li key={c.source}>
                <a className="underline" href={c.source}>{c.label}</a> by {c.author},{" "}
                {c.licenceUrl ? <a className="underline" href={c.licenceUrl}>{c.licence}</a> : c.licence}.
              </li>
            ))}
            <li>Patient photos from Pexels, used under the Pexels licence.</li>
          </ul>
        </details>
      </div>
    </footer>
  );
}

function FooterColumn({ title, children, className }: { title: string; children: ReactNode; className?: string }) {
  return (
    <div className={className}>
      <h2 className="font-sans text-xl font-bold text-white">{title}</h2>
      <span aria-hidden="true" className="mb-7 mt-4 block h-[3px] w-10 rounded-full bg-linear-to-r from-accent to-accent-hover" />
      {children}
    </div>
  );
}

function LinkList({ items, columns = false }: { items: { href: string; label: string }[]; columns?: boolean }) {
  return (
    <ul className={columns ? "grid gap-x-8 gap-y-3.5 text-[0.95rem] sm:grid-cols-2" : "grid gap-3.5 text-[0.95rem]"}>
      {items.map((l) => (
        <li key={l.href}>
          <Link href={l.href} className="group flex items-start gap-2 hover:text-accent-hover">
            <ChevronRight className="mt-1 size-3.5 shrink-0 text-accent-hover transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
            {l.label}
          </Link>
        </li>
      ))}
    </ul>
  );
}
