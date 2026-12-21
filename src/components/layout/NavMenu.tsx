import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CalendarDays } from "lucide-react";
import type { NavDropdown, NavLink } from "@/types";
import { cn } from "@/lib/utils";

/** One row of a menu: picture, name and a short description. Used in the desktop panel and the mobile drawer. */
export function NavMenuLink({ link, current, onSelect }: { link: NavLink; current: boolean; onSelect: () => void }) {
  return (
    <Link
      href={link.href}
      onClick={onSelect}
      aria-current={current ? "page" : undefined}
      className={cn(
        "group/link flex h-full items-center gap-3.5 rounded-2xl p-2 transition-colors hover:bg-brand-soft",
        current && "bg-brand-soft",
      )}
    >
      <span className="relative size-13 shrink-0 overflow-hidden rounded-xl bg-brand-soft ring-1 ring-line">
        <Image src={link.image} alt="" fill sizes="52px" className="object-cover transition-transform duration-300 group-hover/link:scale-110" />
      </span>
      <span className="min-w-0 flex-1">
        <span className={cn("block text-[0.95rem] font-bold leading-snug group-hover/link:text-brand", current ? "text-brand" : "text-ink")}>
          {link.label}
        </span>
        <span className="mt-0.5 block text-[0.8rem] leading-snug text-muted">{link.description}</span>
      </span>
      <ArrowRight
        aria-hidden="true"
        className="mr-1 size-4 shrink-0 -translate-x-1 text-brand opacity-0 transition-[opacity,transform] group-hover/link:translate-x-0 group-hover/link:opacity-100 group-focus-visible/link:translate-x-0 group-focus-visible/link:opacity-100"
      />
    </Link>
  );
}

/** Desktop dropdown: a blue intro panel with the booking link, beside a two-column list. */
export function NavMenuPanel({ item, pathname, onSelect }: { item: NavDropdown; pathname: string; onSelect: () => void }) {
  return (
    <div className="grid max-h-[calc(100dvh-7rem)] animate-panel-in grid-cols-[15rem_1fr] overflow-y-auto rounded-[var(--radius-media)] border border-line bg-white p-2.5 shadow-[0_30px_70px_-20px_rgb(8_15_64/0.45)]">
      <div className="flex flex-col rounded-[1.25rem] bg-linear-to-br from-brand to-navy p-6">
        <p className="font-display text-[1.6rem] font-bold leading-tight text-white">{item.label}</p>
        <p className="mt-3 text-[0.9rem] leading-relaxed text-on-ink">{item.intro}</p>
        <div className="mt-auto pt-6">
          <p className="text-[0.85rem] font-semibold text-white">{item.prompt}</p>
          <Link
            href="/contact#appointment"
            onClick={onSelect}
            className="mt-3 flex min-h-11 items-center justify-center gap-2 rounded-full bg-white px-4 text-[0.88rem] font-bold text-brand transition-colors hover:bg-brand-soft-strong focus-visible:outline-accent"
          >
            <CalendarDays className="size-4" aria-hidden="true" /> Book a visit
          </Link>
        </div>
      </div>
      <ul className="grid grid-cols-2 content-start gap-1 py-1 pl-3 pr-1">
        {item.children.map((link) => (
          <li key={link.href}>
            <NavMenuLink link={link} current={pathname === link.href} onSelect={onSelect} />
          </li>
        ))}
      </ul>
    </div>
  );
}
