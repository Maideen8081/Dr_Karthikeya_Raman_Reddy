"use client";

import "./header.css";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { CalendarDays, ChevronDown, Hospital, Mail, MapPin, Menu, Phone, X } from "lucide-react";
import { mainNav } from "@/config/navigation";
import { siteConfig } from "@/config/site";
import { Logo } from "@/components/ui/Logo";
import { ButtonLink } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close menus on route change (adjusting state during render, per React's guidance).
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setMobileOpen(false);
    setOpenMenu(null);
  }

  // Escape closes menus; clicking outside closes a dropdown.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenMenu(null);
        setMobileOpen(false);
      }
    };
    const onClick = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) setOpenMenu(null);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("click", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("click", onClick);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
  }, [mobileOpen]);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  const { contact } = siteConfig;
  const shortcuts = [
    { icon: Phone, href: contact.phoneHref, label: `Call ${contact.phone}` },
    { icon: Mail, href: contact.emailHref, label: `Email ${contact.email}` },
    { icon: Hospital, href: contact.careBookingPhoneHref, label: `Hospital booking ${contact.careBookingPhone}` },
    { icon: MapPin, href: "/contact#locations", label: "Locations and timings" },
  ];

  return (
    <header className="practice-header sticky top-0 z-50 bg-white shadow-[0_2px_6px_rgb(25_34_115/0.12)]">
      <div className="relative mx-auto flex h-20 w-[94%] max-w-[1509px] items-center justify-between gap-3 xl:h-[102px]">
        <div className="xl:w-[163px] xl:shrink-0">
          <Logo className={cn("header-logo", !scrolled && "header-logo-expanded")} />
        </div>

        <nav ref={navRef} aria-label="Main" className="hidden xl:ml-auto xl:mr-5 xl:block">
          <ul className="flex items-center gap-5 text-ink">
            {mainNav.map((item) =>
              item.children ? (
                <li key={item.href} className="relative">
                  <button
                    type="button"
                    aria-expanded={openMenu === item.href}
                    aria-controls={`menu-${item.label}`}
                    onClick={() => setOpenMenu(openMenu === item.href ? null : item.href)}
                    className="flex items-center gap-1 whitespace-nowrap type-nav py-2 transition-colors hover:text-brand"
                  >
                    {item.label}
                    <ChevronDown
                      className={cn("size-4 transition-transform", openMenu === item.href && "rotate-180")}
                      aria-hidden="true"
                    />
                  </button>
                  <div
                    id={`menu-${item.label}`}
                    hidden={openMenu !== item.href}
                    className="absolute left-1/2 top-full w-[34rem] -translate-x-1/2 pt-3"
                  >
                    <div className="rounded-[var(--radius-card)] border border-line bg-white p-3 shadow-lift">
                      <ul className="grid grid-cols-2 gap-1">
                        {item.children.map((child) => (
                          <li key={child.href}>
                            <Link
                              href={child.href}
                              className="block rounded-xl px-3.5 py-3 transition-colors hover:bg-brand-soft"
                            >
                              <span className="block font-semibold leading-snug">{child.label}</span>
                              {child.description && (
                                <span className="mt-0.5 block text-[0.82rem] leading-snug text-muted">
                                  {child.description}
                                </span>
                              )}
                            </Link>
                          </li>
                        ))}
                      </ul>
                      <Link
                        href={item.href}
                        className="mt-2 block rounded-xl border border-line bg-white px-3.5 py-3 text-[0.9rem] font-semibold text-accent-deep hover:bg-brand-soft"
                      >
                        See all {item.label.toLowerCase()}
                      </Link>
                    </div>
                  </div>
                </li>
              ) : (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={isActive(item.href) ? "page" : undefined}
                    className="whitespace-nowrap type-nav py-2 transition-colors hover:text-brand aria-[current=page]:font-semibold aria-[current=page]:text-brand"
                  >
                    {item.label}
                  </Link>
                </li>
              ),
            )}
          </ul>
        </nav>

        <div className="flex items-center gap-2 xl:mr-1 xl:ml-[clamp(0rem,calc(28vw-350px),142px)] xl:gap-6 2xl:gap-[50px]">
          <Link
            href="/contact#appointment"
            className="hidden h-[46px] w-[190px] items-center justify-center rounded-full bg-linear-to-r from-brand to-accent-deep font-semibold text-white shadow-brand transition-[filter,box-shadow] hover:brightness-110 sm:flex"
          >
            <CalendarDays size={21} aria-hidden="true" /> Book Appointment
          </Link>
          <div className="hidden gap-2 2xl:flex">
            {shortcuts.map(({ icon: Icon, href, label }) => (
              <a key={href} href={href} title={label} aria-label={label}
                className="grid size-[30px] place-items-center rounded-full bg-brand text-white transition-colors hover:bg-accent-deep">
                <Icon className="size-4" aria-hidden="true" />
              </a>
            ))}
          </div>
          <button
            type="button"
            className="grid size-11 place-items-center rounded-full border border-line xl:hidden"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
            onClick={() => setMobileOpen((v) => !v)}
          >
            {mobileOpen ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      <div
        id="mobile-menu"
        hidden={!mobileOpen}
        className="fixed inset-x-0 bottom-0 top-20 z-40 overflow-y-auto bg-white xl:hidden"
      >
        <nav aria-label="Mobile" className="container-site py-6">
          <ul className="divide-y divide-line">
            {mainNav.map((item) => (
              <li key={item.href} className="py-1">
                {item.children ? (
                  <details className="group">
                    <summary className="flex cursor-pointer list-none items-center justify-between py-3 font-display text-xl font-semibold [&::-webkit-details-marker]:hidden">
                      {item.label}
                      <ChevronDown className="size-5 transition-transform group-open:rotate-180" aria-hidden="true" />
                    </summary>
                    <ul className="pb-3">
                      {item.children.map((child) => (
                        <li key={child.href}>
                          <Link href={child.href} className="block py-2 pl-1 text-ink-soft">
                            {child.label}
                          </Link>
                        </li>
                      ))}
                      <li>
                        <Link href={item.href} className="block py-2 pl-1 font-semibold text-accent-deep">
                          See all {item.label.toLowerCase()}
                        </Link>
                      </li>
                    </ul>
                  </details>
                ) : (
                  <Link href={item.href} className="block py-3 font-display text-xl font-semibold">
                    {item.label}
                  </Link>
                )}
              </li>
            ))}
          </ul>
          <div className="mt-8 grid gap-3">
            <ButtonLink href="/contact#appointment" size="lg">
              Book appointment
            </ButtonLink>
            <ButtonLink href={siteConfig.contact.phoneHref} variant="outline" size="lg">
              Call {siteConfig.contact.phone}
            </ButtonLink>
          </div>
        </nav>
      </div>
    </header>
  );
}
